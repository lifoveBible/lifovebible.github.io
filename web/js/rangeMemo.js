// 여러 절 메모(앱 range_memo, DB 15·16) 계산. DOM·IndexedDB 없이(테스트하려고). 앱 RangeMemo.java를 옮겼다.
// 설계는 앱 저장소 docs/multi-verse-memo.md. 행 모양은 앱 표 칸 그대로(키 uid, 같은 범위에 여러 개를 둘 수 있다):
//   { uid, memo_book(연동할 메모책), book_id(0~65), chapter_no, verse_no, chapter_to, verse_to, title, memo_date('YYYY-MM-DD'),
//     memo_time('HH:MM' 또는 ''), memo, link_verses(0|1), range_book(아직 안 씀, 읽은 값 그대로), created_at, updated_at,
//     deleted, vv }
// 여러 절 메모는 메모책에 속하지 않는다(지금 메모책과 상관없이 늘 보이고, 메모책을 지워도 남는다. JC 2026-12-27)

import { stampVv } from './mergeRules.js';

export const DEFAULT_MEMO_BOOK = 'default';

/** 장·절 한 자리를 비교하기 쉬운 수로(절은 200을 넘지 않는다. 앱 pos) */
export const rangePos = (chapter, verse) => chapter * 1000 + verse;
export const startPos = (r) => rangePos(r.chapter_no, r.verse_no);
export const endPos = (r) => rangePos(r.chapter_to, r.verse_to);

/** 이 범위가 그 절을 포함하는가 */
export function covers(r, chapter, verse) {
  const p = rangePos(chapter, verse);
  return startPos(r) <= p && p <= endPos(r);
}

export const startsAt = (r, chapter, verse) => r.chapter_no === chapter && r.verse_no === verse;

/** 시작이 끝보다 뒤면 바꾼 범위 칸(메모 창에서 장절을 고칠 때) */
export function normalizeRange(r) {
  if (startPos(r) <= endPos(r)) return { ...r };
  return { ...r, chapter_no: r.chapter_to, verse_no: r.verse_to, chapter_to: r.chapter_no, verse_to: r.verse_no };
}

/** "3:16–21", 장을 넘으면 "3:16–4:3", 한 절이면 "3:16"(앞의 책 이름은 화면이 붙임) */
export function rangeLabel(r) {
  if (r.chapter_no === r.chapter_to && r.verse_no === r.verse_to) return `${r.chapter_no}:${r.verse_no}`;
  if (r.chapter_no === r.chapter_to) return `${r.chapter_no}:${r.verse_no}–${r.verse_to}`;
  return `${r.chapter_no}:${r.verse_no}–${r.chapter_to}:${r.verse_to}`;
}

/** "2026-12-27" → [2026, 12, 27], 꼴이 틀리면 null */
export function ymd(date) {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(date ?? '');
  if (!m) return null;
  const y = +m[1], mo = +m[2], d = +m[3];
  if (mo < 1 || mo > 12 || d < 1 || d > 31) return null;
  return [y, mo, d];
}

/** 요일: 0 일요일 … 6 토요일. 꼴이 틀리면 -1(앱과 같은 사카모토 방법: 시간대와 상관없이 글자 날짜 그대로) */
export function weekdayOf(date) {
  const d = ymd(date);
  if (!d) return -1;
  let [y, m, day] = d;
  const t = [0, 3, 2, 5, 0, 3, 5, 1, 4, 6, 2, 4];
  if (m < 3) y--;
  return (y + Math.floor(y / 4) - Math.floor(y / 100) + Math.floor(y / 400) + t[m - 1] + day) % 7;
}

export function hourOf(time) {
  const m = /^(\d{1,2}):\d{2}$/.exec(time ?? '');
  if (!m) return -1;
  const h = +m[1];
  return h >= 0 && h < 24 ? h : -1;
}

/** 때: 0 새벽(0–6시) 1 오전(6–12) 2 오후(12–18) 3 저녁(18–24). 시간이 없거나 꼴이 틀리면 -1 */
export function periodOf(time) {
  const h = hourOf(time);
  if (h < 0) return -1;
  return h < 6 ? 0 : h < 12 ? 1 : h < 18 ? 2 : 3;
}

