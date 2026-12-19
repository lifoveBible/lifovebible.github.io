// 원문 분해 층 파일(.lla) 읽기. 형식은 앱 저장소 docs/lla-format.md가 기준이다(웹은 읽기만 한다).
// 앱의 LlaMeta·LlaLayer·LlaChapterView·LlaDict를 그대로 옮겼다. 화면과 무관해서 node --test로 확인한다.
//
// - 책·장 목록은 zip 항목 이름(`43_3.txt`)에서, 절은 각 장 파일의 줄에서 얻는다. KJV 장·절 표를 쓰지 않는다.
// - 단어 인덱스는 파일에 없고 절 줄의 공백 순서(0부터)다.
// - 남이 만든 파일일 수 있어 엄격히 본다(형식 문서 6절): zip slip, 허용하지 않는 항목, 풀린 크기 상한.

import { listZip, readEntry } from './zip.js';

/** 이 웹이 아는 형식 번호. 더 큰 파일은 새 앱으로 만든 것이다 */
export const FORMAT = 1;
export const MAX_UNPACKED = 64 * 1024 * 1024;

/** 형식이 어긋난 파일. newerFormat이면 앱(웹)을 업데이트하라고 안내할 수 있다 */
export class FormatError extends Error {
  constructor(message, newerFormat = false) {
    super(message);
    this.name = 'FormatError';
    this.newerFormat = newerFormat;
  }
}

const int = (v) => (Number.isInteger(v) ? v : 0);
const str = (v, d = '') => (typeof v === 'string' ? v : d);

function stringMap(o) {
  const m = {};
  if (o && typeof o === 'object') for (const [k, v] of Object.entries(o)) if (typeof v === 'string' && v) m[k] = v;
  return m;
}

/** layer.json 해석. 모르는 칸은 무시한다(형식 문서 4절) */
export function parseMeta(json) {
  let j;
  try {
    j = JSON.parse(json);
  } catch (e) {
    throw new FormatError('layer.json을 읽을 수 없다: ' + e.message);
  }
  if (!j || typeof j !== 'object' || Array.isArray(j)) throw new FormatError('layer.json이 객체가 아니다');
  const format = int(j.format);
  if (format < 1) throw new FormatError('layer.json: format이 없거나 잘못됐다');
  if (format > FORMAT) throw new FormatError('더 새로운 형식(' + format + ')이다', true);
  const need = (k) => {
    const v = str(j[k]);
    if (!v) throw new FormatError('layer.json: ' + k + '가 없다');
    return v;
  };
  const id = need('id');
  const books = [];
  if (Array.isArray(j.books)) {
    for (const b of j.books) {
      if (!b || typeof b !== 'object' || b.n === undefined) throw new FormatError('layer.json: books 항목이 잘못됐다');
      // code: USFM 책 코드(형식 문서 4절, 2026-12-14). 다른 파일의 같은 책을 번호가 아니라 이 코드로 알아본다
      books.push({ n: int(b.n), names: stringMap(b.names), code: str(b.code).toUpperCase() });
    }
  }
  return {
    format,
    id,
    type: need('type'),
    name: str(j.name, id),
    names: stringMap(j.names),
    // kind·kindNames: 본문 층의 종류와 그 이름(형식 문서 4절). '함께 읽을 성경' 목록 아래 각주에만 쓴다(verOrder.footKinds)
    kind: str(j.kind),
    kindNames: stringMap(j.kindNames),
    lang: str(j.lang, 'und'),
    dir: j.dir === 'rtl' ? 'rtl' : 'ltr',
    rev: int(j.rev),
    scope: str(j.scope),
    books,
    words: int(j.words),
    versification: str(j.versification),
    license: str(j.license),
    attribution: str(j.attribution),
    source: str(j.source),
    created: str(j.created),
    notes: str(j.notes),
    base: str(j.base),
    baseRev: int(j.baseRev),
    keys: str(j.keys),
    columns: Array.isArray(j.columns) ? j.columns.map((c) => str(c)) : [],
    entries: int(j.entries),
  };
}

