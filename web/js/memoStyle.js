// 메모 꾸밈의 화면 쪽(2026-12-29 JC, 앱 MemoStyle·StyledCopy와 같은 일). 규칙과 계산은 memoMarkdown.js.
// - memoInto: 저장된 표시 글을 꾸며서 보인다(표시는 빼고 굵게·제목·글머리표 등으로). 검색어는 <mark>
// - memoEditor: 입력 칸. 표시는 숨기고 굵게 등을 바로 보인다(앱 입력 칸과 같게, JC "그냥 굵은 굵게 보이게"). 저장할 때 다시 표시 글로.
//   textarea는 굵게를 보일 수 없어 contenteditable로 바꿨다. 기존 코드가 쓰던 value·setSelectionRange를 그대로 둔다
// 사용자 글은 늘 글자 노드로만 넣는다(HTML로 해석하지 않는다)
import {
  renderMemo, rich, flags as flagsOf, fromFlags, toggleFlags, block,
  BOLD, ITALIC, STRIKE, HEADING, BULLET, ORDERED, QUOTE, RULE, MARKER, F_BOLD, F_ITALIC, F_STRIKE,
} from './memoMarkdown.js';
import { highlightParts } from './search.js';
import { findRefs } from './memoRefs.js';

// ------------------------------------------------------------------
// 보이기
// ------------------------------------------------------------------

/**
 * el 안을 메모 raw를 꾸민 것으로 바꾼다. 줄마다 div(.mm-line): 제목 .mm-h1~6, 목록 .mm-li(매달린 들여쓰기),
 * 인용 .mm-q, 가로줄 .mm-hr. words가 있으면 찾은 글자를 <mark>로(표시를 뺀 글에서 찾는다).
 * refs({table, open})를 주면 적은 성경 참조(`단 6:1` 등, memoRefs.js)를 밑줄 링크 a.memo-ref로: 누르면 open(target)
 * (2027-01-01 JC, 앱 MemoStyle.withRefs). 링크 누르기는 메모 칸의 누르기(고치기 등)로 번지지 않는다
 */
export function memoInto(el, raw, words = [], refs = null) {
  const r = renderMemo(raw ?? '');
  const t = r.text;
  const f = flagsOf(r);
  const hit = new Array(t.length).fill(false);
  if (words.length) {
    let i = 0;
    for (const part of highlightParts(t, words)) {
      if (part.hit) for (let k = 0; k < part.text.length; k++) hit[i + k] = true;
      i += part.text.length;
    }
  }
  let link = null; // 글자마다 참조 번호(없으면 -1)
  const found = refs?.table ? findRefs(t, refs.table) : [];
  if (found.length) {
    link = new Array(t.length).fill(-1);
    found.forEach((r, n) => { for (let k = r.start; k < r.end; k++) link[k] = n; });
  }
  const lineStyle = new Map(); // 줄 시작 자리 → 줄 꾸밈
  for (const s of r.styles) {
    if (s.type === HEADING || s.type === BULLET || s.type === ORDERED || s.type === QUOTE || s.type === RULE) {
      // 제목은 표시를 뺀 글 시작이 줄 시작(renderMemo는 # 을 뺀다)
      lineStyle.set(s.start, s);
    }
  }
  el.replaceChildren();
  let ls = 0;
  while (ls <= t.length) {
    const nl = t.indexOf('\n', ls);
    const le = nl < 0 ? t.length : nl;
    const ce = le > ls && t[le - 1] === '\r' ? le - 1 : le;
    const div = document.createElement('div');
    div.className = 'mm-line';
    const s = lineStyle.get(ls);
    if (s?.type === HEADING) div.classList.add('mm-h' + Math.min(s.level, 3));
    else if (s?.type === BULLET || s?.type === ORDERED) {
      div.classList.add('mm-li');
      div.style.setProperty('--mm-lv', s.level);
      div.style.setProperty('--mm-mk', s.marker);
    } else if (s?.type === QUOTE) div.classList.add('mm-q');
    else if (s?.type === RULE) div.classList.add('mm-hr');
    if (s?.type !== RULE) {
      if (!link) runs(div, t, f, ls, ce, hit);
      else {
        // 참조마다 a로 묶고 그 안에서 꾸밈 묶음(runs)
        let i = ls;
        while (i < ce) {
          const n = link[i];
          let j = i + 1;
          while (j < ce && link[j] === n) j++;
          if (n < 0) runs(div, t, f, i, j, hit);
          else {
            const a = document.createElement('a');
            a.className = 'memo-ref';
            a.href = '#';
            const target = found[n].target;
            a.addEventListener('click', (ev) => {
              ev.preventDefault();
              ev.stopPropagation();
              refs.open(target);
            });
            runs(a, t, f, i, j, hit);
            div.append(a);
          }
          i = j;
        }
      }
    }
    if (!div.firstChild) div.append(document.createElement('br')); // 빈 줄도 한 줄 높이
    el.append(div);
    if (nl < 0) break;
    ls = nl + 1;
  }
}

