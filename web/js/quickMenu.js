// 퀵 메뉴(2026-12-19 JC) 고르기 규칙. DOM을 쓰지 않는다.
// 설정 > 메뉴 설정 > 퀵 메뉴에서 기능마다 체크로 고른다(처음에는 모두). 바의 단추는 쓸 수 있는 것이 하나면 그 기능,
// 둘 이상이면 ⚡(누르면 고른 것을 한 줄로 펼침), 없으면 숨김. 앱 QuickMenu와 같은 규칙

/** 기능 차례(고르기 화면과 펼친 줄의 차례) */
// 읽을 성경(text)·여러 역본(parallel)·원문분해보기(original)는 JC가 더함(2026-12-19: 하나만 골라 두면 한 번에 간다)
// quick(퀵 메뉴 설정, 번개)도 한 항목이라 뺄 수 있다. 펼친 줄에서는 맨 끝 세로선 뒤(JC 2026-12-19, 앱과 같음)
export const QUICK_ITEMS = ['search', 'text', 'parallel', 'original', 'font', 'memo', 'theme', 'bookmark', 'settings', 'quick'];
/** 원문분해 모드에 없는 기능(메뉴에서도 .rd-only). 원문분해보기는 이미 그 모드라 뺀다. 읽을 성경·여러 역본은 그 모드의 고르기로 */
export const QUICK_RD = new Set(['search', 'original', 'memo', 'bookmark']);

/**
 * 고른 기능(QUICK_ITEMS 차례). prefs.quickItems가 없으면 예전 한 가지 고르기(prefs.quickMenu)에서 옮긴다:
 * 기능 하나면 그것만, 'none'이면 없음, 'all'이나 고른 적이 없으면 모두
 */
export function quickItems(prefs) {
  const saved = prefs?.quickItems;
  if (Array.isArray(saved)) return QUICK_ITEMS.filter((k) => saved.includes(k));
  const old = prefs?.quickMenu;
  if (QUICK_ITEMS.includes(old)) return [old];
  if (old === 'none') return [];
  return QUICK_ITEMS.slice();
}

/** 지금 쓸 수 있는 고른 기능. 원문분해 모드(il)면 그 모드에 없는 것을 뺀다 */
export function usableQuick(items, il) {
  return il ? items.filter((k) => !QUICK_RD.has(k)) : items.slice();
}

/** 바 단추가 할 일: 없으면 null(숨김), 하나면 그 기능, 둘 이상이면 'all'(펼치기) */
export function quickBarMode(usable) {
  if (!usable.length) return null;
  return usable.length === 1 ? usable[0] : 'all';
}
