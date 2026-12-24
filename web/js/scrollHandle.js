// 스크롤 손잡이(2026-12-22 JC, 앱 8.0.10 ScrollHandle과 같음).
// 주석·원문분해 상자 안 스크롤이 손가락(휠)을 가져가 본문 화면 전체를 움직이기 어려웠다. 안쪽 스크롤이 있는(넘치는) 상자가
// 본문 화면에 보이면 작은 반투명 원을 띄우고, 원을 끌면 상자가 아니라 창(window)이 스크롤된다(보통 스크롤처럼 끈 만큼, 놓으면 관성).
// 원은 손가락을 따라가다 놓으면 제자리로 튕겨 돌아온다. 꾹 누르면 옮기기: 아래 가운데에 휴지통이 나오고, 거기 놓으면 끈다.
// 톡 누르기는 아무 일도 하지 않는다. 위치는 창 크기에 대한 원 가운데의 비율.

/** 처음 자리: 오른손 엄지가 닿는 오른쪽 아래(앱 DEFAULT_X·Y) */
export const HANDLE_DEFAULT = { x: 0.84, y: 0.78 };
const RADIUS = 24; // 지름 48px
const MARGIN = 6;
const TRASH_R = 28;
const LONG_PRESS = 500;
const SLOP = 8;

/** 원 가운데를 화면 안으로 */
export function clampCenter(v, size) {
  const lo = RADIUS + MARGIN, hi = size - RADIUS - MARGIN;
  return hi < lo ? lo : Math.max(lo, Math.min(hi, v));
}

/** 저장한 비율을 0~1로(잘못된 값이면 처음 자리) */
export function handlePos(x, y) {
  const ok = (v) => typeof v === 'number' && Number.isFinite(v);
  return {
    x: ok(x) ? Math.max(0, Math.min(1, x)) : HANDLE_DEFAULT.x,
    y: ok(y) ? Math.max(0, Math.min(1, y)) : HANDLE_DEFAULT.y,
  };
}

/**
 * 상자 하나가 손잡이를 띄울 만한가: 안쪽 스크롤이 있고(넘침), 본문 화면(area: top·bottom)에 24px 이상 보인다.
 * box: { scrollHeight, clientHeight, top, bottom }(getBoundingClientRect의 위아래). 넘치지 않는 상자는 끌기가 그대로 창으로 가므로 필요 없다
 */
export function boxNeedsHandle(box, area) {
  if (box.scrollHeight <= box.clientHeight + 1) return false;
  const top = Math.max(box.top, area.top), bottom = Math.min(box.bottom, area.bottom);
  return bottom - top >= 24;
}

/**
 * 스크롤 상자의 위아래 흐림(앱 BoxScroll의 세로 fading edge, 2026-12-20): 위로 가린 글이 있으면 top, 아래로 남은 글이 있으면 bottom.
 * box: { scrollTop, scrollHeight, clientHeight }. 1px은 반올림 차이로 본다
 */
export function boxFades(box) {
  if (box.scrollHeight <= box.clientHeight + 1) return { top: false, bottom: false };
  return { top: box.scrollTop > 1, bottom: box.scrollTop + box.clientHeight < box.scrollHeight - 1 };
}

/**
 * 손잡이를 만든다. host: { scrollBy(dy), onMoved(x, y), onRemoved(), label }.
 * 돌려주는 것: setWanted(on), setPos(x, y), hide()
 */
