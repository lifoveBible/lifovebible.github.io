// 원문 분해 파일 목록(https://lifovebible.github.io/odata/layerfilelist.txt) 읽기, 받은 층의 정렬·순서, 받을 것 고르기.
// 앱의 LlaCatalog·LlaFolder·LlaOrder·LlaDownloader(deletionSet)를 옮겼다. 화면과 무관해서 node --test로 확인한다.
//
// 목록은 줄마다 파일 하나, 쉼표로 가른 칸(CRLF/LF 모두):
//   경로,크기,MD5,종류,id,base,baseRev,언어,이름,needs,names
//  - names: 언어별 이름 `ko=헬라어 신약|en=Greek NT`(BCP 47 키, 쉼표·| 금지). 없으면 이름 칸
//  - 첫 빈 줄에서 읽기를 멈춘다(그 아래는 올려만 두고 아직 보이지 않는 파일)
//  - 뒤쪽에 모르는 칸이 더 붙어도 무시한다. 읽을 수 없는 줄은 건너뛴다.
//  - needs: 이 층을 쓸 때 같이 받으면 좋은 사전 id(공백 구분)

import { pick, attachable, isText, isWordLayer } from './llaLayer.js';

export const BASE_URL = 'https://lifovebible.github.io/odata/';
export const LIST_URL = BASE_URL + 'layerfilelist.txt';

/** 종류별 상태: 받지 않음 / 받았고 같음 / 받았지만 서버 파일이 다름(업데이트) */
export const NOT_INSTALLED = 0, INSTALLED = 1, UPDATE = 2;

const TYPES = ['text', 'strongs', 'morph', 'pron', 'gloss', 'dict'];

/** 서버 경로가 상대 .lla 경로인지(.. , 절대 경로, 역슬래시, 쿼리 거부) */
export function safePath(p) {
  if (!p || !p.endsWith('.lla')) return false;
  if (p.startsWith('/') || p.includes('\\') || p.includes('..') || p.includes('?') || p.includes('#')) return false;
  return !p.includes('//');
}

/**
 * 목록의 받을 주소(열 11, 선택): https이고 공백·역슬래시·# 없음, 끝 파일 이름이 id.lla. 아니면 ''(기본 주소로 대체).
 * 앱 LlaCatalog.safeUrl과 같다. 주소를 서버 목록에 두는 이유: 집계 Worker로 옮기거나 되돌릴 때 앱·웹을 고치지 않으려고(2026-12-09)
 */