export const isText = (m) => m.type === 'text';
export const isDict = (m) => m.type === 'dict';
/** 절 단위 번역문 층(형식 5e). 형식에 정의만 있고 앱(7.8.9)도 웹도 쓰지 않는다. 낱말 층으로 잘못 읽지 않게 종류만 알아본다 */
export const isVersion = (m) => m.type === 'version';
/** strongs·morph·pron·gloss처럼 본문의 단어마다 값이 하나씩 붙는 층 */
export const isWordLayer = (m) => !isText(m) && !isDict(m) && !isVersion(m);

/** 개신교 66권의 USFM(Paratext) 책 코드. 책 번호 1~66과 같은 차례(앱 LlaMeta.USFM_66). 66권은 code가 없어도 번호로 안다 */
export const USFM_66 = [
  'GEN', 'EXO', 'LEV', 'NUM', 'DEU', 'JOS', 'JDG', 'RUT', '1SA', '2SA', '1KI', '2KI', '1CH', '2CH', 'EZR',
  'NEH', 'EST', 'JOB', 'PSA', 'PRO', 'ECC', 'SNG', 'ISA', 'JER', 'LAM', 'EZK', 'DAN', 'HOS', 'JOL', 'AMO',
  'OBA', 'JON', 'MIC', 'NAM', 'HAB', 'ZEP', 'HAG', 'ZEC', 'MAL',
  'MAT', 'MRK', 'LUK', 'JHN', 'ACT', 'ROM', '1CO', '2CO', 'GAL', 'EPH', 'PHP', 'COL', '1TH', '2TH', '1TI',
  '2TI', 'TIT', 'PHM', 'HEB', 'JAS', '1PE', '2PE', '1JN', '2JN', '3JN', 'JUD', 'REV'];

/** books 항목의 USFM 코드: 적힌 code, 없으면 66권은 USFM_66, 그 밖은 null */
export function bookKey(b) {
  if (b.code) return b.code.toUpperCase();
  return b.n >= 1 && b.n <= 66 ? USFM_66[b.n - 1] : null;
}

/** meta의 책 n 항목. books가 없는 옛 층은 66권을 번호로 만든다. 없으면 null */
export function bookOf(meta, n) {
  const b = meta.books.find((x) => x.n === n);
  if (b) return b;
  return !meta.books.length && n >= 1 && n <= 66 ? { n, names: {}, code: '' } : null;
}

/**
 * 두 파일의 책이 같은 책인가. 둘 다 코드가 있으면(66권은 번호로 앎) 코드로, 한쪽이라도 코드가 없는 66권 밖 책이면
 * 번호로 본다(앱 LlaMeta.sameBook: 코드를 넣기 전에 받은 외경 파일과 새 파일이 섞여도 짝을 찾게)
 */
export function sameBook(a, b) {
  if (!a || !b) return false;
  const ka = bookKey(a), kb = bookKey(b);
  if (ka && kb) return ka === kb;
  return a.n === b.n && a.n > 66;
}

/** meta의 책 n과 같은 책이 other에 있으면 other 쪽 번호, 없으면 -1(앱 LlaMeta.bookIn) */
export function bookIn(meta, other, n) {
  const a = bookOf(meta, n);
  if (!a) return -1;
  for (const b of other.books) if (sameBook(a, b)) return b.n;
  if (!other.books.length && sameBook(a, bookOf(other, n))) return n;
  return -1;
}

/**
 * 앱 언어(BCP 47)에 맞는 값을 맵에서 고른다: 정확히 → 앞 두세 글자 → en. 없으면 null
 * @param {Record<string,string>} map
 * @param {string} tag
 */
export function pick(map, tag) {
  const keys = Object.keys(map);
  if (!keys.length) return null;
  if (tag) {
    const t = tag.replace('_', '-');
    for (const want of [t, t.split('-')[0]]) {
      const k = keys.find((x) => x.toLowerCase() === want.toLowerCase());
      if (k) return map[k];
    }
  }
  const en = keys.find((x) => x.toLowerCase() === 'en');
  return en ? map[en] : null;
}

