// 받기 창의 줄 하나(앱 DataDownload.RowAdapter.getView, 2026-12-24 JC: 웹 받기 창을 앱처럼).
// 체크 + 이름, 아래 작은 줄 '언어 · 크기 · 받음/업데이트 있음', 오른쪽 끝 ⓘ. 줄마다 있던 🗑은 없애고,
// 받은 것을 꾹 누르면(PC는 오른쪽 클릭) 지우기 선택 모드로 동그라미가 보인다.
// 성경·주석(app.js)과 원문분해·기타(interlinear.js)가 같이 쓴다
import { onLongPress } from './longPress.js';

/**
 * @param {object} o
 * @param {string} o.name 이름
 * @param {string} [o.sub] 아래 작은 줄
 * @param {boolean} [o.subStrong] 작은 줄을 굵게(업데이트 있음)
 * @param {boolean} o.checked 체크(받은 것, 고른 것)
 * @param {boolean} o.enabled 누를 수 있나(지금 모드에서)
 * @param {boolean} [o.installed] 받은 것(누를 수 없어도 흐리게 하지 않는다)
 * @param {boolean} [o.selecting] 지우기 선택 모드
 * @param {boolean} [o.deletable] 선택 모드에서 동그라미가 보이는가(받은 것)
 * @param {boolean} [o.marked] 지우려고 고름
 * @param {boolean} [o.bold] 이름을 굵게(원문분해 탭의 원문)
 * @param {boolean} [o.indent] 들여쓰기(원문에 얹는 층, 공통 사전)
 * @param {HTMLElement|null} [o.info] ⓘ 단추(선택 모드에서는 숨긴다)
 * @param {() => void} o.onClick 누르면(체크 바꾸기, 선택 모드면 지우기 고르기)
 * @param {() => void} [o.onLongPress] 꾹 누르면(받은 것만)
 */
export function makeDlRow(o) {
  const li = document.createElement('li');
  li.className = 'dl-row';
  if (o.indent) li.classList.add('dl-indent');
  if (!o.enabled && !o.installed) li.classList.add('dl-dim');
  if (o.selecting) {
    const c = document.createElement('span');
    c.className = 'dl-circle';
    if (o.deletable) {
      c.setAttribute('role', 'checkbox');
      c.setAttribute('aria-checked', String(!!o.marked));
      c.tabIndex = 0;
      if (o.marked) c.classList.add('on');
      c.addEventListener('keydown', (e) => {
        if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); o.onClick(); }
      });
    } else {
      c.classList.add('none'); // 받지 않은 것은 자리만
    }
    li.append(c);
  } else {
    const box = document.createElement('input');
    box.type = 'checkbox';
    box.checked = o.checked;
    box.disabled = !o.enabled;
    // 체크는 줄 누르기가 바꾼다(다시 그린다). 상자 자체의 바뀜은 막아 두 번 바뀌지 않게
    box.addEventListener('click', (e) => e.preventDefault());
    li.append(box);
  }
  const texts = document.createElement('div');
  texts.className = 'dl-texts';
  const name = document.createElement('div');
  name.className = 'dl-name';
  if (o.bold) name.classList.add('bold');
  name.dir = 'auto'; // 'עברית(WLC)'가 뒤집혀 보이지 않게(앱 VerseSide.inUiDirection)
  name.textContent = o.name;
  texts.append(name);
  if (o.sub) {
    const sub = document.createElement('div');
    sub.className = 'dl-sub';
    if (o.subStrong) sub.classList.add('strong');
    sub.textContent = o.sub;
    texts.append(sub);
  }
  li.append(texts);
  if (o.info && !o.selecting) li.append(o.info);
  li.addEventListener('click', (e) => {
    if (e.target.closest('.data-info')) return;
    if (o.enabled) o.onClick();
  });
  if (o.onLongPress) onLongPress(li, o.onLongPress);
  return li;
}

/** 줄들을 담는 목록(ul) */
export function makeDlList(rows) {
  const ul = document.createElement('ul');
  ul.className = 'dl-list';
  ul.append(...rows);
  return ul;
}
