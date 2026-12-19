// 역본 순서·색 저장(ver_setting)과 '함께 읽을 성경·주석 선택' 목록의 계산. DOM 없음.
// 앱 VerOrder.merge·BibleDbAdapter.saveVerOrder·InterlinearView.saveSubsetOrder·ReadingOrder.footnote를 옮겼다.
// 웹이 ver_setting을 쓰는 것은 2026-12-19부터(그 전에는 동기화로 받은 앱 목록을 읽기만 했다). sync-format 5a를 지킨다:
// 이 기기에 없는 역본의 행은 지우지 않고 제자리, 순서·색이 그대로인 행은 쓰지 않는다(열었다 닫기만 해도 이 기기 목록이
// 동기화에서 '가장 늦게 고친 것'이 되지 않게)

/** 원문분해 본문의 ver_setting 키 접두사(sync-format 3절, 앱 VerOrder.LLA) */
export const LLA = 'lla:';
export const llaKey = (id) => LLA + id;
export const isLla = (k) => typeof k === 'string' && k.startsWith(LLA);
/** 원문분해 본문 줄 이름 앞 표시(앱 ReadingOrder.LLA_MARK). 목록 아래 각주와 짝 */
export const LLA_MARK = '* ';

const low = (k) => String(k ?? '').toLowerCase();

/** 예전 목록에 있던 것만: 없는 역본은 제자리, 있는 역본은 그 자리들에 화면의 새 순서로(앱 mergeKnown) */
function mergeKnown(oldAll, newInstalled) {
  const installed = new Set(newInstalled);
  const old = new Set(oldAll);
  const refill = [...installed].filter((v) => old.has(v));
  let n = 0;
  const out = [], seen = new Set();
  for (const v of oldAll) {
    // 예전 목록에 같은 코드가 두 번 있으면 자리가 채울 것보다 많다: 남는 자리는 건너뛴다
    const put = !installed.has(v) ? v : n < refill.length ? refill[n++] : null;
    if (put != null && !seen.has(put)) {
      seen.add(put);
      out.push(put);
    }
  }
  return out;
}

/**
 * 저장할 전체 차례(앱 VerOrder.merge). oldAll: 지금 DB 차례(살아 있는 행), newInstalled: 화면의 새 차례(이 기기 것).
 * DB에 없던 것은 화면에서 바로 앞 항목 뒤에(맨 앞이면 첫 '이 기기 항목' 앞). 키는 소문자로 비교한다
 */
export function mergeVerOrder(oldAll, newInstalled) {
  const olds = oldAll.map(low), news = newInstalled.map(low);
  const out = mergeKnown(olds, news);
  const placed = new Set(out);
  const installed = [...new Set(news)];
  const inst = new Set(installed);
  let prev = null;
  for (const v of installed) {
    if (!placed.has(v)) {
      placed.add(v);
      let at;
      if (prev != null) at = out.indexOf(prev) + 1;
      else {
        at = out.findIndex((x) => inst.has(x));
        if (at < 0) at = out.length;
      }
      out.splice(at, 0, v);
    }
    prev = v;
  }
  return out;
}

/** 지금 DB의 살아 있는 차례와 색(compare.verOrderMap과 같은 정렬) */
function current(rows) {
  const alive = (rows || []).filter((r) => r && typeof r.ver === 'string' && !Number(r.deleted))
    .sort((a, b) => (Number(a.ver_order) || 0) - (Number(b.ver_order) || 0) || (a.ver < b.ver ? -1 : a.ver > b.ver ? 1 : 0));
  const order = [], color = new Map();
  for (const r of alive) {
    const k = low(r.ver);
    if (!color.has(k)) {
      order.push(k);
      color.set(k, Number(r.text_color) || 0);
    }
  }
  return { order, color };
}

/**
 * 순서·색을 저장할 때 쓸 행들(앱 saveVerOrder). 바뀐 행만 돌려준다(그대로면 빈 배열).
 * @param rows 지금 ver_setting 행 모두(지운 것 포함)
 * @param installedOrder 화면의 새 차례(이 기기에 있는 것: 역본 코드, 'lla:<id>')
 * @param colors Map 키 → 색(안드로이드 ARGB 정수, null이면 기본으로 되돌림). 없는 키는 예전 색 그대로
 * @param now updated_at
 */
export function planVerOrder(rows, installedOrder, colors, now) {
  const { order: oldAll, color: oldColor } = current(rows);
  const order = mergeVerOrder(oldAll, installedOrder);
  const installed = new Set(installedOrder.map(low));
  const given = new Map([...(colors || new Map())].map(([k, v]) => [low(k), v]));
  const puts = [];
  order.forEach((ver, i) => {
    // 색 맵에 키가 있고 값이 null이면 '기본'으로 되돌린 것이라 0(앱: 예전에는 null도 '정보 없음'으로 봐서 초기화가 안 됐다)
    const color = installed.has(ver) && given.has(ver) ? Number(given.get(ver)) || 0 : oldColor.get(ver) ?? 0;
    if (i < oldAll.length && oldAll[i] === ver && color === oldColor.get(ver)) return;
    puts.push({ ver, ver_order: i, text_color: color, updated_at: now, deleted: 0 });
  });
  return puts;
}

/**
 * 목록에서 일부를 옮겼을 때 전체 차례(앱 saveSubsetOrder): full에서 subset이 있던 자리만 subset의 새 차례로 채운다
 * (지금 본문처럼 목록에 없는 것은 제자리)
 */
export function subsetOrder(full, subset) {
  const inSub = new Set(subset);
  let n = 0;
  return full.map((k) => (inSub.has(k) && n < subset.length ? subset[n++] : k));
}

/**
 * 목록 아래 각주의 종류 이름들(앱 ReadingOrder.footnote): 목록에 있는 원문분해 본문의 kindNames만 목록 차례로 한 번씩.
 * '기타(연구용)' 탭에 가는 종류(interlinear·bible이 아닌 것)는 otherName 하나로. 이름이 없는 본문은 빼고, 하나도 없으면 빈 배열
 * @param metas 목록 차례의 원문분해 본문 meta들(kind, kindNames)
 * @param pickName (kindNames) => 앱 언어의 이름 또는 null
 */
export function footKinds(metas, pickName, otherName) {
  const kinds = new Map();
  for (const m of metas) {
    if (!m) continue;
    if (m.kind && m.kind !== 'interlinear' && m.kind !== 'bible') {
      if (!kinds.has(' other')) kinds.set(' other', otherName);
      continue;
    }
    const name = pickName(m.kindNames || {});
    if (!name) continue;
    const id = m.kind || name; // 같은 종류는 한 번만
    if (!kinds.has(id)) kinds.set(id, name);
  }
  return [...kinds.values()];
}

/** 목록 차례대로 고른 것: 지금 목록에 없는 예전 선택은 앞에 그대로 두고, 목록 차례로 고른 것을 잇는다(앱 pickParallel apply) */
export function pickedInOrder(prev, keys, on) {
  return [...prev.filter((k) => !keys.includes(k)), ...keys.filter((k) => on.has(k))];
}
