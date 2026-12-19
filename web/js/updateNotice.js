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

/**
 * 서버를 배포하고 이만큼은 업데이트를 보이지 않는다(앱 7.8.9 UpdateList.DEPLOY_HOLD_MS, JC 2026-12-14). 목록은 금방 새것이
 * 보이지만 파일은 GitHub Pages 캐시(10분)와 다운로드 집계 Worker 캐시(10분)를 거쳐 옛 판이 더 오래 남는다. 그 사이에 받으면
 * 옛 파일을 받고 업데이트가 계속 뜬다
 */
export const DEPLOY_HOLD_MS = 30 * 60 * 1000;

/**
 * 배포 뒤 남은 기다림(밀리초, 0이면 기다리지 않음, 앱 UpdateList.holdLeftMs). lastModified는 목록 응답의 Last-Modified
 * (GitHub Pages는 사이트를 빌드한 시각이라 모든 파일이 같다), date는 같은 응답의 Date. 둘 다 서버 시계라 기기 시계가 틀려도 된다.
 * 헤더가 없거나 읽을 수 없으면 0(다른 주소에서 받아 Date를 읽을 수 없을 때도)
 */
export function holdLeftMs(lastModified, date) {
  const lm = lastModified ? Date.parse(lastModified) : NaN;
  const now = date ? Date.parse(date) : NaN;
  if (!(lm > 0) || !(now > 0)) return 0;
  const left = lm + DEPLOY_HOLD_MS - now;
  return left > 0 ? Math.min(left, DEPLOY_HOLD_MS) : 0;
}

/**
 * 목록 내용을 기억해 두는 판(앱 8.0.8 UpdateList.holdLeftMs(…, hash, seenHash, seenAt), JC 2026-12-19): Last-Modified는 사이트
 * 빌드 시각이라 공지만 push해도 이미 퍼진 업데이트를 다시 30분 쉬었다. ETag도 GitHub Pages는 빌드 시각+크기라 쓸 수 없다.
 * 같은 목록 내용(hash)을 처음 본 서버 시각(seenAt)부터 30분이 지났으면 쉬지 않는다. 처음 보는 내용이면 Last-Modified 기준
 */
export function holdLeftMsSeen(lastModified, date, hash, seenHash, seenAt) {
  const site = holdLeftMs(lastModified, date);
  if (site <= 0 || !hash || hash !== seenHash || !(seenAt > 0)) return site;
  const left = seenAt + DEPLOY_HOLD_MS - Date.parse(date);
  return Math.max(0, Math.min(site, left));
}

/** 목록 내용을 견줄 짧은 값(같은 내용이면 같다. 앱 UpdateList.contentHash와 같은 값일 필요는 없다) */
export function contentHash(text) {
  if (text == null) return null;
  let h = 0;
  for (let i = 0; i < text.length; i++) h = (Math.imul(31, h) + text.charCodeAt(i)) | 0;
  return (h >>> 0).toString(16) + '-' + text.length;
}

/** 남은 기다림을 분으로(올림, 1 이상) */
export const holdMinutes = (leftMs) => Math.max(1, Math.ceil(leftMs / 60000));

/** 시각 줄이 있는 목록에서 시각이 없는 파일: 오래전에 바뀐 것으로 본다(기다리지 않음, 앱 UpdateList.OLD) */
export const OLD = 1;

/**
 * 서버 updatelist.txt 끝의 `#t,파일 이름,2026-12-19T12:13:00Z` 줄(파일마다 MD5가 바뀐 UTC 시각, 서버 tools/make-updatelist.py,
 * 2026-12-19 JC). '#' 줄이라 옛 앱·옛 웹은 건너뛴다
 * @returns {Map<string, number>} 소문자 이름 → 밀리초(틀린 시각은 뺀다)
 */
export function parseUpdateTimes(text) {
  const out = new Map();
  for (const line of String(text || '').split(/\r?\n/)) {
    const m = /^#t,([^,]+),(\d{4}-\d\d-\d\dT\d\d:\d\d:\d\dZ)\s*$/.exec(line.trim());
    if (!m) continue;
    const at = Date.parse(m[2]);
    if (at > 0) out.set(m[1].trim().toLowerCase(), at);
  }
  return out;
}

/**
 * 파일 하나의 남은 기다림(밀리초, 앱 UpdateList.entryHoldLeftMs). changedAt(바뀐 시각)을 알면 그때부터 DEPLOY_HOLD_MS,
 * 모르면(0·undefined) 목록 단위 기다림 listHoldMs. 개역개정을 올린 뒤 다른 데이터를 또 올려도 개역개정은 처음 올린 지 30분 뒤에 뜬다
 */
export function entryHoldLeftMs(changedAt, now, listHoldMs) {
  if (!(changedAt > 0) || !(now > 0)) return listHoldMs;
  const left = changedAt + DEPLOY_HOLD_MS - now;
  return left > 0 ? Math.min(left, DEPLOY_HOLD_MS) : 0;
}
