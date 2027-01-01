// '함께 읽을 성경·주석 선택' 목록(앱 InterlinearView.pickParallel·PickList, 2026-12-19 JC: 앱과 똑같이).
// 본문 화면의 역본 고르기 창(app.js openVerPicker 'multi')과 원문분해보기의 병행 고르기(interlinear.js pickParallel)가 같이 쓴다.
// 맨 위 고정 줄 '읽을 성경: ○○' + 모두 해제, 목록이 스크롤되면 고른 이름 줄, 줄마다 ✓·이름·≡ 손잡이, 주석은 구분선 아래,
// 원문분해 본문은 이름 앞에 '* '와 목록 아래 각주. 저장(순서·고른 것)은 부르는 쪽이 콜백으로 한다
import { isLla, LLA_MARK } from './verOrder.js';
import { longPressDrag, GRIP_SVG } from './longPress.js';

const el = (tag, cls, text) => {
  const e = document.createElement(tag);
  if (cls) e.className = cls;
  if (text != null) e.textContent = text;
  return e;
};

/**
 * @param {object} o
 * @param {{key: string, name: string, comment?: boolean}[]} o.items 목록 차례(역본·원문분해 본문 먼저, 주석 뒤)
 * @param {Set<string>} o.checked 고른 키들(이 부품이 고친다)
 * @param {string} o.mainName 읽을 성경 이름(맨 위 고정 줄)
 * @param {string[]} o.foot 각주 종류 이름들(verOrder.footKinds). 비면 각주 없음
 * @param {HTMLElement} o.scroller 목록이 들어 있는 스크롤 칸(고른 이름 줄을 보일지, 끌 때 저절로 스크롤)
 * @param {(keys: string[]) => void} o.onVersionOrder 역본 줄의 차례가 바뀌었을 때(목록의 역본 줄 차례)
 * @param {((keys: string[]) => void)|null} o.onCommentOrder 주석 줄 차례. null이면 주석 줄은 옮길 수 없다
 * @param {() => void} [o.onChange] 체크가 바뀌었을 때
 * @param {(key: string) => string} [o.colorOf] 색 점의 색(CSS). 빈 글이면 본문 글자색. 없으면 색 점을 두지 않는다
 * @param {(key: string) => {color: string, font: string, bold: boolean, italic: boolean}} [o.lookOf] 이름을 본문에 보이는 모양으로
 *   (역본 색·글꼴·굵게·기울임, 앱 PickList.row 2027-01-01 JC). 글꼴이 없으면 기본 글꼴(앱 글꼴 '화면 글씨에'를 넣지 않음)
 * @param {(item: object) => Promise<any>} [o.onDot] 색 점을 눌렀을 때(색 창). 끝나면 점 색을 다시 칠한다
 * @param {boolean} [o.single] 하나만 고르기(읽을 성경 선택, 앱 pickText의 PickList single). 맨 위 '읽을 성경' 줄과 모두 해제는 없고
 *   고른 이름 줄을 늘 보인다(앱 chosenLine)
 * @param {object} o.S 문구
 * @param {(el: HTMLElement, text: string) => void} o.label 화면 읽기 이름 붙이기
 */
