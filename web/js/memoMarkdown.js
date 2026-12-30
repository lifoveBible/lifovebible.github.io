// 메모 글의 Markdown 꾸밈(2026-12-29 JC, 앱 MemoMarkdown.java를 그대로 옮김). 메모는 지금처럼 글자로 저장하고
// (DB·동기화 형식 그대로, 앱 docs/sync-format.md 6k) 보여 줄 때만 꾸민다. 규칙을 바꾸면 앱과 같이 고친다.
//
// 쓰는 꼴(한 줄 안에서만 짝을 찾는다. 짝이 없는 * 하나는 글자 그대로):
// - 글 안: **굵게**, *기울임*, ~~취소선~~ (***굵게 기울임***). 여는 표시 바로 뒤와 닫는 표시 바로 앞은 공백이 아니어야 한다
// - 줄 머리: # 제목(#~######), - 또는 * 또는 + 글머리표, 1. 번호, > 인용, --- 가로줄(*** ___도). 목록은 앞 공백 두 칸마다 한 단계
// - \* 처럼 역슬래시를 앞에 두면 표시가 아닌 글자
//
// renderMemo는 표시를 뺀 글과 꾸밀 자리를, rich는 입력 칸에 넣을 글(글 안 표시만 빼고 줄 머리 표시는 둠)을 준다.
// 입력 칸의 글과 글자마다 꾸밈은 fromFlags로 다시 표시 글이 된다. DOM을 쓰지 않는다(화면은 memoStyle.js)

export const BOLD = 1, ITALIC = 2, STRIKE = 3, HEADING = 4, BULLET = 5, ORDERED = 6, QUOTE = 7, RULE = 8, MARKER = 9;
export const F_BOLD = 1, F_ITALIC = 2, F_STRIKE = 4;

/** 표시 앞에 두면 글자가 되는 것 */
const ESCAPABLE = '\\*~#->+_`.';
/** 글머리표: 단계마다 */
export const BULLETS = ['• ', '◦ ', '▪ ', '▫ '];

// Java Character.isWhitespace와 같게: 줄 바꾸지 않는 공백(U+00A0, U+2007, U+202F)은 공백이 아니다.
// JS \s는 이것들도 공백으로 봐서 앱과 짝이 달라진다
const isWs = (c) => /[\t\n\u000b\f\r\u001c-\u001f \u1680\u2000-\u2006\u2008-\u200a\u2028\u2029\u205f\u3000]/.test(c);
const isDigit = (c) => /\p{Nd}/u.test(c);

const style = (type, start, end, level = 0, marker = 0) => ({ type, start, end, level, marker });

/** 보일 글: 표시를 빼고 글머리표는 •로 */
export const renderMemo = (raw) => parse(raw, false);

/** 입력 칸: 글 안 표시와 역슬래시는 빼고 꾸밀 자리만, 줄 머리 표시(# - 1. > ---)는 글로 두고 MARKER(흐리게) */
export const rich = (raw) => parse(raw, true);

/** 표시를 뺀 글(검색·짧게 보이기) */
export const plain = (raw) => (raw == null ? '' : renderMemo(raw).text);

function parse(raw, keepBlock) {
  raw = raw == null ? '' : String(raw);
  const out = { s: '' };
  const st = [];
  let ls = 0;
  const n = raw.length;
  while (ls <= n) {
    const nl = raw.indexOf('\n', ls);
    const le = nl < 0 ? n : nl;
    const ce = le > ls && raw[le - 1] === '\r' ? le - 1 : le; // 줄 끝 \r은 글로 보지 않는다
    line(raw, ls, ce, keepBlock, out, st);
    out.s += raw.slice(ce, le);
    if (nl < 0) break;
    out.s += '\n';
    ls = nl + 1;
  }
  return { text: out.s, styles: st };
}

/** 줄 머리: [종류(0 = 없음), 표시 끝 자리, 목록 단계, 제목 단계] */
export function block(s, from, to) {
  if (to - from >= 3 && isRule(s, from, to)) return [RULE, to, 0, 0]; // 같은 글자 셋 이상만(공백 없이)
  let h = 0;
  while (from + h < to && h < 7 && s[from + h] === '#') h++;
  if (h >= 1 && h <= 6 && from + h < to && s[from + h] === ' ') return [HEADING, from + h + 1, 0, h];
  if (from < to && s[from] === '>') {
    let c = from + 1;
    if (c < to && s[c] === ' ') c++;
    return [QUOTE, c, 0, 0];
  }
  let sp = 0;
  while (from + sp < to && s[from + sp] === ' ') sp++;
  const m = from + sp;
  const level = Math.min(3, Math.floor(sp / 2));
  if (m + 1 < to && '-*+'.includes(s[m]) && s[m + 1] === ' ') return [BULLET, m + 2, level, 0];
  let d = m;
  while (d < to && d - m < 3 && isDigit(s[d])) d++;
  if (d > m && d + 1 < to && (s[d] === '.' || s[d] === ')') && s[d + 1] === ' ') return [ORDERED, d + 2, level, 0];
  return [0, from, 0, 0];
}

