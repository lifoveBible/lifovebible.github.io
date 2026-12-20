// 아이콘 메뉴(앱 IconMenu, 2026-12-20 JC): 설정 > 메뉴 설정 '메뉴를 아이콘으로'를 켜면 ☰ 메뉴를 아이콘 격자로 보인다.
// 아이콘은 앱 res/drawable의 ic_menu_*·ic_quick_*와 같은 모양(앱의 벡터 XML을 그대로 SVG로 옮김, Material 모양).
// 켜고 끄는 항목은 누르면 할 일(메모 모드가 켜져 있으면 빗금 연필, 메모가 보이면 숨기기 모양). 같은 아이콘의 갈래는
// 오른쪽 아래 작은 표(목록·장 전체). 화면에는 CSS mask로 그려 글자색을 따른다(단추 글자는 그대로 두어 화면 읽기 프로그램용)

/** 모양(viewBox 0 0 24 24 안의 SVG 조각). 색은 칠하지 않는다(mask로만 쓴다) */
export const SHAPES = {
  bookmark_add: '<path d="M17 11v6.97l-5-2.14-5 2.14V5h6V3H7c-1.1 0-2 0.9-2 2v16l7-3 7 3V11h-2zm4-4h-2v2h-2V7h-2V5h2V3h2v2h2v2z"/>',
  bookmarks: '<path d="M19 18l2 1V3c0-1.1-0.9-2-2-2H8.99C7.89 1 7 1.9 7 3h10c1.1 0 2 0.9 2 2v13zM15 5H5c-1.1 0-2 0.9-2 2v16l7-3 7 3V7c0-1.1-0.9-2-2-2z"/>',
  copy: '<path d="M16 1H4c-1.1 0-2 0.9-2 2v14h2V3h12V1zm3 4H8c-1.1 0-2 0.9-2 2v14c0 1.1 0.9 2 2 2h11c1.1 0 2-0.9 2-2V7c0-1.1-0.9-2-2-2zm0 16H8V7h11v14z"/>',
  send: '<path d="M18 16.08c-0.76 0-1.44 0.3-1.96 0.77L8.91 12.7c0.05-0.23 0.09-0.46 0.09-0.7s-0.04-0.47-0.09-0.7l7.05-4.11c0.54 0.5 1.25 0.81 2.04 0.81 1.66 0 3-1.34 3-3s-1.34-3-3-3-3 1.34-3 3c0 0.24 0.04 0.47 0.09 0.7L8.04 9.81C7.5 9.31 6.79 9 6 9c-1.66 0-3 1.34-3 3s1.34 3 3 3c0.79 0 1.5-0.31 2.04-0.81l7.12 4.16c-0.05 0.21-0.08 0.43-0.08 0.65 0 1.61 1.31 2.92 2.92 2.92s2.92-1.31 2.92-2.92-1.31-2.92-2.92-2.92z"/>',
  text: '<path d="M21 5c-1.11-.35-2.33-.5-3.5-.5-1.95 0-4.05.4-5.5 1.5-1.45-1.1-3.55-1.5-5.5-1.5S2.45 4.9 1 6v14.65c0 .25.25.5.5.5.1 0 .15-.05.25-.05C3.1 20.45 5.05 20 6.5 20c1.95 0 4.05.4 5.5 1.5 1.35-.85 3.8-1.5 5.5-1.5 1.65 0 3.35.3 4.75 1.05.1.05.15.05.25.05.25 0 .5-.25.5-.5V6c-.6-.45-1.25-.75-2-1zm0 13.5c-1.1-.35-2.3-.5-3.5-.5-1.7 0-4.15.65-5.5 1.5V8c1.35-.85 3.8-1.5 5.5-1.5 1.2 0 2.4.15 3.5.5v11.5z"/>',
  parallel: '<path d="M10 18h5V5h-5v13zm-6 0h5V5H4v13zM16 5v13h5V5h-5z"/>',
  original: '<path d="M10.3 9.47 14.22 15H10.18L5.63 8.58Q4.77 9.43 4.55 12.41L4.36 15H1.02L1.27 12.24Q1.51 9.44 2.23 8.21Q2.94 6.99 4.03 6.31L1 2H5.03L8.79 7.32Q9.75 6.62 9.96 4.13L10.13 2H13.31L13.17 3.58Q12.91 6.34 12.21 7.51Q11.51 8.68 10.3 9.47ZM22.85 22H20.87L20.09 19.96H16.49L15.75 22H13.82L17.33 13H19.25ZM19.5 18.44 18.26 15.1 17.05 18.44Z"/>',
  report: '<path d="M20 2H4c-1.1 0-1.99 0.9-1.99 2L2 22l4-4h14c1.1 0 2-0.9 2-2V4c0-1.1-0.9-2-2-2zm0 14H5.17l-0.59 0.59-0.58 0.58V4h16v12zM11 12h2v2h-2zm0-6h2v4h-2z"/>',
  read_check: '<path d="M16.53 11.06L15.47 10l-4.88 4.88-2.12-2.12-1.06 1.06L10.59 17l5.94-5.94zM19 3h-1V1h-2v2H8V1H6v2H5c-1.11 0-1.99 0.9-1.99 2L3 19c0 1.1 0.89 2 2 2h14c1.1 0 2-0.9 2-2V5c0-1.1-0.9-2-2-2zm0 16H5V8h14v11z"/>',
  search: '<path d="M15.5 14h-.79l-.28-.27A6.47 6.47 0 0 0 16 9.5 6.5 6.5 0 1 0 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z"/>',
  highlight: '<path fill-rule="evenodd" d="M3 3h14v2H3zM2 8h20v8H2zM5 11v2h14v-2zM3 19h10v2H3z"/>',
  memo: '<path d="M3 17.25V21h3.75L17.81 9.94l-3.75-3.75L3 17.25zM20.71 7.04a1 1 0 0 0 0-1.41l-2.34-2.34a1 1 0 0 0-1.41 0l-1.83 1.83 3.75 3.75 1.83-1.83z"/>',
  memo_off: '<clipPath id="c1"><path d="M3.1 0H24V20.9zM0 3.1V24H20.9z"/></clipPath><g clip-path="url(#c1)"><path d="M3 17.25V21h3.75L17.81 9.94l-3.75-3.75L3 17.25zM20.71 7.04a1 1 0 0 0 0-1.41l-2.34-2.34a1 1 0 0 0-1.41 0l-1.83 1.83 3.75 3.75 1.83-1.83z"/></g><path d="M3.21 1.79L22.21 20.79 20.79 22.21 1.79 3.21z"/>',
  memo_below: '<path d="M3 17.25V21h3.75L17.81 9.94l-3.75-3.75L3 17.25zM20.71 7.04a1 1 0 0 0 0-1.41l-2.34-2.34a1 1 0 0 0-1.41 0l-1.83 1.83 3.75 3.75 1.83-1.83z"/><path d="M14.5 11h9v2h-9zM16.8 17.7a2.2 2.2 0 1 0 4.4 0a2.2 2.2 0 1 0 -4.4 0z"/>',
  memo_hidden: '<clipPath id="c1"><path d="M3.1 0H24V20.9zM0 3.1V24H20.9z"/></clipPath><g clip-path="url(#c1)"><path d="M3 17.25V21h3.75L17.81 9.94l-3.75-3.75L3 17.25zM20.71 7.04a1 1 0 0 0 0-1.41l-2.34-2.34a1 1 0 0 0-1.41 0l-1.83 1.83 3.75 3.75 1.83-1.83z"/></g><path d="M14.5 11h9v2h-9z"/><path d="M3.21 1.79L22.21 20.79 20.79 22.21 1.79 3.21z"/>',
  download: '<path d="M19 9h-4V3H9v6H5l7 7 7-7zM5 18v2h14v-2H5z"/>',
  save: '<path d="M17 3H5c-1.11 0-2 0.9-2 2v14c0 1.1 0.89 2 2 2h14c1.1 0 2-0.9 2-2V7l-4-4zm2 16H5V5h11.17L19 7.83V19zm-7-7c-1.66 0-3 1.34-3 3s1.34 3 3 3 3-1.34 3-3-1.34-3-3-3zM6 6h9v4H6z"/>',
  settings: '<path d="M19.14 12.94c.04-.3.06-.61.06-.94 0-.32-.02-.64-.07-.94l2.03-1.58a.49.49 0 0 0 .12-.61l-1.92-3.32a.49.49 0 0 0-.59-.22l-2.39.96c-.5-.38-1.03-.7-1.62-.94l-.36-2.54a.48.48 0 0 0-.48-.41h-3.84c-.24 0-.43.17-.47.41l-.36 2.54c-.59.24-1.13.57-1.62.94l-2.39-.96a.48.48 0 0 0-.59.22L2.74 8.87a.47.47 0 0 0 .12.61l2.03 1.58c-.05.3-.09.63-.09.94s.02.64.07.94l-2.03 1.58a.49.49 0 0 0-.12.61l1.92 3.32c.12.22.37.29.59.22l2.39-.96c.5.38 1.03.7 1.62.94l.36 2.54c.05.24.24.41.48.41h3.84c.24 0 .44-.17.47-.41l.36-2.54c.59-.24 1.13-.56 1.62-.94l2.39.96c.22.08.47 0 .59-.22l1.92-3.32a.48.48 0 0 0-.12-.61l-2.01-1.58zM12 15.6A3.6 3.6 0 1 1 12 8.4a3.6 3.6 0 0 1 0 7.2z"/>',
  help: '<path d="M11 18h2v-2h-2v2zm1-16C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zm0-14c-2.21 0-4 1.79-4 4h2c0-1.1 0.9-2 2-2s2 0.9 2 2c0 2-3 1.75-3 5h2c0-2.25 3-2.5 3-5 0-2.21-1.79-4-4-4z"/>',
  layers: '<path d="M11.99 18.54l-7.37-5.73L3 14.07l9 7 9-7-1.63-1.27-7.38 5.74zM12 16l7.36-5.73L21 9l-9-7-9 7 1.63 1.27L12 16z"/>',
  badge_list: '<path d="M3 4h18v3H3zM3 10.5h18v3H3zM3 17h18v3H3z"/>',
  badge_chapter: '<path d="M21 5c-1.11-0.35-2.33-0.5-3.5-0.5-1.95 0-4.05 0.4-5.5 1.5-1.45-1.1-3.55-1.5-5.5-1.5S2.45 4.9 1 6v14.65c0 0.25 0.25 0.5 0.5 0.5 0.1 0 0.15-0.05 0.25-0.05C3.1 20.45 5.05 20 6.5 20c1.95 0 4.05 0.4 5.5 1.5 1.35-0.85 3.8-1.5 5.5-1.5 1.65 0 3.35 0.3 4.75 1.05 0.1 0.05 0.15 0.05 0.25 0.05 0.25 0 0.5-0.25 0.5-0.5V6c-0.6-0.45-1.25-0.75-2-1zm0 13.5c-1.1-0.35-2.3-0.5-3.5-0.5-1.7 0-4.15 0.65-5.5 1.5V8c1.35-0.85 3.8-1.5 5.5-1.5 1.2 0 2.4 0.15 3.5 0.5v11.5z"/>',
  back: '<path d="M20 11H7.83l5.59-5.59L12 4 4 12l8 8 1.41-1.41L7.83 13H20v-2z"/>', // Material arrow_back
};

