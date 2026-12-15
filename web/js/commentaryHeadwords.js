// 주석의 표제어 역본 표(.lfq). 형식은 앱 저장소 docs/commentary-format.md 7절·docs/sync-format.md 6d가 기준이다.
// 앱 CommentaryHeadwords(7.8.9)를 옮겼고 시험도 CommentaryHeadwordsTest를 옮겼다(화면과 무관, node --test).
//
// 주석 절 줄 문단의 표제어(첫 " - " 앞)를 읽는 사람이 보고 있는 역본의 문구로 갈아 끼운다. 표에는 역본 글자가 없고
// "그 역본 그 절 본문의 몇 번째 글자부터 몇 번째까지"와 본문 CRC-32만 있다. 글자는 받아 둔 그 역본 파일에서 꺼낸다.
// 맞는 역본이 없거나, 확인값이 다르거나(서버 역본 파일이 고쳐짐), 위치가 본문을 넘으면 기본 문구 그대로.
// 한 문단의 둘째 이후 표제어와 문단 첫머리 풀이 문장 뒤의 첫 표제어는 문단 칸이 `3@57-64`(문단 안 코드 포인트 위치)인
// 줄로 온다. 어디가 표제어인지는 변환기가 정하고 여기서는 규칙을 모른다.
// 앱 8.0.0부터(2026-12-15): 절을 통째로 실은 문단(칼빈의 `2. 이는 내가 …`)은 `3v86`(절 번호 뒤 글자 수) 줄로 와서 절 번호 뒤
// 전체를 바꾸고, 풀이 문장 안 따옴표 인용은 `3q57-64`(문단 안 위치) 줄로 와서 바로 앞뒤가 따옴표일 때만 바꾼다.
// 옛 웹은 이 줄을 숫자로 읽지 못해 건너뛰었다(깨지지는 않지만 앱과 결과가 달랐다).
// 글자 위치는 유니코드 코드 포인트로 센다(JS 문자열은 UTF-16이라 바꿔 셈한다).

import { paragraphBounds, HEADWORD_MAX } from './commentary.js';

/** 떨어진 낱말을 이은 표제어를 보일 때의 이음표 */
export const GAP = ' … ';

/** 표제어 앞의 절 번호("1. ", "17-19. ")는 표제어가 아니다: 그대로 두고 그 뒤만 바꾼다 */
const LEAD_NUMBER = /^\d+(?:-\d+)?\.\s+/;

/** 문단 앞 절 번호의 길이(없으면 0) */
export function leadLength(paragraph) {
  const m = LEAD_NUMBER.exec(paragraph);
  return m ? m[0].length : 0;
}

/** 절 줄 "tsk43_3.lfb" → "tsk43_3.lfq" */
export const chapterEntry = (lfbEntry) => lfbEntry.replace(/\.lfb$/i, '.lfq');

/** 역본 코드 비교용: 소문자, 끝의 "_hs"는 뗀다(따로 구입한 개역개정 kornkrv_hs도 kornkrv 칸을 쓴다) */
export function key(code) {
  const c = (code || '').trim().toLowerCase();
  return c.endsWith('_hs') ? c.slice(0, -3) : c;
}

const INT = /^-?\d+$/;
const toInt = (s) => (INT.test(s.trim()) ? Number(s.trim()) : NaN);

/** "kornkrv:3:88a0b211:15-22+35-39" → {code, verse, crc, spans}. 꼴이 틀리면 null */
export function cell(s) {
  const p = s.trim().split(':');
  if (p.length !== 4 || !p[0]) return null;
  const verse = toInt(p[1]);
  if (Number.isNaN(verse)) return null;
  const spans = [];
  for (const part of p[3].split('+')) {
    const ab = part.split('-');
    if (ab.length !== 2) return null;
    const a = toInt(ab[0]), b = toInt(ab[1]);
    if (Number.isNaN(a) || Number.isNaN(b) || a < 0 || b <= a) return null;
    spans.push([a, b]);
  }
  return { code: key(p[0]), verse, crc: p[2].toLowerCase(), spans };
}

/** 따옴표 안 인용의 여닫는 따옴표(같은 자리의 짝은 가리지 않는다: 앞이 여는 것, 뒤가 닫는 것이면 된다) */
const OPEN_QUOTES = '"“‘\'';
const CLOSE_QUOTES = '"”’\'';
/** 인용 끝과 닫는 따옴표 사이에 올 수 있는 문장 부호(인용이 "…좋았더라."처럼 마침표를 안에 두는 꼴) */
const QUOTE_TAIL = '.,;:!?…';