/** [a, b)를 꾸밈이 같은 묶음마다 b·i·s(·mark)로 */
function runs(parent, t, f, a, b, hit) {
  let i = a;
  while (i < b) {
    const k0 = f[i] & 7, h0 = hit?.[i] || false;
    let j = i + 1;
    while (j < b && (f[j] & 7) === k0 && (hit?.[j] || false) === h0) j++;
    let node = document.createTextNode(t.slice(i, j));
    if (h0) { const m = document.createElement('mark'); m.append(node); node = m; }
    if (k0 & F_STRIKE) { const e = document.createElement('s'); e.append(node); node = e; }
    if (k0 & F_ITALIC) { const e = document.createElement('i'); e.append(node); node = e; }
    if (k0 & F_BOLD) { const e = document.createElement('b'); e.append(node); node = e; }
    parent.append(node);
    i = j;
  }
}

// ------------------------------------------------------------------
// 복사·붙여넣기용 HTML (앱 StyledCopy.html과 같다)
// ------------------------------------------------------------------

/** 글자마다 꾸밈 → HTML(<b> <i> <s>, 줄바꿈 <br>, 이어진 공백 &nbsp;) */
export function styledHtml(s, f) {
  let sb = '', cur = 0;
  for (let i = 0; i <= s.length; i++) {
    const want = i < s.length ? f[i] & 7 : 0;
    if (want !== cur) {
      if (cur & F_STRIKE) sb += '</s>';
      if (cur & F_ITALIC) sb += '</i>';
      if (cur & F_BOLD) sb += '</b>';
      if (want & F_BOLD) sb += '<b>';
      if (want & F_ITALIC) sb += '<i>';
      if (want & F_STRIKE) sb += '<s>';
      cur = want;
    }
    if (i === s.length) break;
    const c = s[i];
    sb += c === '<' ? '&lt;' : c === '>' ? '&gt;' : c === '&' ? '&amp;' : c === '"' ? '&quot;' : c === '\n' ? '<br>'
      : c === ' ' && i > 0 && s[i - 1] === ' ' ? '&nbsp;' : c;
  }
  return sb;
}

const BLOCKS = new Set(['P', 'DIV', 'LI', 'UL', 'OL', 'BLOCKQUOTE', 'H1', 'H2', 'H3', 'H4', 'H5', 'H6', 'TR', 'TABLE',
  'SECTION', 'ARTICLE', 'HEADER', 'FOOTER', 'PRE', 'HR', 'DL', 'DT', 'DD', 'FIGURE', 'MAIN', 'NAV', 'ASIDE']);
const SKIP = new Set(['SCRIPT', 'STYLE', 'HEAD', 'TITLE', 'META', 'LINK', 'NOSCRIPT', 'TEMPLATE', 'svg', 'SVG', 'IMG']);

/** 요소 하나가 꾸밈을 어떻게 바꾸는지(태그와 style 속성. 크롬은 복사할 때 font-weight를 style로 붙인다) */
function elementFlags(el, fl) {
  const tag = el.tagName;
  if (tag === 'B' || tag === 'STRONG') fl |= F_BOLD;
  if (tag === 'I' || tag === 'EM') fl |= F_ITALIC;
  if (tag === 'S' || tag === 'STRIKE' || tag === 'DEL') fl |= F_STRIKE;
  const st = el.style;
  if (st) {
    const w = st.fontWeight;
    if (w) {
      const n = Number(w);
      if (w === 'bold' || w === 'bolder' || n >= 600) fl |= F_BOLD;
      else if (w === 'normal' || w === 'lighter' || (n && n < 600)) fl &= ~F_BOLD;
    }
    if (st.fontStyle === 'italic' || st.fontStyle === 'oblique') fl |= F_ITALIC;
    else if (st.fontStyle === 'normal') fl &= ~F_ITALIC;
    const d = st.textDecorationLine || st.textDecoration || '';
    if (d.includes('line-through')) fl |= F_STRIKE;
  }
  return fl;
}

