// 주석 lfa의 글자 규칙과 설정 > 주석의 고르기 규칙. 앱 CommentaryText·CommentaryChoice를 옮겼다(DOM 없음, node --test).
// 형식은 앱 저장소 docs/sync-format.md 6d가 기준: biblename 셋째 줄 commentary, 절 줄은 그 절의 주석만(문단 " ¶ ",
// 없으면 "-", 범위의 나머지 절은 "(See vv. 1-6)" 같은 가리킴), 장 개요·책 서문은 .lfi, 범위·없음은 절 표 commentary.
// 데이터에는 태그가 없고 글자만 있다. 굵게 할 곳은 변환기가 아래 꼴로 맞춰 둔다

import { readChapter, bookKeyOf } from './chapterLines.js';
import { findAcross } from './popupPrefs.js';

/** biblename 셋째 줄의 값(데이터 종류) */
export const KIND = 'commentary';
/** 제목 문단으로 볼 최대 글자 수 */
export const TITLE_MAX = 60;
/** 표제어 " - "를 찾는 문단 앞부분 글자 수 */
export const HEADWORD_MAX = 120;
/** 절 표에서 '주석 없음' */
export const NONE = 0;

/** biblename 전체 글자에서 셋째 줄이 commentary인지(앞뒤 공백·대소문자 무시) */
export function isCommentary(biblename) {
  if (biblename == null) return false;
  const lines = biblename.split(/\r?\n/);
  return lines.length >= 3 && lines[2].trim().toLowerCase() === KIND;
}

/**
 * 팝업을 열 주석을 고른다(앱 CommentaryPopup.show). prefers는 앞선 것부터: 켜져 있고(codes에 있고) 이 절 주석이 있으면 그것.
 * 하나도 안 되면 설정 차례에서 이 절 주석이 있는 첫 주석, 모두 없으면 맨 위(장 개요·책 서문 탭을 보이려고).
 * hasNote(code)는 Promise를 줘도 된다. codes가 비면 null
 */
export async function pickOpen(codes, prefers, hasNote) {
  if (!codes.length) return null;
  for (const p of prefers) {
    if (!p) continue;
    const c = codes.find((x) => x.toLowerCase() === String(p).toLowerCase());
    if (c && await hasNote(c)) return c;
  }
  for (const c of codes) if (await hasNote(c)) return c;
  return codes[0];
}

/** 이 절에 주석이 없는지: 줄이 없거나 비었거나 "-" 한 글자 */
export function isNone(text) {
  if (text == null) return true;
  const t = text.trim();
  return !t || t === '-';
}

/**
 * " ¶ "로 나눈 문단들이 text 안에서 차지하는 [시작, 끝)(앞뒤 공백을 떼고 빈 문단은 뺀다).
 * 성경 참조 링크의 위치가 text 기준이라 문단으로 나눈 뒤에도 옮겨 적을 수 있게 위치로 돌려준다
 */
export function paragraphBounds(text) {
  const out = [];
  if (isNone(text)) return out;
  let from = 0;
  while (from <= text.length) {
    const cut = text.indexOf('¶', from);
    const end = cut < 0 ? text.length : cut;
    let s = from, e = end;
    while (s < e && text.charCodeAt(s) <= 32) s++; // 앱 String.trim과 같은 기준
    while (e > s && text.charCodeAt(e - 1) <= 32) e--;
    if (e > s) out.push([s, e]);
    if (cut < 0) break;
    from = cut + 1;
  }
  return out;
}

export const paragraphs = (text) => paragraphBounds(text).map(([s, e]) => text.slice(s, e));

/**
 * 문단 앞에서 굵게 할 글자 수(0이면 없음).
 * ① 제목 문단: TITLE_MAX자 이하이고 . ? ! ; : , 로 끝나지 않으면 문단 전체
 * ② 표제어: 앞 HEADWORD_MAX자 안에 " - "가 있으면 그 앞까지(예 "3. And God said - Moses now…")
 */
export function boldEnd(paragraph) {
  if (!paragraph) return 0;
  if (paragraph.length <= TITLE_MAX && !'.?!;:,'.includes(paragraph[paragraph.length - 1])) return paragraph.length;
  const i = paragraph.indexOf(' - ');
  return i > 0 && i <= HEADWORD_MAX ? i : 0;
}

