// 자동 동기화(3단계)의 때 맞추기. DOM·드라이브 없이(시험하려고): 언제 돌지, 한 번에 하나만, 도는 중 바뀌면 끝나고 한 번 더.
// 동기화 자체(sync.js syncOnce)와 토큰·화면은 부르는 쪽(syncUi.js)이 넘긴다.
//
// - 데이터를 고치면 DEBOUNCE_MS 모았다가 한 번(메모를 여러 절 이어 쓸 때 매번 올리지 않게). 화면을 떠나면 모은 것을 바로
// - 열 때·다시 볼 때·인터넷이 돌아올 때 받는다. 단 MIN_INTERVAL_MS 안에 이미 돌았으면 그때까지 미룬다(탭을 자주 오갈 때).
//   전에는 1분 안이면 건너뛰어, 떠날 때 올리기 뒤 앱에서 읽고 곧 돌아오면 읽던 곳 제안이 뜨지 않았다(2026-11-29 JC, 앱도 10초)
// - 웹은 구글 토큰이 1시간짜리이고 새로 받으려면 사용자가 눌러야 한다(누르지 않은 팝업은 브라우저가 막는다).
//   토큰이 없으면 돌지 않고 'needsTap'을 알린다. 화면은 "누르면 동기화" 띠를 보이고, 누르면 tap()으로 다시
// - 자동으로 돌 때는 메모 충돌을 묻지 않는다(읽는 도중 창이 뜨지 않게): 'conflicts'를 알리고 띠를 눌러야 고른다.
//   고르기 전에는 내 data 파일을 올리지 않는다(sync.js, 앱과 같다)
// 웹은 페이지가 열려 있는 동안만 동기화한다(백그라운드 동기화는 사파리에 없어 기대지 않는다)

export const DEBOUNCE_MS = 3000;
export const MIN_INTERVAL_MS = 10 * 1000;
/**
 * 열 때·다시 볼 때 읽던 곳만 바로 본 뒤(peek) 한 번씩 더 볼 때. 다른 기기가 떠나며 올리는 데 1.5초쯤 걸려, 그보다 빨리 열면
 * 예전 위치를 읽고 다음에 열 때까지 묻지 않았다(2026-11-29 앱 두 폰 logcat, 앱 RECHECK_MS와 같음)
 */
export const RECHECK_MS = [2000, 5000];

/**
 * @param o.runSync ({ interactive, reason }) => Promise<결과> syncOnce 한 번. interactive면 메모 충돌을 묻는다.
 *   토큰이 끝나 실패하면 err.status === 401인 오류를 던진다
 * @param o.hasToken () => boolean 지금 쓸 수 있는 토큰이 있는가
 * @param o.onState (state, info) => void  state: 'off' | 'needsTap' | 'running' | 'ok' | 'conflicts'(info: 남은 수) | 'error'(info: 오류)
 * @param o.timers { setTimeout, clearTimeout, now } 시험에서 가짜를 넣으려고
 * @param o.positionAt () => epochMs 읽던 장을 마지막으로 옮긴 시각(prefs.posAt). 떠날 때 그 뒤로 돌지 않았으면 올린다
 * @param o.peek () => Promise 다른 기기의 읽던 곳만 바로 본다(sync.js peekPositions, 기기 파일 목록 한 번). 열 때·다시 볼 때
 *   MIN_INTERVAL_MS를 기다리지 않고 부르고, RECHECK_MS 뒤 한 번씩 더. 전체 동기화와 따로 돈다(드라이브에 쓰지 않음). 실패는 무시
 * @param o.uploadPosition () => Promise 떠날 때 읽던 곳(내 기기 파일)만 바로 올린다. 도는 동기화를 기다리지 않는다. 실패는 무시
 */