/**
 * 날짜 글(요일 포함). fmt: { date(y, m, d, 요일 이름), weekdays[7](일요일부터) }. 날짜가 틀리면 받은 글 그대로
 */
export function dateLabel(date, fmt) {
  const d = ymd(date);
  return d ? fmt.date(d[0], d[1], d[2], fmt.weekdays[weekdayOf(date)]) : (date ?? '');
}

/** 창 제목 줄의 짧은 날짜(앱 shortDateLabel): 올해(year)면 연도 없이 fmt.dateShort(월, 일, 요일), 다른 해면 dateLabel */
export function shortDateLabel(date, fmt, year) {
  const d = ymd(date);
  if (!d || d[0] !== year || !fmt.dateShort) return dateLabel(date, fmt);
  return fmt.dateShort(d[1], d[2], fmt.weekdays[weekdayOf(date)]);
}

/**
 * 제목이 비었을 때 보일 제목(앱 autoTitle): "2026.12.27(주일) 오전 요 3:16–21". 날짜가 틀리면 날짜를, 시간이 없으면 때를 뺀다.
 * fmt: { date, weekdays, periods[4] }
 */
export function autoTitle(r, fmt, bookName) {
  const parts = [];
  if (ymd(r.memo_date)) parts.push(dateLabel(r.memo_date, fmt));
  const p = periodOf(r.memo_time);
  if (p >= 0) parts.push(fmt.periods[p]);
  if (bookName) parts.push(bookName);
  parts.push(rangeLabel(r));
  return parts.join(' ');
}

/** 화면에 보일 제목: 적은 제목, 비었으면 자동 제목 */
export function shownTitle(r, fmt, bookName) {
  const t = (r.title ?? '').trim();
  return t || autoTitle(r, fmt, bookName);
}

const pad2 = (n) => String(n).padStart(2, '0');

/** 그 시각(밀리초)의 이 기기 현지 날짜·시각 글 { date: 'YYYY-MM-DD', time: 'HH:MM' } (앱 newMemo·setWhen) */
export function localWhen(millis) {
  const d = new Date(millis);
  return {
    date: `${d.getFullYear()}-${pad2(d.getMonth() + 1)}-${pad2(d.getDate())}`,
    time: `${pad2(d.getHours())}:${pad2(d.getMinutes())}`,
  };
}

/** 새 여러 절 메모(아직 저장하지 않은 것, uid 없음). 날짜·시간은 지금(JC 2026-12-27) */
export function newRange(memoBook, book, chapter, verse, chapterTo, verseTo, now = Date.now()) {
  const w = localWhen(now);
  return normalizeRange({
    uid: null, memo_book: memoBook || DEFAULT_MEMO_BOOK, book_id: book, chapter_no: chapter, verse_no: verse,
    chapter_to: chapterTo, verse_to: verseTo, title: '', memo_date: w.date, memo_time: w.time, memo: '', link_verses: 0,
    range_book: '', created_at: 0,
  });
}

/** 범위가 쓸 만한가(앱 valid): 장은 그 책의 장 수 안, 절은 1~200 */
export function validRange(r, chapters) {
  const ok = (n, max) => Number.isInteger(n) && n >= 1 && n <= max;
  return ok(r.chapter_no, chapters) && ok(r.chapter_to, chapters) && ok(r.verse_no, 200) && ok(r.verse_to, 200);
}

/** 사용자가 고칠 수 있는 칸(메모 창이 넘기는 것) */
const EDIT_COLS = ['memo_book', 'book_id', 'chapter_no', 'verse_no', 'chapter_to', 'verse_to', 'title', 'memo_date', 'memo_time',
  'memo', 'link_verses'];

/**
 * 저장할 행(앱 createRangeMemo·updateRangeMemo). prev가 살아 있으면 고친 칸·시각·vv만 바꾸고(앱에서 온 모르는 칸과
 * range_book은 그대로), 없으면 새 행. vv: 새 것은 { 이 기기: 지금 }, 고칠 때는 이 기기 항목만 찍는다(my_memo와 같은 규칙)
 */
