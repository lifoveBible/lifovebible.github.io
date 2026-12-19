// 서버 언어 이름표 `data/langnames/`(앱 docs/sync-format.md 6f, 2026-12-17): 언어 코드 → 현지 이름·영어 이름·화면 언어 이름.
// 브라우저(Intl.DisplayNames)는 큰 언어 이름만 알아서, 서버 목록의 소수민족 언어(사랑가니 마노보어 `mbs` 등)가
// 받기 창에 코드로만 보였다. 앱 LangNames와 같은 규칙: base.txt(코드·현지·영어)와 화면 언어 파일 하나만 쓴다.

export const LANGNAMES_URL = 'https://lifovebible.github.io/data/langnames/';

/**
 * 화면 언어의 이름표 파일. 영어는 base.txt의 영어 이름을 쓰므로 null.
 * 웹 화면 언어 zh는 번체라 zh-TW.txt, zh-CN은 간체(앱은 Locale의 문자·지역으로 같은 둘 중에 고른다)
 * @param {string} uiLang 웹 화면 언어(ko, en, ja, zh, zh-CN, es, pt, fr)
 */
export function uiFile(uiLang) {
  const l = (uiLang || '').toLowerCase();
  const base = l.split('-')[0];
  if (!base || base === 'en') return null;
  if (base === 'zh') return /^zh-(cn|sg|hans)\b/.test(l) ? 'zh-CN.txt' : 'zh-TW.txt';
  return base + '.txt';
}

/** 탭으로 나눈 줄들을 칸 배열로. 빈 줄·코드 없는 줄은 뺀다 */
function rows(text) {
  return (text || '').replace(/\r/g, '').split('\n').map((line) => line.split('\t')).filter((c) => c[0]);
}

/**
 * 이름표 만들기. 둘 다 없어도(못 받음) 빈 표가 되어, 부르는 쪽이 브라우저 이름으로 넘어간다
 * @param {string|null} baseText base.txt 내용: `<코드>\t<현지 이름>\t<영어 이름>`
 * @param {string|null} uiText 화면 언어 파일 내용: `<코드>\t<이름>`
 */
export function makeLangNames(baseText, uiText) {
  const nativeNames = new Map(), englishNames = new Map(), uiNames = new Map();
  for (const c of rows(baseText)) {
    if (c.length < 3) continue;
    const code = c[0].toLowerCase();
    if (c[1]) nativeNames.set(code, c[1]);
    if (c[2]) englishNames.set(code, c[2]);
  }
  for (const c of rows(uiText)) if (c.length >= 2 && c[1]) uiNames.set(c[0].toLowerCase(), c[1]);
  // 언어 코드 전체 → 언어 부분(zh-TW → zh)
  const pick = (m, tag) => {
    if (!tag) return null;
    const t = tag.toLowerCase();
    return m.get(t) ?? (t.includes('-') ? m.get(t.slice(0, t.indexOf('-'))) : undefined) ?? null;
  };
  return {
    size: nativeNames.size + englishNames.size + uiNames.size,
    /** 화면 언어로 쓴 이름 → 영어 이름. 없으면 null */
    display: (tag) => pick(uiNames, tag) ?? pick(englishNames, tag),
    /** 현지 이름(그 언어로 쓴 이름). 없으면 null */
    nativeName: (tag) => pick(nativeNames, tag),
    /** 찾기에 쓸 이름들(현지·영어·화면 언어)을 소문자로 이은 글(앱 searchText) */
    searchText: (tag) => [nativeNames, englishNames, uiNames].map((m) => pick(m, tag)).filter(Boolean).join('\n').toLowerCase(),
  };
}

/**
 * 보일 언어 이름: 이름표(화면 언어 → 영어) → 브라우저 이름 → 코드
 * @param {ReturnType<typeof makeLangNames>} names
 * @param {(tag: string) => string|null} systemName 브라우저 이름(모르면 null이나 코드 그대로)
 */
export function langName(names, tag, systemName) {
  if (!tag) return '';
  return names.display(tag) || systemName(tag) || tag;
}

/** 묶음 제목: 보일 이름에 현지 이름이 다르면 함께(스와힐리어 · Kiswahili). 앱 DataDownload.langLabel과 같다 */
export function langLabel(names, tag, systemName) {
  const name = langName(names, tag, systemName);
  const nat = tag ? names.nativeName(tag) : null;
  return !nat || nat.toLowerCase() === name.toLowerCase() ? name : name + ' \u00B7 ' + nat;
}
