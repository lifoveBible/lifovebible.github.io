// 원문 본문 층의 KJV 절 대응표 `kjvmap.txt`(형식 문서 5d)와, 그것으로 하는 계산(병행 역본 붙이기, 본문 절 → 원문 절).
// 앱의 LlaVerseMap·LlaParallel·InterlinearPopup.originals를 옮겼다.
//
// 표에는 번호가 다른 원문 절만 있고, 적히지 않은 원문 절은 같은 번호다. 그래서 KJV 절 (장, 절)의 원문은
// "표에서 그 KJV 절을 가리키는 원문 절들" + "표에 없는 같은 번호의 원문 절"이다(그 절이 원문에 있는지는 부른 쪽이 본다).

import { FormatError } from './llaLayer.js';

const key = (book, chapter, verse) => `${book}:${chapter}:${verse}`;
const byRef = (a, b) => a[0] - b[0] || a[1] - b[1];

function bad(line) {
  return new FormatError('kjvmap.txt 줄 모양이 틀렸다: ' + (line.length <= 40 ? line : line.slice(0, 40) + '…'));
}

const int = (s, line) => {
  if (!/^\d+$/.test(s)) throw bad(line);
  return Number(s);
};

// "BB_c:v" 또는 "BB_c:v-v2" → [책, 장, 시작, 끝]
function parseLeft(s, line) {
  const us = s.indexOf('_'), colon = s.indexOf(':');
  if (us !== 2 || colon < 3) throw bad(line);
  const book = int(s.slice(0, us), line), chapter = int(s.slice(us + 1, colon), line);
  const vs = s.slice(colon + 1), dash = vs.indexOf('-');
  const v1 = int(dash < 0 ? vs : vs.slice(0, dash), line);
  const v2 = dash < 0 ? v1 : int(vs.slice(dash + 1), line);
  if (book < 1 || chapter < 1 || v2 < v1) throw bad(line);
  return [book, chapter, v1, v2];
}

// "c:v" 또는 "c:v-v2" → [장, 시작, 끝]
function parseRight(s, line) {
  const colon = s.indexOf(':');
  if (colon < 1) throw bad(line);
  const chapter = int(s.slice(0, colon), line);
  const vs = s.slice(colon + 1), dash = vs.indexOf('-');
  const v1 = int(dash < 0 ? vs : vs.slice(0, dash), line);
  const v2 = dash < 0 ? v1 : int(vs.slice(dash + 1), line);
  if (chapter < 1 || v2 < v1) throw bad(line);
  return [chapter, v1, v2];
}

export class VerseMap {
  constructor(inverse = new Map(), explicit = new Set(), forward = new Map()) {
    this.inverse = inverse; // KJV 절 key → 그 절을 가리키는 원문 [장, 절]들
    this.explicit = explicit; // 표에 적힌 원문 절 key
    this.forward = forward; // 원문 절 key → 그 절이 가리키는 KJV [장, 절]들
  }

  /** 표가 비어 있나(대응표가 없는 층) */
  get isEmpty() {
    return this.explicit.size === 0;
  }

  /**
   * 원문 절(book 1부터)에 해당하는 KJV 절들을 [장, 절] 쌍으로. 표에 적힌 절은 표대로, 적히지 않은 절은 같은 번호 하나.
   * KJV 절 0(시편 제목)이 들어올 수 있고 그 절이 역본에 있는지는 부른 쪽이 본다.
   */
  kjvFor(book, chapter, verse) {
    const mapped = this.forward.get(key(book, chapter, verse));
    return mapped ? [...mapped].sort(byRef) : [[chapter, verse]];
  }

  /**
   * KJV 절(book 1부터)에 해당하는 원문 절들을 [장, 절] 쌍으로, 장·절 순으로.
   * 같은 번호의 절은 표에 적히지 않았을 때만 들어간다. 그 절들이 원문 본문에 있는지는 부른 쪽이 거른다.
   */
  originalsFor(book, kjvChapter, kjvVerse) {
    const out = [...(this.inverse.get(key(book, kjvChapter, kjvVerse)) || [])];
    if (kjvVerse >= 1 && !this.explicit.has(key(book, kjvChapter, kjvVerse))) out.push([kjvChapter, kjvVerse]);
    return out.sort(byRef);
  }
}

export const EMPTY_MAP = new VerseMap();

