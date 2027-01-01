// 앱 글꼴(2027-01-01 JC, 앱 8.2.5 AppFont와 같은 기능). DOM을 쓰지 않는다.
// 읽을 성경에 정한 글꼴(prefs.verStyle[코드].font)을 화면 글씨에(ui), 또는 모든 역본 본문까지(all) 쓴다. 처음 값은 적용 안 함(off).
// 본문(역본 줄·주석·원문분해)은 ui에서도 역본마다의 글꼴, 없으면 기본 글꼴(JC: 글꼴 없는 영어 본문이 한글 손글씨 글꼴의
// 영문자로 바뀌면 어색하다). all이면 모든 역본·주석·원문분해 본문이 읽을 성경 글꼴(히브리어는 그 글꼴에 없으면 --base-font의 Ezra SIL)

export const APP_FONTS = ['off', 'ui', 'all'];

/** 저장 값 → 모드(모르는 값은 off) */
export const appFontMode = (v) => (APP_FONTS.includes(v) ? v : 'off');

/** 화면 글씨에 쓸 글꼴 저장 값(없으면 '') */
export const uiFontId = (mode, mainId) => (appFontMode(mode) === 'off' ? '' : mainId || '');

/** 역본(주석·원문분해 포함) 본문에 쓸 글꼴 저장 값: all이고 읽을 성경에 글꼴이 있으면 그것, 아니면 그 역본의 것 */
export const verFontId = (mode, ownId, mainId) => (appFontMode(mode) === 'all' && mainId ? mainId : ownId || '');
