// 받기 창의 찾기·상태 고르기·업데이트 띠 계산(앱 DataDownload.matches·refresh, 2026-12-19 JC 요청).
// 화면과 무관해서 따로 두고 시험한다. 성경·주석 목록(app.js)과 원문분해 목록(interlinear.js)이 함께 쓴다.

/** 상태 고르기 값. 앱 STATE_ALL·STATE_INSTALLED·STATE_UPDATE·STATE_NEW와 같은 차례 */
export const DL_STATES = ['all', 'installed', 'update', 'new'];

/** 받기 탭 차례(앱 TAB_BIBLE·TAB_COMMENTARY·TAB_INTERLINEAR·TAB_OTHER) */
export const DL_TABS = ['bible', 'cmt', 'il', 'other'];

/** 찾기 글 다듬기: 앞뒤 빈칸을 빼고 소문자로(앱과 같다) */
export const normQuery = (q) => (q || '').trim().toLowerCase();

/**
 * 항목 하나가 상태 고르기에 맞는지. st는 항목 상태 'new'·'installed'·'update'.
 * '받은 것'은 업데이트가 있는 것도 넣는다(앱: STATE_INSTALLED는 S_NEW만 뺀다)
 */
export function matchesState(filter, st) {
  if (filter === 'installed') return st !== 'new';
  if (filter === 'update') return st === 'update';
  if (filter === 'new') return st === 'new';
  return true;
}

/**
 * 찾기 글이 항목에 맞는지: 이름·코드에 들어 있거나, 언어 이름(현지·영어·화면 언어·브라우저 이름)에 들어 있거나,
 * 언어 코드가 그것으로 시작한다(앱 langMatches). 언어는 성경·주석 탭에서만(원문분해 항목에는 lang을 넘기지 않는다)
 * @param {string} query normQuery를 거친 글. 비면 모두 맞음
 * @param {{name?: string, code?: string, lang?: string}} item
 * @param {(lang: string) => string} [langText] 그 언어의 이름들을 소문자로 이은 글
 */
export function matchesQuery(query, item, langText) {
  if (!query) return true;
  if ((item.name || '').toLowerCase().includes(query)) return true;
  if ((item.code || '').toLowerCase().includes(query)) return true;
  const lang = item.lang || '';
  if (!lang || !langText) return false;
  return langText(lang).includes(query) || lang.toLowerCase().startsWith(query);
}

/**
 * 업데이트 띠에 보일 묶음: 모든 탭을 합친 개수와 탭마다 개수, 성경·주석은 언어별 개수까지
 * (앱: '업데이트 7개' / '성경 3 (한국어 2 · English 1)'). 언어 차례는 화면 언어 먼저, 나머지는 이름 차례(앱 sortLanguages)
 * @param {{tab: string, lang?: string}[]} updates 업데이트가 있는 항목들
 * @param {string} uiLang 화면 언어
 * @param {(lang: string) => string} nameOf 언어 이름(차례를 정할 때)
 * @returns {{total: number, tabs: {tab: string, count: number, langs: {lang: string, count: number}[]}[]}}
 */
export function updateSummary(updates, uiLang, nameOf) {
  const ui = (uiLang || '').toLowerCase().split('-')[0];
  const base = (l) => l.toLowerCase().split('-')[0];
  const tabs = [];
  for (const tab of DL_TABS) {
    const mine = updates.filter((u) => u.tab === tab);
    if (!mine.length) continue;
    const langs = [];
    if (tab === 'bible' || tab === 'cmt') {
      const counts = new Map();
      for (const u of mine) counts.set(u.lang || '', (counts.get(u.lang || '') || 0) + 1);
      for (const [lang, count] of counts) langs.push({ lang, count });
      langs.sort((a, b) => {
        const da = base(a.lang) === ui, db = base(b.lang) === ui;
        if (da !== db) return da ? -1 : 1;
        return nameOf(a.lang).localeCompare(nameOf(b.lang), undefined, { sensitivity: 'base' });
      });
    }
    tabs.push({ tab, count: mine.length, langs });
  }
  return { total: updates.length, tabs };
}

