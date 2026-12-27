// 원문 분해 파일(.lla)의 받기와 보관. 역본 파일(lfaStore.js)과 같은 방식이다:
// 받은 파일은 "다시 받을 수 있는 캐시"로 Cache Storage에 두고, 브라우저가 지우면 받기 화면에서 다시 받는다.
//
// 앱은 받은 파일의 MD5를 직접 계산해 업데이트를 알아내지만, 브라우저에는 MD5가 없다(crypto.subtle에 없음).
// 그래서 받을 때 크기와 zip 구조·id·종류를 확인하고, 서버 목록의 MD5를 localStorage에 적어 두었다가 비교한다.

import { readBlobEntry } from './zip.js';
import { openLayer, openDict, parseMeta, FormatError } from './llaLayer.js';
import { BASE_URL } from './llaCatalog.js';
import { countUrl } from './lfaStore.js';

const CACHE_NAME = 'lla-v1';
const MD5_KEY = 'lifove.lla.md5';

async function openCache() {
  if (typeof caches === 'undefined') return null;
  try {
    return await caches.open(CACHE_NAME);
  } catch {
    return null; // 사파리 개인 정보 보호 모드 등
  }
}

/** 보관할 수 있는가(Cache Storage가 없는 주소에서는 원문 분해를 쓸 수 없다) */
export async function canStoreLla() {
  return (await openCache()) !== null;
}

function readMd5() {
  try {
    return JSON.parse(localStorage.getItem(MD5_KEY)) || {};
  } catch {
    return {};
  }
}

function writeMd5(map) {
  try {
    localStorage.setItem(MD5_KEY, JSON.stringify(map));
  } catch { /* 못 적어도 읽기는 된다(업데이트 표시만 틀릴 수 있다) */ }
}

const idOf = (url) => decodeURIComponent(new URL(url).pathname.split('/').pop()).replace(/\.lla$/, '');

/** 보관된 파일의 id → 보관 키(주소) */
async function keysById(cache) {
  const map = new Map();
  for (const req of await cache.keys()) map.set(idOf(req.url), req.url);
  return map;
}

/**
 * 받아 둔 파일들: id → {meta, md5}. layer.json만 읽어서 가볍다. 읽을 수 없는 파일은 error와 함께 meta 없이 남긴다
 * (왜 안 보이는지 알 수 있게. 받기 화면에서 지울 수 있다)
 * @returns {Promise<Map<string, {meta: object|null, md5: string, error?: string}>>}
 */
export async function listInstalled() {
  const out = new Map();
  const cache = await openCache();
  if (!cache) return out;
  const md5 = readMd5();
  for (const [id, key] of await keysById(cache)) {
    try {
      const res = await cache.match(key);
      const bytes = res && await readBlobEntry(await res.blob(), 'layer.json');
      if (!bytes) throw new FormatError('layer.json이 없다');
      const meta = parseMeta(new TextDecoder().decode(bytes));
      if (meta.id !== id) throw new FormatError(`id ${meta.id}가 파일 이름과 다르다`);
      out.set(id, { meta, md5: md5[id] || '' });
    } catch (e) {
      out.set(id, { meta: null, md5: md5[id] || '', error: e.message });
    }
  }
  return out;
}

/** 받아 둔 파일 하나의 내용(ArrayBuffer). 없으면 null */
export async function getLlaBuffer(id) {
  const cache = await openCache();
  if (!cache) return null;
  const key = (await keysById(cache)).get(id);
  const res = key && await cache.match(key);
  return res ? res.arrayBuffer() : null;
}

/**
 * 서버 목록의 항목 e를 받아 보관한다. 크기·zip 구조·id·종류를 확인한 뒤에야 넣는다
 * (깨진 파일이 목록에 나타나지 않게. 이미 있는 좋은 파일은 새 파일이 확인될 때까지 건드리지 않는다)
 * @param {object} e catalog 항목
 * @param {(got: number, total: number) => void} [onProgress]
 * @param {{update?: boolean, batch?: string}} [opt] update: 받아 둔 층의 업데이트. 주소 끝에 ?update=1을 붙여 집계 Worker가 web-update로 센다
 *        (역본 lfaStore.updateUrl과 같음). 브라우저 HTTP 캐시도 쓰지 않는다(예전 파일이 나오지 않게).
 *        batch: 받기 한 번의 첫 파일이면 lfaStore.batchTag 값(받기 시도로 센다)
 */
export async function downloadLla(e, onProgress, { update = false, batch = '' } = {}) {
  const cache = await openCache();
  if (!cache) throw new Error('storage unavailable');
  const res = await fetch(countUrl(e.url, { update, batch }), update ? { cache: 'no-store' } : undefined);
  if (!res.ok) throw new Error(`${e.id}: HTTP ${res.status}`);
  const reader = res.body.getReader();
  const chunks = [];
  let got = 0;
  for (;;) {
    const { done, value } = await reader.read();
    if (done) break;
    chunks.push(value);
    got += value.length;
    onProgress?.(got, e.size);
  }
  if (got !== e.size) throw new Error(`${e.id}: 크기가 다르다(${got} != ${e.size})`);
  const buf = new Uint8Array(got);
  let p = 0;
  for (const c of chunks) { buf.set(c, p); p += c.length; }
  const meta = e.type === 'dict' ? (await openDict(buf.buffer)).meta : (await openLayer(buf.buffer)).meta;
  if (meta.id !== e.id) throw new Error(`${e.id}: id가 목록과 다르다`);
  if (meta.type !== e.type) throw new Error(`${e.id}: 종류가 목록과 다르다`);
  await cache.put(BASE_URL + e.path, new Response(buf, { headers: { 'Content-Type': 'application/zip' } }));
  const md5 = readMd5();
  md5[e.id] = e.md5;
  writeMd5(md5);
}

/** 보관본을 지운다(id는 보관 키 목록에서 찾으므로 경로 문자가 들어갈 길이 없다). 지운 id들을 돌려준다 */
export async function deleteLla(ids) {
  const cache = await openCache();
  if (!cache) return [];
  const keys = await keysById(cache);
  const md5 = readMd5();
  const done = [];
  for (const id of ids) {
    const key = keys.get(id);
    if (!key) continue;
    if (await cache.delete(key)) {
      done.push(id);
      delete md5[id];
    }
  }
  writeMd5(md5);
  return done;
}
