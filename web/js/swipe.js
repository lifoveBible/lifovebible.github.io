// 본문을 옆으로 밀어 장 넘기기. 앱 SwipeChapter(7.8.4)와 같은 규칙. DOM을 쓰지 않는다.
// - 기울기 |세로/가로| < 0.35(앱 MAX_SLOPE, 약 19도)여야 옆으로 민 것
// - 길게 밀거나(화면 너비의 1/4, 최대 120) 짧더라도 빠르게 튕길 때(48 이상, 초당 600 이상)만 넘긴다.
//   예전(앱 7.8.3까지, 웹 2026-12-11까지)에는 가로로 조금(앱 30 기기 픽셀, 웹 50 CSS px)만 움직여도 넘겨서,
//   절을 누르거나 세로로 스크롤하다 살짝 비껴도 장이 넘어갔다. 앱의 dp 값을 CSS px로 그대로 쓴다(둘 다 기기 픽셀과 무관한 단위)
// - 왼쪽으로 밀면 다음 장, 오른쪽으로 밀면 이전 장. 설정 swipe_chapter_preference(기본 켬)
// - 화면 가장자리에서 시작한 밀기는 무시한다(웹만). iOS 사파리(뒤로/앞으로 가기)와 안드로이드(시스템 뒤로 가기)의
//   가장자리 제스처와 겹치지 않게

export const SWIPE_MAX_SLOPE = 0.35; // 앱 MAX_SLOPE
export const SWIPE_FLICK_MIN = 48; // 튕기기로 칠 최소 거리(앱 FLICK_MIN_DP)
export const SWIPE_FLICK_SPEED = 600; // 튕기기로 칠 평균 속도, 초당(앱 FLICK_MIN_DP_PER_SEC)
export const SWIPE_DRAG_FRACTION = 0.25; // 천천히 밀 때 필요한 거리: 화면 너비의 이 비율(앱 DRAG_WIDTH_FRACTION)
export const SWIPE_DRAG_MAX = 120; // 그 거리의 상한(태블릿·가로 화면에서 너무 길어지지 않게, 앱 DRAG_MAX_DP)
export const SWIPE_EDGE = 24; // 화면 왼쪽·오른쪽 끝에서 이 안쪽으로 시작하면 무시

/**
 * 손가락을 뗐을 때 장을 넘길지 정한다.
 * @param {{x:number,y:number,t?:number}} start 댄 곳(t는 밀리초 시각)
 * @param {{x:number,y:number,t?:number}} end 뗀 곳
 * @param {number} width 화면 폭(CSS px). 모르면 0
 * @returns {'next'|'prev'|null}
 */
export function swipeDirection(start, end, width) {
  if (width > 0 && (start.x < SWIPE_EDGE || start.x > width - SWIPE_EDGE)) return null;
  const dx = end.x - start.x;
  const dy = end.y - start.y;
  const adx = Math.abs(dx);
  if (adx === 0 || Math.abs(dy) / adx >= SWIPE_MAX_SLOPE) return null;
  const dragMin = Math.max(Math.min(width > 0 ? width * SWIPE_DRAG_FRACTION : Infinity, SWIPE_DRAG_MAX), SWIPE_FLICK_MIN);
  const ms = (end.t ?? 0) - (start.t ?? 0);
  const far = adx >= dragMin;
  const flick = adx >= SWIPE_FLICK_MIN && ms > 0 && (adx * 1000) / ms >= SWIPE_FLICK_SPEED;
  if (!far && !flick) return null;
  return dx < 0 ? 'next' : 'prev';
}
