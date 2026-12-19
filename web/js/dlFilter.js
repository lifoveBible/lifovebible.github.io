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