/** 표 줄들을 읽는다. 줄 모양이 틀리면 FormatError(남이 만든 파일일 수 있어 엄격히) */
export function parseVerseMap(text) {
  const inverse = new Map(), explicit = new Set(), forward = new Map();
  const push = (m, k, v) => {
    if (!m.has(k)) m.set(k, []);
    m.get(k).push(v);
  };
  for (const line of text.split(/\r?\n/)) {
    if (!line) continue;
    const tab = line.indexOf('\t');
    if (tab < 0) throw bad(line);
    const [book, oc, v1, v2] = parseLeft(line.slice(0, tab), line);
    // 오른쪽 '-': KJV에 대응하는 절 없음(앱 lla-format 5d, 2026-12-15). 표에 적힌 절이라 같은 번호로도 걸리지 않고 kjvFor는 빈 목록
    if (line.slice(tab + 1) === '-') {
      for (let ov = v1; ov <= v2; ov++) {
        explicit.add(key(book, oc, ov));
        if (!forward.has(key(book, oc, ov))) forward.set(key(book, oc, ov), []);
      }
      continue;
    }
    const targets = line.slice(tab + 1).split(' ').map((r) => parseRight(r, line));
    const n = v2 - v1 + 1;
    const pairwise = targets.length === 1 && targets[0][2] > targets[0][1];
    if (pairwise && targets[0][2] - targets[0][1] + 1 !== n) throw bad(line);
    for (let i = 0; i < n; i++) {
      const ov = v1 + i;
      explicit.add(key(book, oc, ov));
      const add = (kc, kv) => {
        push(inverse, key(book, kc, kv), [oc, ov]);
        push(forward, key(book, oc, ov), [kc, kv]);
      };
      if (pairwise) add(targets[0][0], targets[0][1] + i);
      else {
        for (const t of targets) {
          if (t[2] !== t[1]) throw bad(line); // 낱개 목록에는 범위를 섞지 않는다
          add(t[0], t[1]);
        }
      }
    }
  }
  return new VerseMap(inverse, explicit, forward);
}

/**
 * KJV 절(book은 0부터, chapter·verse는 1부터)에 해당하는 원문 절들 중 본문이 있는 것의 [장, 절]
 * (앱 InterlinearPopup.originals). 대응표가 있으면 표대로, 없으면 신약이고 장의 절 수가 같을 때만 같은 번호(옛 시험 파일)
 * @param layer 본문 층(LlaLayer)
 * @param map layer의 VerseMap
 */
export async function originals(layer, map, book, chapter, verse, appVerseCount) {
  const n = book + 1;
  let refs;
  if (layer.hasVerseMap) refs = map.originalsFor(n, chapter, verse);
  else {
    if (n < 40 || n > 66 || appVerseCount < 1) return [];
    const vs = await layer.readChapter(n, chapter);
    if (!vs || vs.length !== appVerseCount) return [];
    refs = [[chapter, verse]];
  }
  const out = [];
  for (const r of refs) {
    const vs = await layer.readChapter(n, r[0]);
    if (vs && r[1] >= 1 && r[1] <= vs.length && vs[r[1] - 1].values.length > 0) out.push(r);
  }
  return out;
}

// ---- 병행 역본 ----

/**
 * 원문 절 (book 1부터, chapter, verse)에 붙일 역본 본문. 대응하는 역본 절들의 본문을 공백으로 잇고
 * 본문이 있는 절들만 refs에 남긴다. 역본에 없는 절은 건너뛰고 하나도 없으면 빈 Match.
 * @param {Map<number, Map<number,string>>} chapters KJV 장 번호 → {절 번호 → 본문}(미리 읽어 둔 것. neededChapters로 어느 장이 필요한지 안다)
 */
export function findParallel(map, book, chapter, verse, chapters) {
  const texts = [];
  const refs = [];
  for (const kv of map.kjvFor(book, chapter, verse)) {
    const t = chapters.get(kv[0])?.get(kv[1]);
    if (!t) continue;
    texts.push(t);
    refs.push(kv);
  }
  return {
    text: texts.join(' '),
    refs,
    isEmpty: !texts.length,
    /** 역본 장절이 원문 장절과 같은 한 절이면 true(이때는 장절을 따로 적지 않는다) */
    sameNumber: refs.length === 1 && refs[0][0] === chapter && refs[0][1] === verse,
    refLabel: refLabel(refs),
  };
}

/** 이 장의 원문 절들이 걸치는 KJV 장 번호들(역본에서 읽을 장) */
export function neededChapters(map, book, chapter, verseNumbers) {
  const set = new Set();
  for (const v of verseNumbers) for (const kv of map.kjvFor(book, chapter, v)) set.add(kv[0]);
  return [...set].sort((a, b) => a - b);
}

/** "31:55", 같은 장의 이어진 절은 "3:1-2", 장이 다르면 "31:55, 32:1" */
export function refLabel(refs) {
  const parts = [];
  let i = 0;
  while (i < refs.length) {
    let j = i;
    while (j + 1 < refs.length && refs[j + 1][0] === refs[i][0] && refs[j + 1][1] === refs[j][1] + 1) j++;
    parts.push(`${refs[i][0]}:${refs[i][1]}` + (j > i ? '-' + refs[j][1] : ''));
    i = j + 1;
  }
  return parts.join(', ');
}

/** 역본 장의 줄 {verse, text, missing}[]을 {절 번호 → 본문} 맵으로(없는 절은 뺀다) */
export function parallelChapter(rows) {
  const m = new Map();
  for (const r of rows || []) if (!r.missing && r.text) m.set(r.verse, r.text.trim());
  return m;
}
