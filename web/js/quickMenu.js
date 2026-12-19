// 퀵 메뉴(2026-12-19 JC) 고르기 규칙. DOM을 쓰지 않는다.
// 설정 > 메뉴 설정 > 퀵 메뉴에서 기능마다 체크로 고른다(처음에는 DEFAULT_OFF를 뺀 모두). 바의 단추는 쓸 수 있는 것이 하나면 그 기능,
// 둘 이상이면 ⚡(누르면 고른 것을 한 줄로 펼침), 없으면 숨김. 앱 QuickMenu와 같은 규칙

/** 기능 차례(처음 순서. 바꾼 순서는 prefs.quickOrder, quickOrder로 읽는다) */
// 읽을 성경(text)·여러 역본(parallel)·원문분해보기(original)는 JC가 더함(2026-12-19: 하나만 골라 두면 한 번에 간다)
// quick(퀵 메뉴 설정, 번개)도 한 항목이라 뺄 수 있다. 앞의 세로선은 없앴다(JC 2026-12-20, 앱과 같음)
// 설정을 바로 바꾸는 단추(2026-12-20 JC): 바 위/아래, 책을 고른 뒤 절까지 선택, 역본대조 1단, 역본명 보이기(켜고 끄기),
// 함께 읽을 성경 이름·이름 위치(누를 때마다 다음 값)
export const QUICK_ITEMS = ['search', 'text', 'parallel', 'original', 'font', 'memo', 'theme', 'bookmark',
  'bar_bottom', 'verse_after_book', 'one_column', 'ver_name', 'par_names', 'par_names_pos', 'settings', 'quick'];
/** 고른 적이 없을 때 꺼 둘 기능(JC 2026-12-20: 한 줄이 넘치지 않게, 앱 DEFAULT_OFF와 같은 뜻) */
export const QUICK_DEFAULT_OFF = new Set(['bar_bottom', 'verse_after_book', 'one_column', 'ver_name', 'par_names', 'par_names_pos']);
/** 누르면 그 자리에서 켜고 끄는 기능(켜졌으면 빗금 아이콘, 2026-12-20 JC). 바 위/아래는 누르면 갈 쪽 화살표라 넣지 않는다 */
export const QUICK_TOGGLES = new Set(['verse_after_book', 'one_column', 'ver_name']);
/**
 * 원문분해 모드에 없는 기능(메뉴에서도 .rd-only). 원문분해보기는 이미 그 모드라 뺀다. 읽을 성경도 뺀다(2026-12-19 JC: 66권을 원문으로
 * 보는 곳이라 원문은 책에 따라 저절로, 앱 원문 모드와 같음). 여러 역본은 그 모드의 병행 역본 고르기로
 */
// 역본대조 1단·역본명 보이기는 본문 화면의 대조 보기에만 쓰이므로 원문분해 모드에서 뺀다
export const QUICK_RD = new Set(['search', 'text', 'original', 'memo', 'bookmark', 'one_column', 'ver_name']);

/**
 * 고른 기능(QUICK_ITEMS 차례). prefs.quickItems가 없으면 예전 한 가지 고르기(prefs.quickMenu)에서 옮긴다:
 * 기능 하나면 그것만, 'none'이면 없음, 'all'이나 고른 적이 없으면 QUICK_DEFAULT_OFF를 뺀 모두
 */
export function quickItems(prefs) {
  const order = quickOrder(prefs);
  const saved = prefs?.quickItems;
  if (Array.isArray(saved)) return order.filter((k) => saved.includes(k));
  const old = prefs?.quickMenu;
  if (QUICK_ITEMS.includes(old)) return [old];
  if (old === 'none') return [];
  return order.filter((k) => !QUICK_DEFAULT_OFF.has(k));
}

/**
 * 모든 기능의 순서(JC 2026-12-19: 설정의 손잡이 ≡로 순서를 바꾼다, 앱 quick_menu_order와 같음).
 * 저장한 순서에서 모르는 값·겹친 값은 빼고, 빠진 기능(새로 더한 것)은 QUICK_ITEMS 차례로 뒤에
 */
export function quickOrder(prefs) {
  const saved = Array.isArray(prefs?.quickOrder) ? prefs.quickOrder : [];
  const out = [];
  for (const k of saved) if (QUICK_ITEMS.includes(k) && !out.includes(k)) out.push(k);
  for (const k of QUICK_ITEMS) if (!out.includes(k)) out.push(k);
  return out;
}

/** 목록에서 from 자리의 것을 to 자리로 옮긴 새 목록 */
export function moveItem(list, from, to) {
  const out = list.slice();
  if (from < 0 || from >= out.length) return out;
  const [x] = out.splice(from, 1);
  out.splice(Math.max(0, Math.min(out.length, to)), 0, x);
  return out;
}

/** 지금 쓸 수 있는 고른 기능. 원문분해 모드(il)면 그 모드에 없는 것을 뺀다 */
export function usableQuick(items, il) {
  return il ? items.filter((k) => !QUICK_RD.has(k)) : items.slice();
}

/** 목록에서 지금 값 다음 값(끝이면 처음으로). 모르는 값이면 처음 값 */
export function nextValue(list, now) {
  const i = list.indexOf(now);
  return list[(i + 1) % list.length];
}

/** 바 단추가 할 일: 없으면 null(숨김), 하나면 그 기능, 둘 이상이면 'all'(펼치기) */
export function quickBarMode(usable) {
  if (!usable.length) return null;
  return usable.length === 1 ? usable[0] : 'all';
}
