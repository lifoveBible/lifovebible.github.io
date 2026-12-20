// 원문분해보기에서 줄마다 어느 역본인지 이름 표를 붙이는 규칙(앱 ParallelNames, 2026-12-18. 웹 2026-12-19 JC: 앱과 똑같이).
// 설정 둘: 언제(안 함·장 첫 절에만·화면마다 한 번·모든 절에), 어디에(글 앞에·절 위 한 줄로). 값은 앱 설정 값 그대로.
// 함께 읽을 성경이 하나라도 이 장에 글이 있을 때만 보이고, 그때는 원문 줄(읽을 성경)에도 붙인다.
// 본문 화면의 대조 보기도 같은 설정을 쓴다(app.js nameTags, 2026-12-19 JC): 1단·여러 단 모두 글 앞 또는 절 위 한 줄(여러 단도 2026-12-21부터 설정대로).

export const WHEN_OFF = '0', WHEN_FIRST = '1', WHEN_ALL = '2', WHEN_SCREEN = '3';
/** 고르는 목록 차례(앱 entryvalues_parallel_names: 값 차례와 다르게 3이 2 앞) */
export const WHENS = [WHEN_OFF, WHEN_FIRST, WHEN_SCREEN, WHEN_ALL];
export const WHERE_INLINE = 'inline', WHERE_LINE = 'line';
export const WHERES = [WHERE_INLINE, WHERE_LINE];
/** 기본값(앱 preferences.xml: 화면마다 한 번 · 절 위 한 줄로) */
export const DEFAULT_WHEN = WHEN_SCREEN, DEFAULT_WHERE = WHERE_LINE;
/** 글 앞에 둘 때 이름이 이보다 길면 줄인다(본문을 덜 밀게). 한 줄로 둘 때는 줄이지 않는다 */
export const INLINE_MAX = 14;

/** 저장된 값을 알려진 값으로(모르는 값·없음은 기본값) */
export function namesPref(when, where) {
  return {
    when: WHENS.includes(String(when)) ? String(when) : DEFAULT_WHEN,
    where: WHERES.includes(where) ? where : DEFAULT_WHERE,
  };
}

/** 이름 표시가 켜져 있는지 */
export const namesOn = (when) => when === WHEN_FIRST || when === WHEN_ALL || when === WHEN_SCREEN;

/** 이름을 보일 만큼 성경이 있는지: 이 장에 글이 있는 함께 읽을 성경이 하나 이상(읽을 성경은 늘 있다) */
export const enough = (plainCount) => plainCount >= 1;

/**
 * 이 절의 이 줄에 이름을 붙일지. '화면마다 한 번'은 일단 모든 줄에 붙이고, 이름 둘 절(screenMarks)이 아니면 감춘다
 * @param firstInChapter 이 역본이 이 장에서 처음 글이 있는 절인지(1절이 아니다: 신약만 있는 역본 등은 앞 절이 빌 수 있다)
 */
export function showName(when, firstInChapter, plainCount) {
  if (!enough(plainCount)) return false;
  if (when === WHEN_ALL || when === WHEN_SCREEN) return true;
  return when === WHEN_FIRST && firstInChapter;
}

/** 보일 이름: 짧은 이름이 있으면 그것, 없으면 원래 이름. 글 앞이면 길이를 줄인다(코드 포인트로 세어 이모지·한자가 깨지지 않게) */
export function nameLabel(fullName, shortName, inline) {
  const s = (shortName && shortName.trim() ? shortName : fullName || '').trim();
  const cps = [...s];
  if (inline && cps.length > INLINE_MAX) return cps.slice(0, INLINE_MAX - 1).join('') + '…';
  return s;
}

/** 고르기 창 아래 줄의 글: '장 첫 절에만 · 글 앞에'(끈 상태면 위치는 빼고) */
export function namesSummary(S, pref) {
  const p = namesPref(pref.when, pref.where);
  let v = S.parNamesWhens[p.when];
  if (namesOn(p.when)) v += ' · ' + S.parNamesWheres[p.where];
  return S.parNamesLink(v);
}