/**
 * 절 표(lfa 안의 commentary 항목)에서 verse절의 주석이 있는 절. 표에 없으면 자기 절, "-"면 NONE, 범위면 가리키는 첫 절.
 * book1은 1부터. 표가 없거나(옛 파일) 읽을 수 없는 칸은 자기 절로 본다.
 * 팝업은 이것으로만 범위를 안다("(See vv. 1-6)"의 글자는 주석 언어마다 꼴이 달라 해석하지 않는다)
 */
export function target(table, book1, chapter, verse) {
  if (table == null) return verse;
  const key = String(book1).padStart(2, '0') + '_' + chapter;
  for (const line of table.split(/\r?\n/)) {
    const parts = line.trim().split(/\s+/);
    if (parts.length < 2 || parts[0] !== key) continue;
    for (const t of parts.slice(1)) {
      const eq = t.indexOf('=');
      if (eq <= 0) continue;
      const m = /^(\d+)(?:-(\d+))?$/.exec(t.slice(0, eq));
      if (!m) continue; // 모르는 꼴의 칸은 건너뛴다
      const from = Number(m[1]), to = m[2] ? Number(m[2]) : from;
      if (verse < from || verse > to) continue;
      const value = t.slice(eq + 1);
      if (value === '-') return NONE;
      const v = /^\d+$/.test(value) ? Number(value) : NaN;
      return v >= 1 ? v : verse;
    }
    return verse;
  }
  return verse;
}

/**
 * first절의 주석이 덮는 마지막 절(같은 장). 절 표에서 값이 first인 칸 가운데 가장 뒤 절, 없으면 first.
 * 주석 팝업의 제목·절 탭을 "1:3-6"처럼 보이려고(앱 CommentaryText.rangeEnd, 7.8.5). 표가 없는 옛 파일은 first
 */
export function rangeEnd(table, book1, chapter, first) {
  if (table == null) return first;
  const key = String(book1).padStart(2, '0') + '_' + chapter;
  const want = String(first);
  let last = first;
  for (const line of table.split(/\r?\n/)) {
    const parts = line.trim().split(/\s+/);
    if (parts.length < 2 || parts[0] !== key) continue;
    for (const t of parts.slice(1)) {
      const eq = t.indexOf('=');
      if (eq <= 0 || t.slice(eq + 1) !== want) continue;
      const m = /^(\d+)(?:-(\d+))?$/.exec(t.slice(0, eq));
      if (!m) continue; // 모르는 꼴의 칸은 건너뛴다(target과 같음)
      const to = Number(m[2] ?? m[1]);
      if (to > last) last = to;
    }
    break; // 한 장은 한 줄
  }
  return last;
}

/** 장 개요 항목 이름: 그 장의 .lfb 항목 "calvin19_2.lfb" → "calvin19_2.lfi" */
export const chapterIntroEntry = (lfbEntry) => lfbEntry.replace(/\.lfb$/i, '.lfi');
/** 책 서문 항목 이름: "calvin01_1.lfb" → "calvin01.lfi" */
export const bookIntroEntry = (lfbEntry) => lfbEntry.slice(0, lfbEntry.lastIndexOf('_')) + '.lfi';

/** 문단을 잇는 글자(절 줄의 " ¶ "와 같게) */
const PARA = ' ¶ ';

/** .lfi의 글(한 줄 = 한 문단)을 절 줄과 같은 문단 꼴(" ¶ "로 이음)로. 비었으면 null */
export function introText(lfi) {
  if (lfi == null) return null;
  const lines = lfi.split(/\r?\n/).map((l) => l.trim()).filter(Boolean);
  return lines.length ? lines.join(PARA) : null;
}

// ---- 성경 참조 표 .lfr(sync-format 6d, 앱 CommentaryRefs) ----
// 주석마다 다른 참조 꼴(`Lu 2:14; 8:32`, `Romans 5:8` …)은 변환기가 미리 풀어 표에 적었다(JC B 방식). 웹은 글자를 해석하지 않는다

/** 그 장의 참조 표 "tsk43_3.lfb" → "tsk43_3.lfr"(절 줄과 장 개요) */
export const chapterRefsEntry = (lfbEntry) => lfbEntry.replace(/\.lfb$/i, '.lfr');
/** 책 서문의 참조 표 "tsk43_3.lfb" → "tsk43.lfr" */
export const bookRefsEntry = (lfbEntry) => lfbEntry.slice(0, lfbEntry.lastIndexOf('_')) + '.lfr';

/**
 * .lfr 글 → Map(자리 "16"·"c2"·"b1" → [{shown, target}]). 한 줄 = `<자리>\t<보이는 글자>\t<가리키는 곳>…`.
 * 없으면 빈 표, 꼴이 맞지 않는 칸은 건너뛴다
 */
