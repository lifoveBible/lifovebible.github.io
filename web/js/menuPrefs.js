// 설정 > 메뉴 설정 > 메인 메뉴(앱 MenuPrefs·MenuChoice, 앱 7.8.x JC 2026-12-11). ☰ 메뉴에서 보일 항목과 차례.
// DOM을 쓰지 않는다(tests/menuPrefs.test.js). 값은 prefs.menuOrder·prefs.menuHidden(키 배열, 기기마다, 동기화하지 않음).
// 키는 저장에 쓰므로 바꾸지 않는다. 앱과 같은 일을 하는 항목은 앱 키 그대로(장 복사·전송·오류 신고는 앱 팝업 메뉴 키).
// 웹에는 절을 꾹 누르는 팝업 메뉴가 없어(동작 바) 메인 메뉴만 둔다. 원문분해 모드에서만 보이는 항목(il-only)은 다루지 않는다

/** 기본 차례(index.html의 ☰ 메뉴 차례) */
export const MAIN_KEYS = [
  'bookmark_add', 'copy_chapter', 'send_chapter', 'report_verse_error', 'search', 'sel_one_ver', 'sel_ver',
  'interlinear', 'bookmark', 'underline_list', 'memo_list', 'memo_show', 'memo_mode', 'read_check',
  'download', 'data_manage', 'settings', 'help',
];

/**
 * 숨길 수 없는 항목. 앱과 같이 도움말·설정·성경 받기(처음 쓰는 사람이 역본을 받는 길),
 * 웹은 데이터 관리도(백업·동기화·성경 파일 넣기가 모두 거기에만 있다. 앱은 설정 안에 있어서 설정으로 지켜진다)
 */
export const MAIN_REQUIRED = new Set(['download', 'data_manage', 'settings', 'help']);

/**
 * 설정 목록의 차례: 저장된 차례(모르는 키·겹친 키는 버림). 저장된 차례에 없는 키(나중에 생긴 메뉴)는
 * 기본 차례에서 바로 앞 키의 뒤에, 앞 키가 하나도 없으면 맨 뒤에(앱 MenuChoice.listOrder)
 */
export function listOrder(all, order) {
  const out = [];
  for (const k of order || []) if (all.includes(k) && !out.includes(k)) out.push(k);
  all.forEach((k, i) => {
    if (out.includes(k)) return;
    let at = out.length;
    for (let j = i - 1; j >= 0; j--) {
      const p = out.indexOf(all[j]);
      if (p >= 0) { at = p + 1; break; }
    }
    out.splice(at, 0, k);
  });
  return out;
}

/** 저장된 숨김에서 숨길 수 없는 것·모르는 키를 뺀 것 */
export function hiddenSet(hidden) {
  return new Set((hidden || []).filter((k) => MAIN_KEYS.includes(k) && !MAIN_REQUIRED.has(k)));
}

/** ☰ 메뉴에 늘어놓을 차례와 숨김: { order: 키 배열(모든 키), hidden: Set } */
export function menuLayout(prefs) {
  return { order: listOrder(MAIN_KEYS, prefs.menuOrder), hidden: hiddenSet(prefs.menuHidden) };
}

/** 목록에서 i번째를 위(-1)·아래(+1)로. 새 배열 */
export function move(order, i, dir) {
  const j = i + dir;
  if (j < 0 || j >= order.length) return order.slice();
  const out = order.slice();
  [out[i], out[j]] = [out[j], out[i]];
  return out;
}

/** 저장할 값. 기본과 같으면 지운다(앱 '기본값으로'처럼, 나중에 기본 차례가 바뀌면 따라가게) */
export function saveLayout(prefs, order, hidden) {
  const sameOrder = order.length === MAIN_KEYS.length && order.every((k, i) => k === MAIN_KEYS[i]);
  const off = MAIN_KEYS.filter((k) => hidden.has(k) && !MAIN_REQUIRED.has(k));
  if (sameOrder) delete prefs.menuOrder; else prefs.menuOrder = order.slice();
  if (off.length) prefs.menuHidden = off; else delete prefs.menuHidden;
}
