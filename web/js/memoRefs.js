// 메모 글 안의 성경 참조(`단 6:1`, `다니엘 6:1-3`, `창 1:1,3`, `롬 8:28; 12:1`, `1 John 4:8` …)를 찾는다(2027-01-01 JC:
// 메모에 적은 장절을 눌러 미리 보기). 앱 MemoRefs.java와 같은 규칙. 가리키는 곳은 주석 참조와 같은 꼴(`27.6.1`, `1.1.1-2.3`,
// 여럿은 쉼표, commentary.js places)이라 주석의 미리 보기 창을 같이 쓴다. 책 이름은 약어·전체 이름 모두, 가장 긴 것부터
// (`요일`이 `요`보다 먼저). 장만 적은 것(`시 23`)은 보통 글과 헷갈려 찾지 않는다. DOM을 쓰지 않는다
import { REF_NAMES } from './memoRefNames.js';

/** 사람들이 흔히 쓰지만 이름표에 없는 한국어 이름(앱 EXTRA와 같음) */
const EXTRA = [['요한일서', 62], ['요한이서', 63], ['요한삼서', 64], ['계시록', 66], ['아가서', 22], ['예레미야애가', 25], ['전도서', 21]];

const key = (s) => s.toLowerCase().replace(/\s+/g, ' ');

/** 이름 → 책 번호(1~66). 먼저 넣은 이름이 이긴다 */
export class RefTable {
  constructor() {
    this.names = new Map();
    this.maxLen = 0;
  }

  /** 이름표(책 번호 차례, 66권까지) */
  addAll(list) {
    if (!list) return this;
    for (let i = 0; i < list.length && i < 66; i++) this.add(list[i], i + 1);
    return this;
  }

  addExtras() {
    for (const [n, b] of EXTRA) this.add(n, b);
    return this;
  }

  /** 끝의 마침표는 빼고(`1 Tesal.`), 띄어 쓴 이름은 붙여 쓴 꼴도(`1 John` → `1john`) */
  add(name, book) {
    if (name == null || book < 1 || book > 66) return this;
    let k = key(String(name).trim());
    while (k.endsWith('.')) k = k.slice(0, -1).trim();
    this.#put(k, book);
    this.#put(k.replace(/\s+/g, ''), book);
    return this;
  }

  #put(k, book) {
    if (!k || this.names.has(k)) return;
    this.names.set(k, book);
    this.maxLen = Math.max(this.maxLen, k.length);
  }
}

const LANG_GROUP = { ko: 'ko', en: 'en', pt: 'pt', es: 'es', ja: 'ja', zh: 'zh', 'zh-CN': 'zh', fr: 'fr' };

/**
 * 웹의 이름표: 지금 보이는 책 이름(names) → 화면 언어 묶음 → 한국어 → 영어 → 나머지(언어마다 같은 약어가 다른 책일 때가
 * 있다: `Jn` 영어 요한복음·포르투갈어 요나. 앱 MemoStyle.refTable과 같은 차례)
 */
export function refTableFor(lang, names) {
  const t = new RefTable().addAll(names);
  const add = (g) => { for (const list of Object.values(REF_NAMES[g] || {})) t.addAll(list); };
  if (LANG_GROUP[lang]) add(LANG_GROUP[lang]);
  add('ko');
  t.addExtras();
  for (const g of Object.keys(REF_NAMES)) add(g);
  return t;
}

const WORD = /[\p{L}\p{Nd}]/u;
const START = /[\p{L}\p{Nd}\u2160-\u217F]/u; // 일본어 약어의 Ⅰ·Ⅱ·Ⅲ(Ⅰサム)
const CJK = /[\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}]/u;
const LETTER = /\p{L}/u;
const LOWER = /\p{Ll}/u;
const COLON = new Set([':', '：']);
const DASH = new Set(['-', '–', '~', '∼', '～']);

/** 글 안의 참조들 [{start, end, target}] */
export function findRefs(text, table) {
  const out = [];
  if (!text || !table || !table.names.size) return out;
  const n = text.length;
  let i = 0;
  while (i < n) {
    let end = -1, target = null;
    if (START.test(text[i])) {
      for (let len = Math.min(table.maxLen, n - i); len >= 1 && end < 0; len--) {
        const book = table.names.get(key(text.slice(i, i + len)));
        if (book == null || !startOk(text, i, len)) continue;
        const r = refsAfter(text, i + len, book);
        if (r) [end, target] = r;
      }
    }
    if (end > 0) {
      out.push({ start: i, end, target });
      i = end;
    } else {
      i++;
    }
  }
  return out;
}

