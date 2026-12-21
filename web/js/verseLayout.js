// 절 번호 위치와 절 정렬(설정 > 테마와 글자, 웹에만 있는 설정, 2026-12-19 JC). DOM을 쓰지 않는다.
// 앱에도 같은 설정이 있다(VerseSide, 8.0.9).
// 배치는 CSS가 한다: applyView가 뿌리에 num-left/num-right(글 방향 따라면 둘 다 없음)와 align-<값>(자동은 풀어서)을 붙이고,
// 오른쪽 읽기 본문의 줄(단일 보기 #verses, 대조 보기 칸)에는 render가 .rtl을 붙인다(isRtlText)

/**
 * 절 번호 위치. 화면에 보이는 순서(앱 entryvalues_verse_num_side와 같음). 문구는 strings.js numSides[값].
 * 자동(2026-12-22 JC, 앱과 같음): 기기 언어가 왼쪽부터 쓰는 언어면 왼쪽(한국어 화면에서 히브리어·아랍어 역본도 번호가 왼쪽),
 * 오른쪽부터 쓰는 언어(아랍어 등)면 '글 방향 따라'. 글 방향 따라(text): 오른쪽부터 읽는 역본이면 오른쪽, 아니면 왼쪽(예전 자동)
 */
export const NUM_SIDES = ['auto', 'text', 'left', 'right'];
/** 절 정렬. 자동은 글이 시작하는 쪽(왼쪽부터 읽는 본문은 왼쪽, 오른쪽부터는 오른쪽. 이 설정 전과 같은 모양).
 *  양쪽 정렬은 넣었다가 뺐다(2026-12-19 JC): 폰 폭에서 한글(keep-all) 낱말 사이가 크게 벌어진다.
 *  화면에 보이는 순서. 문구는 strings.js verseAligns[값] */
// 자동·글 방향 따라는 절 번호 위치와 같은 뜻(2026-12-22)
export const VERSE_ALIGNS = ['auto', 'text', 'left', 'right', 'center'];

/** 저장된 값을 검사한다. 모르는 값이면 자동 */
export const numSide = (v) => (NUM_SIDES.includes(v) ? v : 'auto');
export const verseAlign = (v) => (VERSE_ALIGNS.includes(v) ? v : 'auto');

/**
 * 화면에 쓸 값: 자동을 기기 언어로 푼다(왼쪽부터 쓰는 언어면 left, 오른쪽부터면 text). 다른 값은 그대로.
 * 웹 화면 언어(8개)에는 오른쪽부터 쓰는 언어가 없어 브라우저 언어(navigator.language)로 본다(앱 VerseSide.resolve)
 * @param {string} v numSide·verseAlign으로 검사한 값
 * @param {boolean} uiRtl 기기 언어가 오른쪽부터 쓰는 언어인가
 */
export const resolveSide = (v, uiRtl) => (v === 'auto' ? (uiRtl ? 'text' : 'left') : v);

/**
 * 설정 '원문 단어 왼쪽부터'(2026-12-22 JC, 앱 VerseSide.PREF_WORDS_LTR와 같음): 켜면 히브리어처럼 오른쪽부터 쓰는 원문분해 단어도
 * 첫 단어를 왼쪽에 두고 오른쪽으로 놓는다(낱말 안의 글자는 그대로). 고른 적이 없으면(prefs.wordsLtr 없음) 기기 언어를 따른다:
 * 왼쪽부터 쓰는 언어면 켬, 오른쪽부터면 끔. 켜면 그 원문을 왼쪽부터 읽는 본문으로 보아 절 번호·정렬도 그쪽을 따른다
 */
export const wordsLtr = (v, uiRtl) => (typeof v === 'boolean' ? v : !uiRtl);
/** 원문분해 단어를 오른쪽부터 흘릴지: 본문이 오른쪽부터 쓰는 글이고 '원문 단어 왼쪽부터'가 꺼져 있을 때만 */
export const flowRtl = (textRtl, ltr) => !!textRtl && !ltr;

// 오른쪽부터 쓰는 문자. 히브리·아랍(페르시아·우르두·쿠르드 소라니 포함)·시리아·타나(디베히)·응코·사마리아·만다·아들람
const RTL_CHAR = /[\p{Script=Hebrew}\p{Script=Arabic}\p{Script=Syriac}\p{Script=Thaana}\p{Script=Nko}\p{Script=Samaritan}\p{Script=Mandaic}\p{Script=Adlam}]/u;
const LETTER = /\p{L}/u;
const SAMPLE = 200; // 글자를 이만큼 세면 그만(한 장 전체를 다 볼 것 없다)

/**
 * 오른쪽부터 읽는 본문인가: 앞쪽 글자 가운데 오른쪽부터 쓰는 문자가 더 많으면.
 * 언어 코드로 정하지 않는 까닭: 서버의 우르두어(ur) 역본 중 로마자판(urdgvr)·데바나가리판(urdgvh, urdirv)은
 * 왼쪽부터 쓰고, 넣은 역본은 언어가 추측이거나 비어 있다
 * @param {Iterable<string>} texts 앞쪽 몇 절의 본문
 */
export function isRtlText(texts) {
  let rtl = 0, other = 0;
  for (const t of texts) {
    for (const ch of t || '') {
      if (!LETTER.test(ch)) continue;
      if (RTL_CHAR.test(ch)) rtl++;
      else other++;
      if (rtl + other >= SAMPLE) return rtl > other;
    }
  }
  return rtl > other;
}

// 오른쪽부터 쓰는 언어(BCP 47 앞부분). 원문분해에서 일반 역본을 열 때(interlinear.js openBible) 본문을 읽기 전에 정하는 데만 쓴다.
// 히브리어(옛 코드 iw, 성경 히브리어 hbo), 아랍어, 페르시아어, 우르두어, 이디시어, 파슈토어, 시리아어, 디베히어, 소라니 쿠르드어
const RTL_LANGS = new Set(['he', 'iw', 'hbo', 'ar', 'fa', 'ur', 'yi', 'ps', 'syr', 'dv', 'ckb']);

/** 오른쪽부터 읽는 언어인가. 역본 언어(biblelist 4열, 넣은 역본은 추측한 언어) */
export function isRtlLang(lang) {
  if (typeof lang !== 'string' || !lang) return false;
  return RTL_LANGS.has(lang.toLowerCase().split(/[-_]/)[0]);
}