export function parseRefs(lfr) {
  const out = new Map();
  if (lfr == null) return out;
  for (const line of lfr.split(/\r?\n/)) {
    const cells = line.split('\t');
    if (cells.length < 3 || !cells[0].trim()) continue;
    const links = [];
    for (let i = 1; i + 1 < cells.length; i += 2) {
      if (cells[i] && cells[i + 1].trim()) links.push({ shown: cells[i], target: cells[i + 1].trim() });
    }
    if (links.length) out.set(cells[0].trim(), links);
  }
  return out;
}

/**
 * 글 안에서 짝들의 보이는 글자를 차례로 찾는다(앞 짝을 찾은 곳 뒤에서부터. 같은 글자가 여러 번 나와도 어긋나지 않게).
 * 찾지 못한 짝은 건너뛴다. → [{start, end, target}]
 */
export function locate(text, links) {
  const out = [];
  if (text == null || !links) return out;
  let pos = 0;
  for (const l of links) {
    const i = text.indexOf(l.shown, pos);
    if (i < 0) continue;
    out.push({ start: i, end: i + l.shown.length, target: l.target });
    pos = i + l.shown.length;
  }
  return out;
}

/**
 * 장 개요·책 서문(.lfi)의 링크 자리. 자리는 kind('c'·'b') + 1부터 센 문단(빈 줄 뺀 줄) 번호이고,
 * 돌려주는 위치는 introText(lfi)가 만든 글(" ¶ "로 이은 글) 안의 위치다
 */
export function introSpans(lfi, rows, kind) {
  const out = [];
  if (lfi == null || !rows?.size) return out;
  let n = 0, offset = 0;
  for (const line of lfi.split(/\r?\n/)) {
    const t = line.trim();
    if (!t) continue;
    if (n > 0) offset += PARA.length;
    n++;
    for (const s of locate(t, rows.get(kind + n))) out.push({ start: offset + s.start, end: offset + s.end, target: s.target });
    offset += t.length;
  }
  return out;
}

const num = (s) => (/^\d+$/.test(s) ? Number(s) : NaN);

/** 가리키는 곳 하나 `43.3.16`, `47.5.19-21`, `1.1.1-2.3`, `19.23`, `19.23-24` → 곳(읽지 못하면 null). verse 0은 장 전체 */
function place(s) {
  const dash = s.indexOf('-');
  const a = (dash < 0 ? s : s.slice(0, dash)).split('.').map(num);
  if (a.length < 2 || a.length > 3 || a.some(Number.isNaN)) return null;
  const [book, chapter] = a;
  if (book < 1 || book > 66 || chapter < 1) return null;
  const verse = a.length === 3 ? a[2] : 0;
  if (a.length === 3 && verse < 1) return null;
  let chapterEnd = chapter, verseEnd = verse;
  if (dash >= 0) {
    const z = s.slice(dash + 1).split('.').map(num);
    if (z.some(Number.isNaN)) return null;
    if (verse === 0) { // 장 범위 19.23-24
      if (z.length !== 1) return null;
      chapterEnd = z[0];
    } else if (z.length === 1) { // 47.5.19-21
      verseEnd = z[0];
    } else if (z.length === 2) { // 1.1.1-2.3
      [chapterEnd, verseEnd] = z;
    } else {
      return null;
    }
    if (chapterEnd < chapter || (chapterEnd === chapter && verse > 0 && verseEnd < verse)) return null;
  }
  return { book, chapter, verse, chapterEnd, verseEnd };
}

/** 가리키는 곳 글(쉼표로 여럿) → 곳들 [{book(1~66), chapter, verse, chapterEnd, verseEnd}]. 읽지 못한 것은 뺀다 */
export function places(target) {
  if (target == null) return [];
  return target.split(',').map((x) => place(x.trim())).filter(Boolean);
}

/** chapter장 verse절이 곳 p 안에 드는지 */
export function placeContains(p, c, v) {
  if (c < p.chapter || c > p.chapterEnd) return false;
  if (p.verse === 0) return true;
  if (c === p.chapter && v < p.verse) return false;
  return c !== p.chapterEnd || v <= p.verseEnd;
}