function line(s, from, to, keepBlock, out, st) {
  const o0 = out.s.length;
  const bl = block(s, from, to);
  const c = bl[1];
  switch (bl[0]) {
    case RULE:
      if (keepBlock) {
        out.s += s.slice(from, to);
        st.push(style(MARKER, o0, out.s.length));
      } else {
        out.s += ' '; // 줄 높이를 지키는 빈칸 하나(그 위에 선을 그린다)
      }
      st.push(style(RULE, o0, out.s.length));
      return;
    case HEADING: {
      if (keepBlock) {
        out.s += s.slice(from, c);
        st.push(style(MARKER, o0, out.s.length));
      }
      const cs = out.s.length;
      inline(s, c, to, out, st);
      if (out.s.length > cs) st.push(style(HEADING, cs, out.s.length, bl[3]));
      return;
    }
    case QUOTE:
      if (keepBlock) {
        out.s += s.slice(from, c);
        st.push(style(MARKER, o0, out.s.length));
      }
      inline(s, c, to, out, st);
      st.push(style(QUOTE, o0, out.s.length));
      return;
    case BULLET: {
      out.s += keepBlock ? s.slice(from, c) : BULLETS[bl[2]];
      const ml = out.s.length - o0;
      inline(s, c, to, out, st);
      st.push(style(BULLET, o0, out.s.length, bl[2], ml));
      return;
    }
    case ORDERED: {
      let sp = 0;
      while (s[from + sp] === ' ') sp++;
      out.s += s.slice(keepBlock ? from : from + sp, c);
      const ml = out.s.length - o0;
      inline(s, c, to, out, st);
      st.push(style(ORDERED, o0, out.s.length, bl[2], ml));
      return;
    }
    default:
      inline(s, from, to, out, st);
  }
}

function isRule(s, from, to) {
  const c = s[from];
  if (c !== '-' && c !== '*' && c !== '_') return false;
  for (let i = from; i < to; i++) if (s[i] !== c) return false;
  return true;
}

/** 한 줄 안의 **굵게**·*기울임*·~~취소선~~. 짝을 찾은 표시 글자는 뺀다 */
function inline(s, from, to, out, st) {
  const n = to - from;
  if (n <= 0) return;
  const drop = new Array(n).fill(false);
  const stack = []; // 여는 표시: [남은 글자 수, 글자, 안쪽 끝]
  const pairs = []; // [꾸밈, 여는 표시 안쪽 끝, 닫는 표시 안쪽 시작]
  let i = from;
  while (i < to) {
    const c = s[i];
    if (c === '\\' && i + 1 < to && ESCAPABLE.includes(s[i + 1])) {
      drop[i - from] = true;
      i += 2;
      continue;
    }
    if (c !== '*' && c !== '~') { i++; continue; }
    let j = i;
    while (j < to && s[j] === c) j++;
    const len = j - i;
    if (c === '~' && len !== 2) { i = j; continue; }
    const canOpen = j < to && !isWs(s[j]);
    const canClose = i > from && !isWs(s[i - 1]);
    let remaining = len, closeAt = i;
    if (canClose) {
      for (let k = stack.length - 1; k >= 0 && remaining > 0; k--) {
        const o = stack[k];
        if (o[1] !== c) continue;
        stack.length = k + 1; // 사이에 남은 여는 표시는 글자로
        const use = c === '~' ? 2 : (remaining >= 2 && o[0] >= 2 ? 2 : 1);
        for (let q = o[2] - use; q < o[2]; q++) drop[q - from] = true;
        for (let q = closeAt; q < closeAt + use; q++) drop[q - from] = true;
        pairs.push([c === '~' ? STRIKE : use === 2 ? BOLD : ITALIC, o[2], closeAt]);
        o[0] -= use;
        o[2] -= use;
        remaining -= use;
        closeAt += use;
        if (o[0] === 0) stack.splice(k, 1);
        k = stack.length; // 다시 맨 위부터(***a*** 처럼 남은 것)
      }
    }
    if (remaining > 0 && canOpen) stack.push([remaining, c, j]);
    i = j;
  }
  const map = new Array(n + 1);
  for (let q = 0; q < n; q++) {
    map[q] = out.s.length;
    if (!drop[q]) out.s += s[from + q];
  }
  map[n] = out.s.length;
  for (const p of pairs) {
    const a = map[p[1] - from], b = map[p[2] - from];
    if (b > a) st.push(style(p[0], a, b));
  }
}

// ------------------------------------------------------------------
// 입력 칸 ↔ 저장 글: 입력 칸은 표시 없는 글 + 글자마다 꾸밈(F_*), 저장은 표시 글
// ------------------------------------------------------------------

