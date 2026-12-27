// 역본·메모책 글꼴(fonts.js)에서 고를 구글 글꼴 목록과 고르기 계산. DOM 없음.
// 앱 FontCatalog·assets/fonts/catalog.tsv와 같은 글꼴, 같은 차례(2026-12-27 JC: 언어마다 대표 글꼴만, 나머지는 파일에서 불러오기).
// 앱은 글꼴 파일을 받고, 웹은 구글 글꼴 서비스(fonts.googleapis.com)로 쓰는 글자만 받는다. 목록을 바꾸면 앱의
// tools/make-font-catalog.py를 돌린 뒤 이 표도 앱 catalog.tsv에서 다시 만든다([묶음, 분류, 구글 글꼴 이름, 한국어 이름])

/** 묶음 차례(역본 언어의 묶음을 맨 앞에 두고 나머지는 이 차례) */
export const GROUPS = ['ko', 'ja', 'zh-TW', 'zh-CN', 'latin', 'cyrillic', 'el', 'he', 'ar', 'th'];
export const KINDS = ['serif', 'sans', 'hand'];

const ROWS = [
  ["ko", "serif", "Noto Serif KR", "본명조"],
  ["ko", "serif", "Nanum Myeongjo", "나눔명조"],
  ["ko", "serif", "Gowun Batang", "고운바탕"],
  ["ko", "serif", "Hahmlet", "함렛"],
  ["ko", "serif", "Song Myung", "송명"],
  ["ko", "sans", "Noto Sans KR", "본고딕"],
  ["ko", "sans", "Nanum Gothic", "나눔고딕"],
  ["ko", "sans", "Gowun Dodum", "고운돋움"],
  ["ko", "sans", "IBM Plex Sans KR", ""],
  ["ko", "hand", "Nanum Pen Script", "나눔손글씨 펜"],
  ["ko", "hand", "Nanum Brush Script", "나눔손글씨 붓"],
  ["ko", "hand", "Gaegu", "개구"],
  ["ko", "hand", "Hi Melody", "하이멜로디"],
  ["ko", "hand", "Gamja Flower", "감자꽃"],
  ["ko", "hand", "Poor Story", "푸어스토리"],
  ["ko", "hand", "Yeon Sung", "연성"],
  ["ja", "serif", "Noto Serif JP", ""],
  ["ja", "serif", "Shippori Mincho", ""],
  ["ja", "serif", "Zen Old Mincho", ""],
  ["ja", "serif", "BIZ UDPMincho", ""],
  ["ja", "serif", "Sawarabi Mincho", ""],
  ["ja", "sans", "Noto Sans JP", ""],
  ["ja", "sans", "Zen Kaku Gothic New", ""],
  ["ja", "sans", "BIZ UDPGothic", ""],
  ["ja", "sans", "M PLUS Rounded 1c", ""],
  ["ja", "sans", "Kosugi Maru", ""],
  ["ja", "hand", "Klee One", ""],
  ["ja", "hand", "Yomogi", ""],
  ["zh-TW", "serif", "Noto Serif TC", ""],
  ["zh-TW", "serif", "Noto Serif HK", ""],
  ["zh-TW", "sans", "Noto Sans TC", ""],
  ["zh-TW", "sans", "Noto Sans HK", ""],
  ["zh-TW", "hand", "LXGW WenKai TC", ""],
  ["zh-TW", "hand", "Iansui", ""],
  ["zh-CN", "serif", "Noto Serif SC", ""],
  ["zh-CN", "serif", "ZCOOL XiaoWei", ""],
  ["zh-CN", "sans", "Noto Sans SC", ""],
  ["zh-CN", "sans", "ZCOOL KuaiLe", ""],
  ["zh-CN", "hand", "Ma Shan Zheng", ""],
  ["zh-CN", "hand", "Long Cang", ""],
  ["latin", "serif", "Noto Serif", ""],
  ["latin", "serif", "Merriweather", ""],
  ["latin", "serif", "Lora", ""],
  ["latin", "serif", "EB Garamond", ""],
  ["latin", "serif", "Crimson Pro", ""],
  ["latin", "serif", "Libre Baskerville", ""],
  ["latin", "serif", "Source Serif 4", ""],
  ["latin", "serif", "PT Serif", ""],
  ["latin", "serif", "Gentium Book Plus", ""],
  ["latin", "sans", "Noto Sans", ""],
  ["latin", "sans", "Open Sans", ""],
  ["latin", "sans", "Roboto", ""],
  ["latin", "sans", "Lato", ""],
  ["latin", "sans", "Source Sans 3", ""],
  ["latin", "sans", "Inter", ""],
  ["latin", "sans", "Atkinson Hyperlegible", ""],
  ["latin", "sans", "PT Sans", ""],
  ["latin", "hand", "Caveat", ""],
  ["latin", "hand", "Dancing Script", ""],
  ["cyrillic", "serif", "Noto Serif", ""],
  ["cyrillic", "serif", "Merriweather", ""],
  ["cyrillic", "serif", "Lora", ""],
  ["cyrillic", "serif", "EB Garamond", ""],
  ["cyrillic", "serif", "PT Serif", ""],
  ["cyrillic", "serif", "Gentium Book Plus", ""],
  ["cyrillic", "sans", "Noto Sans", ""],
  ["cyrillic", "sans", "Open Sans", ""],
  ["cyrillic", "sans", "Roboto", ""],
  ["cyrillic", "sans", "PT Sans", ""],
  ["cyrillic", "sans", "Inter", ""],
  ["cyrillic", "hand", "Caveat", ""],
  ["el", "serif", "Gentium Plus", ""],
  ["el", "serif", "GFS Didot", ""],
  ["el", "serif", "Noto Serif", ""],
  ["el", "serif", "EB Garamond", ""],
  ["el", "sans", "Noto Sans", ""],
  ["el", "sans", "Open Sans", ""],
  ["el", "sans", "Roboto", ""],
  ["he", "serif", "Frank Ruhl Libre", ""],
  ["he", "serif", "David Libre", ""],
  ["he", "serif", "Noto Serif Hebrew", ""],
  ["he", "sans", "Noto Sans Hebrew", ""],
  ["he", "sans", "Rubik", ""],
  ["he", "sans", "Heebo", ""],
  ["ar", "serif", "Amiri", ""],
  ["ar", "serif", "Scheherazade New", ""],
  ["ar", "serif", "Noto Naskh Arabic", ""],
  ["ar", "serif", "Lateef", ""],
  ["ar", "sans", "Noto Sans Arabic", ""],
  ["ar", "sans", "Cairo", ""],
  ["th", "serif", "Taviraj", ""],
  ["th", "serif", "Noto Serif Thai", ""],
  ["th", "sans", "Sarabun", ""],
  ["th", "sans", "Noto Sans Thai", ""],
  ["th", "sans", "Prompt", ""],
  ["th", "sans", "Kanit", ""],
];

