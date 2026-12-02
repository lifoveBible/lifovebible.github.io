// 월간 보유 보고(DOM 없음). 역본 저작권료 정산을 받은 횟수가 아니라 '그 달 역본을 가진 설치 수'로 하려고,
// 그 달(UTC) 처음 열 때 지금 가진 역본 코드 목록을 집계 Worker에 한 번 보낸다(약속은 LifoveCounter README '월간 보유 보고').
// 받음 − 지움으로 세지 않는 까닭: 브라우저 데이터 지우기·저장 공간 정리·기기 바꿈은 알릴 방법이 없어 갈수록 커진다.
// 기기 ID는 보내지 않는다. 그래서 같은 브라우저가 한 달에 두 번 보내지 않게 '이 달 보냈음'만 기기에 남긴다.
// 역본마다 파일 안 이름(lfa biblename 첫 줄)도 함께 보낸다(2026-12-02). 서버 목록에 없는 역본도 보고 화면에 공개 이름이 나오게.
// ✎로 고친 이름·서버 목록 이름이 아니라 파일 안 이름이다(고친 이름은 사용자 것이라 보내지 않는다).

import { parseBibleName } from './langGuess.js';

export const OWN_URL = 'https://lifove-dl.lifovebible.workers.dev/own';
// 공개 주소에서만 보낸다. localhost 개발 화면도 Worker가 web으로 받아 버려 실제 숫자에 섞이므로
export const OWN_ORIGIN = 'https://lifovebible.github.io';
// Worker가 받는 코드 꼴과 개수(rules.js parseOwnBody). 하나라도 어긋나면 400이라 매번 다시 보내게 되므로 미리 거른다
const CODE_RE = /^[a-z0-9_-]{1,64}$/;
const MAX_CODES = 200;
// Worker cleanName과 같은 길이(글자 수, 서로게이트 쌍은 한 글자). 넘으면 Worker도 자르지만 본문을 작게
export const NAME_MAX = 64;

/** UTC 달 'YYYY-MM'. Worker가 UTC 달로 세므로 지역 시각으로 정하면 달이 바뀌는 밤에 두 번 잡히거나 빠진다 */
export function utcMonth(now) {
  return new Date(now).toISOString().slice(0, 7);
}

/** 이번 달 보내야 하는가. lastMonth: 마지막으로 204를 받은 달(없으면 null) */
export function needsReport(lastMonth, now) {
  return lastMonth !== utcMonth(now);
}

/**
 * 지금 가진 역본 코드(소문자, 중복 없음, 정렬). 다운로드 집계와 같은 키: 파일 이름에서 .lfa를 뗀 것.
 * 받은 것(Cache Storage 주소)과 넣은 것(직접 넣기·.lifove·드라이브에서 받은 역본, localStore 코드) 모두.
 * 서버 목록에 없는 코드는 Worker가 조용히 뺀다
 * @param {Iterable<string>} cachedUrls lfaStore.cachedUrls()
 * @param {Iterable<string>} localCodes localStore.listLocal()의 code
 */
export function ownedCodes(cachedUrls, localCodes) {
  const out = new Set();
  for (const u of cachedUrls) {
    const c = codeOfUrl(u);
    if (c) out.add(c);
  }
  for (const c of localCodes) if (c) out.add(String(c).toLowerCase());
  return [...out].filter((c) => CODE_RE.test(c)).sort().slice(0, MAX_CODES);
}

/** 받은 주소 → 역본 코드(파일 이름에서 .lfa를 떼고 소문자). .lfa가 아니면 null */
export function codeOfUrl(u) {
  let name;
  try { name = decodeURIComponent(new URL(u).pathname.split('/').pop()); } catch { return null; }
  const m = /^(.+)\.lfa$/i.exec(name);
  return m ? m[1].toLowerCase() : null;
}

/** biblename 내용 → 보낼 이름(첫 줄, 앞뒤 공백 빼고 NAME_MAX자까지). 없으면 null */
export function nameForReport(text) {
  const first = parseBibleName(text).name; // 넣기·언어 정하기와 같은 해석(첫 줄)
  if (!first) return null;
  // 글자 단위로 잘라 서로게이트 쌍을 가르지 않는다
  return Array.from(first).slice(0, NAME_MAX).join('').trim() || null;
}

/**
 * 보낼 역본의 이름들 {코드: 이름}. 읽는 일은 부르는 쪽이 준다(Cache Storage·IndexedDB, 테스트에서는 가짜).
 * 받은 것을 먼저, 이름이 없으면 넣은 lfa에서. 하나를 못 읽어도 그 역본만 이름 없이 보낸다(보고를 막지 않는다)
 * @param {{codes: string[], cachedUrls: Iterable<string>, localLfaCodes: Iterable<string>,
 *   readCached: (url: string) => Promise<string|null>, readLocal: (code: string) => Promise<string|null>}} p
 *   read*: biblename 내용(없으면 null)
 * @returns {Promise<Record<string, string>>}
 */
export async function ownedNames({ codes, cachedUrls, localLfaCodes, readCached, readLocal }) {
  const want = new Set(codes);
  const names = {};
  const tryRead = async (code, read) => {
    if (!want.has(code) || Object.hasOwn(names, code)) return;
    try {
      const n = nameForReport(await read());
      if (n) names[code] = n;
    } catch (e) {
      console.warn('own report name', code, e);
    }
  };
  for (const u of cachedUrls) {
    const c = codeOfUrl(u);
    if (c) await tryRead(c, () => readCached(u));
  }
  for (const lc of localLfaCodes) {
    if (lc) await tryRead(String(lc).toLowerCase(), () => readLocal(lc));
  }
  return names;
}

/**
 * 보낸다. 2xx를 받으면 그 달('YYYY-MM')을, 아니면 null(다음에 열 때 다시 보낸다).
 * 역본이 없으면 보내지 않고 null: 이 달 안에 받으면 다음에 열 때 보낸다.
 * names는 codes에 든 코드의 이름만, 하나도 없으면 칸째 뺀다(Worker는 names가 없어도 받는다)
 * @param {{codes: string[], names?: Record<string, string>, now: number, fetchFn: typeof fetch}} p
 */
export async function reportOwned({ codes, names, now, fetchFn }) {
  if (!codes.length) return null;
  const body = { codes };
  const kept = {};
  for (const c of codes) {
    const n = typeof names?.[c] === 'string' ? nameForReport(names[c]) : null;
    if (n) kept[c] = n;
  }
  if (Object.keys(kept).length) body.names = kept;
  const res = await fetchFn(OWN_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
    cache: 'no-store',
  });
  return res.ok ? utcMonth(now) : null;
}