/**
 * '화면마다 한 번' 이름을 둘 절의 차례(앱 computeScreenNames): 첫 절, 그 절이 맨 위일 때 화면 아래 끝에 걸치는 절,
 * 그 절이 맨 위일 때 아래 끝에 걸치는 절… 이름 사이가 화면 높이를 넘지 않아 어디로 스크롤해도 이름이 하나는 보인다
 * (절 하나가 화면보다 길 때만 빼고). 버린 방법(앱): 스크롤이 멈출 때마다 맨 위 절로 옮기기(아래 글이 밀려 JC가 싫다고 함).
 * @param n 절 수
 * @param box (i, named) → {top, bottom}: i번째 절의 위·아래 끝. named면 그 절에 이름을 붙인 뒤 잰다(이름 줄만큼 길어진다).
 *            이름은 그 절 위 끝을 옮기지 않으므로 앞 절들의 이름이 정해진 뒤 차례로 재면 된다
 * @param viewH 보이는 글 영역 높이
 */
export function screenMarks(n, box, viewH) {
  const marks = [];
  if (n <= 0 || !(viewH > 0)) return marks;
  marks.push(0);
  let labelTop = box(0, true).top;
  for (let i = 1; i < n; i++) {
    const b = box(i, false);
    if (b.bottom > labelTop + viewH) { // 아래 끝에 걸친다(또는 화면 아래에서 시작한다)
      marks.push(i);
      labelTop = box(i, true).top;
    }
  }
  return marks;
}

/**
 * 이름 설정 창(앱 pickNames): 도움말, '언제' 라디오 넷, '이름 위치' 라디오 둘(안 함이면 흐리게). 확인하면 {when, where}, 취소·닫기면 null.
 * 함께 읽을 성경 고르기 창 위에 겹쳐 뜬다(설정 화면은 같은 두 값을 select로)
 */
export function openNamesDialog(S, pref) {
  const cur = namesPref(pref.when, pref.where);
  const el = (tag, cls, text) => {
    const e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text != null) e.textContent = text;
    return e;
  };
  const dlg = el('dialog', 'names-dlg');
  const head = el('div', 'picker-head');
  head.append(el('h2', null, S.parNames));
  const body = el('div', 'scroll names-body');
  const foot = el('div', 'picker-foot');
  dlg.append(head, body, foot);
  const group = (name, values, labels, checked) => {
    const g = el('div', 'names-group');
    g.setAttribute('role', 'radiogroup');
    for (const v of values) {
      const label = el('label', 'check');
      const r = el('input');
      r.type = 'radio';
      r.name = name;
      r.value = v;
      r.checked = v === checked;
      label.append(r, ' ', labels[v]);
      g.append(label);
    }
    return g;
  };
  const value = (g) => g.querySelector('input:checked')?.value;
  const when = group('names-when', WHENS, S.parNamesWhens, cur.when);
  const whereTitle = el('h3', null, S.parNamesPos);
  const where = group('names-where', WHERES, S.parNamesWheres, cur.where);
  const enable = () => {
    const on = namesOn(value(when));
    for (const r of where.querySelectorAll('input')) r.disabled = !on;
    where.classList.toggle('off', !on);
    whereTitle.classList.toggle('off', !on);
  };
  when.addEventListener('change', enable);
  enable();
  body.append(el('p', 'hint', S.parNamesHelp), when, whereTitle, where);
  const cancel = el('button', null, S.cancel), ok = el('button', 'primary', S.ok);
  cancel.type = ok.type = 'button';
  foot.append(el('span', 'spacer'), cancel, ok);
  document.body.append(dlg);
  return new Promise((resolve) => {
    const done = (v) => {
      dlg.close();
      dlg.remove();
      resolve(v);
    };
    ok.addEventListener('click', () => done(namesPref(value(when), value(where))));
    cancel.addEventListener('click', () => done(null));
    dlg.addEventListener('cancel', (e) => { e.preventDefault(); done(null); });
    dlg.addEventListener('click', (e) => { if (e.target === dlg) done(null); });
    dlg.showModal();
  });
}