/** 이름 앞은 글자·숫자가 아니어야(`했어요 3:16`), 한자·가나 이름은 예외(`参照创1:1`). 라틴 글자 이름이 소문자로 시작하면 낱말(`is 2:30`) */
function startOk(s, i, len) {
  if (i > 0 && WORD.test(s[i - 1]) && !CJK.test(s[i])) return false;
  for (let k = i; k < i + len; k++) {
    const c = s[k];
    if (!LETTER.test(c)) continue;
    return !(c.charCodeAt(0) < 0x250 && LOWER.test(c));
  }
  return true;
}

/** 책 이름 뒤의 `6:1`, `6:1-3`, `1:1-2:3`, 이어지는 `,3`·`, 2:4`·`; 12:1` → [끝, target]. 첫 장:절이 없으면 null */
function refsAfter(s, at, book) {
  let p = at;
  if (s[p] === '.') p++; // `Gen. 1:1`
  p = skipSpaces(s, p, 2);
  const first = chapterVerse(s, p);
  if (!first) return null;
  let chapter = first[0];
  p = first[2];
  const r = range(s, p, chapter, first[1]);
  const parts = [`${book}.${chapter}.${first[1]}${r[2] ? suffix(r, chapter) : ''}`];
  if (r[2]) { chapter = r[0]; p = r[2]; }
  while (p < s.length) {
    const c = s[p];
    const comma = c === ',' || c === '，';
    if (!comma && c !== ';' && c !== '；') break;
    const q = skipSpaces(s, p + 1, 2);
    const cv = chapterVerse(s, q);
    let ch, v, e;
    if (cv) {
      [ch, v, e] = cv;
    } else if (comma) { // `,3`: 같은 장의 절
      const num = number(s, q);
      if (!num || num[0] < 1) break;
      [ch, v, e] = [chapter, num[0], num[1]];
      if (COLON.has(s[e])) break;
    } else {
      break;
    }
    const rr = range(s, e, ch, v);
    parts.push(`${book}.${ch}.${v}${rr[2] ? suffix(rr, ch) : ''}`);
    chapter = rr[2] ? rr[0] : ch;
    p = rr[2] ? rr[2] : e;
  }
  return [p, parts.join(',')];
}

const suffix = (r, chapter) => (r[0] === chapter ? `-${r[1]}` : `-${r[0]}.${r[1]}`);

/** `-3`, `~3`, `-2:3` → [끝 장, 끝 절, 읽은 끝]. 없거나 거꾸로면 [.., .., 0] */
function range(s, p, chapter, verse) {
  const none = [chapter, verse, 0];
  if (!DASH.has(s[p])) return none;
  const cv = chapterVerse(s, p + 1);
  if (cv) {
    if (cv[0] < chapter || (cv[0] === chapter && cv[1] <= verse)) return none;
    return cv;
  }
  const num = number(s, p + 1);
  if (!num || num[0] <= verse || COLON.has(s[num[1]])) return none;
  return [chapter, num[0], num[1]];
}

/** `6:1` → [장, 절, 읽은 끝]. 장·절이 0이거나 없으면 null */
function chapterVerse(s, p) {
  const c = number(s, p);
  if (!c || !COLON.has(s[c[1]])) return null;
  const v = number(s, c[1] + 1);
  if (!v || c[0] < 1 || v[0] < 1) return null;
  return [c[0], v[0], v[1]];
}

/** 1~3자리 숫자 → [값, 읽은 끝]. 숫자가 더 이어지면 null */
function number(s, p) {
  let q = p;
  while (q < s.length && q - p < 4 && s[q] >= '0' && s[q] <= '9') q++;
  if (q === p || q - p > 3) return null;
  return [Number(s.slice(p, q)), q];
}

function skipSpaces(s, p, max) {
  let k = 0;
  while (p < s.length && k < max && (s[p] === ' ' || s[p] === '\u00A0')) { p++; k++; }
  return p;
}
