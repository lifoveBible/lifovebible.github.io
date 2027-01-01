// 퀵 메뉴(2026-12-19 JC) 고르기 규칙. DOM을 쓰지 않는다.
// 설정 > 메뉴 설정 > 퀵 메뉴에서 기능마다 체크로 고른다(처음에는 DEFAULT_OFF를 뺀 모두). 바의 단추는 쓸 수 있는 것이 하나면 그 기능,
// 둘 이상이면 ⚡(누르면 고른 것을 한 줄로 펼침), 없으면 숨김. 앱 QuickMenu와 같은 규칙

/** 기능 차례(처음 순서. 바꾼 순서는 prefs.quickOrder, quickOrder로 읽는다) */
// 읽을 성경(text)·여러 역본(parallel)·원문분해보기(original)는 JC가 더함(2026-12-19: 하나만 골라 두면 한 번에 간다)
// quick(퀵 메뉴 설정, 번개)도 한 항목이라 뺄 수 있다. 앞의 세로선은 없앴다(JC 2026-12-20, 앱과 같음)
// 설정을 바로 바꾸는 단추(2026-12-20 JC): 바 위/아래, 책을 고른 뒤 절까지 선택, 역본대조 1단(역본명 보이기는 2026-12-21 뺌: 성경 이름 표시로),
// 함께 읽을 성경 이름·이름 위치(누를 때마다 다음 값)
// 앱 8.0.9 따라가기(2026-12-20): 차례를 앱 QuickMenu.MODES와 같게(번개 맨 앞). 더한 것: 분해 항목 선택(원문분해 모드에만)·줄 간격·
// 절 사이 간격·숨긴 메모 연필·야간 모드·테마 차례·목록 열기 넷·전체 화면·화면 켜 두기·이동 버튼 표시·옆으로 밀기·장 넘김 애니메이션·
// 오디오 자동 읽음 체크·절 구분선. 밝게/어둡게(theme)는 앱처럼 야간 모드(night)로 합쳤다(넣어 둔 사람은 야간 모드로).
// 앱에서 웹에 없는 것: 최근목록 창·메모 자리·메모 크기·자동 스크롤·여러 절 선택·화면 회전·볼륨키
// 다운로드(2026-12-24 JC, 앱 8.0.10 data_manage '데이터 관리 및 다운로드'): 웹의 '데이터 관리'는 동기화·백업 창이라 받기 창을 연다.
// 키를 data_manage로 하지 않은 것은 웹 ☰ 메뉴의 data_manage(백업 창)와 헷갈리지 않게
export const QUICK_ITEMS = ['quick', 'search', 'text', 'parallel', 'parallel_on', 'one_column', 'par_names', 'par_names_pos',
  'original', 'layers', 'font', 'line_gap', 'verse_gap', 'memo', 'memo_mark', 'night', 'theme_next', 'bookmark', 'bookmarks', 'highlights',
  'memos', 'read_table', 'fullscreen', 'keep_on', 'bar_bottom', 'nav', 'swipe', 'swipe_anim', 'verse_after_book', 'audio_read', 'divider',
  'settings', 'download', 'words_ltr', 'scroll_handle', 'ruby', 'app_font'];
/** 예전에 꺼 두던 기능. 지금은 고른 적이 없으면 번개만 켜지므로(앱 8.0.9) 예전 'all' 고르기에서 옮길 때만 쓴다 */
export const QUICK_DEFAULT_OFF = new Set(['bar_bottom', 'verse_after_book', 'one_column', 'par_names', 'par_names_pos',
  'layers', 'line_gap', 'verse_gap', 'memo_mark', 'night', 'theme_next', 'bookmarks', 'highlights', 'memos', 'read_table', 'fullscreen',
  'keep_on', 'nav', 'swipe', 'swipe_anim', 'audio_read', 'divider', 'download', 'words_ltr', 'scroll_handle', 'ruby', 'app_font']);
/** 누르면 그 자리에서 켜고 끄는 기능(켜졌으면 빗금 아이콘, 2026-12-20 JC). 바 위/아래는 누르면 갈 쪽 화살표라 넣지 않는다 */
export const QUICK_TOGGLES = new Set(['parallel_on', 'verse_after_book', 'one_column', 'memo_mark', 'night', 'fullscreen',
  'keep_on', 'swipe', 'swipe_anim', 'audio_read', 'divider', 'words_ltr', 'scroll_handle']);
