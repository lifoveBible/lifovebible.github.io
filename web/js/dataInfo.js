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
    text: (key) => withUpdateBreak(key ? ui.get(key.toLowerCase()) ?? en.get(key.toLowerCase()) ?? null : null),
  };
}

// 데이터를 고칠 때마다 설명 끝에 붙이는 업데이트 기록(sync-format 6h, 2026-12-23 JC)을 빈 줄로 떼어 보인다.
// 설명표는 한 줄 꼴이라 줄바꿈을 넣을 수 없어 표시 글 앞에서 나눈다(앱 DataInfo.withUpdateBreak와 같음)
export const UPDATE_MARKS = ['최근 업데이트(', 'Latest update ('];

export function withUpdateBreak(v) {
  if (v == null) return null;
  for (const m of UPDATE_MARKS) {
    const i = v.indexOf(m);
    if (i > 0) return v.slice(0, i).trim() + '\n\n' + v.slice(i);
  }
  return v;
}