/**
 * 붙여넣은 HTML → 글과 글자마다 꾸밈(앱 MemoStyle.pasted: 굵게·기울임·취소선만 남기고, 글머리표·인용·제목은 줄 머리 표시로).
 * 색·글꼴·크기는 저장할 수 없어 버린다
 */
export function htmlToModel(html) {
  const doc = new DOMParser().parseFromString(html, 'text/html');
  const out = { text: '', f: [] };
  const add = (s, fl) => { out.text += s; for (let k = 0; k < s.length; k++) out.f.push(fl); };
  const atLineStart = () => out.text === '' || out.text.endsWith('\n');
  const newline = () => { if (!atLineStart()) add('\n', 0); };
  const walk = (node, fl, pre, ctx) => {
    if (node.nodeType === 3) {
      let s = node.nodeValue;
      if (!pre) {
        s = s.replace(/[\t\n\r\f ]+/g, ' ');
        if (atLineStart()) s = s.replace(/^ /, '');
      }
      if (s) add(s, fl);
      return;
    }
    if (node.nodeType !== 1 || SKIP.has(node.tagName)) return;
    const tag = node.tagName;
    if (tag === 'BR') { add('\n', 0); return; }
    const isBlock = BLOCKS.has(tag);
    let f2 = elementFlags(node, fl);
    const ws = node.style?.whiteSpace || '';
    const pre2 = pre || tag === 'PRE' || ws.startsWith('pre') || ws === 'break-spaces';
    let ctx2 = ctx;
    if (isBlock) {
      newline();
      if (tag === 'HR') { add('---', 0); newline(); return; }
      if (tag === 'UL' || tag === 'OL') ctx2 = { list: tag, n: 0, depth: (ctx.depth ?? -1) + 1 };
      let prefix = '';
      if (tag === 'LI') {
        const indent = '  '.repeat(Math.min(3, Math.max(0, ctx.depth ?? 0)));
        prefix = indent + (ctx.list === 'OL' ? `${++ctx.n}. ` : '- ');
      } else if (tag === 'BLOCKQUOTE') prefix = '> ';
      else if (tag === 'H1') prefix = '# ';
      else if (tag === 'H2' || tag === 'H3') prefix = '## ';
      if (/^H[1-3]$/.test(tag)) f2 &= ~F_BOLD; // 제목은 원래 굵다
      if (prefix) add(prefix, 0);
    }
    for (const c of node.childNodes) walk(c, f2, pre2, ctx2);
    if (isBlock) newline();
  };
  walk(doc.body, 0, false, {});
  out.block = block(out.text, 0, out.text.indexOf('\n') < 0 ? out.text.length : out.text.indexOf('\n'))[0] !== 0;
  // 끝의 줄바꿈·공백은 뺀다(블록 끝마다 넣은 것)
  while (out.text.length && /[\n ]$/.test(out.text)) { out.text = out.text.slice(0, -1); out.f.pop(); }
  return out;
}

/** 붙여넣은 글자: `**굵게**` 같은 표시 글(AI 앱 답 등)이면 표시를 꾸밈으로(앱 pasted ①) */
export function plainToModel(s) {
  s = s.replace(/\r\n?/g, '\n');
  if (s.length >= 3 && /[*~\\]/.test(s)) {
    const r = rich(s);
    if (r.text !== s) return { text: r.text, f: flagsOf(r) };
  }
  return { text: s, f: new Array(s.length).fill(0) };
}

// ------------------------------------------------------------------
// 입력 칸
// ------------------------------------------------------------------

/** 저장 글 → 입력 칸 모델(줄 끝 \r은 뺀다: 입력 칸은 \n만) */
function modelOf(raw) {
  const r = rich(String(raw ?? '').replace(/\r\n/g, '\n'));
  return { text: r.text, f: flagsOf(r) };
}

function sameModel(a, b) {
  if (a.text !== b.text) return false;
  for (let i = 0; i < a.text.length; i++) {
    if (/\s/.test(a.text[i])) continue;
    if ((a.f[i] & 7) !== (b.f[i] & 7)) return false;
  }
  return true;
}

