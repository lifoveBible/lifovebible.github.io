// 구글 드라이브 동기화 화면(설정 > 동기화 > 구글 드라이브 동기화)과 자동 동기화 띠.
// 앱 7.7에는 아직 실제 동기화 화면이 없어 웹이 먼저 정했다(2026-11-28). 시험 창(syncTest.js, Run·Sync now·Auto sync)을 바꾼 것.
// - [동기화 사용]을 켜면 계정을 고르게 하고 바로 한 번 동기화한다(메모 충돌은 그 자리에서 묻는다). 그 뒤는 자동(autoSync.js):
//   고치면 3초 모았다가, 열 때·다시 볼 때·온라인일 때. 끄면 자동만 멈춘다(드라이브와 이 기기의 기록은 그대로)
// - 토큰이 없거나(웹앱을 열었을 때) 끝났으면, 또 자동 동기화에서 메모 충돌이 남았으면 화면 위 띠(#syncBand)를 보이고 누르면 그때 받는다·묻는다
// - 켰는지·계정·마지막 동기화 시각은 이 브라우저에만(localStorage lifove.sync). 기기마다 다른 값이라 동기화하지 않는다
//
// 로그인은 Google Identity Services 토큰 방식(google.accounts.oauth2.initTokenClient). 스크립트는 vendor/에 넣을 수
// 없어(구글이 내려받아 두는 것을 허락하지 않고 자주 바뀜) 구글에서 불러온다. 켜 두었거나 창을 열 때만 불러서 평소에는 구글에 닿지 않는다.
// 서비스 워커는 범위 밖 주소라 손대지 않는다. 토큰은 한 시간짜리를 메모리에만 두고 refresh token은 쓰지 않는다(서버가 필요)

import { DriveClient, SCOPE } from './drive.js';
import { deviceId, syncFiles, setSyncFiles, forgetSyncFiles, lastDataUpload, setLastDataUpload, dataChangedAt, setDataChangedAt, myDeviceFile, setMyDeviceFile } from './syncStore.js';
import { syncOnce, peekPositions, uploadDeviceFile } from './sync.js';
import { mergeSyncData, allSyncData, applyResolvedMemos, onUserDataChanged } from './userStore.js';
import { createAutoSync } from './autoSync.js';
import { listLocal, getLocal } from './localStore.js';
import { officialName } from './versionNames.js';

/** 드라이브 역본의 보일 이름. 올린 쪽이 이름을 안 실었으면 정식 이름 표(versionNames.js), 그래도 없으면 코드 */
const nameOf = (d) => d.name || officialName(d.code, document.documentElement.lang) || d.code;
import {
  driveBibles, planBibles, uploadBible, fetchBible, driveSummary, codeKey, canUploadBibles, isMobileDevice, planLangFills, fillBibleLang,
} from './bibleSync.js';

// Cloud Console "Lifove Bible" 프로젝트의 웹 OAuth 클라이언트 ID(공개해도 되는 값). 승인된 자바스크립트 원본:
// https://lifovebible.github.io, http://localhost:8000
const CLIENT_ID = '213803761663-loq75k5d6mse0cbj7lqcipuq0u2mjrkq.apps.googleusercontent.com';
const GIS_SRC = 'https://accounts.google.com/gsi/client';
const STATE_KEY = 'lifove.sync'; // { on, email, at(마지막으로 동기화를 마친 시각) }
const OLD_AUTO_KEY = 'lifove.autoSync'; // 시험 창의 'Auto sync' 체크(2026-11-28). 켜 두었으면 켠 것으로 이어 간다
// 이 기기에서 드라이브의 역본 파일을 지운 역본: { 코드(소문자): 그때의 넣은 시각 }. 그 뒤에 다시 넣기 전에는 올리지 않는다(bibleSync.planBibles)
const REMOVED_KEY = 'lifove.syncBibleRemoved';

function loadRemoved() {
  try { return JSON.parse(localStorage.getItem(REMOVED_KEY)) || {}; } catch { return {}; }
}

function loadState() {
  try {
    const s = JSON.parse(localStorage.getItem(STATE_KEY));
    if (s && typeof s === 'object') return s;
    if (localStorage.getItem(OLD_AUTO_KEY) === '1') return { on: true };
  } catch { /* 못 읽으면 꺼짐 */ }
  return { on: false };
}