/** 앱 언어에 맞는 층 이름. names에 없으면 name */
export function displayName(meta, tag) {
  return pick(meta.names, tag) ?? meta.name;
}

/** 책 n의 이름. 이 층이 이름을 주지 않으면 null(66권은 앱이 자기 이름을 쓴다) */
export function bookName(meta, n, tag) {
  const b = meta.books.find((x) => x.n === n);
  return b ? pick(b.names, tag) : null;
}

/** 단어 위에 붙는 층 layer를 본문 층 text에 얹을 수 있는가: 본문의 id와 판 번호가 같아야 한다(형식 문서 4절) */
export function attachable(text, layer) {
  return isText(text) && isWordLayer(layer) && layer.base === text.id && layer.baseRev === text.rev;
}

const CHAPTER_ENTRY = /^(\d\d)_(\d{1,4})\.txt$/;
const VERSE_MAP_ENTRY = 'kjvmap.txt';
const decode = (bytes) => new TextDecoder('utf-8').decode(bytes);

/** 항목 하나의 이름·크기 검사. total.n에 풀린 크기를 더해 간다 */
function checkEntry(e, total) {
  const name = e.name;
  if (!name || name.endsWith('/') || name.includes('/') || name.includes('\\') || name.startsWith('.')) {
    throw new FormatError('허용되지 않는 항목 이름: ' + name);
  }
  total.n += e.size;
  if (total.n > MAX_UNPACKED) throw new FormatError('풀린 크기가 너무 크다');
}

/**
 * 장 파일의 줄들을 절로 바꾼다. 절 번호는 1부터 하나씩 늘어야 한다(형식 문서 5절)
 * @returns {{number: number, values: string[]}[]}
 */
export function parseChapter(name, text) {
  const lines = text.split(/\r?\n/);
  if (lines.length && lines[lines.length - 1] === '') lines.pop(); // 끝 줄바꿈 뒤의 빈 조각
  const verses = [];
  for (const line of lines) {
    const tab = line.indexOf('\t');
    const brief = line.length <= 40 ? line : line.slice(0, 40) + '…';
    if (tab < 1) throw new FormatError(name + ': 줄 모양이 틀렸다: ' + brief);
    const head = line.slice(0, tab);
    if (!/^\d+$/.test(head)) throw new FormatError(name + ': 절 번호가 숫자가 아니다: ' + brief);
    const number = Number(head);
    if (number !== verses.length + 1) throw new FormatError(name + ': 절 번호가 1부터 이어지지 않는다(' + number + ')');
    const rest = line.slice(tab + 1);
    verses.push({ number, values: rest === '' ? [] : rest.split(' ') });
  }
  return verses;
}

/** 열어 둔 본문 층 또는 단어 위에 붙는 층 하나 */
export class LlaLayer {
  /**
   * @param {ArrayBuffer} buf .lla(zip) 전체
   * @throws {FormatError}
   */
  constructor(buf) {
    let entries;
    try {
      entries = listZip(buf);
    } catch (e) {
      throw new FormatError('zip을 읽을 수 없다: ' + e.message);
    }
    this.buf = buf;
    this.entries = new Map(); // 이름 → zip 항목
    this.chapterMap = new Map(); // 책 → 장 번호들
    this.hasVerseMap = false;
    this.metaEntry = null;
    const total = { n: 0 };
    for (const e of entries) {
      checkEntry(e, total);
      this.entries.set(e.name, e);
      if (e.name === 'layer.json') continue;
      if (e.name === VERSE_MAP_ENTRY) {
        this.hasVerseMap = true;
        continue;
      }
      const m = CHAPTER_ENTRY.exec(e.name);
      if (!m || Number(m[2]) < 1 || Number(m[1]) < 1) throw new FormatError('허용되지 않는 항목: ' + e.name);
      const book = Number(m[1]);
      if (!this.chapterMap.has(book)) this.chapterMap.set(book, new Set());
      this.chapterMap.get(book).add(Number(m[2]));
    }
    if (!this.entries.has('layer.json')) throw new FormatError('layer.json이 없다');
    this.cache = new Map(); // "책_장" → 읽은 절들
  }