export const FONTS = Object.freeze(ROWS.map(([group, kind, name, labelKo]) => Object.freeze({ group, kind, name, labelKo })));

/** 저장 값: 구글 글꼴은 'gf:<이름>', 불러온 파일은 'file:<파일 이름>'. 비면 기본(기기 글꼴) */
export const GOOGLE = 'gf:', FILE = 'file:';
export const googleId = (name) => GOOGLE + name;
export const isGoogle = (id) => typeof id === 'string' && id.startsWith(GOOGLE) && id.length > GOOGLE.length;
export const isFile = (id) => typeof id === 'string' && id.startsWith(FILE) && id.length > FILE.length;

/** 역본 언어(BCP 47) → 묶음. 모르면 라틴(앱 FontCatalog.groupOf와 같다) */
export function groupOf(lang) {
  const l = String(lang || '').toLowerCase();
  if (!l) return 'latin';
  const main = l.split('-')[0];
  switch (main) {
    case 'ko': return 'ko';
    case 'ja': return 'ja';
    case 'zh': return /cn|sg|hans/.test(l) ? 'zh-CN' : 'zh-TW';
    case 'el': case 'grc': return 'el';
    case 'he': case 'iw': case 'hbo': case 'yi': case 'arc': return 'he';
    case 'ar': case 'fa': case 'ur': case 'ps': return 'ar';
    case 'th': return 'th';
    case 'ru': case 'uk': case 'be': case 'bg': case 'sr': case 'mk': case 'kk': case 'ky': case 'mn': case 'tg': case 'cu':
      return 'cyrillic';
    default: return 'latin';
  }
}

/** 묶음 차례: first를 맨 앞에, 나머지는 GROUPS 차례 */
export function groupOrder(first) {
  return [first, ...GROUPS.filter((g) => g !== first)].filter(Boolean);
}

/** 한 묶음의 글꼴을 분류(명조·고딕·손글씨) 차례로 */
export function inGroup(group) {
  return KINDS.flatMap((k) => FONTS.filter((f) => f.group === group && f.kind === k));
}

/** 화면에 보일 이름: 한국어 화면이면 한국어 이름을 앞에(앱 VerFont.label) */
export function fontLabel(f, uiLang) {
  return String(uiLang || '').startsWith('ko') && f.labelKo ? `${f.labelKo} · ${f.name}` : f.name;
}

/** 저장 값의 화면 이름(기본이면 ''). 불러온 파일은 확장자를 뗀 이름 */
export function idLabel(id, uiLang) {
  if (isGoogle(id)) {
    const name = id.slice(GOOGLE.length);
    const f = FONTS.find((x) => x.name === name);
    return f ? fontLabel(f, uiLang) : name;
  }
  if (isFile(id)) return id.slice(FILE.length).replace(/\.[^.]+$/, '');
  return '';
}

/** 구글 글꼴 서비스 CSS 주소. text가 있으면 그 글자만(목록 미리보기). 굵기는 정하지 않는다: 굵기가 하나뿐인 글꼴(송명 등)에
 *  700을 달라고 하면 서비스가 400 오류를 내서. 굵게는 브라우저가 만든다 */
export function googleCssUrl(name, text) {
  let u = 'https://fonts.googleapis.com/css2?family=' + encodeURIComponent(name).replace(/%20/g, '+') + '&display=swap';
  if (text) u += '&text=' + encodeURIComponent(text);
  return u;
}

/** 불러온 파일 이름 → 저장할 이름(글자·숫자·.-_ 밖은 _) */
export function safeFileName(name) {
  const s = String(name || '').split(/[\\/]/).pop().replace(/[^\p{L}\p{N}._-]/gu, '_');
  return !s || s === '.' || s === '..' ? 'font.ttf' : s;
}