export function safeUrl(u, id) {
  if (!u.startsWith('https://') || u.length > 300 || !u.endsWith('/' + id + '.lla')) return '';
  return /[\s\\#]/.test(u) ? '' : u;
}

function parseLine(line) {
  const c = line.split(',');
  if (c.length < 9) return null;
  const path = c[0].trim(), id = c[4].trim();
  // 종류 칸 text.<kind>(2026-12-15, 앱 8.0.0과 같음): 본문 + 종류(apocrypha 외경, bible 번호가 KJV와 다른 성경).
  // 옛 웹은 모르는 종류라 건너뛰었다. 종류는 본문에만, 영문 소문자·숫자·_만(앱 LlaCatalog와 같은 규칙)
  let type = c[3].trim(), kind = '';
  const dot = type.indexOf('.');
  if (dot >= 0) {
    kind = type.slice(dot + 1);
    type = type.slice(0, dot);
    if (type !== 'text' || !/^[a-z0-9_]+$/.test(kind)) return null;
  }
  if (!safePath(path) || !id || !TYPES.includes(type)) return null;
  // 받은 파일 이름은 id.lla여야 한다
  if (!path.endsWith('/' + id + '.lla') && path !== id + '.lla') return null;
  const md5 = c[2].trim().toLowerCase();
  if (!/^[0-9a-f]{32}$/.test(md5)) return null;
  if (!/^\d+$/.test(c[1].trim()) || !/^-?\d+$/.test(c[6].trim())) return null;
  const needs = c.length > 9 ? c[9].trim().split(/\s+/).filter(Boolean) : [];
  const names = {};
  if (c.length > 10) {
    for (const p of c[10].trim().split('|')) {
      const eq = p.indexOf('=');
      if (eq > 0 && eq < p.length - 1) names[p.slice(0, eq).trim()] = p.slice(eq + 1).trim();
    }
  }
  return {
    path, size: Number(c[1].trim()), md5, type, kind, id, base: c[5].trim(), baseRev: Number(c[6].trim()),
    lang: c[7].trim(), name: c[8].trim(), needs, names,
    url: safeUrl(c.length > 11 ? c[11].trim() : '', id) || BASE_URL + path,
  };
}

export function parseCatalog(text) {
  const out = [];
  if (text == null) return out;
  if (text.charCodeAt(0) === 0xfeff) text = text.slice(1);
  for (const line of text.split(/\r?\n/)) {
    if (!line.trim()) break;
    const e = parseLine(line);
    if (e) out.push(e);
  }
  return out;
}

/** 앱 언어에 맞는 항목 이름. 없으면 기본 이름 */
export const entryName = (e, tag) => pick(e.names, tag) ?? e.name;

/** 원문 묶음들(목록 순서): [{baseId, text, layers[]}]. 사전은 넣지 않고, 얹을 원문을 모르는 층은 보이지 않는다 */
export function groups(all) {
  const map = new Map();
  for (const e of all) {
    if (e.type === 'dict') continue;
    const k = e.type === 'text' ? e.id : e.base;
    if (!k) continue;
    if (!map.has(k)) map.set(k, { baseId: k, text: null, layers: [] });
    const g = map.get(k);
    if (e.type === 'text') g.text = e;
    else g.layers.push(e);
  }
  // 구약 원문(히브리어·아람어) 묶음을 먼저, 나머지는 목록 순서(앱 8.0.8과 같음, 2026-12-19 JC: 받기 창에서 구약이 맨 위에).
  // 서버 목록은 SBLGNT가 먼저라 신약·구약·신약 차례로 보였다. 목록에는 책 범위가 없어 원문의 언어로 가린다
  const gs = [...map.values()];
  return [...gs.filter((g) => otText(g.text)), ...gs.filter((g) => !otText(g.text))];
}

/** 구약 원문인가: 히브리어(hbo·he)·아람어(arc) 본문. 외경·기타 본문은 아니다(앱 LlaCatalog.otText) */
export function otText(t) {
  if (!t || t.type !== 'text' || (t.kind && t.kind !== 'interlinear')) return false;
  return ['hbo', 'he', 'arc'].includes(t.lang);
}

/**
 * 받기 창의 '기타(연구용)' 묶음에 둘 본문인가(앱 8.0.0 LlaCatalog.Entry.isOther, 데이터 관리 '기타(연구용)' 탭): 종류가 있고
 * 원문분해·성경이 아닌 본문(misc 번호가 다른 본문, apocrypha 외경 …). 그 본문에 얹는 층도 본문을 따른다.
 * 앱은 bible을 성경 탭에 두지만 웹 받기 창에는 성경이 없어서 원문분해 묶음에 둔다(아직 서버에 그런 본문은 없음)
 */
export const isOther = (e) => !!e && e.type === 'text' && !!e.kind && e.kind !== 'interlinear' && e.kind !== 'bible';

/** 공통(사전) 파일들 */
export const commons = (all) => all.filter((e) => e.type === 'dict');
export const findById = (all, id) => all.find((e) => e.id === id) || null;

/** installed: 기기에 있는 파일의 id → MD5(없으면 맵에 없음) */
export function state(e, installed) {
  const have = installed.get(e.id);
  if (have == null) return NOT_INSTALLED;
  return have.toLowerCase() === e.md5 ? INSTALLED : UPDATE;
}

/** 층을 받을 수 있는지: 원문이 이미 기기에 있거나 이번에 같이 받는 경우. 사전과 원문 자신은 언제나 */
export function selectable(e, installed, alsoSelected) {
  if (e.type === 'text' || e.type === 'dict' || !e.base) return true;
  return installed.has(e.base) || alsoSelected.includes(e.base);
}

/** selected(고른 id들)에 이어 받을 파일 전체: 고른 것 + 고른 층의 needs 사전. 이미 같은 판이 설치된 것은 뺀다. 목록 순서 */
export function toDownload(all, selected, installed) {
  const want = [...selected];
  for (const id of selected) {
    for (const n of findById(all, id)?.needs || []) if (!want.includes(n)) want.push(n);
  }
  return all.filter((e) => want.includes(e.id) && state(e, installed) !== INSTALLED);
}

// ---- 받은 층 목록 (앱 LlaFolder) ----

const RANK = { text: 0, strongs: 1, morph: 2, pron: 3, gloss: 4, dict: 5 };

/** 받은 층의 meta들을 본문 → 스트롱 → 문법 → 발음 → 뜻 → 사전 순(같은 종류는 id 순)으로 */
export function sortMetas(metas) {
  return [...metas].sort((a, b) => (RANK[a.type] ?? 6) - (RANK[b.type] ?? 6) || (a.id < b.id ? -1 : a.id > b.id ? 1 : 0));
}

/** 본문 text에 얹을 수 있는 층들(base와 baseRev가 맞는 것) */
export const layersFor = (metas, text) => metas.filter((m) => attachable(text, m));
export const textMetas = (metas) => metas.filter(isText);

/**
 * 설치된 id와, 그것이 원문이면 그 원문에 얹힌 층의 id들(원문 없이는 쓸 데가 없다).
 * 사전은 원문과 무관하므로 따라 지워지지 않는다. 설치돼 있지 않으면 빈 목록
 */
export function deletionSet(metas, id) {
  const target = metas.find((m) => m.id === id);
  if (!target) return [];
  const out = [id];
  if (isText(target)) for (const m of metas) if (isWordLayer(m) && m.base === id) out.push(m.id);
  return out;
}

// ---- 분해 항목 순서 (앱 LlaOrder) ----

/** "a,b,c" → [a, b, c]. 비었거나 null이면 빈 목록 */
export function parseOrder(s) {
  const out = [];
  for (const id of (s || '').split(',')) {
    const t = id.trim();
    if (t && !out.includes(t)) out.push(t);
  }
  return out;
}

/** 저장된 순서대로 정렬한 새 목록(metas). 순서에 없는 것은 원래 차례대로 뒤에 둔다 */
export function applyOrder(metas, order) {
  const pos = new Map(order.map((id, i) => [id, i]));
  const known = metas.filter((m) => pos.has(m.id)).sort((a, b) => pos.get(a.id) - pos.get(b.id));
  return [...known, ...metas.filter((m) => !pos.has(m.id))];
}

/** 이 원문에 얹는 층(shown)의 새 순서를 저장 순서(saved)에 합친다. 다른 원문의 층 기록은 그대로 둔다 */
export function mergeOrder(saved, shown) {
  const out = [];
  let next = 0;
  for (const id of saved) {
    if (shown.includes(id)) {
      if (next < shown.length) out.push(shown[next++]); // 이 원문의 층 자리는 새 순서로 채운다
    } else out.push(id);
  }
  while (next < shown.length) out.push(shown[next++]);
  return out;
}

/** list의 i번째를 delta(-1 위, +1 아래)만큼 옮긴 새 목록. 범위를 벗어나면 그대로 */
export function moveItem(list, i, delta) {
  const j = i + delta;
  if (i < 0 || i >= list.length || j < 0 || j >= list.length) return list;
  const out = [...list];
  const [x] = out.splice(i, 1);
  out.splice(j, 0, x);
  return out;
}