/** 글자마다 꾸밈(rich·renderMemo 결과의 BOLD·ITALIC·STRIKE) */
export function flags(r) {
  const f = new Array(r.text.length).fill(0);
  for (const s of r.styles) {
    const bit = s.type === BOLD ? F_BOLD : s.type === ITALIC ? F_ITALIC : s.type === STRIKE ? F_STRIKE : 0;
    if (!bit) continue;
    for (let i = s.start; i < s.end; i++) f[i] |= bit;
  }
  return f;
}

/**
 * 표시 없는 글과 글자마다 꾸밈을 저장할 표시 글로. 줄 머리 표시는 글에 있는 그대로. 먼저 역슬래시 없이 만들어
 * 다시 읽어 같으면 그것을, 다르면(글에 * 가 있던 곳 등) 표시 글자 앞에 역슬래시를 넣는다
 */
export function fromFlags(text, f) {
  const md = emit(text, f, false);
  if (same(text, f, md)) return md;
  return emit(text, f, true);
}

/** md를 다시 읽으면 같은 글·같은 꾸밈인지(공백과 줄 머리 표시의 꾸밈은 보지 않는다) */
function same(text, fl, md) {
  const r = rich(md);
  if (r.text !== text) return false;
  const f = flags(r);
  let ls = 0;
  const n = text.length;
  while (ls <= n) {
    const nl = text.indexOf('\n', ls);
    const le = nl < 0 ? n : nl;
    const bl = block(text, ls, le);
    for (let i = bl[0] === RULE ? le : bl[1]; i < le; i++) {
      if (!isWs(text[i]) && (fl[i] & 7) !== f[i]) return false;
    }
    if (nl < 0) break;
    ls = nl + 1;
  }
  return true;
}

const OPEN_ORDER = [F_STRIKE, F_BOLD, F_ITALIC];
const mark = (bit) => (bit === F_BOLD ? '**' : bit === F_ITALIC ? '*' : '~~');

function emit(text, flagsIn, escape) {
  let sb = '';
  let ls = 0;
  const n = text.length;
  while (ls <= n) {
    const nl = text.indexOf('\n', ls);
    const le = nl < 0 ? n : nl;
    const ce = le > ls && text[le - 1] === '\r' ? le - 1 : le;
    const bl = block(text, ls, ce);
    const pe = bl[0] === RULE ? ce : bl[1];
    sb += text.slice(ls, pe);
    // 공백은 앞뒤 글자가 같이 가진 꾸밈만(표시를 공백 바로 뒤에서 열거나 앞에서 닫으면 짝이 안 된다)
    const m = ce - pe;
    const f = new Array(m);
    for (let i = 0; i < m; i++) f[i] = (flagsIn[pe + i] || 0) & 7;
    for (let i = 0; i < m; i++) {
      if (!isWs(text[pe + i])) continue;
      let prev = 0, next = 0;
      for (let k = i - 1; k >= 0; k--) if (!isWs(text[pe + k])) { prev = f[k]; break; }
      for (let k = i + 1; k < m; k++) if (!isWs(text[pe + k])) { next = (flagsIn[pe + k] || 0) & 7; break; }
      f[i] = prev & next;
    }
    const stack = [];
    for (let i = 0; i < m; i++) {
      const want = f[i];
      while (stack.length && !stack.every((b) => want & b)) sb += mark(stack.pop());
      // 여럿을 한꺼번에 열면 오래 가는 것을 바깥에(먼저 닫히는 것이 안쪽이어야 짝이 맞는다)
      const open = OPEN_ORDER.filter((bit) => (want & bit) && !stack.includes(bit));
      open.sort((x, y) => runLength(f, i, y) - runLength(f, i, x)); // 안정 정렬이라 같은 길이는 OPEN_ORDER 차례(앱과 같음)
      for (const bit of open) {
        stack.push(bit);
        sb += mark(bit);
      }
      if (escape && needsEscape(text, pe + i, ce)) sb += '\\';
      sb += text[pe + i];
    }
    while (stack.length) sb += mark(stack.pop());
    sb += text.slice(ce, le);
    if (nl < 0) break;
    sb += '\n';
    ls = nl + 1;
  }
  return sb;
}

function runLength(f, from, bit) {
  let k = from;
  while (k < f.length && (f[k] & bit)) k++;
  return k - from;
}

function needsEscape(t, i, end) {
  const c = t[i];
  if (c === '*') return true;
  if (c === '~') return (i + 1 < end && t[i + 1] === '~') || (i > 0 && t[i - 1] === '~');
  if (c === '\\') return i + 1 < end && ESCAPABLE.includes(t[i + 1]);
  return false;
}

/** B·I 단추: [a, b)의 (공백 아닌) 글자가 모두 그 꾸밈이면 벗기고, 아니면 입힌다 */
export function toggleFlags(text, fl, a, b, bit) {
  const f = fl.slice();
  let all = true, any = false;
  for (let i = a; i < b; i++) {
    if (isWs(text[i])) continue;
    any = true;
    if (!(f[i] & bit)) { all = false; break; }
  }
  const on = !(any && all);
  for (let i = a; i < b; i++) f[i] = on ? f[i] | bit : f[i] & ~bit;
  return f;
}