/** 모델을 입력 칸의 DOM으로: 줄마다 div, 줄 머리 표시는 흐리게(span.mm-mk), 제목 줄은 크게 */
function paint(el, m) {
  const t = m.text;
  const frag = document.createDocumentFragment();
  let ls = 0;
  while (ls <= t.length) {
    const nl = t.indexOf('\n', ls);
    const le = nl < 0 ? t.length : nl;
    const div = document.createElement('div');
    const bl = block(t, ls, le);
    if (bl[0] === HEADING) div.className = 'mm-h' + Math.min(bl[3], 3);
    const pe = bl[0] === RULE ? le : bl[0] ? bl[1] : ls;
    if (pe > ls) {
      const mk = document.createElement('span');
      mk.className = 'mm-mk';
      mk.textContent = t.slice(ls, pe);
      div.append(mk);
    }
    runs(div, t, m.f, pe, le, null);
    if (!div.firstChild) div.append(document.createElement('br'));
    frag.append(div);
    if (nl < 0) break;
    ls = nl + 1;
  }
  el.replaceChildren(frag);
}

const isBlockEl = (n) => n.nodeType === 1 && (n.tagName === 'DIV' || n.tagName === 'P' || n.tagName === 'LI'
  || /^H[1-6]$/.test(n.tagName) || n.tagName === 'BLOCKQUOTE');

/**
 * 입력 칸 DOM → {text, f, a, b}. a·b는 고른 자리(anchor, focus)의 글자 자리(칸 밖이면 -1).
 * 브라우저가 엔터·붙여넣기로 만든 모양(div, br, b, span style)을 모두 읽는다
 */
function readEditor(el) {
  const sel = el.ownerDocument.getSelection();
  const an = sel?.anchorNode, ao = sel?.anchorOffset, fn = sel?.focusNode, fo = sel?.focusOffset;
  let text = '';
  const f = [];
  let a = -1, b = -1;
  const mark = (node, off) => {
    if (node === an && off === ao) a = text.length;
    if (node === fn && off === fo) b = text.length;
  };
  const add = (s, fl) => { text += s; for (let k = 0; k < s.length; k++) f.push(fl); };
  const inline = (node, fl) => {
    if (node.nodeType === 3) {
      const start = text.length;
      // 브라우저가 공백을 줄 바꾸지 않는 공백(U+00A0)으로 바꿔 넣기도 해서 보통 공백으로(white-space: pre-wrap이면 드물다)
      add(node.nodeValue.replace(/\r/g, '').replace(/\u00a0/g, ' '), fl);
      if (node === an) a = start + Math.min(ao, node.nodeValue.length);
      if (node === fn) b = start + Math.min(fo, node.nodeValue.length);
      return;
    }
    if (node.nodeType !== 1) return;
    if (node.tagName === 'BR') {
      // 줄의 마지막 br은 빈 줄 높이를 지키는 자리표시(크롬 <div><br></div>)라 글자가 아니다
      let nx = node.nextSibling;
      while (nx && nx.nodeType === 3 && nx.nodeValue === '') nx = nx.nextSibling;
      if (nx) add('\n', 0);
      return;
    }
    const f2 = node.classList?.contains('mm-mk') ? 0 : elementFlags(node, fl);
    const kids = node.childNodes;
    for (let i = 0; i < kids.length; i++) {
      mark(node, i);
      if (isBlockEl(kids[i]) && text.length && !text.endsWith('\n')) add('\n', 0); // 줄 안에 또 div(크롬이 가끔)
      inline(kids[i], f2);
    }
    mark(node, kids.length);
  };
  let started = false, inLine = false;
  const kids = el.childNodes;
  for (let i = 0; i < kids.length; i++) {
    mark(el, i);
    const c = kids[i];
    if (isBlockEl(c)) {
      if (started) add('\n', 0);
      inline(c, 0);
      started = true;
      inLine = false;
    } else {
      if (!inLine) {
        if (started) add('\n', 0);
        started = true;
        inLine = true;
      }
      inline(c, 0);
    }
  }
  mark(el, kids.length);
  return { text, f, a, b };
}

/** 글자 자리 → (노드, 자리). paint로 그린 모양에서만 쓴다 */
function locate(el, off) {
  let rest = Math.max(0, off);
  const lines = el.children;
  for (let li = 0; li < lines.length; li++) {
    const line = lines[li];
    const len = line.textContent.length;
    if (rest <= len || li === lines.length - 1) {
      const w = el.ownerDocument.createTreeWalker(line, NodeFilter.SHOW_TEXT);
      let n, last = null;
      while ((n = w.nextNode())) {
        // 줄 머리 표시 바로 뒤(rest === 길이)는 다음 글자 노드 앞으로: 거기 쓴 글자가 흐린 표시 칸에 들어가지 않게
        if (rest < n.nodeValue.length || (rest === n.nodeValue.length && !n.parentNode.classList?.contains('mm-mk'))) {
          return [n, rest];
        }
        rest -= n.nodeValue.length;
        last = n;
      }
      return last ? [last, last.nodeValue.length] : [line, 0];
    }
    rest -= len + 1;
  }
  return [el, 0];
}

