// 역본 파일(.lfa) 받기와 보관.
// CLAUDE.md 규칙대로 받은 파일은 "다시 받을 수 있는 캐시"로 Cache Storage에 둔다.
// 브라우저가 지울 수 있으므로 없으면 언제든 다시 받는다.
// Cache Storage는 https나 localhost에서만 있다. 없으면 보관 없이 받기만 한다.

import { readBlobEntry } from './zip.js';
import { md5 } from './md5.js';

const CACHE_NAME = 'lfa-v1';
// 받아 둔 파일의 MD5. 파일 이름(소문자) → MD5. 주소가 아니라 이름을 키로: pruneLfa가 주소만 옮겨도 그대로 맞게.
// 서버 updatelist.txt와 비교해 업데이트를 찾는다(앱 UpdateList와 같은 비교). 지워져도 파일에서 다시 계산하면 된다
const MD5_KEY = 'lifove.lfa.md5';

/**
 * .lfa를 보관본에서 꺼내거나, 없으면 받아서 보관한다.
 * @param {string} url
 * @param {(got: number, total: number) => void} [onProgress] 받는 중일 때만 불린다
 * @param {{update?: boolean, batch?: string}} [opt] update: 보관본이 있어도 서버에서 다시 받아 바꾼다(업데이트).
 *        batch: 받기 한 번의 첫 파일이면 batchTag 값(집계 Worker가 받기 시도로 센다)
 * @returns {Promise<ArrayBuffer>}
 */
export async function getLfa(url, onProgress, { update = false, batch = '' } = {}) {
  const cache = await openCache();
  if (cache && !update) {
    const hit = await cache.match(url);
    if (hit) return hit.arrayBuffer();
  }
  const buf = await download(countUrl(url, { update, batch }), onProgress, update);
  setMd5(url, md5(buf));
  if (cache) {
    try {
      await cache.put(url, new Response(buf, { headers: { 'Content-Type': 'application/zip' } }));
    } catch (e) {
      // 공간 부족 등. 이번에는 읽을 수 있으니 보관만 포기한다
      console.warn('lfa cache put failed', e);
    }
  }
  return buf;
}

/** 받아 둘 수 있는가. Cache Storage가 없는 주소(http://192.168.x.x 등)에서는 고를 때마다 받는다 */
export async function canCache() {
  return (await openCache()) !== null;
}

/** 보관해 둔 .lfa 주소들. 성경다운로드 창의 "받음" 표시와 역본대조보기 창의 목록에 쓴다 */
export async function cachedUrls() {
  const cache = await openCache();
  if (!cache) return new Set();
  return new Set((await cache.keys()).map((req) => req.url));
}

/**
 * 보관본 안 biblename 내용. 없거나 못 읽으면 null.
 * 월간 보유 보고(ownReport)가 쓴다. 보관본을 열 때마다 이름을 따로 남겨 두지 않으므로, 파일 전체가 아니라
 * Blob에서 zip 끝부분과 그 항목만 잘라 읽는다(받은 역본이 여러 개여도 한 달에 한 번이라 가볍게)
 */
export async function cachedBibleName(url) {
  const cache = await openCache();
  const res = cache && await cache.match(url);
  if (!res) return null;
  const bytes = await readBlobEntry(await res.blob(), 'biblename');
  return bytes ? new TextDecoder().decode(bytes) : null;
}

/**
 * 보관본을 Blob으로(없으면 null). 주석 팝업이 파일 전체를 메모리에 올리지 않고 필요한 항목만 잘라 읽는다(zip.BlobZip)
 */
export async function cachedBlob(url) {
  const cache = await openCache();
  const res = cache && await cache.match(url);
  return res ? res.blob() : null;
}

/** 보관본을 지운다(앱 설정의 역본 삭제에 해당). 다시 읽으려면 성경다운로드에서 받는다 */
export async function deleteLfa(url) {
  const cache = await openCache();
  if (cache) await cache.delete(url);
  setMd5(url, null);
}

/**
 * 업데이트로 받을 주소. 집계 Worker가 끝의 ?update=1을 보고 web-update로 센다(앱은 헤더 X-Lifove-Update를 쓰지만
 * 브라우저에서 헤더를 붙이면 preflight가 따로 나간다). Worker는 원본에 경로만 넘기므로 받는 파일은 같다
 */
