// 설정 > 메뉴 설정 > 메인 메뉴(앱 MenuPrefs·MenuChoice, 앱 7.8.x JC 2026-12-11). ☰ 메뉴에서 보일 항목과 차례.
// DOM을 쓰지 않는다(tests/menuPrefs.test.js). 값은 prefs.menuOrder·prefs.menuHidden(키 배열, 기기마다, 동기화하지 않음).
// 키는 저장에 쓰므로 바꾸지 않는다. 앱과 같은 일을 하는 항목은 앱 키 그대로(장 복사·전송·오류 신고는 앱 팝업 메뉴 키).
// 웹에는 절을 꾹 누르는 팝업 메뉴가 없어(동작 바) 메인 메뉴만 둔다. 원문분해 모드에서만 보이는 항목(il-only)은 다루지 않는다

/**
 * 기본 차례(index.html의 ☰ 메뉴 차례). 2026-12-19 JC가 정리: 책갈피 추가 바로 밑에 책갈피, 보기 메뉴들,
 * 본문 오류 신고·성경읽기통계·검색, 나의형광펜목록·나의메모목록·메모 보이기·메모 모드(메모 관련을 한데), 설정·도움말
 */
export const MAIN_KEYS = [
  'bookmark_add', 'bookmark', 'copy_chapter', 'send_chapter', 'sel_one_ver', 'sel_ver', 'interlinear',
  'report_verse_error', 'read_check', 'search', 'underline_list', 'memo_list', 'memo_show', 'memo_mode',
  'download', 'data_manage', 'settings', 'help',
];

/**
 * 숨길 수 없는 항목: 설정·도움말(설정을 숨기면 메뉴 설정으로 돌아올 길이 없다). 성경 받기·데이터 관리는
 * 2026-12-19부터 설정 > 데이터 관리로 들어갈 수 있어(앱과 같다) 숨길 수 있다
 */
export const MAIN_REQUIRED = new Set(['settings', 'help']);

/**
 * 처음부터 숨기는 항목(2026-12-19 JC, 앱 POPUP_DEFAULT_HIDDEN처럼): 장 전체 복사·전송은 자주 쓰지 않고,
 * 성경·주석 다운로드·데이터 관리는 설정 > 데이터 관리에 있다. 메뉴 설정에서 켜면 보인다
 */
export const MAIN_DEFAULT_HIDDEN = ['copy_chapter', 'send_chapter', 'download', 'data_manage'];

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

/** 저장된 숨김에서 숨길 수 없는 것·모르는 키를 뺀 것. 저장한 적이 없으면(undefined) 처음부터 숨기는 항목 */
export function hiddenSet(hidden) {
  return new Set((hidden ?? MAIN_DEFAULT_HIDDEN).filter((k) => MAIN_KEYS.includes(k) && !MAIN_REQUIRED.has(k)));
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

/**
 * 저장할 값. 기본과 같으면 지운다(앱 '기본값으로'처럼, 나중에 기본 차례·기본 숨김이 바뀌면 따라가게).
 * 처음부터 숨기는 항목이 있으므로 '모두 보임'은 빈 배열로 남긴다(지우면 다시 기본 숨김이 된다)
 */
export function saveLayout(prefs, order, hidden) {
  const sameOrder = order.length === MAIN_KEYS.length && order.every((k, i) => k === MAIN_KEYS[i]);
  const off = MAIN_KEYS.filter((k) => hidden.has(k) && !MAIN_REQUIRED.has(k));
  const def = MAIN_KEYS.filter((k) => MAIN_DEFAULT_HIDDEN.includes(k));
  if (sameOrder) delete prefs.menuOrder; else prefs.menuOrder = order.slice();
  if (off.join() === def.join()) delete prefs.menuHidden; else prefs.menuHidden = off;
}
