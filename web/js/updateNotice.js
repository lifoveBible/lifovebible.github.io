// 데이터 업데이트 안내의 판단(앱 7.8.3 UpdateNoticeRules와 같은 규칙). DOM을 쓰지 않는다.
// 본문 화면에 "성경 데이터 업데이트 N개 ›", "원문분해 데이터 업데이트 N개 ›" 창을 띄울지 정한다.
// - 일주일에 한 번 확인해 결과(서명·개수)를 저장해 두고, 지난번에 안내한 목록과 다를 때만 띄운다.
//   받지 않고 둔 같은 목록은 되풀이해 안내하지 않고, 새 역본·원문분해 데이터가 더해지면 다시 안내한다

export const CHECK_INTERVAL_MS = 7 * 24 * 60 * 60 * 1000;

/** 원문분해 데이터 id를 성경 역본 코드와 구별하는 앞붙이(역본 코드와 id가 우연히 같아도 섞이지 않게) */
export const LAYER_PREFIX = 'lla:';

/**
 * 확인할 때가 됐는지. 마지막 확인이 없으면(0) 됐다. 시계를 뒤로 돌려 last가 지금보다 미래이면 다시 확인한다
 * (영영 확인하지 못하는 것보다 한 번 더 확인하는 편이 낫다)
 */
export function isDue(now, last) {
  return !(last > 0) || last > now || now - last >= CHECK_INTERVAL_MS;
}

/** 업데이트 대상의 서명(소문자, 정렬, 쉼표로 이음). 원문분해 id에는 앞붙이. 같은 목록이면 같은 문자열 */
export function signature(bibleCodes, layerIds = []) {
  const all = [
    ...bibleCodes,
    ...layerIds.filter((id) => id != null && String(id).trim()).map((id) => LAYER_PREFIX + String(id).trim()),
  ];
  return all.filter((c) => c != null && String(c).trim()).map((c) => String(c).trim().toLowerCase()).sort().join(',');
}

/** 안내할지: 대상이 있고 지난번에 안내한 목록과 다를 때만 */
export function shouldNotify(sig, lastNotified) {
  return !!sig && sig !== lastNotified;
}