function select(el, a, b = a) {
  const sel = el.ownerDocument.getSelection();
  if (!sel) return;
  const [an, ao] = locate(el, a);
  const [fn, fo] = locate(el, b);
  try { sel.setBaseAndExtent(an, ao, fn, fo); } catch { /* 칸이 화면에 없을 때 */ }
}

let paraSepSet = false;

/**
 * textarea 자리에 둔 div를 메모 입력 칸으로. el.value(저장 글)·el.setSelectionRange·el.toggleStyle(bit)를 붙인다.
 * value를 읽으면 꾸밈을 표시 글로 바꿔 주고, 연 뒤로 글·꾸밈이 그대로면 처음 넣은 글을 그대로 준다(바뀌었는지 비교가 쉽게)
 */
export function memoEditor(el) {
  if (el._memoEditor) return el;
  el._memoEditor = true;
  el.contentEditable = 'true';
  el.setAttribute('role', 'textbox');
  el.setAttribute('aria-multiline', 'true');
  el.classList.add('mm-edit');
  if (!paraSepSet) {
    paraSepSet = true;
    try { document.execCommand('defaultParagraphSeparator', false, 'div'); } catch { /* 옛 브라우저 */ }
  }
  let original = '', originalModel = { text: '', f: [] };
  let model = { text: '', f: [] };
  let composing = false;
  const showEmpty = () => el.classList.toggle('mm-empty', !model.text); // 빈 칸이면 자리표시 글(data-placeholder, CSS)
  let pending = null; // B·I를 고른 글 없이 눌렀을 때: { at, bit, on } 다음에 그 자리에 쓰는 글자에 입힌다(앱 pendingAt)

  /** 지금 DOM을 읽어 모델로. 그린 모양과 다르면(엔터로 생긴 div, 붙은 b 등) 다시 그리고 커서를 되돌린다 */
  const sync = () => {
    if (composing) return;
    const r = readEditor(el);
    const m = { text: r.text, f: r.f };
    if (pending && r.a >= 0 && r.a === r.b && r.a > pending.at && m.text.length - model.text.length === r.a - pending.at) {
      for (let i = pending.at; i < r.a; i++) m.f[i] = pending.on ? m.f[i] | pending.bit : m.f[i] & ~pending.bit;
      pending.at = r.a; // 이어서 치는 글자도(앱: 칠한 칸이 뒤로 넓어진다)
    } else if (pending && (r.a !== pending.at || r.b !== pending.at)) {
      pending = null;
    }
    model = m;
    const probe = el.cloneNode(false);
    paint(probe, m);
    if (probe.innerHTML !== el.innerHTML) {
      paint(el, m);
      if (r.a >= 0 && el.ownerDocument.activeElement === el) select(el, r.a, r.b >= 0 ? r.b : r.a);
    }
    showEmpty();
  };

  el.addEventListener('compositionstart', () => { composing = true; });
  el.addEventListener('compositionend', () => { composing = false; sync(); });
  el.addEventListener('input', (e) => { if (!e.isComposing) sync(); });
  // 커서만 옮기면 미뤄 둔 꾸밈은 버린다
  el.addEventListener('keyup', (e) => { if (/^Arrow|^Home$|^End$|^Page/.test(e.key)) pending = null; });
  el.addEventListener('pointerdown', () => { pending = null; });

  const splice = (a, b, ins) => {
    const text = model.text.slice(0, a) + ins.text + model.text.slice(b);
    const f = model.f.slice(0, a).concat(ins.f, model.f.slice(b));
    model = { text, f };
    paint(el, model);
    showEmpty();
    select(el, a + ins.text.length);
    el.dispatchEvent(new Event('input', { bubbles: true })); // 기존 input 듣는 곳(바뀜 표시 등)
  };

  el.addEventListener('paste', (e) => {
    const dt = e.clipboardData;
    if (!dt) return;
    e.preventDefault();
    const r = readEditor(el);
    model = { text: r.text, f: r.f };
    const a = Math.min(r.a, r.b), b = Math.max(r.a, r.b);
    if (a < 0) return;
    const html = dt.getData('text/html');
    const plainText = dt.getData('text/plain');
    let ins = html ? htmlToModel(html) : null;
    // HTML에 꾸밈이 없고 글자가 표시 글이면 표시를 꾸밈으로(AI 앱이 표시 글을 HTML 없이 주기도, 같이 주기도 한다)
    if (!ins || (!ins.f.some((x) => x) && plainText)) ins = plainToModel(plainText || ins?.text || '');
    // 목록·제목처럼 줄 머리 표시로 시작하는 글을 줄 가운데에 붙이면 새 줄에서(그래야 목록·제목으로 읽힌다)
    if (ins.block && a > 0 && model.text[a - 1] !== '\n') ins = { text: '\n' + ins.text, f: [0, ...ins.f] };
    pending = null;
    splice(a, b, ins);
  });
  el.addEventListener('drop', (e) => e.preventDefault()); // 끌어다 놓기는 꾸밈을 읽지 않아 막는다

  // 복사·잘라내기도 꾸밈째(앱 StyledCopy)
  const copy = (e, cut) => {
    const r = readEditor(el);
    const a = Math.min(r.a, r.b), b = Math.max(r.a, r.b);
    if (a < 0 || a === b || !e.clipboardData) return;
    e.preventDefault();
    const t = r.text.slice(a, b), f = r.f.slice(a, b);
    e.clipboardData.setData('text/plain', t);
    if (f.some((x) => x & 7)) e.clipboardData.setData('text/html', styledHtml(t, f));
    if (cut) {
      model = { text: r.text, f: r.f };
      splice(a, b, { text: '', f: [] });
    }
  };
  el.addEventListener('copy', (e) => copy(e, false));
  el.addEventListener('cut', (e) => copy(e, true));

  Object.defineProperty(el, 'value', {
    configurable: true,
    get() {
      if (!composing) model = (({ text, f }) => ({ text, f }))(readEditor(el));
      if (sameModel(model, originalModel)) return original;
      return fromFlags(model.text, model.f);
    },
    set(v) {
      original = String(v ?? '');
      originalModel = modelOf(original);
      model = { text: originalModel.text, f: originalModel.f.slice() };
      pending = null;
      paint(el, model);
      showEmpty();
    },
  });
  /** 커서를 글자 자리로(보이는 글 기준. 끝으로 보낼 때 value.length를 줘도 끝이 되게 넘치면 끝) */
  el.setSelectionRange = (a, b = a) => {
    const n = model.text.length;
    select(el, Math.min(a, n), Math.min(b, n));
  };
  /** B·I: 고른 글이 있으면 입히거나 벗기고, 없으면 다음에 쓸 글자에(앱 MemoStyle.toggle) */
  el.toggleStyle = (bit) => {
    const r = readEditor(el);
    model = { text: r.text, f: r.f };
    if (r.a < 0) {
      el.focus();
      return;
    }
    const a = Math.min(r.a, r.b), b = Math.max(r.a, r.b);
    if (a === b) {
      const cur = pending && pending.at === a && pending.bit === bit ? pending.on : !!(a > 0 && (model.f[a - 1] & bit));
      pending = { at: a, bit, on: !cur };
      return;
    }
    model = { text: model.text, f: toggleFlags(model.text, model.f, a, b, bit) };
    paint(el, model);
    select(el, a, b);
    el.dispatchEvent(new Event('input', { bubbles: true }));
  };
  el.value = '';
  return el;
}

/** B·I 단추 둘(누르는 동안 입력 칸의 초점·키보드가 빠지지 않게). labels = [굵게, 기울임] */
export function styleButtons(editor, labels, className = 'memo-opt') {
  return [[F_BOLD, 'B', 'mm-btn-b', labels[0]], [F_ITALIC, 'I', 'mm-btn-i', labels[1]]].map(([bit, ch, cls, name]) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = `${className} mm-btn ${cls}`;
    btn.textContent = ch;
    btn.title = name;
    btn.setAttribute('aria-label', name);
    btn.addEventListener('pointerdown', (e) => e.preventDefault());
    btn.addEventListener('mousedown', (e) => e.preventDefault());
    btn.addEventListener('click', () => editor.toggleStyle(bit));
    return btn;
  });
}

export { BOLD, ITALIC, STRIKE, MARKER };