/** ☰ 메뉴 키(menuPrefs.js MAIN_KEYS)와 원문분해 모드 항목(il_*) → [모양, 표] */
const KEY_ICON = {
  bookmark_add: ['bookmark_add'], bookmark: ['bookmarks'],
  copy_chapter: ['copy', 'badge_chapter'], send_chapter: ['send', 'badge_chapter'],
  sel_one_ver: ['text'], sel_ver: ['parallel'], interlinear: ['original'], report_verse_error: ['report'],
  read_check: ['read_check'], search: ['search'], underline_list: ['highlight', 'badge_list'], memo_list: ['memo', 'badge_list'],
  download: ['download'], data_manage: ['save'], settings: ['settings'], help: ['help'],
  il_close: ['back'], il_layers: ['layers'], il_parallel: ['parallel'], il_download: ['download'],
};

/**
 * 키의 아이콘 SVG 문서(문자열). 없는 키면 null(그 칸은 글자). state: memoShown(메모가 보이는가), memoMode(메모 모드가 켜졌는가)
 */
export function menuIconSvg(key, state = {}) {
  let shape, badge;
  if (key === 'memo_show') shape = state.memoShown ? 'memo_hidden' : 'memo_below';   // 보이는 중이면 숨기기
  else if (key === 'memo_mode') shape = state.memoMode ? 'memo_off' : 'memo';
  else if (KEY_ICON[key]) [shape, badge] = KEY_ICON[key];
  else return null;
  let body = SHAPES[shape];
  if (badge) {
    // 앱 IconCell처럼: 표 자리(13/24 크기, 오른쪽 아래)를 바탕 동그라미만큼 비우고 그 안에 표를 작게
    body = '<mask id="bm"><rect width="24" height="24" fill="#fff"/><circle cx="21.83" cy="21.83" r="8.5" fill="#000"/></mask>'
      + `<g mask="url(#bm)">${body}</g><g transform="translate(15.33 15.33) scale(0.5417)">${SHAPES[badge]}</g>`;
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">${body}</svg>`;
}

/** CSS mask 값: url("data:…") */
export function menuIconUrl(key, state) {
  const svg = menuIconSvg(key, state);
  return svg ? `url("data:image/svg+xml,${encodeURIComponent(svg)}")` : null;
}

/** 칸 수: 정사각형에 가깝게, 적어도 4칸, 폭(px) 안(앱과 같음: 칸 56px, 창 안쪽 여백 8px) */
export function gridColumns(count, width) {
  const fit = Math.max(1, Math.floor((width - 16 - 8) / 56));
  return Math.max(1, Math.min(count, Math.max(4, Math.ceil(Math.sqrt(count))), fit));
}

/**
 * 바가 아래일 때 뒤집기: 첫 줄을 맨 아래에. i번째 항목의 격자 자리 { row, col }(1부터). 1줄은 이름 줄(.menu-tip) 자리로 비워 둔다.
 * order로만 바꾸면 덜 찬 마지막 줄이 한 줄을 다 차지하지 못해 칸이 밀렸다(헤드리스 크롬 360px에서 13개)
 */
export function reversedCell(i, count, cols) {
  const rows = Math.ceil(count / cols);
  return { row: rows - Math.floor(i / cols) + 1, col: (i % cols) + 1 };
}
