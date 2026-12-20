// 본문화면 글자색·배경색(앱 설정 fontcolor, bgcolor)과 테마(앱 ReaderTheme, 7.7.2). DOM을 쓰지 않는다.
// 앱은 색·채도·명도 대화 상자로 고르지만 웹은 브라우저의 색 고르기(<input type="color">)와 테마 목록.
// 고르지 않았으면(null) 기기의 밝게/어둡게 모드의 기본 색을 따른다
import { contrastRatio } from './compare.js';

/**
 * 앱 ReaderTheme.ALL 그대로(색은 앱에서 사람이 고르고 ReaderThemeTest가 읽히는지 확인한 것). 어두운 셋, 밝은 넷.
 * memo: 메모 글자색, hlText: 형광펜 밑줄·글자 색(앱 underlinecolor), hlBg: 형광펜 배경 색(앱 highlightcolor).
 * 앱의 절 구분선(divider)은 웹에 구분선 설정이 없어 두지 않았다. 이름은 strings.js의 themes[key].
 * 2026-12-19 전에는 웹만의 빠른 선택 넷(밝게·어둡게·세피아·연두)이었다. 세피아는 앱과 같은 색이라 그대로 맞는다
 */
export const THEMES = [
  { key: 'black', bg: '#000000', fg: '#cccccc', memo: '#aaaaaa', hlText: '#ebc83d', hlBg: '#333300' },
  { key: 'darkgray', bg: '#1e1e1e', fg: '#d0d0d0', memo: '#8fc1ff', hlText: '#f2ce5b', hlBg: '#403c18' },
  { key: 'navy', bg: '#0b1f3a', fg: '#e0e0e0', memo: '#6fd3c6', hlText: '#f2ce5b', hlBg: '#2f3a14' },
  { key: 'white', bg: '#ffffff', fg: '#1a1a1a', memo: '#1f5fa8', hlText: '#a85400', hlBg: '#fff0a0' },
  { key: 'sepia', bg: '#f4ecd8', fg: '#5b4636', memo: '#2f6b4f', hlText: '#8f4300', hlBg: '#e9d48a' },
  { key: 'lightgray', bg: '#e8e8e8', fg: '#222222', memo: '#1f5fa8', hlText: '#9a4a00', hlBg: '#ffe98a' },
  { key: 'green', bg: '#cce8cf', fg: '#2b2b2b', memo: '#7a3e00', hlText: '#8a3b00', hlBg: '#efe19a' },
];

/**
 * 야간 모드의 색(앱 ReaderTheme.NIGHT, 2026-12-20). THEMES에는 넣지 않는다(테마 차례·목록에 끼지 않게).
 * 짙은 회색 바탕에 순백보다 흐린 글자로 대비를 조금 낮추고 메모·형광펜 색도 낮춘다
 */
export const NIGHT = { key: 'night', bg: '#121212', fg: '#a8a8a8', memo: '#7f9cb8', hlText: '#c4a24a', hlBg: '#3a3414' };

/**
 * 야간 모드 켜고 끄기(앱 NightMode)가 바꿀 prefs 값. 켜면 지금 색을 saved로 남기고 밤 색으로(이미 남긴 것이 있으면 그대로),
 * 끄면 남긴 색으로 되돌린다(고르지 않았던 색은 지운다 = 기본 색). 돌려주는 값을 prefs에 덮어쓴 뒤 undefined인 칸은 지운다
 */
export const NIGHT_KEYS = ['fontColor', 'bgColor', 'memoColor', 'hlColor', 'hlTextColor'];
export function nightPrefs(prefs, on) {
  if (on) {
    const saved = prefs.nightSaved ?? Object.fromEntries(NIGHT_KEYS.map((k) => [k, prefs[k] ?? null]));
    return { night: true, nightSaved: saved, fontColor: NIGHT.fg, bgColor: NIGHT.bg, memoColor: NIGHT.memo, hlColor: NIGHT.hlBg, hlTextColor: NIGHT.hlText };
  }
  const s = prefs.nightSaved ?? {};
  const out = { night: undefined, nightSaved: undefined };
  for (const k of NIGHT_KEYS) out[k] = s[k] ?? undefined;
  return out;
}

/** '#rrggbb'만 받는다(소문자로). 저장된 값이 깨졌으면 null(기본 색) */
export function validColor(c) {
  return typeof c === 'string' && /^#[0-9a-f]{6}$/i.test(c) ? c.toLowerCase() : null;
}

/**
 * 지금 배경·글자색과 같은 테마의 key(없으면 null = 사용자 지정). 앱처럼 고른 테마 이름은 저장하지 않고 색으로 알아본다
 * (앱 ReaderTheme.match). 메모·형광펜 색은 보지 않는다
 */
export function themeOf(fg, bg) {
  const f = validColor(fg), b = validColor(bg);
  return THEMES.find((t) => t.fg === f && t.bg === b)?.key ?? null;
}

/**
 * 테마를 고르면 바꿀 prefs 값(앱 Settings.applyTheme). extra면 메모·형광펜 색도.
 * 형광펜 '모양'과 읽음 색은 건드리지 않는다(앱과 같음)
 */
export function themePrefs(key, extra) {
  const t = THEMES.find((x) => x.key === key);
  if (!t) return {};
  const out = { fontColor: t.fg, bgColor: t.bg };
  if (extra) Object.assign(out, { memoColor: t.memo, hlColor: t.hlBg, hlTextColor: t.hlText });
  return out;
}

/**
 * 바·메뉴·창을 어두운 모양으로 할지(2026-12-19 JC: 바와 창도 테마를 따르게). 배경을 고르지 않았으면 null(기기 모드).
 * 흰 글자와의 대비가 검은 글자와의 대비보다 크면 어두운 배경
 */
export function uiScheme(bg) {
  const b = validColor(bg);
  if (!b) return null;
  return contrastRatio(b, '#ffffff') > contrastRatio(b, '#000000') ? 'dark' : 'light';
}

/**
 * 퀵 메뉴 '밝게/어둡게'(2026-12-19 JC): 지금 바탕이 어두우면 밝은 테마, 밝으면 어두운 테마의 key.
 * 바탕을 고르지 않았으면 기기 모드(deviceDark)로 본다. 마지막에 고른 밝은·어두운 테마(lastLight, lastDark)가
 * 그 쪽 테마면 그것으로, 아니면 흰색·짙은 회색(기기 어두운 모드의 바 색과 같음)
 */
export function flipThemeKey(bg, deviceDark, lastLight, lastDark) {
  const dark = (uiScheme(bg) ?? (deviceDark ? 'dark' : 'light')) === 'dark';
  const want = dark ? 'light' : 'dark';
  const last = THEMES.find((t) => t.key === (dark ? lastLight : lastDark));
  if (last && uiScheme(last.bg) === want) return last.key;
  return dark ? 'white' : 'darkgray';
}