let gisPromise = null;
function loadGis() {
  if (globalThis.google?.accounts?.oauth2) return Promise.resolve();
  if (!gisPromise) {
    gisPromise = new Promise((resolve, reject) => {
      const s = document.createElement('script');
      s.src = GIS_SRC;
      s.async = true;
      s.onload = () => resolve();
      s.onerror = () => { gisPromise = null; s.remove(); reject(new Error('could not load ' + GIS_SRC)); };
      document.head.append(s);
    });
  }
  return gisPromise;
}

let token = null; // { value, until }
let tokenIsNew = false; // 새로 받은 토큰이면 다음 동기화에서 계정 이메일을 다시 읽는다
const tokenNow = () => (token && token.until > Date.now() ? token.value : null);

/**
 * 권한 받기. 동의 창(팝업)을 막히지 않게 띄우려면 단추 누름 안에서 바로 불러야 해서 스크립트는 미리 불러 둔다.
 * @param o.select 계정을 고르게 한다(켤 때). 아니면 이미 허락한 계정으로 창 없이 지나간다(prompt: '')
 * @param o.hint 지난번 계정 이메일(여러 계정이 로그인된 브라우저에서 같은 계정으로)
 */
function requestToken({ select = false, hint = '' } = {}) {
  return new Promise((resolve, reject) => {
    const client = google.accounts.oauth2.initTokenClient({
      client_id: CLIENT_ID,
      scope: SCOPE,
      callback: (r) => {
        if (r.error) { reject(new Error(r.error + (r.error_description ? ': ' + r.error_description : ''))); return; }
        if (!google.accounts.oauth2.hasGrantedAllScopes(r, SCOPE)) { reject(new Error('drive.appdata not granted')); return; }
        token = { value: r.access_token, until: Date.now() + (Number(r.expires_in) || 3600) * 1000 - 60000 };
        tokenIsNew = true;
        resolve(token.value);
      },
      // 팝업이 막혔거나 사용자가 닫았을 때(callback은 오지 않는다)
      error_callback: (e) => reject(new Error(e?.type || 'popup error')),
    });
    client.requestAccessToken({ prompt: select ? 'select_account' : '', ...(hint && !select ? { login_hint: hint } : {}) });
  });
}

/** 내 기기 파일 올리기끼리 차례(탭이 여럿이어도). 전체 동기화의 'lifove-sync'와 따로라 떠날 때 기다리지 않는다 */
const deviceLock = (fn) => (navigator.locks ? navigator.locks.request('lifove-sync-device', fn) : fn());

/** 웹 버전: sw.js의 VERSION(앱 파일 내용의 해시). 못 읽으면 'unknown' */
let lastWebVersion = null; // 떠날 때 기기 파일을 올리며 sw.js를 다시 받지 않게
async function webVersion() {
  try {
    const m = /const VERSION = '([0-9a-f]+)'/.exec(await (await fetch('sw.js', { cache: 'no-store' })).text());
    return (lastWebVersion = m ? 'web-' + m[1] : 'unknown');
  } catch {
    return 'unknown';
  }
}

/**
 * @param S 화면 문구(strings.js)
 * @param hooks.deviceInfo () => { name, position, translations }(device 파일)
 * @param hooks.askConflicts (conflicts) => Promise<(pick|null)[]>(메모 고르기 창)
 * @param hooks.changed () => Promise 데이터가 바뀌었을 때 화면을 다시 읽는다
 * @param hooks.suggest (devices) => Promise 다른 기기의 device 파일로 읽던 곳·역본을 제안한다
 * @param hooks.positionAt () => epochMs 읽던 장을 마지막으로 옮긴 시각(떠날 때 그 뒤로 돌지 않았으면 올린다)
 * @param hooks.when (epochMs) => string 날짜·시각 글
 * @param hooks.serverCodes () => 서버 목록 코드들(이 역본들은 파일째 올리지 않는다)
 * @param hooks.ask (text, yes, no) => Promise<boolean> 묻는 창
 * @param hooks.suggestBibles (offers, fetchOne) => Promise<string|null> 다른 기기가 올린 역본 받기·바꾸기 제안. 결과 글
 * @param hooks.downloadBibles (list, fetchOne) => Promise<string> 동기화 창 [다운로드]: 받아 넣고 결과 글
 * @param hooks.hasBible (code) => boolean 이 기기에 그 역본(대소문자 무시)을 넣어 두었나
 * @param hooks.otherBooks (memosByBook) => string|null 지금 메모책이 아닌 메모책에 온 메모 "번역 노트 3, 필사 1"
 * @returns { changed } 넣은 역본이 바뀌었을 때 부른다(모았다가 동기화해 올린다)
 */
