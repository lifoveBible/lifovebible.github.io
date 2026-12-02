// 역본 파일(.lfa) 받기와 보관.
// CLAUDE.md 규칙대로 받은 파일은 "다시 받을 수 있는 캐시"로 Cache Storage에 둔다.
// 브라우저가 지울 수 있으므로 없으면 언제든 다시 받는다.
// Cache Storage는 https나 localhost에서만 있다. 없으면 보관 없이 받기만 한다.

import { readBlobEntry } from './zip.js';

const CACHE_NAME = 'lfa-v1';

/**
 * .lfa를 보관본에서 꺼내거나, 없으면 받아서 보관한다.
 * @param {string} url
 * @param {(got: number, total: number) => void} [onProgress] 받는 중일 때만 불린다
 * @returns {Promise<ArrayBuffer>}
 */
export async function getLfa(url, onProgress) {
  const cache = await openCache();
  if (cache) {
    const hit = await cache.match(url);
    if (hit) return hit.arrayBuffer();
  }
  const buf = await download(url, onProgress);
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

/** 보관본을 지운다(앱 설정의 역본 삭제에 해당). 다시 읽으려면 성경다운로드에서 받는다 */
export async function deleteLfa(url) {
  const cache = await openCache();
  if (cache) await cache.delete(url);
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

/** 받으면서 진행률을 알린다. Content-Length가 없으면 total은 0 */
async function download(url, onProgress) {
  const res = await fetch(url);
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