export function createPickList(o) {
  const { checked, S, scroller } = o;
  const wrap = el('div', 'pick');
  // 맨 위 고정 줄: 무엇과 함께 볼 목록인지(누를 수 없음)와 모두 해제. 목록을 밀어도 남는다(sticky)
  const top = el('div', 'pick-top');
  const head = el('div', 'pick-head');
  const main = el('b', 'pick-main', S.mainBibleIs(o.mainName));
  // 모두 해제(앱 2026-12-16): 이 창의 체크만 푼다(확인해야 적용). 하나라도 골랐을 때만 보인다
  const clear = el('button', 'link pick-clear', S.parallelClearAll);
  clear.type = 'button';
  head.append(main, clear);
  // 목록이 길어 스크롤이 생기면 고른 이름을 고정해 보인다. 이름을 누르면 그 줄이 목록 맨 위로(앱 2026-12-15)
  const chosen = el('p', 'pick-chosen');
  chosen.hidden = true;
  if (o.single) top.append(chosen);
  else top.append(head, chosen);

  const list = el('ul', 'pick-list');
  let firstComment = true;
  for (const it of o.items) {
    const li = el('li', 'pick-row');
    li.dataset.key = it.key;
    li.dataset.group = it.comment ? 'c' : 'v';
    if (it.comment && firstComment) {
      firstComment = false;
      if (list.childElementCount) li.classList.add('first-comment'); // 역본과 주석 사이 구분선(앱 2026-12-15)
    }
    li.tabIndex = 0;
    li.setAttribute('role', o.single ? 'radio' : 'checkbox');
    const mark = el('span', 'pick-mark');
    mark.setAttribute('aria-hidden', 'true');
    const name = el('span', 'pick-name', isLla(it.key) ? LLA_MARK + it.name : it.name);
    const grip = el('button', 'grip');
    grip.type = 'button';
    grip.innerHTML = GRIP_SVG; // 두 줄 손잡이(앱과 같음)
    o.label(grip, S.menuDragItem(it.name));
    // 주석 줄을 옮길 수 없으면 손잡이 자리만 남긴다(이름 끝이 줄마다 맞게)
    if (it.comment && !o.onCommentOrder) grip.style.visibility = 'hidden';
    else {
      grip.addEventListener('pointerdown', (e) => drag(e, li));
      grip.addEventListener('keydown', (e) => keyMove(e, li));
      longPressDrag(li, (e, done) => drag(e, li, done), '.grip, .pick-dot'); // 줄을 꾹 눌러도 끈다
    }
    li.append(mark, name);
    if (o.colorOf) {
      // 색 점: 손잡이 왼쪽(앱 2026-12-15). 주석에도(주석 색도 역본과 같은 ver_setting)
      const dot = el('button', 'pick-dot');
      dot.type = 'button';
      dot.append(el('span'));
      o.label(dot, `${S.colorTitle}: ${it.name}`);
      dot.addEventListener('click', async () => {
        await o.onDot?.(it);
        paintDots();
        paintNames(); // 색 창에서 바꾼 색·글꼴·모양을 이름에도 바로
      });
      li.append(dot);
    }
    li.append(grip);
    li.addEventListener('click', (e) => {
      if (e.target.closest('.grip, .pick-dot')) return;
      toggle(it.key);
    });
    li.addEventListener('keydown', (e) => {
      if (e.target !== li || (e.key !== ' ' && e.key !== 'Enter')) return;
      e.preventDefault();
      toggle(it.key);
    });
    list.append(li);
  }
  wrap.append(top, list);
  if (o.foot.length) wrap.append(el('p', 'pick-foot', LLA_MARK + o.foot.join(' · ')));

  function toggle(key) {
    if (o.single) {
      // 하나만: 고른 줄을 다시 눌러도 풀지 않는다(읽을 성경은 하나 꼭 있어야 한다)
      checked.clear();
      checked.add(key);
    } else if (!checked.delete(key)) checked.add(key);
    refresh();
    o.onChange?.();
  }
  clear.addEventListener('click', () => {
    checked.clear();
    refresh();
    o.onChange?.();
  });

  const rows = () => [...list.children];
  const keysOf = (group) => rows().filter((li) => li.dataset.group === group).map((li) => li.dataset.key);
  const saveGroup = (group) => (group === 'c' ? o.onCommentOrder?.(keysOf('c')) : o.onVersionOrder(keysOf('v')));

  /** 체크 표시·모두 해제·고른 이름 줄을 지금 상태로 */
  function refresh() {
    for (const li of rows()) {
      const on = checked.has(li.dataset.key);
      li.querySelector('.pick-mark').textContent = on ? '✓' : '';
      li.setAttribute('aria-checked', String(on));
    }
    clear.hidden = !checked.size;
    // 목록을 그린 뒤에야 스크롤이 생기는지 안다
    requestAnimationFrame(drawChosen);
  }

  function drawChosen() {
    const picked = rows().filter((li) => checked.has(li.dataset.key));
    chosen.replaceChildren('✓ ');
    picked.forEach((li, i) => {
      if (i) chosen.append(' · ');
      const b = el('button', 'link', li.querySelector('.pick-name').textContent);
      b.type = 'button';
      b.addEventListener('click', () => {
        scroller.scrollTop += li.getBoundingClientRect().top - top.getBoundingClientRect().bottom;
        li.focus({ preventScroll: true });
      });
      chosen.append(b);
    });
    // 스크롤이 없으면 목록에 다 보이므로 숨긴다. 줄이 보이면 칸 높이가 바뀌므로 숨긴 채로 잰다
    chosen.hidden = true;
    chosen.hidden = !picked.length || !o.single && scroller.scrollHeight <= scroller.clientHeight;
  }

  /** 손잡이에서 ↑ ↓: 같은 묶음(역본·주석) 안에서 한 칸 */
  function keyMove(e, li) {
    const dir = e.key === 'ArrowUp' ? -1 : e.key === 'ArrowDown' ? 1 : 0;
    if (!dir) return;
    e.preventDefault();
    const other = dir < 0 ? li.previousElementSibling : li.nextElementSibling;
    if (!other || other.dataset.group !== li.dataset.group) return;
    if (dir < 0) other.before(li);
    else other.after(li);
    fixDivider();
    li.querySelector('.grip').focus();
    saveGroup(li.dataset.group);
    refresh();
  }

  /**
   * 손잡이를 끄는 동안 이웃 줄을 앞뒤로 옮긴다(손가락이 이웃 줄 가운데를 넘으면 자리를 바꿈, 메뉴 설정 dragMenuItem과 같은 방법:
   * 끄는 줄을 옮기면 손잡이가 문서에서 잠깐 빠져 pointer capture가 풀린다). 같은 묶음 안에서만(구분선을 넘지 않음). 놓으면 저장
   */
  function drag(e, li, done) {
    if (e.button !== 0) return;
    e.preventDefault();
    const grip = e.currentTarget, group = li.dataset.group;
    grip.setPointerCapture(e.pointerId);
    li.classList.add('dragging');
    let y = e.clientY;
    const mid = (x) => { const r = x.getBoundingClientRect(); return r.top + r.height / 2; };
    const same = (x) => x && x.dataset.group === group;
    const place = () => {
      let prev = li.previousElementSibling, next = li.nextElementSibling;
      while (same(prev) && y < mid(prev)) { list.insertBefore(prev, li.nextElementSibling); prev = li.previousElementSibling; }
      while (same(next) && y > mid(next)) { list.insertBefore(next, li); next = li.nextElementSibling; }
    };
    const EDGE = 48;
    const timer = setInterval(() => {
      const r = scroller.getBoundingClientRect();
      const step = y < r.top + EDGE ? -8 : y > r.bottom - EDGE ? 8 : 0;
      if (!step) return;
      scroller.scrollTop += step;
      place();
    }, 16);
    const move = (ev) => { y = ev.clientY; place(); };
    const end = () => {
      clearInterval(timer);
      grip.removeEventListener('pointermove', move);
      grip.removeEventListener('pointerup', end);
      grip.removeEventListener('pointercancel', end);
      li.classList.remove('dragging');
      done?.();
      fixDivider();
      saveGroup(group);
      refresh();
    };
    grip.addEventListener('pointermove', move);
    grip.addEventListener('pointerup', end);
    grip.addEventListener('pointercancel', end);
  }

  /** 구분선은 첫 주석 줄 위에(주석끼리 옮기면 첫 줄이 바뀐다) */
  function fixDivider() {
    let seen = false;
    for (const li of rows()) {
      const first = li.dataset.group === 'c' && !seen && li.previousElementSibling != null;
      if (li.dataset.group === 'c') seen = true;
      li.classList.toggle('first-comment', first);
    }
  }

  /** 색 점을 지금 색으로(정하지 않은 역본은 본문 글자색) */
  function paintDots() {
    if (!o.colorOf) return;
    for (const li of rows()) {
      const dot = li.querySelector('.pick-dot span');
      if (dot) dot.style.background = o.colorOf(li.dataset.key) || 'currentColor';
    }
  }

  /** 이름을 본문 모양으로(lookOf). 크기는 줄 높이가 고르게 그대로. 굵게가 아니면 비워 두어 읽을 성경 창의 고른 줄 굵게(css)가 남는다 */
  function paintNames() {
    if (!o.lookOf) return;
    for (const li of rows()) {
      const n = li.querySelector('.pick-name');
      const lk = o.lookOf(li.dataset.key);
      n.style.color = lk.color || '';
      n.style.fontFamily = lk.font || 'var(--base-font)';
      n.style.fontWeight = lk.bold ? 'bold' : '';
      n.style.fontStyle = lk.italic ? 'italic' : '';
    }
  }

  paintDots();
  paintNames();
  refresh();
  return {
    el: wrap,
    refresh,
    /** 목록 차례의 키들 */
    keys: () => rows().map((li) => li.dataset.key),
  };
}