  /** layer.json을 읽어 meta를 채운다(생성자는 동기라 따로). 층을 쓰기 전에 한 번 부른다 */
  async load() {
    this.meta = parseMeta(decode(await readEntry(this.buf, this.entries.get('layer.json'))));
    if (isDict(this.meta)) throw new FormatError('사전 층이다(openDict로 연다)');
    if (this.hasVerseMap && !isText(this.meta)) throw new FormatError('대응표는 본문 층에만 둔다');
    return this;
  }

  /**
   * 이 층이 가진 책 번호들. 차례는 layer.json books의 차례(그 본문의 책 차례, lla-format 4절, 앱 8.0.0 LlaLayer.books):
   * 가톨릭 성경(DRC)처럼 토빗기·유딧기가 느헤미야 다음에 오는 본문을 위해. 예전에는 번호 차례라 토빗기(67)가 요한계시록
   * 뒤에 나왔다. 책 고르기·다음/이전 장이 이 차례를 따른다
   */
  books() {
    return orderBooks(this.chapterMap.keys(), (this.meta?.books || []).map((b) => b.n));
  }

  /** 책의 장 번호들(오름차순). 책이 없으면 빈 목록 */
  chapters(book) {
    return [...(this.chapterMap.get(book) || [])].sort((a, b) => a - b);
  }

  hasChapter(book, chapter) {
    return !!this.chapterMap.get(book)?.has(chapter);
  }

  /** 한 장의 절들. 이 층에 그 장이 없으면 null */
  async readChapter(book, chapter) {
    if (!this.hasChapter(book, chapter)) return null;
    const name = String(book).padStart(2, '0') + '_' + chapter + '.txt';
    if (this.cache.has(name)) return this.cache.get(name);
    const verses = parseChapter(name, decode(await readEntry(this.buf, this.entries.get(name))));
    if (this.cache.size > 8) this.cache.delete(this.cache.keys().next().value); // 장 몇 개만 둔다
    this.cache.set(name, verses);
    return verses;
  }

  /** KJV 절 대응표 줄들. 없으면 null(모든 절이 같은 번호) */
  async verseMapText() {
    if (!this.hasVerseMap) return null;
    return decode(await readEntry(this.buf, this.entries.get(VERSE_MAP_ENTRY)));
  }
}

/** have(가진 책)를 order(데이터의 책 차례)대로, order에 없는 책은 그 뒤에 번호 차례로(앱 LlaLayer.orderBooks) */
export function orderBooks(have, order) {
  const set = new Set(have);
  const out = [...new Set(order.filter((n) => set.has(n)))];
  const seen = new Set(out);
  for (const n of [...set].sort((a, b) => a - b)) if (!seen.has(n)) out.push(n);
  return out;
}

/**
 * 파일이 아닌 본문 층(앱 LlaLayer.virtual, 2026-12-14): 원문분해 화면의 '다른 역본 보기'로 일반 역본(lfa)을 원문분해 본문처럼
 * 읽는다. 낱말 칸이 없고 대응표도 없다(일반 역본은 KJV 절이라 같은 번호). LlaLayer와 같은 메서드를 갖는다
 * @param {object} meta parseMeta 결과(type text)
 * @param {number[]} chapterCounts 책 1부터의 장 수(66권이면 KJV 장 수)
 * @param {(book: number, chapter: number) => Promise<string[]>} readVerses 절 글들(첫째가 1절). 없는 장이면 null
 */
