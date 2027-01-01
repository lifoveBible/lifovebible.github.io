// 글꼴 고르기 창(앱 FontPicker, 2026-12-27 JC). 역본 색 창의 '글꼴'과 메모책 고치기 창의 '글꼴'에서 연다.
// 차례: 기본(기기 글꼴) → 불러온 글꼴(✕로 지움)과 '파일에서 불러오기' → 역본 언어의 구글 글꼴(명조·고딕·손글씨) →
// '다른 언어 글꼴 보기'(누르면 나머지 언어. 지금 글꼴이 다른 언어 글꼴이면 처음부터 펼침, 앱과 같다).
// 글꼴 이름은 그 글꼴로 보인다(구글 글꼴 서비스에 그 이름 글자만 달라고 해서 작게 받는다)
import { GOOGLE, groupOf, groupOrder, inGroup, fontLabel, googleId, idLabel } from './fontCatalog.js';
import { previewCss, fontCss, userFonts, addUserFont, deleteUserFont } from './fonts.js';

const el = (tag, cls, text) => {
  const e = document.createElement(tag);
  if (cls) e.className = cls;
  if (text != null) e.textContent = text;
  return e;
};

/** 묶음 이름: 라틴·키릴은 문구, 나머지는 언어 이름(화면 언어로) */
function groupName(S, g, uiLang) {
  if (g === 'latin') return S.fontGroupLatin;
  if (g === 'cyrillic') return S.fontGroupCyrillic;
  const tag = g === 'zh-TW' ? 'zh-Hant' : g === 'zh-CN' ? 'zh-Hans' : g;
  try { return new Intl.DisplayNames([uiLang], { type: 'language' }).of(tag) || g; } catch { return g; }
}

/**
 * @param {object} o
 * @param {object} o.S 문구
 * @param {string} o.lang 맨 앞에 둘 글꼴의 언어(역본 언어, 메모책은 화면 언어)
 * @param {string} o.current 지금 저장 값('' = 기본)
 * @param {string} o.uiLang 화면 언어(한국어면 한국어 이름도)
 * @returns {Promise<string|null>} 고른 저장 값('' = 기본), 취소면 null
 */
export function openFontPicker(o) {
  const { S } = o;
  const current = o.current || '';
  const first = groupOf(o.lang);
  // 지금 글꼴이 다른 언어 글꼴이면 펼친 채로(고른 표시가 숨지 않게)
  let showOthers = current.startsWith(GOOGLE) && !inGroup(first).some((f) => googleId(f.name) === current);
  const dlg = el('dialog', 'color-dlg font-dlg');
  const head = el('div', 'picker-head');
  head.append(el('h2', null, S.fontTitle));
  const body = el('div', 'scroll font-body');
  const foot = el('div', 'picker-foot');
  const cancel = el('button', null, S.cancel);
  cancel.type = 'button';
  foot.append(el('span', 'spacer'), cancel);
  dlg.append(head, body, foot);
  document.body.append(dlg);

  return new Promise((resolve) => {
    const done = (v) => { dlg.close(); dlg.remove(); resolve(v); };
    const row = (text, id, family, extra) => {
      const b = el('button', 'font-row' + (id === current ? ' on' : ''));
      b.type = 'button';
      const name = el('span', 'font-name', (id === current ? '✓ ' : '') + text);
      name.style.fontFamily = family || 'var(--base-font)'; // 글꼴 이름은 그 글꼴로, 기본은 기본 글꼴(앱 글꼴을 넣지 않음)
      b.append(name);
      if (extra) b.append(extra);
      b.addEventListener('click', () => done(id));
      return b;
    };
    async function draw() {
      body.replaceChildren();
      body.append(row(S.fontDefault, '', ''));
      for (const id of await userFonts()) {
        const wrap = el('div', 'font-user');
        const del = el('button', 'icon font-del', '✕');
        del.type = 'button';
        del.setAttribute('aria-label', S.delete);
        del.addEventListener('click', async () => {
          if (!confirm(S.fontDeleteConfirm(idLabel(id)))) return;
          await deleteUserFont(id);
          draw();
        });
        wrap.append(row(idLabel(id), id, fontCss(id)), del);
        body.append(wrap);
      }
      // 파일에서 불러오기: 고르면 넣고 바로 그 글꼴을 고른 것으로
      const pick = el('label', 'font-row font-import');
      const input = el('input');
      input.type = 'file';
      input.accept = '.ttf,.otf,.ttc,.woff,.woff2,font/*';
      input.hidden = true;
      input.addEventListener('change', async () => {
        const f = input.files?.[0];
        if (!f) return;
        const id = await addUserFont(f);
        if (id) done(id);
        else alert(S.fontImportFailed);
      });
      pick.append(el('span', 'font-name', S.fontImport), input);
      body.append(pick);
      let others = false;
      for (const g of groupOrder(first)) {
        if (g !== first && !others) {
          others = true;
          if (!showOthers) {
            const more = el('button', 'font-row font-more', S.fontShowOther + ' ▾');
            more.type = 'button';
            more.addEventListener('click', () => { showOthers = true; draw(); });
            body.append(more);
            break;
          }
          body.append(el('h3', 'font-head font-other', S.fontOther));
        }
        let kind = null;
        for (const f of inGroup(g)) {
          if (f.kind !== kind) {
            kind = f.kind;
            const k = kind === 'serif' ? S.fontKindSerif : kind === 'sans' ? S.fontKindSans : S.fontKindHand;
            body.append(el('h3', 'font-head', `${groupName(S, g, o.uiLang)} · ${k}`));
          }
          const label = fontLabel(f, o.uiLang);
          body.append(row(label, googleId(f.name), previewCss(f.name, label + '✓ ')));
        }
      }
    }
    draw();
    cancel.addEventListener('click', () => done(null));
    dlg.addEventListener('cancel', (e) => { e.preventDefault(); done(null); });
    dlg.addEventListener('click', (e) => { if (e.target === dlg) done(null); });
    dlg.showModal();
  });
}

