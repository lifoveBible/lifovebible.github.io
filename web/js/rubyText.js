// 글자 위 읽기(병음·후리가나·국한문 독음, 앱 8.0.11, 앱 docs/sync-format.md 6j). DOM을 쓰지 않는다.
//
// 읽기 표는 역본 lfa 안의 `ruby`(첫 줄 = 읽기를 달 역본 코드)와 장마다 `<코드><책 두 자리>_<장>.lfy`:
//   절마다 한 줄 `<절>\t<절 글 CRC-32 16진 8자>\t<시작>-<끝>:<읽기>\t…` (자리는 절 글의 코드 포인트 [시작, 끝))
// 절 글이 표를 만든 글과 다르면(CRC가 다르면: 옛 판·고친 판) 그 절은 읽기 없이 그린다.
//
// 앱은 낱말 칸을 직접 나눠 그리지만(RubyText.split, WordFlowView) 웹은 <ruby>로 그리므로 줄바꿈과 줄 높이는 브라우저가 맞춘다.
// 그래서 여기서는 글을 '읽기 있는 조각·없는 조각'으로만 나눈다(rubyPieces). 한글이 섞인 낱말(국한문 '太初에')은 낱말 가운데서
// 줄이 갈리지 않게 한 덩이로 묶는다(rubyRuns).

/** .lfy 한 장 → 절 번호 → {crc, start[], end[], reading[]}. 꼴이 틀린 줄은 건너뛴다(그 절은 읽기 없이, 앱 RubyText.parse) */
export function parseLfy(text) {
  const out = new Map();
  if (!text) return out;
  for (const line of text.replace(/^\uFEFF/, '').split('\n')) {
    const c = line.replace(/\r$/, '').split('\t');
    if (c.length < 3 || !/^\d+$/.test(c[0]) || !/^[0-9a-fA-F]{1,8}$/.test(c[1])) continue;
    const start = [], end = [], reading = [];
    let last = 0, ok = true;
    for (const cell of c.slice(2)) {
      const m = /^(\d+)-(\d+):(.+)$/.exec(cell);
      if (!m) { ok = false; break; }
      const s = Number(m[1]), e = Number(m[2]);
      if (s < last || e <= s) { ok = false; break; }
      start.push(s);
      end.push(e);
      reading.push(m[3]);
      last = e;
    }
    if (ok) out.set(Number(c[0]), { crc: parseInt(c[1], 16) >>> 0, start, end, reading });
  }
  return out;
}

let crcTable = null;
/** 글의 UTF-8 CRC-32(부호 없는 수). 앱 java.util.zip.CRC32와 같은 값 */
export function crc32(text) {
  if (!crcTable) {
    crcTable = new Uint32Array(256);
    for (let n = 0; n < 256; n++) {
      let c = n;
      for (let k = 0; k < 8; k++) c = c & 1 ? 0xEDB88320 ^ (c >>> 1) : c >>> 1;
      crcTable[n] = c >>> 0;
    }
  }
  let crc = 0xFFFFFFFF;
  for (const b of new TextEncoder().encode(text)) crc = crcTable[(crc ^ b) & 0xFF] ^ (crc >>> 8);
  return (crc ^ 0xFFFFFFFF) >>> 0;
}

/**
 * 절 글 → 이어 붙이면 글 그대로가 되는 조각들 {t: 글, r: 읽기(없으면 null)}. 표 줄이 없거나 맞지 않으면(CRC, 자리) null
 * @param {string} text 절 글(장:절 뒤 글 그대로)
 */
export function rubyPieces(text, row) {
  if (!row || text == null || crc32(text) !== row.crc) return null;
  const cps = Array.from(text); // 코드 포인트 차례(자리를 코드 포인트로 센다)
  if (row.end.length && row.end[row.end.length - 1] > cps.length) return null;
  const out = [];
  let at = 0;
  for (let k = 0; k < row.start.length; k++) {
    if (row.start[k] > at) out.push({ t: cps.slice(at, row.start[k]).join(''), r: null });
    out.push({ t: cps.slice(row.start[k], row.end[k]).join(''), r: row.reading[k] });
    at = row.end[k];
  }
  if (at < cps.length) out.push({ t: cps.slice(at).join(''), r: null });
  return out;
}

const SPACE = /^[ \t\n\v\f\r]+$/; // 앱 RubyText.space와 같다(U+3000 전각 공백은 글자로 남긴다)
const HANGUL = /[\u1100-\u11FF\u3130-\u318F\uAC00-\uD7AF]/;

/**
 * 조각들을 그릴 덩이로: 공백 {s: 공백 글}과 낱말 {pieces, nowrap}. 공백으로 띄어 쓰는 한글 낱말에 읽기가 있으면(국한문 '太初에')
 * 낱말 전체를 nowrap으로(브라우저가 <ruby>와 '에' 사이에서 줄을 바꾸지 않게). 중국어·일본어처럼 띄어 쓰지 않는 글은 nowrap 없이
 * (절 전체가 한 낱말이라 묶으면 줄을 넘지 못한다)
 */
export function rubyRuns(pieces) {
  const out = [];
  let word = null;
  const close = () => {
    if (!word) return;
    word.nowrap = word.pieces.some((p) => p.r) && word.pieces.some((p) => !p.r && HANGUL.test(p.t));
    out.push(word);
    word = null;
  };
  for (const p of pieces) {
    if (p.r) {
      (word ||= { pieces: [] }).pieces.push(p);
      continue;
    }
    // 읽기 없는 조각은 공백에서 낱말을 끊는다
    const parts = p.t.split(/([ \t\n\v\f\r]+)/);
    for (const s of parts) {
      if (!s) continue;
      if (SPACE.test(s)) {
        close();
        out.push({ s });
      } else {
        (word ||= { pieces: [] }).pieces.push({ t: s, r: null });
      }
    }
  }
  close();
  return out;
}

/** 설정 '발음 표시' 크기 값(앱 RubyTables.PREF_SIZE): 0 = 끔, 50~80 = 본문 글자 대비 %. 처음 값 50 */
export const RUBY_SIZES = [0, 50, 60, 70, 80];
export const RUBY_DEFAULT = 50;
export function rubySize(v) {
  return RUBY_SIZES.includes(v) ? v : RUBY_DEFAULT;
}