export function virtualLayer(meta, chapterCounts, readVerses) {
  const books = chapterCounts.map((_, i) => i + 1);
  return {
    meta,
    hasVerseMap: false,
    books: () => books,
    chapters: (book) => (book >= 1 && book <= chapterCounts.length ? Array.from({ length: chapterCounts[book - 1] }, (_, i) => i + 1) : []),
    hasChapter: (book, chapter) => book >= 1 && book <= chapterCounts.length && chapter >= 1 && chapter <= chapterCounts[book - 1],
    async readChapter(book, chapter) {
      if (!this.hasChapter(book, chapter)) return null;
      const texts = await readVerses(book, chapter);
      return texts ? texts.map((t, i) => ({ number: i + 1, values: words(t) })) : null;
    },
    verseMapText: async () => null,
  };
}

/** 일반 역본의 한 절 글 → 낱말들(연속 공백은 하나로, 빈 글은 낱말 없음. 앱 LlaLayer.words) */
export function words(text) {
  const t = (text || '').trim();
  return t ? t.split(/\s+/) : [];
}

/** .lla를 열어 meta까지 채운다 */
export async function openLayer(buf) {
  return new LlaLayer(buf).load();
}

/** 본문 층의 한 장을 읽고 layers를 단어마다 얹는다. 본문에 그 장이 없으면 null.
 *  층에 그 장이 없거나 얹을 수 없으면 그 층의 값은 모두 null(어긋난 층을 얹으면 엉뚱한 단어에 값이 붙으므로 보이지 않는 쪽이 안전하다)
 * @returns {Promise<{number: number, words: {text: string, values: (string|null)[]}[]}[]|null>}
 */
export async function combine(text, layers, book, chapter) {
  const base = await text.readChapter(book, chapter);
  if (!base) return null;
  const columns = [];
  for (const l of layers) columns.push(attachable(text.meta, l.meta) ? await l.readChapter(book, chapter) : null);
  return base.map((bv, v) => ({
    number: bv.number,
    words: bv.values.map((word, i) => ({
      text: word,
      values: layers.map((l, k) => {
        const s = valueAt(columns[k], v, bv, i);
        // gloss 값은 공백을 못 쓰므로 _가 공백이다(형식 문서 5b)
        return s != null && l.meta.type === 'gloss' ? s.replaceAll('_', ' ') : s;
      }),
    })),
  }));
}

function valueAt(column, v, bv, i) {
  if (!column || v >= column.length) return null;
  const cv = column[v];
  if (cv.number !== bv.number || cv.values.length !== bv.values.length) return null;
  return cv.values[i] === '-' ? null : cv.values[i];
}

// ---- 사전 층 ----

const KEY = /^(?:[GH]\d+|[HAG]:[A-Za-z0-9-]{1,16})$/; // 스트롱 번호(G1234) 또는 문법 코드 조각(H:Vqw3ms)
const NUMBER = /^[GH]\d+$/;

/** 열어 둔 사전 층. 스트롱 번호가 키이고 본문 판본과 무관하다(형식 문서 5c) */
export class LlaDict {
  constructor(meta, entries) {
    this.meta = meta;
    this.entries = entries;
  }

  get size() {
    return this.entries.size;
  }

  /** 키("G846")의 칸들. 없으면 undefined */
  get(key) {
    return this.entries.get(key);
  }

  /** 키의 한 칸(columns에 있는 이름). 키나 칸이 없으면 null */
  column(key, name) {
    const v = this.entries.get(key);
    const i = this.meta.columns.indexOf(name);
    return v && i >= 0 ? v[i] : null;
  }
}

/** dict.txt의 줄들을 키 → 칸들(키 제외)로. 칸 수가 맞지 않거나 키가 겹치면 FormatError */
export function parseDict(text, columnCount) {
  const map = new Map();
  const lines = text.split(/\r?\n/);
  if (lines.length && lines[lines.length - 1] === '') lines.pop();
  lines.forEach((line, i) => {
    const parts = line.split('\t');
    if (!KEY.test(parts[0])) throw new FormatError(`dict.txt ${i + 1}줄: 키 꼴이 아니다: ${parts[0]}`);
    if (parts.length - 1 !== columnCount) {
      throw new FormatError(`dict.txt ${i + 1}줄: 칸이 ${parts.length - 1}개(columns는 ${columnCount}개)`);
    }
    if (map.has(parts[0])) throw new FormatError(`dict.txt ${i + 1}줄: 키가 겹친다: ${parts[0]}`);
    map.set(parts[0], parts.slice(1));
  });
  return map;
}