/** para[s, e)(UTF-16 위치)가 따옴표 안 글인가: 바로 앞이 여는 따옴표, 뒤는 문장 부호 몇 개 다음 닫는 따옴표 */
export function quoted(para, s, e) {
  if (s <= 0 || e > para.length || s >= e || !OPEN_QUOTES.includes(para[s - 1])) return false;
  let j = e;
  while (j < para.length && QUOTE_TAIL.includes(para[j])) j++;
  return j < para.length && CLOSE_QUOTES.includes(para[j]);
}

/** "3-9" → [3, 9](0 < a < b). 꼴이 틀리면 null */
function range(s) {
  const ab = s.split('-');
  if (ab.length !== 2) return null;
  const a = toInt(ab[0]), b = toInt(ab[1]);
  return a > 0 && b > a ? [a, b] : null;
}

/**
 * 문단 칸 → {para, start, end, body, quote, cells}. "3"은 첫 표제어(start = end = -1), "3@57-64"는 둘째 이후 표제어,
 * "3v86"은 절 본문 문단(body = 절 번호 뒤 글자 수), "3q57-64"는 따옴표 안 인용(quote). 꼴이 틀리면 null
 */
export function row(place, cells) {
  const base = { start: -1, end: -1, body: -1, quote: false, cells };
  const q = place.indexOf('q');
  if (q >= 0) {
    const para = toInt(place.slice(0, q)), r = range(place.slice(q + 1));
    return para >= 1 && r ? { ...base, para, start: r[0], end: r[1], quote: true } : null;
  }
  const v = place.indexOf('v');
  if (v >= 0) {
    const para = toInt(place.slice(0, v)), body = toInt(place.slice(v + 1));
    return para >= 1 && body > 0 ? { ...base, para, body } : null;
  }
  const at = place.indexOf('@');
  if (at < 0) {
    const para = toInt(place);
    return para >= 1 ? { ...base, para } : null;
  }
  const para = toInt(place.slice(0, at)), r = range(place.slice(at + 1));
  return para >= 1 && r ? { ...base, para, start: r[0], end: r[1] } : null;
}

/** .lfq 글 → Map(절 → 줄들, 파일 차례). 꼴이 맞지 않는 줄·칸은 건너뛴다. 없거나 비면 빈 표 */
export function parse(lfq) {
  const out = new Map();
  if (lfq == null) return out;
  for (const line of lfq.split('\n')) {
    const f = line.replace(/\r/g, '').split('\t');
    if (f.length < 3) continue;
    const verse = toInt(f[0]);
    if (Number.isNaN(verse)) continue;
    const cells = f.slice(2).map(cell).filter(Boolean);
    const r = cells.length ? row(f[1].trim(), cells) : null;
    if (!r) continue;
    if (!out.has(verse)) out.set(verse, []);
    out.get(verse).push(r);
  }
  return out;
}

let CRC_TABLE = null;

/** UTF-8 바이트의 CRC-32, 소문자 16진수 8자리(java.util.zip.CRC32와 같은 값) */
export function crc(text) {
  if (!CRC_TABLE) {
    CRC_TABLE = new Uint32Array(256);
    for (let n = 0; n < 256; n++) {
      let c = n;
      for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
      CRC_TABLE[n] = c >>> 0;
    }
  }
  let c = 0xffffffff;
  for (const b of new TextEncoder().encode(text)) c = CRC_TABLE[(c ^ b) & 0xff] ^ (c >>> 8);
  return ((c ^ 0xffffffff) >>> 0).toString(16).padStart(8, '0');
}

/** 코드 포인트 번호 cp가 문자열 s에서 몇 번째 UTF-16 칸인지. 글 길이를 넘으면 -1 */
function indexOfCodePoint(s, cp) {
  let i = 0;
  for (let k = 0; k < cp; k++) {
    if (i >= s.length) return -1;
    i += s.codePointAt(i) > 0xffff ? 2 : 1;
  }
  return i <= s.length ? i : -1;
}