export function createAutoSync({ runSync, hasToken, onState = () => {}, timers = globalThis, debounceMs = DEBOUNCE_MS, minIntervalMs = MIN_INTERVAL_MS, positionAt = () => 0, peek = null, recheckMs = RECHECK_MS, uploadPosition = null }) {
  const now = timers.now ?? (() => Date.now());
  let enabled = false;
  let running = false;
  let again = null; // 도는 중에 또 돌 일이 생기면 그 까닭
  let timer = null; // 데이터를 고친 뒤 모으는 중
  let later = null; // 다시 볼 때 방금 돌아서 미뤄 둔 받기
  let lastRun = -Infinity;
  let state = 'off';
  let rechecks = []; // 읽던 곳 다시 보기 타이머
  let lastPositionUpload = -Infinity; // 떠날 때 읽던 곳만 올린 때(blur·focus가 잦아도 같은 위치를 거듭 올리지 않게)

  function clearRechecks() {
    for (const id of rechecks) timers.clearTimeout(id);
    rechecks = [];
  }

  /** 읽던 곳만 바로 한 번 + RECHECK_MS 뒤 한 번씩. 토큰이 없으면 하지 않는다(띠를 누르면 tap이 전체 동기화) */
  function peekSoon() {
    if (!peek || !enabled || !hasToken()) return;
    clearRechecks();
    const go = () => {
      if (!enabled || !hasToken()) return;
      Promise.resolve().then(peek).catch(() => {}); // 인터넷·토큰 문제는 전체 동기화가 다시 본다
    };
    go();
    rechecks = recheckMs.map((ms) => timers.setTimeout(go, ms));
  }

  const set = (s, info) => {
    state = s;
    onState(s, info);
  };

  async function run(reason, interactive = false) {
    if (!enabled) return null;
    if (running) {
      again = again ?? reason;
      return null;
    }
    if (!hasToken()) {
      set('needsTap');
      return null;
    }
    if (later) { timers.clearTimeout(later); later = null; } // 지금 도니 미뤄 둔 받기는 필요 없다
    running = true;
    lastRun = now();
    set('running');
    let result = null;
    try {
      result = await runSync({ interactive, reason });
      if (result?.left) set('conflicts', result.left);
      else set('ok');
    } catch (e) {
      if (e?.status === 401) set('needsTap'); // 토큰이 끝났다: 눌러서 다시 받는다
      else set('error', e); // 인터넷 등. 다음 때(고침·다시 볼 때·온라인)에 다시 돈다
    } finally {
      running = false;
    }
    if (again && enabled) {
      const r = again;
      again = null;
      run(r);
    }
    return result;
  }

  function flush() {
    if (!timer) return;
    timers.clearTimeout(timer);
    timer = null;
    run('changed');
  }

  return {
    get state() { return state; },
    get enabled() { return enabled; },

    /**
     * 켜기(동기화 사용을 켤 때, 또는 켜 둔 채로 열 때). 열 때도 받으므로 바로 한 번 돈다(토큰이 없으면 띠).
     * interactive: 켜는 자리에서 메모 충돌을 바로 묻는다(사용자가 지켜보고 있으므로)
     */
    start({ interactive = false } = {}) {
      enabled = true;
      peekSoon();
      return run('start', interactive);
    },

    stop() {
      enabled = false;
      again = null;
      clearRechecks();
      if (timer) timers.clearTimeout(timer);
      timer = null;
      if (later) timers.clearTimeout(later);
      later = null;
      set('off');
    },

    /** 사용자 데이터를 고쳤다(동기화가 쓴 것은 빼고). 모았다가 한 번 */
    changed() {
      if (!enabled) return;
      if (timer) timers.clearTimeout(timer);
      timer = timers.setTimeout(() => {
        timer = null;
        run('changed');
      }, debounceMs);
    },

    /** 화면을 다시 볼 때·인터넷이 돌아올 때. 방금 돌았으면 남은 시간 뒤에 한 번(모아 둔 고침이 있으면 그것부터) */
    visible(reason = 'visible') {
      if (!enabled) return null;
      peekSoon(); // 받기를 미루더라도 읽던 곳은 바로(10초를 기다리지 않게)
      if (timer) return flush();
      // 도는 중이면 그것이 받는다. 탭을 바꾸면 visibilitychange와 focus가 함께 와서, 이것이 없으면 미룬 받기가 한 번 더 돌았다
      if (running) return null;
      const wait = minIntervalMs - (now() - lastRun);
      if (state !== 'needsTap' && state !== 'error' && wait > 0) {
        if (!later) later = timers.setTimeout(() => { later = null; run(reason); }, wait);
        return null;
      }
      return run(reason);
    },

    /**
     * 화면을 떠난다: 모아 둔 고침을 바로 올린다(닫히기 전에). 고침이 없어도 마지막으로 돈 뒤 읽던 장을 옮겼으면 돈다:
     * 전에는 읽기만 하고 떠나면 읽던 곳이 올라가지 않아, 다른 기기를 집어도 이동을 제안하지 못했다(앱 onBackground와 같게,
     * 2026-11-29 앱 세션). 읽던 곳(device 파일)은 sync.js가 가장 먼저 올린다
     */
    hidden() {
      if (!enabled) return;
      if (later) { timers.clearTimeout(later); later = null; } // 보지 않을 때는 받지 않는다(다시 볼 때 다시 정함)
      clearRechecks();
      // 토큰이 없으면 올리지 못한다. 띠를 눌러 구글 팝업이 뜰 때도 창이 포커스를 잃어(blur) 여기로 오는데, 그때 needsTap으로
      // 띠를 다시 띄우지 않게. 다시 볼 때(visible) 돌면서 띠가 뜬다
      if (!hasToken()) return;
      const moved = positionAt() > Math.max(lastRun, lastPositionUpload);
      if (uploadPosition && moved) {
        lastPositionUpload = now();
        Promise.resolve().then(uploadPosition).catch(() => {}); // 도는 동기화를 기다리지 않고 바로
      }
      if (timer) flush();
      else if (positionAt() > lastRun) run('hidden');
    },

    /** 띠를 눌렀다(토큰을 새로 받은 뒤). 메모 충돌도 이때 묻는다 */
    tap() {
      if (timer) {
        timers.clearTimeout(timer);
        timer = null;
      }
      return run('tap', true);
    },
  };
}