/** 누를 때마다 설정 목록의 다음 값으로 도는 기능(앱 CYCLES). 바꾼 값을 '이름: 값'으로 알린다 */
// 발음 표시 크기(ruby, 앱 8.0.11): 끔 → 50% → 60% → 70% → 80% → 끔. 읽기 표가 있는 성경을 볼 때만 보인다(app.js quickAvailable)
// 앱 글꼴(app_font, 앱 8.2.5, 2027-01-01 JC): 적용 안 함 → 화면 글씨에 → 모든 역본까지
export const QUICK_CYCLES = new Set(['par_names', 'par_names_pos', 'line_gap', 'verse_gap', 'nav', 'theme_next', 'ruby', 'app_font']);
/** 원문분해 모드에만 있는 기능(앱 분해 항목 선택은 원문분해 본문이 있을 때만) */
export const QUICK_IL_ONLY = new Set(['layers']);
/**
 * 원문분해 모드에 없는 기능(메뉴에서도 .rd-only). 원문분해보기는 이미 그 모드라 뺀다. 읽을 성경도 뺀다(2026-12-19 JC: 66권을 원문으로
 * 보는 곳이라 원문은 책에 따라 저절로, 앱 원문 모드와 같음). 여러 역본은 그 모드의 병행 역본 고르기로
 */
// 역본대조 1단은 본문 화면의 대조 보기에만 쓰이므로 원문분해 모드에서 뺀다
export const QUICK_RD = new Set(['search', 'text', 'original', 'memo', 'bookmark', 'one_column']);

/**
 * 고른 기능(QUICK_ITEMS 차례). prefs.quickItems가 없으면 예전 한 가지 고르기(prefs.quickMenu)에서 옮긴다:
 * 기능 하나면 그것만, 'none'이면 없음, 'all'이면 QUICK_DEFAULT_OFF를 뺀 모두, 고른 적이 없으면 번개만(앱 8.0.9)
 */
