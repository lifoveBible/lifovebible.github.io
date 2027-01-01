// 역본 색·글자 모양 고르기 창(앱 ColorPickerDialog, 2026-12-19 JC: 앱처럼 처음부터 다).
// '함께 읽을 성경·주석 선택' 목록의 색 점을 누르면 뜬다. 위에 미리보기(본문 배경에 고른 색으로 역본 이름)와 #값,
// 짧은 이름(상자로 보이는 원문분해·주석은 빼고), 굵게·기울임, 크기, 상자 최대 높이(원문분해·주석만), 견본 칸, 채도·밝기 판과 색상 띠.
// 단추는 초기화(색과 모양을 기본으로)·취소·확인. 바뀐 것이 있는데 Esc·뒤로 가기·창 밖으로 닫으면 저장할지 묻는다(앱과 같다)
import {
  SWATCHES, hsvToHex, hexToHsv, normalizeStyle, styleText, SIZE_MIN, SIZE_MAX, SIZE_STEP, BOX_MIN, BOX_MAX, BOX_STEP,
} from './verStyle.js';
import { openFontPicker } from './fontPicker.js';
import { fontCss } from './fonts.js';
import { idLabel } from './fontCatalog.js';

const el = (tag, cls, text) => {
  const e = document.createElement(tag);
  if (cls) e.className = cls;
  if (text != null) e.textContent = text;
  return e;
};

/**
 * @param {object} o
 * @param {object} o.S 문구
 * @param {string} o.sample 미리보기 글(역본 이름)
 * @param {string|null} o.current 지금 색 '#rrggbb'(null이면 기본 = 본문 글자색으로 시작)
 * @param {object|null} o.style 지금 글자 모양(verStyle.normalizeStyle). null이면 모양 칸 없이 색만
 * @param {boolean} o.boxed 상자로 보이는 것(원문분해 본문·주석)이면 상자 높이 막대를 두고 짧은 이름은 뺀다
 * @param {string} o.fg 본문 글자색 '#rrggbb'
 * @param {string} o.bg 본문 배경색
 * @param {number} o.basePx 크기 100%일 때 글자 크기(px). 미리보기를 실제 화면과 같은 크기로
 * @param {string} [o.lang] 역본 언어: 글꼴 고르기 창 맨 앞 글꼴(모양 칸이 있을 때 '글꼴' 줄)
 * @param {string} [o.uiLang] 화면 언어
 * @returns {Promise<{color: string|null, style: object|null}|null>} 확인: 색과 모양, 초기화: 둘 다 null, 취소: null
 */
