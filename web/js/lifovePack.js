// 역본 옮기기 파일 .lifove 읽기와 검사. DOM을 쓰지 않는다.
//
// 형식은 앱 저장소 docs/lifove-format.md(판 1)가 기준이다. 웹은 읽기만 한다(앱 VersionPack과 같은 검사).
// 속은 일반 zip: lifove.json(설명) + 역본마다 <코드>.lfa 하나 또는 <코드>1.bdf ~ <코드>7.bdf.
// 남이 만든 파일일 수 있으므로 하나라도 어긋나면 파일 전체를 받지 않는다(4절).
// 검사를 통과하면 기존 넣기(localBible.groupFiles → prepareGroup)가 다루는 {path, file} 항목으로 바꾼다.
// 그래서 본문 검사(장 파일, 줄 형식)와 bdf 인코딩 판별은 .lfa/.bdf를 직접 넣을 때와 같다.

import { listZip, readEntry } from './zip.js';

export const LIFOVE_FORMAT = 1;
const META = 'lifove.json';
const META_MAX = 256 * 1024;
const TOTAL_MAX = 1024 * 1024 * 1024; // 풀린 본문 전체 1GB
const CODE_RE = /^[A-Za-z0-9_-]{1,40}$/;

/** 파일 이름이 .lifove인가(고른 파일·끌어다 놓은 파일을 가르려고) */
export function isLifoveName(path) {
  return /\.lifove$/i.test(path);
}

/**
 * .lifove를 검사한다. 본문 lfa는 zip으로 열리는지까지 본다(내용은 들고 있지 않고 넣을 때 다시 꺼낸다).
 * @param {ArrayBuffer} buf
 * @returns {Promise<{ok: true, versions: {code: string, name: string|null, lang: string|null, restrict: boolean,
 *   kind: 'lfa'|'bdf', entries: {part?: number, entry: object}[]}[]}
 *   | {ok: false, reason: 'notLifove'|'newerLifove'|'badLifove'}>}
 */
export async function readLifovePack(buf) {
  let entries;
  try {
    entries = listZip(buf);
  } catch {
    return { ok: false, reason: 'notLifove' };
  }
  const metaEntry = entries.find((e) => e.name === META);
  if (!metaEntry) return { ok: false, reason: 'notLifove' };
  const bad = { ok: false, reason: 'badLifove' };

  // 항목 이름: 폴더·경로·점으로 시작하는 이름 거절(zip slip), 대소문자만 다른 같은 이름 거절
  const seen = new Set();
  for (const e of entries) {
    if (!e.name || /[\\/]/.test(e.name) || e.name.startsWith('.')) return bad;
    const k = e.name.toLowerCase();
    if (seen.has(k)) return bad;
    seen.add(k);
  }

  let meta;
  try {
    if (metaEntry.size > META_MAX) return bad;
    meta = JSON.parse(new TextDecoder('utf-8', { fatal: true }).decode(await readEntry(buf, metaEntry)));
  } catch {
    return bad;
  }
  if (!meta || typeof meta !== 'object') return bad;
  const format = meta.format;
  if (!Number.isInteger(format) || format < 1) return bad;
  if (format > LIFOVE_FORMAT) return { ok: false, reason: 'newerLifove' };
  if (!Array.isArray(meta.versions) || meta.versions.length < 1 || meta.versions.length > 500) return bad;

  const byCode = new Map(); // 철자 그대로 → 역본
  const keys = new Set();
  const versions = [];
  for (const v of meta.versions) {
    if (!v || typeof v.code !== 'string' || !CODE_RE.test(v.code)) return bad;
    const k = v.code.toLowerCase();
    if (keys.has(k)) return bad;
    keys.add(k);
    const out = {
      code: v.code,
      name: typeof v.name === 'string' && v.name.trim() ? v.name.trim() : null,
      lang: typeof v.lang === 'string' && v.lang ? v.lang : null,
      restrict: v.restrict === true,
      kind: null,
      entries: [],
    };
    byCode.set(v.code, out);
    versions.push(out);
  }

  // 본문 항목: 코드는 설명 파일의 철자 그대로여야 한다. 적히지 않은 코드나 다른 종류의 항목이 있으면 거절
  let total = 0;
  for (const e of entries) {
    if (e === metaEntry) continue;
    total += e.size;
    let m = /^(.+)\.lfa$/.exec(e.name);
    if (m) {
      const v = byCode.get(m[1]);
      if (!v || v.kind) return bad; // 없는 코드, 또는 bdf와 섞임
      v.kind = 'lfa';
      v.entries.push({ entry: e });
      continue;
    }
    m = /^(.+)([1-7])\.bdf$/.exec(e.name);
    if (m) {
      const v = byCode.get(m[1]);
      if (!v || v.kind === 'lfa') return bad;
      v.kind = 'bdf';
      v.entries.push({ part: Number(m[2]), entry: e });
      continue;
    }
    return bad;
  }
  if (total > TOTAL_MAX) return bad;

  for (const v of versions) {
    if (!v.kind) return bad; // 본문이 없는 역본
    if (v.kind === 'bdf') {
      if (v.entries.length !== 7) return bad; // 1~7 모두(이름이 겹치지 않으므로 7개면 모두다)
      v.entries.sort((a, b) => a.part - b.part);
    } else {
      try {
        if (!listZip(await entryBuffer(buf, v.entries[0].entry)).length) return bad;
      } catch {
        return bad;
      }
    }
  }
  return { ok: true, versions };
}

/** 항목 내용을 ArrayBuffer로(readEntry는 Uint8Array) */
async function entryBuffer(buf, entry) {
  const bytes = await readEntry(buf, entry);
  return bytes.byteOffset === 0 && bytes.byteLength === bytes.buffer.byteLength ? bytes.buffer : bytes.slice().buffer;
}

/**
 * 검사한 역본들을 넣기 항목으로 바꾼다. 경로에 restrict/를 붙이면 classifyName이 저작권 역본으로 본다(앱의 restrict/ 폴더와 같음).
 * file은 넣을 때 arrayBuffer()로 그때 꺼낸다(역본이 많아도 한꺼번에 풀어 두지 않게)
 * @returns {{path: string, file: {arrayBuffer: () => Promise<ArrayBuffer>}}[]}
 */
export function packItems(buf, versions) {
  const out = [];
  for (const v of versions) {
    for (const { part, entry } of v.entries) {
      const name = v.kind === 'lfa' ? `${v.code}.lfa` : `${v.code}${part}.bdf`;
      // restrict는 lfa에만(앱도 bdf는 바깥 폴더에 둔다, 4절)
      out.push({ path: (v.restrict && v.kind === 'lfa' ? 'restrict/' : '') + name, file: { arrayBuffer: () => entryBuffer(buf, entry) } });
    }
  }
  return out;
}