export function rangeRow(prev, fields, uid, now = Date.now(), device = null) {
  const edit = normalizeRange(Object.fromEntries(EDIT_COLS.map((c) => [c, fields[c]])));
  edit.title = (edit.title ?? '').trim();
  edit.memo = edit.memo ?? '';
  edit.memo_time = edit.memo_time ?? '';
  edit.memo_date = edit.memo_date ?? '';
  edit.link_verses = edit.link_verses ? 1 : 0;
  edit.memo_book = edit.memo_book || DEFAULT_MEMO_BOOK;
  if (prev) {
    const vv = device ? stampVv(prev.vv, prev.updated_at, device, now) : prev.vv ?? {};
    return { ...prev, ...edit, updated_at: now, vv };
  }
  return {
    uid, ...edit, range_book: fields.range_book ?? '', created_at: fields.created_at || now, updated_at: now, deleted: 0,
    vv: device ? { [device]: now } : {},
  };
}

/** 지우기(지운 표시만). 이미 지운 행이면 null */
export function deletedRangeRow(row, now = Date.now(), device = null) {
  if (!row || row.deleted) return null;
  return { ...row, deleted: 1, updated_at: now, vv: device ? stampVv(row.vv, row.updated_at, device, now) : row.vv ?? {} };
}

const alive = (rows) => (rows || []).filter((r) => r && !r.deleted && Number.isInteger(r.book_id)
  && Number.isInteger(r.chapter_no) && Number.isInteger(r.verse_no));

/** 같은 범위끼리는 날짜·시각이 최근인 것이 앞(앱 RM_ORDER: 시작 자리, 날짜↓, 시간↓, 만든 때↓) */
function byStart(a, b) {
  return startPos(a) - startPos(b) || cmpDesc(a.memo_date, b.memo_date) || cmpDesc(a.memo_time, b.memo_time)
    || (b.created_at || 0) - (a.created_at || 0);
}
function cmpDesc(a, b) {
  const x = a ?? '', y = b ?? '';
  return x < y ? 1 : x > y ? -1 : 0;
}

/** 그 책·장에 걸친 여러 절 메모(장을 넘는 범위 포함, 지운 것 뺌). 시작 자리 차례 */
export function rangesInChapter(rows, book, chapter) {
  return alive(rows).filter((r) => r.book_id === book && r.chapter_no <= chapter && r.chapter_to >= chapter).sort(byStart);
}

/** 그 절을 포함하는 것(list는 rangesInChapter 결과처럼 같은 책의 것) */
export const rangesCovering = (list, chapter, verse) => list.filter((r) => covers(r, chapter, verse));
/** 그 절에서 시작하는 것(상자를 붙일 것) */
export const rangesStartingAt = (list, chapter, verse) => list.filter((r) => startsAt(r, chapter, verse));

/**
 * 나의메모목록 '여러 절 메모': 'recent'면 날짜·시각이 최근인 것이 위, 'edited'면 고친 시각이 늦은 것이 위(2026-12-31),
 * 아니면 성경 차례(앱 fetchAllRangeMemos)
 */
export function rangeList(rows, order = 'book') {
  const list = alive(rows);
  if (order === 'edited') return list.sort((a, b) => (b.updated_at || 0) - (a.updated_at || 0) || (b.created_at || 0) - (a.created_at || 0));
  if (order === 'recent') {
    return list.sort((a, b) => cmpDesc(a.memo_date, b.memo_date) || cmpDesc(a.memo_time, b.memo_time)
      || (b.created_at || 0) - (a.created_at || 0));
  }
  return list.sort((a, b) => a.book_id - b.book_id || byStart(a, b));
}

/**
 * 연동한 여러 절 메모가 보일 절 메모들(앱 loadRangeMemos): 범위 안, 연동할 메모책(없거나 지워졌으면 기본 메모책)의
 * 살아 있는 한 절 메모를 장·절 차례로 [{chapter, verse, text}]. memoRows는 그 책의 메모 행들(지운 것 포함)
 * @param aliveBooks 살아 있는 메모책 uid 집합
 */