/** 보이는 이름: `요 3:16`, `요 3:16-21`, `창 1:1-2:3`, `시 23`, `시 23-24` */
export function placeLabel(p, bookName) {
  let s = `${bookName} ${p.chapter}`;
  if (p.verse === 0) return p.chapterEnd !== p.chapter ? `${s}-${p.chapterEnd}` : s;
  s += `:${p.verse}`;
  if (p.chapterEnd !== p.chapter) return `${s}-${p.chapterEnd}:${p.verseEnd}`;
  return p.verseEnd !== p.verse ? `${s}-${p.verseEnd}` : s;
}

/**
 * 같은 장에서 verse 앞(step -1)이나 뒤(1)로 가장 가까운, 자기 주석이 있는 절. 없으면 0.
 * 주석 없는 절("-"·절 표의 "-")과 범위의 나머지 절(절 표가 다른 절을 가리킴)은 건너뛴다. 장은 넘기지 않는다.
 * texts: 절 번호(1부터) → 절 줄. 없는 절은 undefined
 */
export function neighbor(texts, table, book1, chapter, verse, step) {
  const last = texts.length - 1;
  for (let v = verse + step; v >= 1 && v <= last; v += step) {
    // 값싼 검사(그 절 줄이 "-"인가)를 먼저: target은 절 표를 훑어 비싸다(앱 7.8.8, 신약 전용 주석에서 ◀가 멈췄다)
    if (!isNone(texts[v]) && target(table, book1, chapter, v) === v) return v;
  }
  return 0;
}

// ---- 설정 > 주석(앱 CommentaryChoice) ----
// 차례: 사용자가 정한 순서, 순서에 없는 것(새로 받은 것)은 받은 차례 그대로 뒤에. 팝업은 맨 위 주석부터 연다.
// 켜기: 받은 주석은 기본으로 켠다. 사용자가 끈 것은 계속 꺼 둔다(저장할 때 본 코드 seen에 없는 것만 새것으로 켠다).
// 코드는 대소문자를 가리지 않는다(저장은 소문자)

export const key = (code) => code.toLowerCase();
const has = (list, code) => list.some((x) => key(x) === key(code));

/** installed를 order(저장된 코드 차례) 차례로. order에 없는 것은 원래 차례대로 뒤에 */
export function ordered(installed, order = []) {
  const out = [];
  for (const o of order) for (const c of installed) if (key(c) === key(o) && !has(out, c)) out.push(c);
  for (const c of installed) if (!has(out, c)) out.push(c);
  return out;
}

/**
 * 켠 주석(installed 차례 그대로). saved는 저장된 켠 코드(null이면 설정한 적 없음 → 모두 켬),
 * seen은 저장할 때 설치돼 있던 코드(null이면 새것 없음으로 본다).
 * 켠 것이 모두 지워졌으면(saved가 비지 않았는데 하나도 없음) 맨 위 하나를 켠다. 사용자가 모두 끈 것(빈 목록)은 그대로
 */
export function enabled(installed, saved, seen) {
  if (!installed.length) return [];
  if (saved == null) return [...installed];
  const out = installed.filter((c) => has(saved, c) || (seen != null && !has(seen, c)));
  if (!out.length && saved.length) out.push(installed[0]);
  return out;
}

/** 새로 받아 켠 코드가 있는지(저장해 두어야 사용자가 끈 뒤에도 다시 켜지지 않는다) */
export function hasNew(installed, saved, seen) {
  if (saved == null || seen == null) return false;
  return installed.some((c) => !has(seen, c));
}

// ---- 주석 파일 하나 읽기 ----
const CHAPTER_ENTRY = /(\d\d)_(\d+)\.lfb$/i;

/**
 * 주석 lfa 하나. zip은 BlobZip처럼 entries와 text(name)를 가진 것(전체를 메모리에 올리지 않고 필요한 항목만 읽는다).
 * 장 파일은 역본처럼 이름 끝 "<책>_<장>.lfb"로 찾고(접두어 대소문자가 코드와 다를 수 있다), .lfi는 그 이름에서 만든다(앱과 같다)
 */
export class CommentaryFile {
  constructor(zip) {
    this.zip = zip;
    this.chapters = new Map();
    for (const e of zip.entries) {
      const m = CHAPTER_ENTRY.exec(e.name);
      if (m) this.chapters.set(m[1] + '_' + Number(m[2]), e.name);
    }
    this.tablePromise = null;
    this.last = null; // 마지막으로 읽은 장 { key, texts }
  }

  lfbName(book0, chapter) {
    return this.chapters.get(bookKeyOf(book0) + '_' + chapter) || null;
  }

  /** 절 표(없으면 null). 파일마다 한 번 */
  table() {
    this.tablePromise ||= this.zip.text('commentary').catch(() => null);
    return this.tablePromise;
  }