/** 칸의 위치를 본문에서 꺼낸 글자(조각은 GAP으로 이음). 확인값이 다르거나 위치가 본문을 넘으면 null */
export function extract(c, text) {
  if (text == null || crc(text) !== c.crc) return null;
  const parts = [];
  for (const [a, b] of c.spans) {
    const s = indexOfCodePoint(text, a), e = indexOfCodePoint(text, b);
    if (s < 0 || e < 0) return null;
    parts.push(text.slice(s, e));
  }
  const out = parts.join(GAP);
  return out.trim() ? out : null;
}

async function pick(cells, reading, verses) {
  for (const r of reading) {
    const k = key(r);
    for (const c of cells) {
      if (c.code !== k) continue;
      const w = extract(c, await verses(r, c.verse));
      if (w != null) return w;
    }
  }
  return null;
}

/**
 * 절 줄(verseLine)의 표제어를 갈아 끼운 글. rows는 그 절의 줄들, reading은 읽는 역본 코드(고른 차례),
 * verses(code, verse)는 그 역본의 (주석과 같은 장) 절 본문(없으면 null, Promise여도 된다).
 * 표제어마다 reading 차례에서 표에 있고 꺼낼 수 있는 첫 역본의 문구를 쓴다. 바꿀 것이 없으면 verseLine 그대로.
 * 문단 앞 절 번호는 남긴다. 둘째 이후 표제어는 그 자리 바로 뒤가 " - "이고 첫 표제어와 겹치지 않을 때만 바꾼다
 * (주석 글이 고쳐졌는데 표를 다시 만들지 않았으면 풀이 글자를 덮지 않게)
 */
export async function apply(verseLine, rows, reading, verses) {
  if (verseLine == null || !rows?.length || !reading?.length) return verseLine;
  const bounds = paragraphBounds(verseLine);
  const places = []; // {s, e, word} (verseLine 기준)
  for (const r of rows) {
    if (r.para > bounds.length) continue;
    const [b0, b1] = bounds[r.para - 1];
    const para = verseLine.slice(b0, b1);
    if (r.quote) {
      // 따옴표 안 인용: 앞뒤가 따옴표일 때만. 주석 글이 고쳐져 자리가 어긋나면 풀이 글을 덮지 않는다
      const s = indexOfCodePoint(para, r.start), e = indexOfCodePoint(para, r.end);
      if (s < 0 || e < 0 || !quoted(para, s, e)) continue;
      const word = await pick(r.cells, reading, verses);
      if (word != null) places.push({ s: b0 + s, e: b0 + e, word });
      continue;
    }
    if (r.body >= 0) {
      // 절 본문 문단: 절 번호 뒤 전체. 절 번호가 없거나 글자 수가 다르면 주석 글이 고쳐진 것이라 건너뛴다
      const s = leadLength(para);
      if (s === 0 || [...para.slice(s)].length !== r.body) continue;
      const word = await pick(r.cells, reading, verses);
      if (word != null) places.push({ s: b0 + s, e: b1, word });
      continue;
    }
    const i = para.indexOf(' - ');
    if (i <= 0 || i > HEADWORD_MAX) continue;
    let s, e;
    if (r.start < 0) {
      s = leadLength(para);
      e = i;
      if (s >= e) continue;
    } else {
      s = indexOfCodePoint(para, r.start);
      e = indexOfCodePoint(para, r.end);
      if (s < 0 || e < 0) continue;
      // 둘째 이후 표제어(첫 " - " 뒤), 또는 첫 " - " 바로 앞에서 끝나는 첫 표제어의 끝부분(문단 첫머리에 풀이 문장이 있는
      // 웨슬리 창 1:6 꼴. 통째로 바꾸면 풀이 문장이 사라지므로 변환기가 표제어만 위치로 적는다)
      const later = s >= i + 3;
      const tailOfFirst = e === i && s > leadLength(para) && /\s/.test(para[s - 1]);
      if (!(later || tailOfFirst) || !para.startsWith(' - ', e)) continue;
    }
    const word = await pick(r.cells, reading, verses);
    if (word == null) continue;
    places.push({ s: b0 + s, e: b0 + e, word });
  }
  // 뒤 자리부터 바꿔야 앞 자리의 위치가 그대로다. 겹치는 자리는 뒤 것만
  places.sort((x, y) => y.s - x.s);
  let out = verseLine;
  let limit = Infinity;
  for (const p of places) {
    if (p.e > limit) continue;
    out = out.slice(0, p.s) + p.word + out.slice(p.e);
    limit = p.s;
  }
  return out;
}