export function linkedNotes(r, memoRows, aliveBooks) {
  const book = linkBookOf(r, aliveBooks);
  return (memoRows || [])
    .filter((m) => !m.deleted && m.memo_book === book && m.book_id === r.book_id && typeof m.memo === 'string'
      && m.memo.trim() !== '' && covers(r, m.chapter_no, m.verse_no))
    .sort((a, b) => rangePos(a.chapter_no, a.verse_no) - rangePos(b.chapter_no, b.verse_no))
    .map((m) => ({ chapter: m.chapter_no, verse: m.verse_no, text: m.memo }));
}

/** 연동할 메모책: 그 메모책이 없거나 지워졌으면 기본 메모책 */
export const linkBookOf = (r, aliveBooks) => (r.memo_book && aliveBooks.has(r.memo_book) ? r.memo_book : DEFAULT_MEMO_BOOK);

// ---- 메모 모으기(복사) ----

/**
 * 복사해서 모을 글(앱 gatherText). 절 차례로 "[16절] 글"을 빈 줄 없이 이어 붙인다.
 * label(verse)은 절 이름, 장을 넘으면 labelCh(chapter, verse)
 * @param notes [{chapter, verse, text}]
 */
export function gatherText(notes, label, labelCh) {
  const sorted = [...notes].sort((a, b) => rangePos(a.chapter, a.verse) - rangePos(b.chapter, b.verse));
  const many = sorted.length > 0 && sorted[0].chapter !== sorted[sorted.length - 1].chapter;
  return sorted.filter((n) => n.text && n.text.trim())
    .map((n) => `${many ? labelCh(n.chapter, n.verse) : label(n.verse)} ${n.text.trim()}`).join('\n');
}

/** 이미 있는 글 아래에 모은 글을 빈 줄 하나 띄고 붙인다(앱 appendText) */
export function appendText(existing, gathered) {
  const a = existing ?? '';
  if (!gathered) return a;
  if (!a.trim()) return gathered;
  return a.replace(/\s+$/, '') + '\n\n' + gathered;
}

/** 범위를 그 장의 절 lo~hi까지 넓힌 칸(이어 붙일 때 모은 절이 범위 밖이면. 앱 extendTo) */
export function extendTo(r, chapter, lo, hi) {
  const out = { ...r };
  if (rangePos(chapter, lo) < startPos(r)) { out.chapter_no = chapter; out.verse_no = lo; }
  if (rangePos(chapter, hi) > endPos(r)) { out.chapter_to = chapter; out.verse_to = hi; }
  return out;
}

/** 모은 여러 절 메모의 처음 날짜: 원래 메모 가운데 가장 먼저 고친 때(밀리초, 없으면 0. 앱 earliest) */
export function earliest(notes) {
  let best = 0;
  for (const n of notes) if (n.updated_at > 0 && (best === 0 || n.updated_at < best)) best = n.updated_at;
  return best;
}

/** 고른 절(KJV) 가운데 lo~hi 사이에 빠진 절이 있는가(띄엄띄엄 고름. 앱 selectedKjvGaps) */
export function hasGaps(verses) {
  const vs = [...new Set(verses)].sort((a, b) => a - b);
  return vs.length > 1 && vs[vs.length - 1] - vs[0] + 1 !== vs.length;
}

/** 메모 검색 줄에 보일 글: 줄바꿈은 공백으로, 첫 검색어 둘레만(잘랐으면 앞뒤 …. 앱 SearchView.memoSnippet, 둘레 20자) */
export function memoSnippet(text, a, radius = 20) {
  const plain = String(text ?? '').replace(/\s+/g, ' ').trim();
  const q = (a || '').trim().toLowerCase();
  const at = Math.max(0, q ? plain.toLowerCase().indexOf(q) : 0);
  const start = Math.max(0, at - radius);
  const end = Math.min(plain.length, at + q.length + radius * 2);
  return (start > 0 ? '…' : '') + plain.slice(start, end).trim() + (end < plain.length ? '…' : '');
}