  /** 그 장의 절 줄들: 절 번호(1부터) → 글. 빠진 절·장이 없으면 null(앞자리 0은 비움) */
  async verses(book0, chapter) {
    const key = book0 + ':' + chapter;
    if (this.last?.key === key) return this.last.texts;
    const name = this.lfbName(book0, chapter);
    const text = name ? await this.zip.text(name) : null;
    let rows = [];
    if (text != null) {
      try {
        rows = readChapter(text, book0, chapter, '');
      } catch (e) {
        rows = e.partial || []; // 깨진 줄이 있어도 앞부분은 쓴다
      }
    }
    const texts = [null];
    for (const r of rows) texts[r.verse] = r.missing ? null : r.text;
    this.last = { key, texts };
    return texts;
  }

  /**
   * 장 끝 ◀ ▶(앱 7.8.7 CommentaryPopup.findAcross): 다음(step 1)·이전(-1) 주석이 있는 장의 {book0, chapter, verse}.
   * 다음이면 그 장 첫 주석 절, 이전이면 마지막 주석 절. 책도 넘어 찾고, 없으면 null. 이 주석에 없는 장은 파일을 읽지 않고
   * 넘긴다(카테나처럼 복음서만 다루는 주석이 있다)
   */
  async across(book0, chapter, step) {
    const table = await this.table();
    return findAcross(book0, chapter, step, async (b, c) => {
      if (!this.lfbName(b, c)) return 0;
      const texts = await this.verses(b, c);
      return neighbor(texts, table, b + 1, c, step > 0 ? 0 : texts.length, step);
    });
  }

  /** 이 주석에 그 절의 주석이 있는지(범위의 가리킴 "(See vv. 1-6)"도 있음으로 본다) */
  async hasNote(book0, chapter, verse) {
    return !isNone((await this.verses(book0, chapter))[verse]);
  }

  /**
   * 팝업에 쓸 글들(앱 CommentaryPopup.load): 절 줄, 절 표의 값(target), 범위 끝 절(last: 이 절이 범위 주석의
   * 첫 절이면 rangeEnd, 범위의 다른 절이면 그 절), 장 개요·책 서문(없으면 null),
   * 같은 장에서 앞·뒤로 자기 주석이 있는 절(prev·next, 없으면 0), 성경 참조 링크 자리(verseRefs·chapterRefs·bookRefs,
   * 위치는 각각 verse·chapter·book 글 기준).
   * headwords(verseText, lfqText)를 주면 절 줄의 표제어를 그것이 돌려준 글로 바꾼다(.lfq, 앱 7.8.9). 참조 링크 자리는
   * 바뀐 글에서 찾아야 하므로 먼저 한다
   */
  async load(book0, chapter, verse, headwords) {
    const texts = await this.verses(book0, chapter);
    const table = await this.table();
    const lfb = this.lfbName(book0, chapter);
    const read = (n) => (n ? this.zip.text(n).catch(() => null) : null);
    const [chapterLfi, bookLfi, chapterLfr, bookLfr, lfq] = await Promise.all([
      read(lfb && chapterIntroEntry(lfb)), read(lfb && bookIntroEntry(lfb)),
      read(lfb && chapterRefsEntry(lfb)), read(lfb && bookRefsEntry(lfb)),
      read(headwords && lfb && lfb.replace(/\.lfb$/i, '.lfq')),
    ]);
    const rows = parseRefs(chapterLfr);
    let verseText = texts[verse] ?? null;
    if (lfq != null && verseText != null) verseText = await headwords(verseText, lfq).catch(() => verseText);
    const tgt = target(table, book0 + 1, chapter, verse);
    return {
      verse: verseText,
      verseRefs: locate(verseText, rows.get(String(verse))),
      chapterRefs: introSpans(chapterLfi, rows, 'c'),
      bookRefs: introSpans(bookLfi, parseRefs(bookLfr), 'b'),
      target: tgt,
      // 범위의 다른 절(본문이 "(See vv. 3-6)" 가리킴)은 그 절 번호만 보인다(앱과 같다)
      last: tgt === verse ? rangeEnd(table, book0 + 1, chapter, verse) : verse,
      chapter: introText(chapterLfi),
      book: introText(bookLfi),
      chapterLfi,
      bookLfi,
      lfb,
      prev: neighbor(texts, table, book0 + 1, chapter, verse, -1),
      next: neighbor(texts, table, book0 + 1, chapter, verse, 1),
    };
  }
}