export function setupSync($, S, hooks) {
  const $box = $('syncBox'), $on = $('syncOn'), $now = $('syncNow'), $log = $('syncLog'), $status = $('syncStatus');
  let state = loadState();
  let lastNewer = false; // 다른 기기의 앱이 더 새 판이라 읽지 못한 파일이 있었다
  let lastBibleError = null; // 역본 파일을 주고받다 난 오류(나머지 동기화는 끝났다)
  let lastSaid = null; // 역본 받기 제안의 결과 글(받았습니다 등)
  let lastOthers = null; // 다른 메모책에 새로 온 메모 안내(앱 text_sync_other_books)
  let driveList = null; // 드라이브의 역본 파일(driveBibles). 이번에 동기화하기 전에는 모른다
  let waitingBibles = 0; // 네트워크 때문에 아직 올리지 못한 역본 수(6b: 데이터 요금이 없는 네트워크에서만)
  let localBibles = []; // 이 브라우저에 넣은 역본(listLocal, 지난 동기화 때). 드라이브에 없는 것을 다시 올리려고
  let fileRows = []; // 역본 파일 목록의 줄들
  const picked = new Set(); // 체크한 줄('d:코드' 드라이브, 'l:코드' 이 기기에만)
  let fileBusy = false; // 받기·지우기 중

  const save = () => {
    try {
      localStorage.setItem(STATE_KEY, JSON.stringify(state));
      localStorage.removeItem(OLD_AUTO_KEY);
    } catch { /* 저장 못 해도 이번에는 된다 */ }
  };

  // 기록(접힌 '자세히'). 한 번 동기화한 기록만 둔다. 문제를 알아볼 때 보라고 글은 영어 그대로(앱 logcat과 같은 글)
  let logFresh = true;
  const line = (s) => {
    console.log('[LifoveSync]', s); // 앱 logcat 태그와 같은 이름
    if (logFresh) { $log.textContent = ''; logFresh = false; }
    $log.textContent += s + '\n';
  };

  $('syncTitle').textContent = S.syncTitle;
  $('setSyncLabel').textContent = S.syncTitle;
  $('groupSync').textContent = S.groupSync;
  $('syncAbout').textContent = S.syncAbout;
  $('syncOnLabel').textContent = S.syncOn;
  $('syncOnHint').textContent = S.syncOnHint;
  $('syncWebNote').textContent = S.syncWebNote;
  $('syncLogTitle').textContent = S.syncLogTitle;
  $('syncFilesTitle').textContent = S.syncFilesTitle;
  $('syncFilesHint').textContent = S.syncFilesHint;
  $('syncFilesGet').textContent = S.syncGet;
  $('syncFilesUp').textContent = S.syncUpload;
  $('syncFilesDel').textContent = S.delete;
  $('syncFilesGet').addEventListener('click', () => downloadChosen());
  $('syncFilesUp').addEventListener('click', () => uploadChosen());
  $('syncFilesDel').addEventListener('click', () => removeChosen());
  $now.textContent = S.syncNow;
  $('syncDone').textContent = S.close;
  $('syncClose').setAttribute('aria-label', S.close);
  $('syncClose').title = S.close;

  /** 창 아래 결과 줄 */
  function status(text, error = false) {
    $status.textContent = text || '';
    $status.hidden = !text;
    $status.classList.toggle('error', !!error);
  }

  /** 설정 줄의 상태 글과 창의 칸들 */
  function refresh() {
    $('setSyncHint').textContent = state.on ? (state.email ? S.syncRowOn(state.email) : S.syncRowOnNoEmail) : S.syncRowOff;
    $on.checked = !!state.on;
    $('syncAccount').textContent = state.on && state.email ? S.syncAccount(state.email) : '';
    $('syncAccount').hidden = !(state.on && state.email);
    $('syncLast').textContent = state.at ? S.syncLast(hooks.when(state.at)) : S.syncNever;
    $('syncLast').hidden = !state.on;
    $now.disabled = !state.on || auto.state === 'running';
    $('syncFiles').hidden = !state.on;
    drawFiles();
  }

  /**
   * 드라이브에 올린 역본 파일 목록(6b)과, 드라이브에 없는 이 브라우저의 역본(서버 목록에 없는 것). 줄마다 체크하고
   * 아래 [받기][드라이브에 올리기][지우기]로 고른 것을 한꺼번에(2026-11-29 앱 9zw·9zx와 같게. 전에는 줄마다 ⬇·🗑 단추).
   * 받기·지우기는 드라이브 줄에만, 올리기는 이 기기에만 있는 줄에만 적용된다. 고른 것이 없으면 그 단추는 꺼진다
   */
  function drawFiles() {
    const $list = $('syncFilesList');
    if (!driveList) {
      $('syncFilesSummary').textContent = S.syncFilesUnknown;
      $list.replaceChildren();
      $('syncFilesActions').hidden = true;
      return;
    }
    const { count, mb } = driveSummary(driveList);
    $('syncFilesSummary').textContent = count ? S.syncFilesSummary(count, mb) : S.syncFilesNone;
    $('syncFilesWaiting').textContent = waitingBibles ? S.syncFilesWaiting(waitingBibles) : '';
    $('syncFilesWaiting').hidden = !waitingBibles;
    const rows = [
      ...[...driveList.values()].map((d) => ({ key: 'd:' + codeKey(d.code), drive: d,
        text: `${nameOf(d)} (${d.code}, ${mbOf(d.size)} MB)` + (d.complete ? '' : ' ' + S.syncFileIncomplete) })),
      ...localOnly().map((l) => ({ key: 'l:' + codeKey(l.code), local: l,
        text: `${l.userName || l.name || l.code} (${l.code}, ${mbOf(l.size || 0)} MB) ${S.syncFileLocal}` })),
    ];
    for (const k of [...picked]) if (!rows.some((r) => r.key === k)) picked.delete(k); // 사라진 줄의 체크는 버린다
    fileRows = rows;
    $list.replaceChildren(...rows.map((r) => {
      const li = document.createElement('li');
      const label = document.createElement('label');
      const box = document.createElement('input');
      box.type = 'checkbox';
      box.checked = picked.has(r.key);
      box.addEventListener('change', () => {
        if (box.checked) picked.add(r.key); else picked.delete(r.key);
        drawFileButtons();
      });
      const name = document.createElement('span');
      name.textContent = r.text;
      label.append(box, name);
      li.append(label);
      return li;
    }));
    $('syncFilesActions').hidden = !rows.length;
    drawFileButtons();
  }

  const mbOf = (size) => Math.max(0.1, Math.round(size / 1024 / 102.4) / 10);

  /** 드라이브에 없는, 올릴 수 있는 이 브라우저의 역본(서버 목록에 없는 것). 지운 뒤 다시 올리려고(앱 9zx) */
  function localOnly() {
    if (!driveList) return [];
    const server = new Set(hooks.serverCodes().map(codeKey));
    return localBibles.filter((l) => !server.has(codeKey(l.code)) && !driveList.has(codeKey(l.code)));
  }

  const chosen = () => fileRows.filter((r) => picked.has(r.key));

  function drawFileButtons() {
    const c = chosen();
    const busy = fileBusy || auto.state === 'running';
    $('syncFilesGet').disabled = busy || !c.some((r) => r.drive);
    $('syncFilesDel').disabled = busy || !c.some((r) => r.drive);
    $('syncFilesUp').disabled = busy || !c.some((r) => r.local);
    $('syncFilesUp').hidden = !fileRows.some((r) => r.local);
  }

  /** 고른 드라이브 역본을 받는다. 이 기기에 이미 있는 것이 있으면 드라이브의 것으로 바꾼다고 한 번 묻는다(6b) */
  async function downloadChosen() {
    const ds = chosen().filter((r) => r.drive).map((r) => r.drive);
    const ready = ds.filter((d) => d.complete && !d.newer); // 덜 올라온 bdf·모르는 새 판은 받지 않는다
    const skipped = ds.filter((d) => !ready.includes(d)).map(nameOf);
    if (!ready.length) { status(S.syncFilesNotReady(skipped.join(', ')), true); return; }
    const have = ready.filter((d) => hooks.hasBible(d.code)).map(nameOf);
    if (have.length && !await hooks.ask(S.syncFileReplaceConfirm(have.join(', ')), S.syncReplace, S.close)) return;
    fileBusy = true;
    drawFileButtons();
    try {
      if (!await ensureToken()) return;
      const drive = new DriveClient(tokenNow());
      status(S.downloading);
      const said = await hooks.downloadBibles(ready, (x) => fetchBible(drive, x));
      status([said, skipped.length ? S.syncFilesNotReady(skipped.join(', ')) : ''].filter(Boolean).join('\n'));
      picked.clear();
    } catch (e) {
      console.warn('[LifoveSync]', e);
      if (e.status === 401) token = null;
      status(S.syncFailed(e.message || String(e)), true);
    } finally {
      fileBusy = false;
      drawFiles();
    }
  }

  /** 드라이브에서 고른 역본 파일 지우기. 서버에서 받을 수 없는 역본이 있으면 되찾을 길이 없다고 한 번 더 묻는다(6b, JC 결정) */
  async function removeChosen() {
    const ds = chosen().filter((r) => r.drive).map((r) => r.drive);
    if (!ds.length) return;
    const names = ds.map(nameOf).join(', ');
    const server = new Set(hooks.serverCodes().map(codeKey));
    const plain = ds.every((d) => server.has(codeKey(d.code)));
    if (!await hooks.ask(plain ? S.syncFileDeleteAskPlain(names) : S.syncFileDeleteAsk(names), S.delete, S.close)) return;
    fileBusy = true;
    drawFileButtons();
    const done = [];
    try {
      if (!await ensureToken()) return;
      const drive = new DriveClient(tokenNow());
      const mine = await listLocal();
      for (const d of ds) {
        const work = async () => { for (const id of [...d.files.map((f) => f.id), ...d.extra]) await drive.remove(id); };
        await (navigator.locks ? navigator.locks.request('lifove-sync', work) : work());
        // 이 기기에 있어도 다시 올리지 않는다(그 뒤에 다시 넣거나 [드라이브에 올리기]를 누르면 올린다)
        const l = mine.find((x) => codeKey(x.code) === codeKey(d.code));
        const removed = loadRemoved();
        removed[codeKey(d.code)] = Math.max(d.writtenAt, Number(l?.addedAt) || 0);
        try { localStorage.setItem(REMOVED_KEY, JSON.stringify(removed)); } catch { /* 다음 동기화에서 다시 올라갈 수 있다 */ }
        driveList.delete(codeKey(d.code));
        done.push(nameOf(d));
      }
      status(S.syncFileDeleted(done.join(', ')));
    } catch (e) {
      console.warn('[LifoveSync]', e);
      if (e.status === 401) token = null;
      status([done.length ? S.syncFileDeleted(done.join(', ')) : '', S.syncFailed(e.message || String(e))]
        .filter(Boolean).join('\n'), true);
    } finally {
      picked.clear();
      fileBusy = false;
      drawFiles();
    }
  }

  /**
   * 고른 이 기기 역본을 다시 올린다(앱 9zx). 드라이브에서 지운 역본은 '지웠음' 기록(REMOVED_KEY) 때문에 저절로 올라가지 않으므로
   * 그 기록을 지우고 지금 동기화한다. 올리기 규칙(데이터 요금이 없는 네트워크에서만)은 동기화가 그대로 지키고,
   * 미뤄지면 '아직 올리지 않은 역본' 안내가 보인다
   */
  async function uploadChosen() {
    const ls = chosen().filter((r) => r.local).map((r) => r.local);
    if (!ls.length) return;
    const removed = loadRemoved();
    for (const l of ls) delete removed[codeKey(l.code)];
    try { localStorage.setItem(REMOVED_KEY, JSON.stringify(removed)); } catch { /* 저장 못 하면 올라가지 않는다 */ }
    picked.clear();
    if (!await ensureToken()) { drawFiles(); return; }
    await auto.tap();
  }

  /**
   * 역본 파일(6b): 서버 목록에 없는 이 기기의 역본을 올리고(없거나 이 기기가 더 나중에 넣었으면), 받을 것(제안)을 돌려준다.
   * 받기는 묻고 나서(자동으로 받지 않음)
   */
  async function syncBibleFiles(drive, listed, device, manual) {
    let list = driveBibles(listed);
    const local = await listLocal();
    localBibles = local;
    const opts = { serverCodes: hooks.serverCodes(), removed: loadRemoved() };
    const plan = planBibles({ local, drive: list, ...opts });
    // 데이터 요금이 없는 네트워크에서만 올린다(6b). 못 올린 것은 다음 동기화에서 다시 본다
    const allowed = canUploadBibles({ connection: navigator.connection, mobile: isMobileDevice(), manual });
    waitingBibles = allowed ? 0 : plan.upload.length;
    if (waitingBibles) line(`Bible files waiting for Wi-Fi: ${plan.upload.map((l) => l.code).join(', ')}`);
    for (const l of allowed ? plan.upload : []) {
      const rec = await getLocal(l.code);
      if (!rec) continue;
      const n = await uploadBible(drive, rec, list.get(codeKey(l.code)), { device });
      line(`Uploaded bible ${l.code} (${n} file(s), ${Math.round((rec.size || 0) / 1024)} KB)`);
    }
    if (allowed && plan.upload.length) list = driveBibles(await drive.listAppData());
    // 이미 올라간 파일의 빈 lang은 내용을 다시 올리지 않고 lang만 채운다(6c, 앱과 같음). 정보만이라 네트워크와 상관없이
    for (const { d, lang } of planLangFills({ local, drive: list })) {
      await fillBibleLang(drive, d, lang);
      d.lang = lang;
      line(`Filled language ${lang} of bible ${d.code}`);
    }
    driveList = list;
    drawFiles();
    const { offers } = planBibles({ local, drive: list, ...opts });
    if (offers.length) line(`Bible files to offer: ${offers.map((o) => o.code + (o.replace ? ' (newer)' : '')).join(', ')}`);
    return offers;
  }

  /**
   * 동기화 한 번(자동 동기화가 부른다). 브라우저 잠금(Web Locks)으로 탭이 여럿이어도 한 번에 하나만.
   * interactive가 아니면 메모 충돌을 묻지 않는다(자동: 띠를 눌러야 고른다)
   */
  async function syncWith(drive, interactive, suggest = false) {
    const work = async () => {
      logFresh = true;
      if (tokenIsNew) {
        // 새 토큰이면 계정을 다시 본다(다른 계정으로 로그인했을 수 있다). 못 읽어도 동기화는 한다
        try {
          const email = await drive.userEmail();
          tokenIsNew = false;
          if (email && email !== state.email) { state.email = email; save(); }
          line('Account ' + email);
        } catch (e) {
          if (e.status === 401) throw e;
          line('Account email: not available: ' + e.message);
        }
      }
      const device = await deviceId(); // 못 읽으면 여기서 멈춘다(임시 기기ID로는 내 파일 이름을 정할 수 없다)
      line('Device ' + device);
      // 읽던 곳·역본 제안: device 파일을 읽자마자(data 파일을 받기 전에) 띄운다. 전에는 동기화가 다 끝난 뒤라 늦었다.
      // 기다리지 않지만, 메모 충돌 창과 역본 파일 제안은 이 창이 닫힌 뒤에 띄운다(두 창이 겹치지 않게)
      let suggesting = Promise.resolve();
      const r = await syncOnce({
        // 꼬리표로 읽던 곳을 알자마자 한 번, 기기 파일을 읽은 뒤(역본, 꼬리표 없는 기기) 한 번. 뒤의 것은 앞의 창이 닫힌 뒤에.
        // 같은 읽던 곳은 다시 묻지 않는다(prefs.syncPosSeen)
        onPositions: suggest ? (devices) => {
          suggesting = Promise.resolve(hooks.suggest(devices)).catch((e) => line('Suggest: ERROR ' + (e.message || e)));
        } : null,
        onDevices: suggest ? (devices) => {
          suggesting = suggesting.then(() => hooks.suggest(devices)).catch((e) => line('Suggest: ERROR ' + (e.message || e)));
        } : null,
        drive, device, app: await webVersion(), log: line,
        deviceInfo: hooks.deviceInfo,
        cache: { get: syncFiles, set: setSyncFiles }, // 바뀐 파일만 받기
        deviceLock, onDeviceFile: (id) => { setMyDeviceFile(id).catch((e) => console.warn('[LifoveSync]', e)); },
        upload: { get: lastDataUpload, set: setLastDataUpload, changedAt: dataChangedAt }, // 바뀐 것이 없으면 올리지 않기
        askConflicts: interactive
          ? async (conflicts) => {
            await suggesting; // 읽던 곳 제안 창이 떠 있으면 닫힌 뒤에
            await hooks.changed(); // 받은 메모책 이름이 고르기 창에 보이게
            return hooks.askConflicts(conflicts);
          }
          : async (conflicts) => conflicts.map(() => null),
        store: {
          mergeWith: mergeSyncData,
          readAll: allSyncData,
          applyResolved: applyResolvedMemos,
        },
      });
      line(`Done. Conflicts ${r.conflicts}, resolved ${r.resolved}, left ${r.left}${r.uploaded ? '' : r.unchanged ? ' (nothing changed)' : ' (not uploaded)'}, `
        + `skipped ${r.skipped.length}, removed ${r.removed.length}, devices ${r.devices.length}`);
      // 역본 파일은 따로: 실패해도 기록 동기화는 끝났으므로 알리기만 한다(다음 동기화에서 다시)
      r.offers = [];
      lastBibleError = null;
      try {
        r.offers = await syncBibleFiles(drive, r.listed, device, interactive); // 직접 누른 동기화면 interactive
      } catch (e) {
        if (e.status === 401) throw e;
        console.warn('[LifoveSync]', e);
        line('Bible files: ERROR ' + (e.message || e));
        lastBibleError = e;
      }
      await hooks.changed();
      await suggesting;
      return r;
    };
    return navigator.locks ? navigator.locks.request('lifove-sync', work) : work();
  }

  /**
   * 떠날 때 읽던 곳만 바로 올린다(기억한 내 기기 파일 id로 목록 없이, 도는 동기화의 Web Lock을 기다리지 않고). 기기 파일 올리기끼리는
   * deviceLock으로 차례(탭이 여럿이어도). 기억한 id가 없거나 파일이 없어졌으면(404) 하지 않는다: 이어지는 동기화가 올린다
   */
  async function uploadPosition() {
    const t = tokenNow();
    const id = await myDeviceFile().catch(() => null);
    if (!t || !state.on || !id) return;
    try {
      await deviceLock(async () => uploadDeviceFile({
        drive: new DriveClient(t), device: await deviceId(), app: lastWebVersion || await webVersion(),
        deviceInfo: hooks.deviceInfo, existingId: id, keepalive: true,
      }));
      line('Uploaded my device file first (leaving)');
    } catch (e) {
      if (e.status === 404) await setMyDeviceFile(null).catch(() => {});
      line('Leaving upload: ' + (e.message || e));
    }
  }

  // 읽던 곳만 빨리 보기(열 때·다시 볼 때, 전체 동기화와 따로). 제안 창은 앞의 것이 닫힌 뒤에(겹치지 않게)
  let peekSuggesting = Promise.resolve();
  async function peek() {
    const t = tokenNow();
    if (!t || !state.on) return;
    await peekPositions({
      drive: new DriveClient(t), device: await deviceId(), log: line,
      onPositions: (devices) => {
        peekSuggesting = peekSuggesting.then(() => hooks.suggest(devices)).catch((e) => line('Suggest: ERROR ' + (e.message || e)));
      },
    });
  }

  const auto = createAutoSync({
    peek, uploadPosition,
    hasToken: () => !!tokenNow(),
    positionAt: () => hooks.positionAt?.() || 0,
    onState: show,
    runSync: async ({ interactive, reason }) => {
      const t = tokenNow();
      if (!t) throw Object.assign(new Error('no token'), { status: 401 });
      try {
        // 읽던 곳·역본 제안은 켤 때·열 때·다시 볼 때·눌렀을 때만(고칠 때마다, 떠날 때 창이 뜨지 않게)
        const quiet = reason === 'changed' || reason === 'hidden';
        const r = await syncWith(new DriveClient(t), interactive, !quiet);
        state.at = Date.now();
        // 지금 보고 있지 않은 메모책에 온 메모(본문은 지금 메모책만 보여 '메모가 안 온다'고 헷갈리지 않게, 앱 6-2)
        lastOthers = hooks.otherBooks?.(r.memosByBook) || null;
        hooks.synced?.(); // 떠 있는 '오래 백업 안 함' 알림을 내린다
        save();
        lastNewer = !!r.newer;
        // 역본 파일 제안도 같은 때만. 읽던 곳·역본 제안은 syncWith 안에서 device 파일을 읽자마자 했다
        if (!quiet) {
          const t2 = tokenNow();
          if (r.offers.length && t2) {
            // 결과 글은 끝난 뒤의 '동기화를 마쳤습니다' 밑에 붙인다(여기서 보이면 곧 그 글에 덮인다)
            lastSaid = await hooks.suggestBibles(r.offers, (d) => fetchBible(new DriveClient(t2), d));
          }
        }
        return r;
      } catch (e) {
        console.warn('[LifoveSync]', e);
        line('ERROR: ' + (e.message || e));
        if (e.status === 401) token = null; // 끝난 토큰: 띠를 눌러 다시 받는다
        throw e;
      }
    },
  });

  /** 자동 동기화 상태 → 화면 위 띠와 창의 결과 줄 */
  function show(st, info) {
    const $band = $('syncBand');
    $band.hidden = true;
    if (st === 'needsTap') {
      $('syncBandText').textContent = S.syncPaused;
      $('syncBandBtn').textContent = S.syncResume;
      $band.hidden = false;
      status(S.syncPaused);
    } else if (st === 'conflicts') {
      $('syncBandText').textContent = S.syncConflicts(info);
      $('syncBandBtn').textContent = S.syncChoose;
      $band.hidden = false;
      status(lastOthers ? S.syncLeft(info) + '\n' + S.syncOtherBooks(lastOthers) : S.syncLeft(info));
    } else if (st === 'running') {
      status(S.syncRunning);
    } else if (st === 'ok') {
      const notes = [S.syncDone];
      if (lastNewer) notes.push(S.syncNewer);
      if (lastBibleError) notes.push(S.syncFilesFailed(lastBibleError.message || String(lastBibleError)));
      if (lastOthers) notes.push(S.syncOtherBooks(lastOthers));
      if (lastSaid) notes.push(lastSaid);
      lastSaid = null;
      status(notes.join('\n'), !!lastBibleError);
    } else if (st === 'error') {
      console.warn('[LifoveSync auto]', info);
      status(S.syncFailed(info?.message || String(info)), true);
    }
    refresh();
  }

  /** 토큰이 없으면 받는다(누름 안에서 불러야 팝업이 막히지 않는다). 못 받으면 false */
  async function ensureToken(select = false) {
    if (tokenNow() && !select) return true;
    try {
      await loadGis();
      await requestToken({ select, hint: state.email || '' });
      return true;
    } catch (e) {
      console.warn('[LifoveSync]', e);
      status(S.syncSignInFailed + ' (' + (e.message || e) + ')', true);
      return false;
    }
  }

  $('setSyncOpen').addEventListener('click', () => {
    refresh(); // 결과 줄은 지난 상태 그대로(멈춤·충돌·오류를 창에서도 보게)
    $box.showModal();
    loadGis().catch((e) => console.warn('[LifoveSync]', e)); // 켜기·지금 동기화를 누를 때 바로 팝업이 뜨게 미리
  });
  for (const id of ['syncClose', 'syncDone']) $(id).addEventListener('click', () => $box.close());

  $on.addEventListener('change', async () => {
    if (!$on.checked) {
      auto.stop();
      token = null;
      forgetSyncFiles().catch((e) => console.warn('[LifoveSync]', e)); // 다시 켜면 처음처럼 다 받아 합친다
      driveList = null;
      state = { on: false };
      save();
      refresh();
      status(S.syncOffDone);
      return;
    }
    // 켜기: 계정을 고르게 하고(체크 누름 안이라 팝업이 막히지 않는다) 바로 한 번, 메모 충돌은 그 자리에서 묻는다
    $on.disabled = true;
    const ok = await ensureToken(true);
    $on.disabled = false;
    if (!ok) { $on.checked = false; return; }
    state = { on: true };
    save();
    refresh();
    await auto.start({ interactive: true });
  });

  $now.addEventListener('click', async () => {
    if (!await ensureToken()) return;
    await auto.tap();
  });

  // 띠 누르기: 누름 안에서 바로 토큰을 받는다(팝업이 막히지 않게). 스크립트는 켜 둔 채로 열 때 미리 불러 둔다
  $('syncBandBtn').addEventListener('click', async () => {
    $('syncBand').hidden = true;
    if (!await ensureToken()) { show('needsTap'); return; }
    await auto.tap();
  });

  onUserDataChanged(() => {
    // 고친 시각을 남긴다(꺼져 있을 때도: 켜면 forgetSyncFiles로 어차피 올리지만, 시각은 늘 맞게). 동기화가 쓴 것은 알리지 않는다
    setDataChangedAt(Date.now()).catch((e) => console.warn('[LifoveSync]', e));
    auto.changed();
  });
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'visible') auto.visible();
    else auto.hidden();
  });
  window.addEventListener('online', () => auto.visible('online'));
  // PC에서 크롬 창이 보이는 채로 다른 프로그램으로 가면 visibilitychange가 오지 않아, 읽던 곳을 올리지도 돌아와 받지도
  // 않았다(2026-11-29 JC). 창의 포커스로도 떠남·돌아옴을 본다. 탭 바꾸기·폰에서는 둘이 함께 오지만, hidden은 올릴 것이
  // 없으면 돌지 않고 visible은 도는 중이면 건너뛴다
  window.addEventListener('blur', () => auto.hidden());
  window.addEventListener('focus', () => auto.visible());
  refresh();
  // 켜 둔 채로 열었으면: 띠를 눌렀을 때 팝업이 바로 뜨게 스크립트를 미리 불러 두고, 토큰이 없으니 띠를 보인다
  if (state.on) {
    try { if (localStorage.getItem(STATE_KEY) === null) save(); } catch { /* 시험 창 체크에서 옮겨 온 것을 새 키로 */ }
    loadGis().catch((e) => console.warn('[LifoveSync]', e));
    auto.start();
  }
  return {
    changed: () => auto.changed(),
    /** 동기화를 켰을 때 마지막으로 마친 시각(껐으면 0). '오래 백업 안 함' 알림이 본다 */
    lastSyncAt: () => (state.on ? Number(state.at) || 0 : 0),
  };
}