export async function openDict(buf) {
  let entries;
  try {
    entries = listZip(buf);
  } catch (e) {
    throw new FormatError('zip을 읽을 수 없다: ' + e.message);
  }
  const total = { n: 0 };
  let metaEntry = null, dictEntry = null;
  for (const e of entries) {
    checkEntry(e, total);
    if (e.name === 'layer.json') metaEntry = e;
    else if (e.name === 'dict.txt') dictEntry = e;
    else throw new FormatError('허용되지 않는 항목: ' + e.name);
  }
  if (!metaEntry) throw new FormatError('layer.json이 없다');
  if (!dictEntry) throw new FormatError('dict.txt가 없다');
  const meta = parseMeta(decode(await readEntry(buf, metaEntry)));
  if (!isDict(meta)) throw new FormatError('사전 층이 아니다');
  if (!meta.columns.length) throw new FormatError('columns가 없다');
  return new LlaDict(meta, parseDict(decode(await readEntry(buf, dictEntry)), meta.columns.length));
}

/** 단어 층 값(`G1510`, `G1510+G846`, `-`)이나 어근 목록에서 스트롱 번호들을 뽑는다. 번호 꼴이 아닌 조각은 건너뛴다 */
export function numbers(value) {
  if (!value || value === '-') return [];
  return value.split(/[+\s]+/).filter((p) => NUMBER.test(p));
}

// ---- 사전 창에 보일 내용 (앱 LlaDictLookup) ----

const primary = (tag) => (tag ? tag.replace('_', '-').split('-')[0].toLowerCase() : '');

/** 언어별 사전의 계열: 이름 끝의 `_언어`를 뗀 것(strongsg_en → strongsg) */
function family(d) {
  const suffix = '_' + d.meta.lang;
  return d.meta.id.endsWith(suffix) ? d.meta.id.slice(0, -suffix.length) : d.meta.id;
}

/** 쓸 사전들: 공통(und) 전부 + 언어별은 계열마다 하나(앱 언어 → en → 첫 번째) */
export function chooseDicts(all, tag) {
  const out = all.filter((d) => d.meta.lang === 'und');
  const localized = all.filter((d) => d.meta.lang !== 'und');
  const want = primary(tag);
  const families = [...new Set(localized.map(family))];
  for (const f of families) {
    const mine = localized.filter((d) => family(d) === f);
    const d = mine.find((x) => primary(x.meta.lang) === want) || mine.find((x) => primary(x.meta.lang) === 'en') || mine[0];
    if (d) out.push(d);
  }
  return out;
}

const first = (key, dicts, column) => {
  for (const d of dicts) {
    const v = d.column(key, column);
    if (v) return v;
  }
  return '';
};

/** 번호 key의 내용. 칸마다 먼저 값이 있는 사전의 것을 쓴다. found는 어느 사전에든 그 번호가 있는지 */
export function dictCard(key, dicts) {
  return {
    key,
    found: dicts.some((d) => d.get(key) !== undefined),
    lemma: first(key, dicts, 'lemma'),
    translit: first(key, dicts, 'translit'),
    def: first(key, dicts, 'def'),
    kjv: first(key, dicts, 'kjv'),
    roots: numbers(first(key, dicts, 'roots')),
  };
}

/** 문법 층 값(`HC/Vqw3ms`, 단어가 둘이면 `+`)을 조각마다 풀이한 줄들로. 풀이가 없는 조각은 건너뛴다 */
export function morphLines(value, dicts) {
  const out = [];
  if (!value) return out;
  for (const part of value.split('+')) {
    if (part.length < 2) continue;
    const lang = part[0];
    for (const frag of part.slice(1).split('/')) {
      const def = first(lang + ':' + frag, dicts, 'def');
      if (def) out.push(def);
    }
  }
  return out;
}