export function updateUrl(url) {
  return countUrl(url, { update: true });
}

/**
 * 집계 표시를 붙인 받을 주소. update는 ?update=1, batch는 ?batch=<batchTag>(받기 한 번의 첫 파일에만, 2026-12-27).
 * 둘 다 없으면 주소 그대로(새로 받기는 예전과 같은 주소라 브라우저 캐시와 어긋나지 않는다)
 * @param {string} url
 * @param {{update?: boolean, batch?: string}} [opt]
 */
export function countUrl(url, { update = false, batch = '' } = {}) {
  if (!update && !batch) return url;
  const u = new URL(url);
  if (update) u.searchParams.set('update', '1');
  if (batch) u.searchParams.set('batch', batch);
  return u.href;
}

/**
 * 받기 한 번의 표시 값 "역본 수,층 수,그중 업데이트 수"(집계 Worker rules.js parseBatch와 같은 꼴).
 * 파일마다 세는 다운로드 수와 따로, 받기 화면에서 받기를 누른 횟수를 센다(2026-12-27 JC). 받을 것이 없으면 ''
 */
export function batchTag(lfa, lla, upd) {
  return lfa + lla > 0 ? `${lfa},${lla},${Math.min(upd, lfa + lla)}` : '';
}

/**
 * 서버 MD5와 다른 보관본(업데이트할 것)의 주소들. 이 기능 전에 받아 둔 파일은 MD5를 처음 한 번 계산해 적어 둔다
 * (2MB에 수십 ms). 서버 목록에 없는 파일은 비교하지 않는다
 * @param {Map<string, string>} serverMd5 parseUpdateList 결과
 * @returns {Promise<Set<string>>}
 */
export async function outdatedUrls(serverMd5) {
  const cache = await openCache();
  if (!cache || !serverMd5.size) return new Set();
  const known = readMd5();
  const entries = [];
  for (const req of await cache.keys()) {
    const name = fileName(req.url);
    if (!serverMd5.has(baseName(name))) continue;
    let h = known[name];
    if (!h) {
      try {
        const res = await cache.match(req.url);
        if (!res) continue;
        h = md5(await res.arrayBuffer());
        setMd5(req.url, h);
      } catch (e) {
        console.warn('md5 failed', req.url, e);
        continue;
      }
    }
    entries.push([req.url, h]);
  }
  return outdatedOf(entries, serverMd5);
}

/**
 * 계산만(테스트 대상). entries: [보관 주소, 그 파일의 MD5]
 * @returns {Set<string>} 서버 MD5가 있고 그것과 다른 주소
 */
export function outdatedOf(entries, serverMd5) {
  const out = new Set();
  for (const [url, h] of entries) {
    const want = serverMd5.get(baseName(fileName(url)));
    if (want && want !== h) out.add(url);
  }
  return out;
}

/**
 * 서버 data/updatelist.txt: 한 줄에 "파일 이름(.lfa 뺀 것, 대소문자 그대로),MD5", CRLF(서버 tools/make-updatelist.py).
 * 파일 이름은 소문자로 비교한다(korHKJV.lfa)
 * @returns {Map<string, string>} 소문자 이름 → 소문자 MD5
 */
export function parseUpdateList(text) {
  const out = new Map();
  for (const line of text.replace(/^\uFEFF/, '').split(/\r?\n/)) {
    const m = /^([^,]+),([0-9a-fA-F]{32})\s*$/.exec(line.trim());
    if (m) out.set(m[1].trim().toLowerCase(), m[2].toLowerCase());
  }
  return out;
}

const baseName = (name) => name.replace(/\.lfa$/, '');

/** 보관 주소 → updatelist.txt의 이름(소문자, .lfa 뺀 것) */
export const updateNameOf = (url) => baseName(fileName(url));

function readMd5() {
  try {
    return JSON.parse(localStorage.getItem(MD5_KEY)) || {};
  } catch {
    return {};
  }
}

/** h가 null이면 지운다 */
function setMd5(url, h) {
  if (typeof localStorage === 'undefined') return;
  const map = readMd5();
  const name = fileName(url);
  if (!name) return;
  if (h) map[name] = h; else delete map[name];
  try {
    localStorage.setItem(MD5_KEY, JSON.stringify(map));
  } catch { /* 못 적어도 읽기는 된다(다음에 다시 계산) */ }
}