export function createScrollHandle(host) {
  const el = document.createElement('div');
  el.className = 'scroll-handle';
  el.setAttribute('role', 'button');
  el.setAttribute('aria-label', host.label || '');
  el.innerHTML = '<svg viewBox="-12 -12 24 24" aria-hidden="true"><path d="M0 -9L5 -3H-5zM0 9L-5 3H5z" fill="currentColor"/></svg>';
  const trash = document.createElement('div');
  trash.className = 'scroll-trash';
  trash.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M6 19c0 1.1 0.9 2 2 2h8c1.1 0 2-0.9 2-2V7H6v12zM8 9h8v10H8V9zm7.5-5l-1-1h-5l-1 1H5v2h14V4z"/></svg>';
  document.body.append(trash, el);

  let pos = { ...HANDLE_DEFAULT };
  let wanted = false, hideTimer = 0;
  let mode = 0; // 0 없음, 1 누름, 2 스크롤, 3 옮기기
  let downX = 0, downY = 0, lastY = 0, offset = 0, offsetBase = 0, grabX = 0, grabY = 0, moveX = 0, moveY = 0;
  let pressTimer = 0, overTrash = false, pointerId = null;
  let samples = []; // 놓을 때 속도를 재는 최근 움직임 [{t, y}]
  let flingRaf = 0;

  const baseX = () => clampCenter(pos.x * innerWidth, innerWidth);
  const baseY = () => clampCenter(pos.y * innerHeight, innerHeight);
  function place() {
    const x = mode === 3 ? moveX : baseX();
    const y = mode === 3 ? moveY : baseY() + offset;
    el.style.transform = `translate(${x - RADIUS}px, ${y - RADIUS}px) scale(${mode === 3 ? (overTrash ? 0.7 : 1.2) : 1})`;
  }
  function show(on) {
    el.classList.toggle('shown', on);
    if (!on) el.classList.remove('active');
  }
  function stopFling() {
    if (flingRaf) cancelAnimationFrame(flingRaf);
    flingRaf = 0;
  }
  /** 놓을 때의 속도(px/ms, 양수면 아래 내용 쪽으로)로 창을 계속 움직이다 서서히 멈춘다 */
  function fling(v) {
    stopFling();
    let last = performance.now();
    const step = (now) => {
      const dt = Math.min(48, now - last);
      last = now;
      host.scrollBy(v * dt);
      v *= Math.pow(0.995, dt); // 1초에 약 0.7%만 남음
      flingRaf = Math.abs(v) > 0.02 ? requestAnimationFrame(step) : 0;
    };
    flingRaf = requestAnimationFrame(step);
  }
  function springBack() {
    if (!offset) return;
    el.classList.add('spring');
    offset = 0;
    place();
    setTimeout(() => el.classList.remove('spring'), 380);
  }
  function startMove() {
    if (mode !== 1) return;
    navigator.vibrate?.(30);
    moveX = baseX();
    moveY = baseY() + offset;
    offset = 0;
    grabX = downX - moveX;
    grabY = lastY - moveY;
    mode = 3;
    overTrash = false;
    el.classList.add('moving');
    trash.classList.add('shown');
    place();
  }
  function trashCenter() {
    return { x: innerWidth / 2, y: innerHeight - TRASH_R - 36 };
  }
  function end(up) {
    clearTimeout(pressTimer);
    if (mode === 2 && up) {
      // 마지막 100ms의 움직임으로 속도를 잰다
      const now = performance.now();
      const recent = samples.filter((s) => now - s.t <= 100);
      if (recent.length >= 2) {
        const a = recent[0], b = recent[recent.length - 1];
        const v = -(b.y - a.y) / Math.max(1, b.t - a.t);
        if (Math.abs(v) > 0.3) fling(v);
      }
    }
    if (mode === 3) {
      el.classList.remove('moving');
      trash.classList.remove('shown', 'hot');
      if (up && overTrash) {
        overTrash = false;
        mode = 0;
        wanted = false;
        show(false);
        host.onRemoved();
        return;
      }
      pos = { x: Math.max(0, Math.min(1, moveX / innerWidth)), y: Math.max(0, Math.min(1, moveY / innerHeight)) };
      host.onMoved(pos.x, pos.y);
      overTrash = false;
      mode = 0;
      place();
    } else {
      mode = 0;
      springBack();
    }
    el.classList.remove('active');
    if (!wanted) hideLater();
  }
  function hideLater() {
    clearTimeout(hideTimer);
    hideTimer = setTimeout(() => { if (!wanted && mode === 0) show(false); }, 600);
  }

  el.addEventListener('pointerdown', (e) => {
    if (!el.classList.contains('shown') || mode) return;
    e.preventDefault();
    e.stopPropagation();
    stopFling();
    clearTimeout(hideTimer);
    pointerId = e.pointerId;
    el.setPointerCapture(e.pointerId);
    mode = 1;
    downX = e.clientX;
    downY = lastY = e.clientY;
    offsetBase = offset;
    el.classList.remove('spring');
    el.classList.add('active');
    samples = [{ t: performance.now(), y: e.clientY }];
    pressTimer = setTimeout(startMove, LONG_PRESS);
  });
  el.addEventListener('pointermove', (e) => {
    if (e.pointerId !== pointerId || !mode) return;
    e.preventDefault();
    if (mode === 1 && Math.hypot(e.clientX - downX, e.clientY - downY) > SLOP) {
      clearTimeout(pressTimer);
      mode = 2;
      downY = lastY = e.clientY;
    }
    if (mode === 2) {
      // 위아래만(옆으로는 무시). 위로 끌면 본문이 올라가 다음 내용이 나온다
      const d = lastY - e.clientY;
      if (d) host.scrollBy(d);
      lastY = e.clientY;
      const by = baseY();
      offset = Math.max(RADIUS + MARGIN - by, Math.min(innerHeight - RADIUS - MARGIN - by, offsetBase + e.clientY - downY));
      samples.push({ t: performance.now(), y: e.clientY });
      if (samples.length > 20) samples.shift();
      place();
    } else if (mode === 3) {
      moveX = clampCenter(e.clientX - grabX, innerWidth);
      moveY = clampCenter(e.clientY - grabY, innerHeight);
      const t = trashCenter();
      const over = Math.hypot(moveX - t.x, moveY - t.y) <= TRASH_R + RADIUS;
      if (over !== overTrash) {
        overTrash = over;
        trash.classList.toggle('hot', over);
        if (over) navigator.vibrate?.(10);
      }
      place();
    }
  });
  el.addEventListener('pointerup', (e) => { if (e.pointerId === pointerId) end(true); });
  el.addEventListener('pointercancel', (e) => { if (e.pointerId === pointerId) end(false); });
  el.addEventListener('contextmenu', (e) => e.preventDefault()); // 꾹 누르기에 브라우저 메뉴가 뜨지 않게
  // 다른 곳을 만지거나 휠을 돌리면 관성을 멈춘다
  addEventListener('pointerdown', stopFling, true);
  addEventListener('wheel', stopFling, { passive: true });
  addEventListener('resize', () => place());
  place();

  return {
    /** 원을 보일지(설정이 켜져 있고 넘치는 상자가 화면에 있을 때). 사라질 때는 잠깐 기다려 깜빡이지 않게 */
    setWanted(on) {
      if (wanted === on) return;
      wanted = on;
      if (on) {
        clearTimeout(hideTimer);
        show(true);
      } else if (mode === 0) {
        hideLater();
      }
    },
    setPos(x, y) {
      pos = handlePos(x, y);
      place();
    },
    hide() {
      wanted = false;
      clearTimeout(hideTimer);
      show(false);
    },
  };
}