export function openColorPicker(o) {
  const { S } = o;
  const dlg = el('dialog', 'color-dlg');
  const head = el('div', 'picker-head');
  head.append(el('h2', null, S.colorTitle));
  const body = el('div', 'scroll color-body');
  const foot = el('div', 'picker-foot');
  dlg.append(head, body, foot);

  let hsv = hexToHsv(o.current || o.fg);
  const startHex = hsvToHex(...hsv);
  const style = o.style ? normalizeStyle(o.style) : null;
  const startStyle = style ? styleText(style) : '';

  // 미리보기: 본문 배경에 고른 색으로 이름, 오른쪽에 #값
  const prev = el('div', 'color-prev');
  prev.style.background = o.bg;
  const sample = el('span', 'cp-sample', o.sample);
  const hex = el('code', 'cp-hex');
  hex.style.color = o.fg;
  prev.append(sample, hex);
  body.append(prev);

  const showStyle = () => {
    if (!style) return;
    sample.style.fontWeight = style.bold ? 'bold' : '';
    sample.style.fontStyle = style.italic ? 'italic' : '';
    sample.style.fontSize = (o.basePx * style.size) / 100 + 'px';
    sample.style.fontFamily = fontCss(style.font) || 'var(--base-font)'; // 이 역본 자신의 글꼴(앱 글꼴을 넣지 않고)
  };

  if (style && !o.boxed) {
    // 짧은 이름(앱 2026-12-18): 함께 읽을 성경 줄 앞에 보일 이름. 비우면 원래 이름
    const lab = el('label', 'color-field');
    lab.append(el('span', null, S.styleShortName));
    const input = el('input');
    input.type = 'text';
    input.value = style.shortName;
    input.placeholder = o.sample;
    input.addEventListener('input', () => { style.shortName = input.value; });
    lab.append(input);
    body.append(lab, el('p', 'hint', S.styleShortHelp));
  }
  if (style) {
    const checks = el('div', 'color-checks');
    for (const [k, text] of [['bold', S.styleBold], ['italic', S.styleItalic]]) {
      const l = el('label', 'check');
      const c = el('input');
      c.type = 'checkbox';
      c.checked = style[k];
      c.addEventListener('change', () => { style[k] = c.checked; showStyle(); });
      l.append(c, ' ', text);
      checks.append(l);
    }
    body.append(checks);
    // 글꼴(앱 2026-12-27): 누르면 글꼴 고르기 창. 줄에는 지금 글꼴 이름
    const fontBtn = el('button', 'color-font');
    fontBtn.type = 'button';
    const showFont = () => {
      const label = style.font ? idLabel(style.font, o.uiLang) : S.fontDefault;
      fontBtn.textContent = `${S.fontLabel}: ${label}`;
    };
    showFont();
    fontBtn.addEventListener('click', async () => {
      const id = await openFontPicker({ S, lang: o.lang || o.uiLang, current: style.font, uiLang: o.uiLang });
      if (id == null) return;
      style.font = id;
      showFont();
      showStyle();
    });
    body.append(fontBtn);
    const range = (labelOf, min, max, step, key) => {
      const l = el('label', 'color-range');
      const t = el('span', null, labelOf(style[key]));
      const r = el('input');
      r.type = 'range';
      r.min = min;
      r.max = max;
      r.step = step;
      r.value = style[key];
      r.addEventListener('input', () => {
        style[key] = Number(r.value);
        t.textContent = labelOf(style[key]);
        showStyle();
      });
      l.append(t, r);
      body.append(l);
    };
    range(S.styleSize, SIZE_MIN, SIZE_MAX, SIZE_STEP, 'size');
    // 상자 최대 높이: 미리보기에는 안 보이고 함께 읽을 원문분해·주석 상자에 쓰인다
    if (o.boxed) range(S.styleBox, BOX_MIN, BOX_MAX, BOX_STEP, 'box');
  }

  // 견본 칸: 누르면 바로 그 색. 고른 색과 같은 견본에 고리
  const grid = el('div', 'color-swatches');
  for (const c of SWATCHES) {
    const b = el('button', 'color-swatch');
    b.type = 'button';
    b.style.background = c;
    b.dataset.c = c;
    b.setAttribute('aria-label', c.toUpperCase());
    b.addEventListener('click', () => { hsv = hexToHsv(c); refresh(); });
    grid.append(b);
  }
  // 채도·밝기 판(가로 채도, 세로 밝기)과 색상 띠: 끌어서 세밀하게
  const pad = el('div', 'color-sv');
  const padThumb = el('span', 'color-thumb');
  pad.append(padThumb);
  const hue = el('div', 'color-hue');
  const hueThumb = el('span', 'color-thumb');
  hue.append(hueThumb);
  body.append(grid, pad, hue);
  const dragOn = (area, set) => {
    const at = (e) => {
      const r = area.getBoundingClientRect();
      set(Math.min(1, Math.max(0, (e.clientX - r.left) / r.width)), Math.min(1, Math.max(0, (e.clientY - r.top) / r.height)));
      refresh();
    };
    area.addEventListener('pointerdown', (e) => {
      area.setPointerCapture(e.pointerId);
      at(e);
      const move = (ev) => at(ev);
      const up = () => {
        area.removeEventListener('pointermove', move);
        area.removeEventListener('pointerup', up);
        area.removeEventListener('pointercancel', up);
      };
      area.addEventListener('pointermove', move);
      area.addEventListener('pointerup', up);
      area.addEventListener('pointercancel', up);
    });
  };
  dragOn(pad, (x, y) => { hsv = [hsv[0], x, 1 - y]; });
  dragOn(hue, (x) => { hsv = [x * 360, hsv[1], hsv[2]]; });

  function refresh() {
    const c = hsvToHex(...hsv);
    sample.style.color = c;
    hex.textContent = c.toUpperCase();
    for (const b of grid.children) b.classList.toggle('on', b.dataset.c === c);
    pad.style.setProperty('--hue', hsvToHex(hsv[0], 1, 1));
    padThumb.style.left = hsv[1] * 100 + '%';
    padThumb.style.top = (1 - hsv[2]) * 100 + '%';
    hueThumb.style.left = (hsv[0] / 360) * 100 + '%';
  }
  refresh();
  showStyle();

  const btn = (text, cls) => {
    const b = el('button', cls, text);
    b.type = 'button';
    return b;
  };
  const reset = btn(S.colorDefault), cancel = btn(S.cancel), ok = btn(S.ok, 'primary');
  foot.append(reset, el('span', 'spacer'), cancel, ok);
  document.body.append(dlg);

  return new Promise((resolve) => {
    const done = (v) => {
      dlg.close();
      dlg.remove();
      resolve(v);
    };
    const result = () => ({ color: hsvToHex(...hsv), style });
    reset.addEventListener('click', () => done({ color: null, style: null }));
    cancel.addEventListener('click', () => done(null));
    ok.addEventListener('click', () => done(result()));
    const changed = () => hsvToHex(...hsv) !== startHex || (style && styleText(style) !== startStyle);
    // 확인을 안 누르고 닫으려 하면 바뀐 것이 있을 때 저장할지 묻는다(앱 2026-12-15: 다시 들어가야 했다). 취소 단추는 묻지 않음
    const leave = () => {
      if (!changed()) return done(null);
      const ask = el('dialog', 'ask');
      const p = el('p', null, S.colorSaveAsk);
      const row = el('div', 'ask-btns');
      const save = btn(S.save, 'primary'), discard = btn(S.colorDiscard), keep = btn(S.cancel);
      row.append(keep, el('span', 'spacer'), discard, save);
      ask.append(p, row);
      document.body.append(ask);
      const close = () => { ask.close(); ask.remove(); };
      save.addEventListener('click', () => { close(); done(result()); });
      discard.addEventListener('click', () => { close(); done(null); });
      keep.addEventListener('click', close); // 계속 고친다
      ask.addEventListener('cancel', (e) => { e.preventDefault(); close(); });
      ask.showModal();
    };
    dlg.addEventListener('cancel', (e) => { e.preventDefault(); leave(); });
    dlg.addEventListener('click', (e) => { if (e.target === dlg) leave(); });
    dlg.showModal();
  });
}