// ---- 언어 고르기(앱 DataDownload.fillLanguages, 2026-12-24 JC: 언어 제목 묶음 대신 앱처럼 고르기 하나) ----

/** 언어 고르기에서 '화면 언어 + 브라우저 언어 + 영어' 줄의 값(앱 MINE_AND_EN) */
export const MINE_AND_EN = '*mine';

const baseOf = (l) => (l || '').toLowerCase().split('-')[0];

/**
 * 언어 고르기의 줄들. 앱처럼 '모든 언어', 집 언어가 둘 이상 있으면 그 묶음 줄, 그다음 언어마다(화면 언어 먼저, 나머지는 이름순).
 * @param {string[]} langs 이 탭 항목들의 언어(항목마다 하나, 겹쳐도 됨. ''는 언어를 모르는 것)
 * @param {string} uiLang 화면 언어
 * @param {string[]} homeLangs 집 언어 앞부분 코드(차례대로: 화면 언어, 브라우저의 다른 언어, 영어)
 * @param {(lang: string) => string} nameOf 차례를 정할 언어 이름
 * @returns {{total: number, combo: {langs: string[], count: number}|null, langs: {lang: string, count: number}[]}}
 *   combo.langs는 묶음 이름에 쓸 코드(집 언어마다 처음 나온 코드, homeLangs 차례)
 */
export function languageChoices(langs, uiLang, homeLangs, nameOf) {
  const counts = new Map();
  for (const l of langs) counts.set(l || '', (counts.get(l || '') || 0) + 1);
  const ui = baseOf(uiLang);
  const coll = new Intl.Collator(uiLang || undefined, { sensitivity: 'base', numeric: true });
  const list = [...counts].map(([lang, count]) => ({ lang, count }));
  list.sort((a, b) => {
    const da = baseOf(a.lang) === ui, db = baseOf(b.lang) === ui;
    if (da !== db) return da ? -1 : 1;
    return coll.compare(nameOf(a.lang), nameOf(b.lang));
  });
  const first = new Map();
  let both = 0;
  for (const x of list) {
    const b = baseOf(x.lang);
    if (!x.lang || !homeLangs.includes(b)) continue;
    if (!first.has(b)) first.set(b, x.lang);
    both += x.count;
  }
  const combo = first.size >= 2
    ? { langs: homeLangs.filter((b) => first.has(b)).map((b) => first.get(b)), count: both } : null;
  return { total: langs.length, combo, langs: list };
}

/** 처음 고를 언어: 묶음 줄이 있으면 그것, 없으면 화면 언어(이 탭에 있으면), 그것도 없으면 모든 언어('') */
export function defaultLanguage(choices, uiLang) {
  if (choices.combo) return MINE_AND_EN;
  const ui = baseOf(uiLang);
  return choices.langs.find((x) => x.lang && baseOf(x.lang) === ui)?.lang || '';
}

/** 고른 언어(sel)에 이 항목 언어가 드는지. ''는 모든 언어, 묶음 줄이면 집 언어의 지역 갈래까지(앱 langOk) */
export function langOk(sel, lang, homeLangs) {
  if (!sel) return true;
  if (sel === MINE_AND_EN) return homeLangs.includes(baseOf(lang));
  return sel === (lang || '');
}

/** 크기 글(앱 DataDownload.size) */
export function sizeText(bytes) {
  if (bytes < 1024) return bytes + ' B';
  if (bytes < 1048576) return Math.round(bytes / 1024) + ' KB';
  return (bytes / 1048576).toFixed(1) + ' MB';
}

/**
 * 받기 단추에 보일 크기: 모두 알면 합계, 일부만 알면 '합계+', 하나도 모르면 '?'(앱 refreshButton)
 * @param {number[]} sizes 받을 것마다 크기(모르면 0 이하나 undefined)
 */
export function totalSizeText(sizes) {
  let total = 0, known = true;
  for (const s of sizes) {
    if (s > 0) total += s;
    else known = false;
  }
  return known ? sizeText(total) : total > 0 ? sizeText(total) + '+' : '?';
}
