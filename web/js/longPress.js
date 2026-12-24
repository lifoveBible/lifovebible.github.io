// 줄을 꾹 눌러 끌기(앱 2026-12-20 JC: 손잡이만 잡던 방식에 더해 줄 아무 데나 꾹 누르면 들어 옮긴다. 손잡이는 그대로).
// 퀵 메뉴 설정·메뉴 설정·함께 읽을 성경 선택 목록이 같이 쓴다. 짧게 누르기(체크)와 스크롤은 예전 그대로

/** 꾹 누르는 시간(ms). 안드로이드 기본 길게 누르기와 비슷하게 */
export const LONG_PRESS_MS = 500;
/** 이만큼(px) 움직이면 꾹 누르기가 아니라 스크롤로 본다 */
const SLOP = 8;

/** 손잡이 모양: 두 줄(앱 ic_drag_handle과 같음). 예전 웹은 글자 ≡(세 줄)였다 */
export const GRIP_SVG = '<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">'
  + '<path fill="currentColor" d="M20 9H4v2h16V9zM4 15h16v-2H4v2z"/></svg>';

/**
 * row를 꾹 누르면 start(ev, done)를 부른다. ev는 손잡이 pointerdown처럼 쓸 수 있는 값(pointerId·clientY·currentTarget=row).
 * 끄는 쪽은 row.setPointerCapture로 움직임을 받고, 끝나면 done()을 부른다.
 * skip: 이 선택자 안을 누르면 기다리지 않는다(손잡이·색 점처럼 따로 하는 단추)
 */
export function longPressDrag(row, start, skip = '.grip') {
  let timer = 0, x0 = 0, y0 = 0, pointerId = 0, active = false, suppress = false;
  const clear = () => { clearTimeout(timer); timer = 0; };
  row.addEventListener('pointerdown', (e) => {
    if (e.button !== 0 || active || (skip && e.target.closest(skip))) return;
    x0 = e.clientX;
    y0 = e.clientY;
    pointerId = e.pointerId;
    clear();
    timer = setTimeout(() => {
      timer = 0;
      active = true;
      suppress = true; // 손을 뗄 때의 누르기(체크 바꾸기)는 버린다
      navigator.vibrate?.(15);
      start({ pointerId, clientY: y0, button: 0, currentTarget: row, preventDefault() {} }, () => {
        active = false;
        setTimeout(() => { suppress = false; }, 400); // 누르기가 오지 않는 경우(마우스를 줄 밖에서 뗌)에도 풀리게
      });
    }, LONG_PRESS_MS);
  });
  row.addEventListener('pointermove', (e) => {
    if (timer && Math.hypot(e.clientX - x0, e.clientY - y0) > SLOP) clear();
  });
  row.addEventListener('pointerup', clear);
  row.addEventListener('pointercancel', clear);
  // 끄는 동안 브라우저가 화면을 스크롤하지 않게(줄은 touch-action이 기본이라 막지 않으면 스크롤이 가져가 pointercancel이 온다)
  row.addEventListener('touchmove', (e) => { if (active && e.cancelable) e.preventDefault(); }, { passive: false });
  // 꾹 누를 때 뜨는 길게 누르기 메뉴(글자 고르기·복사)를 막는다
  row.addEventListener('contextmenu', (e) => { if (active || timer) e.preventDefault(); });
  row.addEventListener('click', (e) => {
    if (!suppress) return;
    suppress = false;
    e.preventDefault();
    e.stopPropagation();
  }, true);
}

/**
 * el을 꾹 누르거나(손가락·마우스 왼쪽) 오른쪽 클릭하면 fn()을 부른다(받기 창의 지우기 선택 모드, 앱 setOnItemLongClickListener).
 * 꾹 누른 뒤 손을 뗄 때 오는 누르기(click)는 버린다. 안드로이드 크롬은 꾹 누르면 contextmenu도 보내므로 한 번만 부른다
 */
export function onLongPress(el, fn) {
  let timer = 0, x0 = 0, y0 = 0, firedAt = 0, swallowUntil = 0;
  const clear = () => { clearTimeout(timer); timer = 0; };
  const fire = () => {
    firedAt = Date.now();
    navigator.vibrate?.(15);
    fn();
  };
  el.addEventListener('pointerdown', (e) => {
    if (e.button !== 0) return;
    x0 = e.clientX;
    y0 = e.clientY;
    clear();
    timer = setTimeout(() => {
      timer = 0;
      swallowUntil = Date.now() + 1000; // 손을 뗄 때의 누르기만 버린다(오른쪽 클릭 뒤의 다음 누르기는 그대로)
      fire();
    }, LONG_PRESS_MS);
  });
  el.addEventListener('pointermove', (e) => {
    if (timer && Math.hypot(e.clientX - x0, e.clientY - y0) > SLOP) clear();
  });
  el.addEventListener('pointerup', clear);
  el.addEventListener('pointercancel', clear);
  el.addEventListener('contextmenu', (e) => {
    e.preventDefault();
    if (Date.now() - firedAt < 1000) return; // 꾹 누르기로 이미 불렀다
    clear();
    fire();
  });
  el.addEventListener('click', (e) => {
    if (Date.now() > swallowUntil) return;
    swallowUntil = 0;
    e.preventDefault();
    e.stopPropagation();
  }, true);
}
