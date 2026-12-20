// 본문 줄 간격·절 사이 간격(앱 설정 linespacing_preferences·versespacing_preferences, 앱 VerseSpacing). DOM을 쓰지 않는다.
// 앱 값은 기기 픽셀이라 웹에서는 글자 크기(em)에 대한 비율로 바꾼다. 웹의 지금 모양(줄 높이 1.7, 절 사이 0.5em(계산으로는 0.45),
// 대조 보기 절 사이 0.9em)을 '보통'으로 맞추려고 앱 계산에 WEB_SCALE을 곱한다(2026-12-20, 앱 8.0.9 따라가기)

/** 앱 entryvalues_line_spacing 차례(문구는 strings.js lineSpacings[i]) */
export const LINE_SPACINGS = [-5, 0, 5, 10, 20];
/** 앱 entryvalues_verse_spacing 차례. -8은 '없음(줄 간격과 같게)'(앱 8.0.0에서 더함) */
export const VERSE_SPACINGS = [-8, -4, 0, 5, 10, 20];

/** 앱 값 1이 글자 크기의 몇 배인지(앱 폰의 본문 글자 약 54 기기 픽셀 기준) */
const PX_EM = 1 / 54;
/** 앱 계산에 곱해 웹의 지금 '보통'과 같게 */
const WEB_SCALE = 1.25;
/** 앱 VerseSpacing.SCALE */
const SCALE = 0.9;

/** 저장값을 목록 값으로(모르면 보통 0) */
export const lineSpacing = (v) => (LINE_SPACINGS.includes(v) ? v : 0);
export const verseSpacing = (v) => (VERSE_SPACINGS.includes(v) ? v : 0);

/** 앱 VerseSpacing.rate 그대로 */
export function verseRate(pref) {
  if (pref <= -6) return 0;
  if (pref < 0) return 0.2;
  if (pref <= 0) return 0.4;
  if (pref <= 5) return 0.9;
  if (pref <= 10) return 1.5;
  return 2.5;
}

/** 본문 줄 높이(line-height). 보통은 웹의 예전 1.7 */
export function lineHeight(line) {
  return +(1.7 + SCALE * lineSpacing(line) * PX_EM).toFixed(3);
}

/**
 * 간격(em). verse: 절 사이(줄 사이에 더하는 높이), version: 같은 절 안 역본·상자 사이(앱 versionExtraPx, 절 사이의 0.8배),
 * stacked: 역본·상자가 쌓이는 절(대조 보기)의 절 사이(앱 stackedVerseExtraPx). '없음'이면 모두 0
 */
export function spacingEm(verse, line) {
  const v = verseSpacing(verse), l = lineSpacing(line);
  const e = SCALE * verseRate(v) * (1 + 2 * Math.max(0, l) * PX_EM);
  const r = (x) => +(WEB_SCALE * x).toFixed(3);
  return { verse: r(e), version: r(0.8 * e), stacked: e === 0 ? 0 : r(1.5 * e + SCALE * 0.2) };
}
