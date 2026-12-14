// 설정 > 주석·원문분해 설정(앱 7.8.7 c8c4e97·e99aefb): 주석 팝업과 원문분해 팝업이 같이 쓰는 값.
// 저장은 prefs(localStorage, 기기마다. 앱도 기기 설정이다). 값이 없거나 이상하면 앱 기본값.
// 앱의 팝업 배치('따로 띄우기')는 웹에 없어 늘 아래에 고정이다

import { CHAPTERS, OT_COUNT } from './books.js';

export const BG_VALUES = ['same', 'slight', 'strong'];
/** 팝업 바탕에 섞는 글자색 비율(앱 ListScreen.popupBg: 처음 6%/12%였다가 폰에서 보고 12%/20%로 올림) */
export const BG_MIX = { same: 0, slight: 12, strong: 20 };
export const HEIGHTS = [40, 50, 70, 100];
export const DICT_POSITIONS = ['top', 'popup', 'bottom'];
/** 최대 높이가 이만큼 이상이면 위의 ◀ ▶까지 손이 안 닿아 본문 칸 오른쪽 가운데에 반투명 ◀ ▶를 더 둔다(앱 floatingArrows) */
export const TALL = 70;

/** prefs에서 읽은 값들(기본: 살짝, 40%, 고정, 장 넘기기, 옮긴 절을 팝업 위에, 사전은 맨 아래) */
export function popupPrefs(prefs) {
  const p = prefs?.popup || {};
  return {
    bg: BG_VALUES.includes(p.bg) ? p.bg : 'slight',
    height: HEIGHTS.includes(p.height) ? p.height : 40,
    fixed: p.fixed !== false,
    cross: p.cross !== false,
    place: p.place !== false,
    dict: DICT_POSITIONS.includes(p.dict) ? p.dict : 'bottom',
  };
}

/** 이 장 끝에서 ◀(-1)·▶(1)가 장을 넘어갈 수 있는지: 설정이 켜져 있고 성경의 처음·끝이 아닐 때(앱 canCross). book0은 0부터 */
export function canCross(prefs, book0, chapter, step) {
  if (!popupPrefs(prefs).cross) return false;
  return step < 0 ? !(book0 === 0 && chapter <= 1) : !(book0 >= CHAPTERS.length - 1 && chapter >= CHAPTERS[CHAPTERS.length - 1]);
}

/**
 * (book0, chapter) 다음(step 1)·이전(-1) 장부터 차례로 found(book0, chapter)를 불러 처음 절 번호(>0)를 준 곳을
 * {book0, chapter, verse}로 돌려준다. 책도 넘어 찾고, sameTestament면 구약·신약을 넘지 않는다(앱 원문분해 findAcross).
 * 없으면 null. 성경은 1189장이라 다 훑어도 그만큼이다
 */
export async function findAcross(book0, chapter, step, found, sameTestament = false) {
  const nt = book0 >= OT_COUNT;
  let b = book0, c = chapter;
  for (let n = 0; n < 1300; n++) {
    c += step;
    if (c < 1 || c > CHAPTERS[b]) {
      b += step;
      if (b < 0 || b >= CHAPTERS.length || (sameTestament && (b >= OT_COUNT) !== nt)) return null;
      c = step > 0 ? 1 : CHAPTERS[b];
    }
    const v = await found(b, c);
    if (v > 0) return { book0: b, chapter: c, verse: v };
  }
  return null;
}