export function quickItems(prefs) {
  const order = quickOrder(prefs);
  const saved = prefs?.quickItems;
  // 밝게/어둡게(theme)는 야간 모드로 합쳤다(앱 QuickMenu.items와 같음)
  if (Array.isArray(saved)) return order.filter((k) => saved.includes(k) || (k === 'night' && saved.includes('theme')));
  const old = prefs?.quickMenu;
  if (old === 'theme') return ['night'];
  if (QUICK_ITEMS.includes(old)) return [old];
  if (old === 'none') return [];
  if (old === 'all') return order.filter((k) => !QUICK_DEFAULT_OFF.has(k));
  // 고른 적이 없으면 번개(퀵 메뉴 설정)만(앱 8.0.9 e2a36224): 바 단추가 바로 퀵 메뉴 설정을 열어 무엇을 넣을 수 있는지 먼저 보게
  return ['quick'];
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
  // 번개는 늘 맨 앞(앱 8.0.9: 항목이 많아져 끝에 두면 끌어 올리기 힘들다. 저장한 차례에서도 앞으로)
  out.splice(out.indexOf('quick'), 1);
  out.unshift('quick');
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
  return items.filter((k) => (il ? !QUICK_RD.has(k) : !QUICK_IL_ONLY.has(k)));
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

/** 테마 차례(앱 ReaderTheme.next): 목록에서 지금 테마의 다음, 지금 색이 테마가 아니면(사용자 지정) 첫 테마 */
export function nextThemeKey(keys, now) {
  const i = keys.indexOf(now);
  return i < 0 ? keys[0] : keys[(i + 1) % keys.length];
}

/**
 * 줄 간격·절 사이 간격 단추의 아이콘(앱 QuickMenu.spacingIcon): 누르면 될 다음 간격대로 그린 줄들. level은 다음 값의 차례 번호.
 * 24칸 안의 막대 [x, y, 너비](높이 2)
 */
export function spacingBars(verse, level) {
  const out = [];
  if (!verse) {
    const gaps = [1.1, 2, 3, 4.4, 6.5];
    const g = gaps[Math.min(Math.max(0, level), gaps.length - 1)];
    const n = Math.floor((20 + g) / (2 + g));
    let y = (24 - (n * 2 + (n - 1) * g)) / 2;
    for (let i = 0; i < n; i++, y += 2 + g) out.push([3, +y.toFixed(2), i === n - 1 ? 12 : 18]);
  } else {
    const gaps = [2, 3.5, 5, 7, 9, 12];
    const g = gaps[Math.min(Math.max(0, level), gaps.length - 1)];
    let y = (24 - (12 + g)) / 2;
    out.push([3, +y.toFixed(2), 18], [3, +(y + 4).toFixed(2), 12]);
    y += 6 + g;
    out.push([3, +y.toFixed(2), 18], [3, +(y + 4).toFixed(2), 12]);
  }
  return out;
}

// ---- 퀵 메뉴 설정 창의 '사용 중'과 묶음(앱 QuickGroups, 8.0.9) ----
// 사용 중은 쓰는 기능만 차례대로 두고 그 안에서만 순서를 바꾼다. 쓰지 않는 기능은 아래 묶음에 고정 차례로 둔다.
// 묶음에서 체크해도 그 자리에 있다가 '체크한 것 모으기'를 누르면 사용 중 끝으로 올라간다(바로 올리면 실수로 누른 줄이 사라져
// 다시 찾기 힘들다). 번개(quick)는 묶음에 없고, 사용 중이면 그 맨 앞, 아니면 사용 중 머리 줄 앞에 홀로 있다.
// 웹은 체크하는 즉시 저장한다(앱은 확인을 눌러야): 체크한 것(checked = prefs.quickItems)이 곧 쓰는 기능이고, active는 창에 보이는
// 사용 중 차례(창을 열 때 checked로 다시 만든다)

export const QUICK_BOLT = 'quick';
/** 묶음마다의 기능(차례 고정, 앱 GROUPS를 웹 이름으로. 웹에 없는 기능은 뺐고 웹에만 있는 역본명 보이기는 성경·원문에) */
export const QUICK_GROUPS = [
  ['text', 'parallel', 'parallel_on', 'one_column', 'par_names', 'par_names_pos', 'original', 'layers', 'download'],
  ['font', 'app_font', 'line_gap', 'verse_gap', 'night', 'theme_next', 'divider', 'words_ltr', 'ruby'],
  ['memo', 'memo_mark'],
  ['scroll_handle', 'audio_read', 'verse_after_book'],
  ['fullscreen', 'keep_on', 'bar_bottom', 'nav', 'swipe', 'swipe_anim'],
  ['bookmark', 'bookmarks', 'highlights', 'memos', 'read_table', 'search', 'settings'],
];

/** g번 묶음의 기능 전부(어느 묶음에도 없는 새 기능은 마지막 묶음 끝에) */
export function groupItems(g) {
  const out = QUICK_GROUPS[g].filter((m) => QUICK_ITEMS.includes(m));
  if (g === QUICK_GROUPS.length - 1) {
    for (const m of QUICK_ITEMS) if (m !== QUICK_BOLT && !QUICK_GROUPS.some((x) => x.includes(m))) out.push(m);
  }
  return out;
}

/** g번 묶음에 지금 보일 기능: 사용 중이 아닌 것 */
export const groupShown = (g, active) => groupItems(g).filter((m) => !active.includes(m));

/** 창을 열 때의 사용 중: 체크한 것을 저장한 순서대로(번개는 맨 앞) */
export function activeOf(prefs) {
  const on = quickItems(prefs);
  return quickOrder(prefs).filter((m) => on.includes(m));
}

/** 체크한 것 모으기: 사용 중이 아닌데 체크한 것을 사용 중 끝으로(번개는 맨 앞, 나머지는 묶음 차례). 새 배열 */
export function gatherChecked(active, checked) {
  const out = active.slice();
  if (checked.includes(QUICK_BOLT) && !out.includes(QUICK_BOLT)) out.unshift(QUICK_BOLT);
  for (let g = 0; g < QUICK_GROUPS.length; g++) {
    for (const m of groupItems(g)) if (checked.includes(m) && !out.includes(m)) out.push(m);
  }
  return out;
}

/** 해제한 것 빼기: 사용 중에서 체크를 푼 것을 묶음으로 돌려보낸다. 새 배열 */
export const removeUnchecked = (active, checked) => active.filter((m) => checked.includes(m));

/**
 * 저장할 순서(prefs.quickOrder): 사용 중 차례 + 아직 모으지 않은 체크(묶음 차례) + 나머지 QUICK_ITEMS 차례. 번개는 늘 맨 앞
 */
export function orderFrom(active, checked) {
  const out = gatherChecked(active.filter((m) => checked.includes(m)), checked);
  for (const m of active) if (!out.includes(m)) out.push(m);
  for (const m of QUICK_ITEMS) if (!out.includes(m)) out.push(m);
  out.splice(out.indexOf(QUICK_BOLT), 1);
  out.unshift(QUICK_BOLT);
  return out;
}
