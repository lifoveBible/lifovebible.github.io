// 역본(또는 원문분해 본문 'lla:<id>')마다의 글자 모양과 색 계산. DOM 없음.
// 앱 VerStyle·ColorPickerDialog와 같은 값(2026-12-19 JC: 앱처럼 처음부터 다). 글자 모양은 이 기기에만(prefs.verStyle,
// 앱도 동기화하지 않음), 색은 ver_setting.text_color(동기화)

export const SIZE_MIN = 70, SIZE_MAX = 150, SIZE_STEP = 5, SIZE_DEFAULT = 100;
/** 상자 최대 높이(본문 높이의 %): 함께 읽을 원문분해·주석을 상자로 보일 때. 10~40, 기본 20 */
export const BOX_MIN = 10, BOX_MAX = 40, BOX_STEP = 1, BOX_DEFAULT = 20;

export const DEFAULT_STYLE = Object.freeze({ bold: false, italic: false, size: SIZE_DEFAULT, box: BOX_DEFAULT, shortName: '', font: '' });

const clamp = (n, lo, hi, step, def) => {
  const v = Number(n);
  if (!Number.isFinite(v)) return def;
  return Math.min(hi, Math.max(lo, lo + Math.round((v - lo) / step) * step));
};

/** 저장된 값을 고친 모양으로(없거나 틀린 칸은 기본) */
export function normalizeStyle(raw) {
  const r = raw && typeof raw === 'object' ? raw : {};
  return {
    bold: !!r.bold,
    italic: !!r.italic,
    size: clamp(r.size, SIZE_MIN, SIZE_MAX, SIZE_STEP, SIZE_DEFAULT),
    box: clamp(r.box, BOX_MIN, BOX_MAX, BOX_STEP, BOX_DEFAULT),
    shortName: typeof r.shortName === 'string' ? r.shortName : '',
    // 글꼴: 'gf:<구글 글꼴 이름>' | 'file:<불러온 파일>' | ''(기본). fontCatalog.js
    font: typeof r.font === 'string' ? r.font : '',
  };
}

const keyOf = (k) => String(k ?? '').toLowerCase();

/** 저장 맵에서 그 역본의 모양(대소문자 무시). 없으면 기본 */
export function styleOf(map, key) {
  return normalizeStyle(map?.[keyOf(key)]);
}

/** 기본과 같은가(짧은 이름은 앞뒤 빈칸을 빼고) */
export function isDefaultStyle(s) {
  const n = normalizeStyle(s);
  return !n.bold && !n.italic && n.size === SIZE_DEFAULT && n.box === BOX_DEFAULT && !n.shortName.trim() && !n.font;
}

/** 모양을 저장한 새 맵. style이 null이거나 기본이면 그 키를 뺀다(앱 VerStyle.save(null) = 기본) */
export function withStyle(map, key, style) {
  const out = { ...(map || {}) };
  const k = keyOf(key);
  if (!style || isDefaultStyle(style)) delete out[k];
  else {
    const n = normalizeStyle(style);
    out[k] = { ...n, shortName: n.shortName.trim() };
    if (!n.font) delete out[k].font; // 글꼴 칸은 정했을 때만(예전 저장 값과 같은 모양)
  }
  return out;
}

/** 줄 앞에 보일 이름: 짧은 이름이 있으면 그것, 없으면 원래 이름 */
export function shownName(map, key, name) {
  return styleOf(map, key).shortName.trim() || name;
}

/** 바뀜을 견주려는 글(앱 styleText) */
export function styleText(s) {
  const n = normalizeStyle(s);
  return [n.bold, n.italic, n.size, n.box, n.shortName.trim(), n.font].join(',');
}

// ---- 색 ----

/** '#rrggbb' → 안드로이드 색 정수(불투명 ARGB, 부호 있는 32비트: 앱 ver_setting.text_color와 같은 값) */
export function hexToAndroid(hex) {
  const m = /^#?([0-9a-f]{6})$/i.exec(String(hex || ''));
  if (!m) return 0;
  return (0xff000000 | parseInt(m[1], 16)) | 0;
}

/** h 0~360, s·v 0~1 → '#rrggbb'(앱 Color.HSVToColor와 같은 계산) */
export function hsvToHex(h, s, v) {
  const hh = (((h % 360) + 360) % 360) / 60;
  const i = Math.floor(hh), f = hh - i;
  const p = v * (1 - s), q = v * (1 - s * f), t = v * (1 - s * (1 - f));
  const [r, g, b] = [[v, t, p], [q, v, p], [p, v, t], [p, q, v], [t, p, v], [v, p, q]][i % 6];
  const to = (x) => Math.round(x * 255).toString(16).padStart(2, '0');
  return '#' + to(r) + to(g) + to(b);
}

/** '#rrggbb' → [h 0~360, s 0~1, v 0~1] */
export function hexToHsv(hex) {
  const n = parseInt(String(hex).replace('#', ''), 16) || 0;
  const r = ((n >> 16) & 255) / 255, g = ((n >> 8) & 255) / 255, b = (n & 255) / 255;
  const max = Math.max(r, g, b), min = Math.min(r, g, b), d = max - min;
  let h = 0;
  if (d) {
    if (max === r) h = ((g - b) / d) % 6;
    else if (max === g) h = (b - r) / d + 2;
    else h = (r - g) / d + 4;
    h *= 60;
    if (h < 0) h += 360;
  }
  return [h, max ? d / max : 0, max];
}

/** 견본: 진한 색, 더 진한 색, 밝은 색(어두운 배경용), 무채색·갈색(앱 ColorPickerDialog.SWATCHES 그대로) */
export const SWATCHES = [
  '#e53935', '#fb8c00', '#fdd835', '#43a047', '#00897b', '#1e88e5', '#3949ab', '#8e24aa',
  '#b71c1c', '#e65100', '#827717', '#1b5e20', '#006064', '#0d47a1', '#4a148c', '#880e4f',
  '#ef9a9a', '#ffcc80', '#fff59d', '#a5d6a7', '#80deea', '#90caf9', '#ce93d8', '#f48fb1',
  '#000000', '#424242', '#757575', '#bdbdbd', '#ffffff', '#795548', '#5d4037', '#607d8b',
];