/**
 * 서버 목록에 없는 주소의 보관본을 정리한다. 서버 목록에서 역본을 빼면 웹에서는 고를 수 없게 되므로
 * 남은 파일은 자리만 차지한다(지운다).
 * 단, 주소만 바뀐 역본(파일 이름이 같은 주소가 목록에 있음)은 새 주소로 옮긴다. 2026-11-30 다운로드 집계를 위해
 * 목록의 모든 주소를 github.io → 집계 Worker로 바꾸는데, 예전처럼 지우면 모든 사용자가 역본을 다시 받아야 하고 집계도 튄다.
 * 옮기기가 끝나야 '받음' 표시가 맞으므로 부르는 쪽은 기다린 뒤 cachedUrls를 읽는다
 * @param {string[]} keepUrls 서버 목록의 주소들
 */
export async function pruneLfa(keepUrls) {
  const cache = await openCache();
  if (!cache) return;
  const { move, drop } = planPrune((await cache.keys()).map((req) => req.url), keepUrls);
  for (const [from, to] of move) {
    try {
      const res = await cache.match(from);
      if (res) await cache.put(to, new Response(await res.blob(), { headers: { 'Content-Type': 'application/zip' } }));
    } catch (e) {
      // 공간 부족 등. 옛 것을 지우고 넘어간다(열 때 새 주소에서 다시 받는다)
      console.warn('lfa move failed', from, e);
    }
    await cache.delete(from);
  }
  for (const url of drop) await cache.delete(url);
}

/**
 * 보관본 정리 계획(Cache Storage 없이 계산만, 테스트 대상).
 * @param {string[]} cached 보관 키들(브라우저가 고친 꼴의 주소)
 * @param {string[]} keepUrls 서버 목록의 주소들
 * @returns {{move: [string, string][], drop: string[]}} move: [옛 주소, 새 주소], drop: 지울 주소
 */
export function planPrune(cached, keepUrls) {
  // 보관 키(req.url)는 브라우저가 고친 꼴이라(공백 → %20 등) 같은 꼴로 바꿔 비교한다
  const keep = new Set();
  const byName = new Map(); // 파일 이름(소문자) → 목록 주소. 서버 파일 이름에 대문자가 섞여 있다(korHKJV.lfa)
  for (const u of keepUrls) {
    try {
      const href = new URL(u).href;
      keep.add(href);
      byName.set(fileName(href), href);
    } catch { /* 깨진 주소는 무시 */ }
  }
  const have = new Set(cached);
  const move = [], drop = [];
  for (const url of cached) {
    if (keep.has(url)) continue;
    const to = byName.get(fileName(url));
    // 새 주소에 이미 보관본이 있으면 옛 것만 지운다
    if (to && !have.has(to)) { move.push([url, to]); have.add(to); }
    else drop.push(url);
  }
  return { move, drop };
}

function fileName(href) {
  try { return new URL(href).pathname.split('/').pop().toLowerCase(); } catch { return ''; }
}

async function openCache() {
  if (typeof caches === 'undefined') return null;
  try {
    return await caches.open(CACHE_NAME);
  } catch {
    return null; // 사파리 개인 정보 보호 모드 등
  }
}

/**
 * 받으면서 진행률을 알린다. Content-Length가 없으면 total은 0.
 * fresh: 브라우저 HTTP 캐시를 쓰지 않는다(업데이트인데 예전 파일이 나오지 않게)
 */
async function download(url, onProgress, fresh = false) {
  const res = await fetch(url, fresh ? { cache: 'no-store' } : undefined);
  if (!res.ok) throw new Error('HTTP ' + res.status);
  const total = Number(res.headers.get('Content-Length')) || 0;
  const reader = res.body.getReader();
  const chunks = [];
  let got = 0;
  for (;;) {
    const { done, value } = await reader.read();
    if (done) break;
    chunks.push(value);
    got += value.length;
    onProgress?.(got, total);
  }
  const buf = new Uint8Array(got);
  let p = 0;
  for (const c of chunks) { buf.set(c, p); p += c.length; }
  return buf.buffer;
}
