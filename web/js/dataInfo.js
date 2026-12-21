// 서버 데이터 설명표 `data/info/`(앱 docs/sync-format.md 6h, 2026-12-22 JC): 받기 창의 주석·원문분해·기타(연구용) 항목
// 오른쪽 ⓘ를 누르면 보이는 짧은 설명. 어떤 데이터인지 알고 받게 하려고. 앱 DataInfo와 같은 규칙:
// en.txt(모든 항목)와 화면 언어 파일 하나(langNames.uiFile과 같은 고르기), 화면 언어에 없는 항목은 영어.

export const DATAINFO_URL = 'https://lifovebible.github.io/data/info/';

/** 줄마다 `<코드>\t<설명>`. `#` 줄은 주석. 코드는 소문자로 */
function table(text) {
  const m = new Map();
  for (const line of (text || '').replace(/\r/g, '').split('\n')) {
    if (line.startsWith('#')) continue;
    const t = line.indexOf('\t');
    if (t <= 0) continue;
    const v = line.slice(t + 1).trim();
    if (v) m.set(line.slice(0, t).trim().toLowerCase(), v);
  }
  return m;
}

/**
 * @param {string|null} enText en.txt 내용
 * @param {string|null} uiText 화면 언어 파일 내용(영어 화면이면 null)
 */
export function makeDataInfo(enText, uiText) {
  const en = table(enText), ui = table(uiText);
  return {
    /** 설명(화면 언어 → 영어). 없으면 null */
    text: (key) => (key ? ui.get(key.toLowerCase()) ?? en.get(key.toLowerCase()) ?? null : null),
  };
}
