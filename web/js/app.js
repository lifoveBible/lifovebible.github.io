// 읽기 화면: 책·장·절 고르기, 본문, 이전/다음 장, 글자 크기(본문화면설정), 마지막 읽은 곳 기억(2단계),
// 역본 고르기와 대조 보기(3단계), 성경 파일 수동 넣기, 검색(4단계),
// 앱처럼 ☰ 메뉴 → 성경다운로드·성경 파일 넣기. 역본대조보기에서는 받은 것과 넣은 것만 고른다.

import { parseBibleList } from './biblelist.js';
import { LfaFile } from './lfa.js';
import { readChapter } from './chapterLines.js';
import { namesWithBooks, displayVerse, verseLabel, chapterVerse } from './lfaInfo.js';
import {
  CHAPTERS, OT_COUNT, BOOK_COUNT, bookNames, isValidPosition,
  nextChapter, prevChapter, parseHash, formatHash,
} from './books.js';
import { isDue, signature, shouldNotify, holdLeftMsSeen, contentHash, parseUpdateTimes, entryHoldLeftMs, OLD } from './updateNotice.js';
import { getLfa, cachedUrls, deleteLfa, pruneLfa, canCache, cachedBibleName, cachedBlob, outdatedUrls, parseUpdateList, updateNameOf, batchTag } from './lfaStore.js';
import { registerServiceWorker } from './pwa.js';
import { createInterlinear, parseIlHash } from './interlinear.js';
import { createPickList } from './pickList.js';
import { longPressDrag, GRIP_SVG } from './longPress.js';
import { subsetOrder, isLla } from './verOrder.js';
import { styleOf as verStyleOf, withStyle as withVerStyle, shownName, hexToAndroid } from './verStyle.js';
import {
  namesPref, namesOn, screenMarks, showName as showNameTag, nameLabel as tagLabel, enough as namesEnough, namesSummary, openNamesDialog, WHEN_OFF, WHEN_FIRST, WHEN_SCREEN, WHERE_LINE,
  WHENS as NAME_WHENS, WHERES as NAME_WHERES,
} from './parallelNames.js';
import { openColorPicker } from './colorPicker.js';
import { fontCss } from './fonts.js';
import { APP_FONTS, appFontMode, uiFontId, verFontId } from './appFont.js';
import { openFontPicker } from './fontPicker.js';
import { idLabel } from './fontCatalog.js';
import { createCommentary } from './commentaryView.js';
import { detectPlatform, isStandalone } from './platform.js';
import {
  alignChapters, isCached, pickableVersions, fallbackVersions, verOrderMap, verOrderOf, orderVersions, splitCommentaries,
  readableColor,
} from './compare.js';
import { pickLang, stringsFor } from './strings.js';
import { THEMES as READER_THEMES, validColor, themeOf, themePrefs, uiScheme, nightPrefs } from './viewColors.js';
import { QUICK_ITEMS, QUICK_TOGGLES, QUICK_CYCLES, quickItems, quickOrder, moveItem, usableQuick, quickBarMode, nextValue, nextThemeKey, spacingBars,
  QUICK_BOLT, QUICK_GROUPS, activeOf, groupShown, gatherChecked, removeUnchecked, orderFrom } from './quickMenu.js';
import {
  NAV_OPTIONS, NAV_DEFAULT, navButtons, NAV_UNITS, NAV_UNIT_DEFAULT, NAV_POSITIONS, navPosition,
  loadHistory, jumpHistory, updateHistory, stepHistory, canBack, canForward,
} from './navBar.js';
import { swipeDirection, SWIPE_MAX_SLOPE, SWIPE_EDGE } from './swipe.js';
import { NUM_SIDES, VERSE_ALIGNS, numSide, verseAlign, wordsLtr, isRtlText, isRtlLang } from './verseLayout.js';
import { createScrollHandle, boxNeedsHandle, boxFades } from './scrollHandle.js';
import { LINE_SPACINGS, VERSE_SPACINGS, lineSpacing, verseSpacing, lineHeight, spacingEm } from './spacing.js';
import { rubyPieces, rubyRuns, RUBY_SIZES, rubySize } from './rubyText.js';
import { groupFiles, prepareGroup, openRecord, mergeLocal, classifyName, detectLang, bibleNameText } from './localBible.js';
import { readLifovePack, packItems, isLifoveName } from './lifovePack.js';
import { LANG_RE } from './langGuess.js';
import { officialName } from './versionNames.js';
import { markdownToHtml, isBlankMarkdown, helpFolders } from './markdown.js';
import { memoInto, memoEditor, styleButtons } from './memoStyle.js';
import { refTableFor } from './memoRefs.js';
import { plain as memoPlain } from './memoMarkdown.js';
import { listLocal, getLocal, putLocal, deleteLocal } from './localStore.js';
import { offerKey, codeKey } from './bibleSync.js';
import { formatChapter, formatVerses, rowsOfSingle } from './verseCopy.js';
import { verseErrorMail } from './report.js';
import { STYLES, normalizeStyle, toggleStyle, styleClasses, cssColorToHex } from './highlightStyle.js';
import { popupPrefs, BG_VALUES, BG_MIX, HEIGHTS, DICT_POSITIONS, TALL } from './popupPrefs.js';
import { readSet, isRead, readChaptersOf, readStats, percent } from './readCheck.js';
import {
  readChecksOf, versWithReadChecks, setReadCheck, clearReadChecks, highlightsOfChapter, setHighlights,
  allHighlights, deleteHighlight, clearHighlights, addBookmark, allBookmarks, deleteBookmark,
  memosOfChapter, saveMemo, savePickedMemo, deleteMemo, allMemos, clearMemos,
  allMemoBooks, addMemoBook, updateMemoBook, setMemoBookOrder, deleteMemoBook, onDbNotice, allUserData,
  putUserRows, replaceUserRows, allVerSettings, saveVerOrder,
  rangeMemosOfBook, allRangeMemos, saveRangeMemo, deleteRangeMemo, clearRangeMemos, deleteMemos,
} from './userStore.js';
import {
  rangesInChapter, rangesCovering, rangesStartingAt, rangeList, linkedNotes, linkBookOf, shownTitle as rangeShownTitle,
  autoTitle as rangeAutoTitle, rangeLabel, dateLabel as rangeDateLabel, shortDateLabel as rangeShortDate, newRange, validRange, normalizeRange, localWhen, gatherText,
  appendText, extendTo, earliest, hasGaps, memoSnippet, startsAt as rangeStartsAt,
} from './rangeMemo.js';
import { buildBackup, backupName, openBackup, readBackup, planMerge, planReplace } from './appBackup.js';
import { resolveMemo, PICK_LOCAL, PICK_OTHER, PICK_BOTH } from './mergeRules.js';
import { backupReminder, DAY, SNOOZE_DAYS } from './backupReminder.js';
import { needsReport, ownedCodes, ownedNames, reportOwned, OWN_ORIGIN } from './ownReport.js';
import { loadSqlJs } from './sqlite.js';
import { setupSync } from './syncUi.js';
import { forgetSyncFiles } from './syncStore.js';
import { browserModel } from './drive.js';
import { suggestPosition, suggestTranslations } from './syncMerge.js';
import { highlightMap, targetsOf, highlightActions, highlightList, highlightsText } from './highlight.js';
import { bookmarkList } from './bookmark.js';
import { notesHtml, welcomeHtml, noticeTabHtml, isNewUser, releaseNoteState } from './releaseNotes.js';
import { DL_STATES, normQuery, matchesState, matchesQuery, updateSummary, languageChoices, defaultLanguage, langOk, MINE_AND_EN, sizeText, totalSizeText } from './dlFilter.js';
import { makeDlRow, makeDlList } from './dlRow.js';
import { LANGNAMES_URL, uiFile as langNamesFile, makeLangNames, langName as tableLangName, langLabel } from './langNames.js';
import { DATAINFO_URL, makeDataInfo } from './dataInfo.js';
import { MAIN_KEYS, MAIN_REQUIRED, MAIN_DEFAULT_HIDDEN, menuLayout, move as moveMenuKey, saveLayout as saveMenuLayout } from './menuPrefs.js';
import { menuIconUrl, menuIconSvg, gridColumns, reversedCell } from './menuIcons.js';
import { appQuickIcon } from './quickIcons.js';
import {
  SPEEDS, nextSpeed, speedLabel, speechRate, speechLang, speechItems, chapterTitle, pickVoice, cleanForSpeech,
  voiceKey, voicesFor, chosenVoice, voiceLabels, utterLang,
} from './tts.js';
import { memoMap, isBlankMemo, memoList, memoWords, memoMatches, memosText } from './memo.js';
import {
  defaultMemoBookRow, memoBookList, memoBookName, currentMemoBook, movedUids, memoCounts, DEFAULT_MEMO_BOOK,
  MEMO_OPTIONS, memoBookOptions, nextMemoVerse,
} from './memoBook.js';
import {
  THEMES, booksOfRange, normalizeQuery, checkQuery, searchText, readJobs, highlightParts, sortResults,
  textMatches, snippet, mergeResults,
} from './search.js';

const DATA_ROOT = 'https://lifovebible.github.io/data/';
const PREFS_KEY = 'lifove.reading';
// 받은 biblelist.txt 원문. 오프라인일 때 역본 고르기 창에 쓴다(6KB 남짓)
const LIST_KEY = 'lifove.biblelist';
// 받은 서버 언어 이름표(sync-format 6f). base.txt(26KB)와 화면 언어 파일 하나. 오프라인이거나 못 받으면 받아 둔 것
const LANGNAMES_KEY = 'lifove.langnames.';
const DATAINFO_KEY = 'lifove.datainfo.';
// 최근목록(이동 버튼 ↶ ↷). 앱은 history.txt에 둔다. 화면 설정(prefs)과 따로 두어 자주 쓰여도 작게
const HISTORY_KEY = 'lifove.history';
// 처음 쓸 때 역본. 앱은 받은 역본 중 첫째를 쓰지만 웹은 받은 것이 없으므로 언어로 정한다
// 처음 열 때 고르는 역본. 일본어는 口語訳, 번체·간체는 和合本, 스페인어는 Reina-Valera 1909, 포르투갈어는 prtaa(앱에는 언어별 기본 역본이 없어 웹에서 정함)
const DEFAULT_VERSION = { ko: 'korhrv', en: 'engkjv', ja: 'jpnjct', zh: 'chuni', 'zh-CN': 'chunisimp', es: 'spnrei', pt: 'prtaa', fr: 'frsegond' };
const FONT_MIN = 14, FONT_MAX = 36, FONT_STEP = 2, FONT_DEFAULT = 18;

const lang = pickLang(navigator.languages || [navigator.language]);
const S = stringsFor(lang);
// 책 이름표. 설정 '역본의 책 이름'을 켜면 첫 역본 lfa의 books 이름으로 덮는다(applyBookNames).
// 여러 모듈이 이 배열을 받아 쓰므로 새로 만들지 않고 칸만 바꾼다
const BASE_NAMES = bookNames(lang);
const NAMES = BASE_NAMES.slice();
document.documentElement.lang = lang;

const $ = (id) => document.getElementById(id);
const $status = $('status'), $verses = $('verses');
// 장 이동은 오른쪽 가운데 이동 버튼(‹ ›)과 키보드 ←/→. 바의 ◀ ▶와 본문 끝 이전/다음 장 단추는 앱처럼 없앴다.
// 바에는 앱처럼 책·장·절 단추를 따로 둔다(처음에는 "책 장 ▾" 한 단추였다)
const $ref = $('bookBtn'), $chapterBtn = $('chapterBtn'), $verseBtn = $('verseBtn');
const $main = document.querySelector('main');
const $picker = $('picker'), $pickerTitle = $('pickerTitle');
const $pickerBody = $('pickerBody'), $pickerBack = $('pickerBack');
const $verPicker = $('verPicker'), $verList = $('verList'), $verOk = $('verOk');
const $oneColumn = $('oneColumn');
const $menu = $('menu'), $dlBox = $('dlBox'), $dlList = $('dlList'), $dlGo = $('dlGo');
const $importBox = $('importBox');

// ---- 설정 ----
// 읽는 위치·글자 크기·역본은 화면 설정이라 localStorage에 둔다. 앱의 SharedPreferences에 해당.
// (메모·읽음 기록 같은 사용자 데이터는 5단계에서 IndexedDB로)

function loadPrefs() {
  let p;
  try {
    p = JSON.parse(localStorage.getItem(PREFS_KEY)) || {};
  } catch {
    p = {}; // 저장소를 못 쓰는 브라우저(개인 정보 보호 모드 등)
  }
  // 2단계는 역본 하나(version)만 저장했다. 3단계부터 여러 개(versions, 첫째가 주 역본)
  if (!Array.isArray(p.versions)) p.versions = p.version ? [p.version] : [];
  delete p.version;
  return p;
}

function savePrefs() {
  // 역본을 한 번이라도 골랐으면 처음 쓰는 사람이 아니다(다 지워도 기본 역본을 다시 받지 않게)
  if (prefs.versions.length) prefs.started = true;
  try {
    localStorage.setItem(PREFS_KEY, JSON.stringify(prefs));
  } catch { /* 저장 못 해도 읽기는 된다 */ }
}

// 새 판 안내(releaseNotes.js): 이번에 열기 전부터 이 브라우저에서 쓰던 사람인가(처음 온 사람에게는 띄우지 않는다).
// 설정을 읽어 저장하기 전에 본다
const RELEASE_SEEN_KEY = 'lifove.releaseSeen';
const RELEASE_WELCOME_KEY = 'lifove.releaseWelcome'; // 환영 안내를 본 판의 번호(도움말 공지 탭에서 새 사용자를 가린다)
const hadDataBefore = (() => {
  try { return localStorage.getItem(PREFS_KEY) !== null || localStorage.getItem(LIST_KEY) !== null; } catch { return false; }
})();
// 시작할 때 본 공지 번호(도움말 공지 탭이 공지 창보다 먼저 열려도 새 사용자를 가리게)
const releaseSeenAtStart = (() => { try { return localStorage.getItem(RELEASE_SEEN_KEY); } catch { return null; } })();
const prefs = loadPrefs();
// prefs: { pos: {book, chapter}, fontSize, appFont('off'|'ui'|'all', 앱 글꼴 js/appFont.js), versions: [{code, url, name, lang}], oneColumn, started, barTop, menuReverse(바가 아래일 때 ☰ 메뉴 뒤집기), menuIcons(☰ 메뉴를 아이콘으로, 메인 메뉴 설정 창의 체크),
//          versionBookNames(역본의 책 이름, 기본 끔), fontColor, bgColor, navBar(앱 값 1~8), navUnit('verse'|'page'|'chapter'),
//          navPos('right-middle'|'right-bottom'|'left-middle'|'left-bottom', 웹에만. 기본 오른쪽 아래),
//          numSide('auto'|'left'|'right'), verseAlign('auto'|'left'|'right'|'center')(웹에만, verseLayout.js. 없으면 자동),
//          lineSpacing·verseSpacing(앱 값 -5~20·-8~20, spacing.js), verseDivider(절 구분선, 처음 꺼짐),
//          swipeChapter(옆으로 밀어 장 넘기기. 없으면 켬), swipeAnim(장 넘김 애니메이션, 없으면 켬), memoShown, memoBook(지금 메모책 uid. 없으면 기본),
//          hlStyle(형광펜 모양 배열, highlightStyle.STYLES), hlColor(형광펜 색), hlTextColor(밑줄·글자 색),
//          posAt(읽던 장을 옮긴 시각, 동기화 device 파일), syncPosSeen·syncVersSeen·syncFilesSeen(이미 물어본 동기화 제안. syncFilesSeen은 역본 파일의 "코드@넣은 시각"),
//          verStyle(역본별 글자 모양·짧은 이름 { 소문자 키: {bold, italic, size, box, shortName} }, verStyle.js. 이 기기에만, 앱 VerStyle),
//          parNamesWhen·parNamesWhere(원문분해보기 줄마다 역본 이름 표, parallelNames.js. 없으면 화면마다 한 번 · 절 위 한 줄로, 앱 ParallelNames),
//          readLla(본문 화면에서 함께 읽을 원문분해 본문 키 'lla:<id>'들, 절 아래 낱말 분해 상자. prefs.versions와 따로: 그쪽은 역본 파일 목록) }
// started: 역본을 한 번이라도 골랐다. 처음 쓰는 사람에게만 기본 역본을 받아 주려고(syncPrefsVersions).
// 시작할 때 한 번만 보면 첫 방문에서 다 지웠을 때 또 받아 버려서 그때그때 본다

// ---- 상태 ----
let pos = parseHash(location.hash) || (isValidPosition(prefs.pos) ? prefs.pos : { book: 0, chapter: 1 });
let serverList = []; // 서버 역본 목록
let localList = []; // 직접 넣은 역본(내용 없이)
let versionList = []; // 둘을 합친 것. mergeLocal 참고
let cachedSet = new Set(); // 받아 둔 .lfa 주소(refreshCached)
let cacheOk = true; // 받아 둘 수 있는 주소인가(Cache Storage)
// 역본 순서·색(ver_setting, 동기화로 받은 앱 설정): 코드 → { index, color }. 비었으면 웹의 예전 순서(고른 순서, 언어 묶음)
let verOrder = new Map();
let listOld = false; // 서버 목록을 새로 받지 못해 전에 받은 목록을 쓰는 중
let serverMd5 = new Map(); // 서버 updatelist.txt: 파일 이름(소문자) → MD5
let outdatedSet = new Set(); // 업데이트가 있는 보관본 주소(성경다운로드 창에 '업데이트 있음')
// 파일마다 바뀐 시각(updatelist.txt의 `#t,` 줄, 2026-12-19)과 그 목록을 받은 서버 시각·이 기기 시각. 시각이 있으면 파일마다 기다린다
let serverTimes = new Map();
let serverNowAt = { server: 0, local: 0 };
let holdUntil = 0; // 서버 배포 뒤 업데이트를 쉬는 끝 시각(이 기기 시계, 0이면 쉬지 않음. updateNotice.holdLeftMs)
const holdLeft = () => Math.max(0, holdUntil - Date.now());
let updateCheck = null; // 업데이트 확인 중이면 그 Promise(창을 열 때 기다린다)
const opened = new Map(); // url → LfaFile. 지금 고른 역본만 메모리에 둔다
const opening = new Map(); // url → Promise<LfaFile>. 받는 중(같은 파일을 두 번 받지 않게)
const downloads = new Map(); // url → {name, got, total}. 받는 중 진행률 표시
let renderSeq = 0; // 빠르게 장을 넘길 때 늦게 끝난 옛 결과를 버리려고
let pendingVerse = null; // 검색 결과에서 왔을 때 그린 뒤 보여 줄 절 {book, chapter, verse}
let versesAfterPick = null; // 그린 뒤 절 고르기를 열 장(설정 '책을 고른 뒤 절까지 선택', pick)
let slideDir = null; // 'next'|'prev'. 이전/다음 장으로 왔으면 그린 뒤 그쪽에서 들어오게(playSlide)
// 화면에 그린 장(복사·공유할 글을 만들 때). rows는 verseCopy.formatVerses 꼴, names는 역본 이름
let shown = { rows: [], names: [] };
// 첫 역본 lfa의 books·versemap(앱 sync-format 6e·6g). render가 정한다. 못 읽었거나 bdf면 null
let firstInfo = null;
// 지금 장에 쓰는 원래 절 번호표. 역본 하나만 볼 때만(대조 보기는 KJV 번호, 앱과 같음)
let shownVersemap = null;

/** 설정 '역본의 책 이름'에 맞춰 NAMES를 고친다. 바뀌었으면 true */
function applyBookNames() {
  const names = namesWithBooks(BASE_NAMES, prefs.versionBookNames ? firstInfo?.books : null);
  let changed = false;
  names.forEach((n, i) => {
    if (NAMES[i] !== n) { NAMES[i] = n; changed = true; }
  });
  return changed;
}

/** 바의 책 이름과 창 제목(책 이름이 바뀌었을 때) */
function showRefName() {
  $ref.textContent = NAMES[pos.book];
  fitRef();
  document.title = S.ref(NAMES[pos.book], pos.chapter) + ' - Lifove Bible';
}

// ---- 원문분해보기 ----
// 본문 화면의 한 모드. 그리기와 대화상자는 interlinear.js, 여기서는 본문 화면의 것(바·메모·이동·역본)을 넘겨 줄 뿐이다
const il = createInterlinear({
  S, lang, NAMES, prefs, savePrefs, $verses, $main, $ref, $chapterBtn, $verseBtn, $picker, $pickerTitle, $pickerBody, $pickerBack,
  setStatus, label, showToast, clearSelection, fitRef, fitLongBookNames, firstVisible, scrollToTop, updateVerseBtn, viewArea,
  openMemo: (v) => (memoMode ? openMemo(v) : openMemoOrChoose(v)), memoMode: () => memoMode, placeVerseAbove, screenRoom, moveTo,
  closeCommentary: () => cmt.close(), // 원문분해 팝업과 주석 팝업은 같은 자리라 한 번에 하나
  infoButton: (name, key) => dataInfoButton(name, key), // 받기 창 원문분해·기타 탭 항목의 ⓘ
  commentaryAvailable: () => cmt.available(), // 원문분해 팝업의 [주석] 단추(주석 팝업 '원문' 탭에서 돌아오는 길)
  showCommentary: (book0, chapter, verse, prefer) => cmt.show(book0, chapter, verse, undefined, prefer),
  // 병행 역본: 받아 둔(또는 넣은) 역본을 설정의 역본 순서대로
  // 함께 읽을 성경 창(pickList)의 차례: 역본·원문분해 본문은 역본 순서(ver_setting), 주석은 설정 > 주석 차례
  orderKeys: (keys) => orderVersions(keys, verOrder),
  commentaryCodes: () => cmt.orderedCodes(),
  saveVersionOrder: (keys) => saveVersionOrder(keys),
  saveCommentOrder: (keys) => cmt.saveOrder(keys),
  colorOf: (key) => verDotColor(key),
  pickColor: (item) => pickVerColor(item),
  /** 병행 줄의 색(읽히는 색만, sync-format 4a)과 글자 모양 */
  lineLook: (key) => ({
    color: readableColor(verOrderOf(verOrder, key)?.color, cssColorToHex(getComputedStyle(document.body).backgroundColor)) || '',
    style: verStyleOf(prefs.verStyle, key),
    font: verFontCss(key), // CSS font-family('' = 기본). 앱 글꼴 '모든 역본까지'면 읽을 성경 글꼴
  }),
  nameLook: (key) => nameLook(key), // 함께 읽을 성경 창 이름의 본문 모양
  /** 줄 이름 표에 쓸 이름: 짧은 이름(색 점 창)이 있으면 그것 */
  shortNameOf: (key) => verStyleOf(prefs.verStyle, key).shortName,
  /** 함께 읽을 성경 이름 설정(앱 parallel_names_preference·parallel_names_pos_preference) */
  namesPref: () => namesPref(prefs.parNamesWhen, prefs.parNamesWhere),
  wordsLtr: () => wordsLtr(prefs.wordsLtr, uiRtl()), // 설정 '원문 단어 왼쪽부터'(verseLayout.wordsLtr)
  rubyTableOf: (lfa, p, code) => rubyTableOf(lfa, p, code), // 함께 읽을 성경 줄의 글자 위 읽기
  fillRuby: (box, text, row) => fillRuby(box, text, row),
  setNamesPref: (p) => {
    prefs.parNamesWhen = p.when;
    prefs.parNamesWhere = p.where;
    savePrefs();
    showNamesPref();
  },
  installedVersions: async () => {
    await refreshCached(); // 방금 받은 역본도 보이게(역본대조보기 창과 같다)
    return orderVersions(pickableVersions(versionList, cachedSet, [], cacheOk), verOrder);
  },
  openVersion,
  stopTts: () => { if (tts) ttsStop(); },
  takeSlide: () => { const d = slideDir; slideDir = null; return d; },
  setSlide: (dir) => { slideDir = dir; },
  afterRender: (slide) => { updateSideNav(); loadMemos(); playSlide(slide); updateVerseBtn(); },
  onOpenDownload: () => markUpdateNewsShown(),
  openDownloadTab: (tab) => openDownload([], tab), // 원문분해 받기는 받기 창의 원문분해 탭
  dlFilter: () => ({ query: dlQuery, state: dlStateFilter }), // 받기 창의 찾기·상태 고르기(원문분해 탭도 같이)
  dlDelete: () => dlDelApi, // 받기 창의 지우기 선택 모드(원문분해 탭도 같이, 탭을 바꿔도 고른 것은 남는다. 앱과 같다)
  dlLangName: (l) => (l ? langNameOf()(l) : ''), // 기타(연구용) 탭 줄의 언어(앱: 그 탭은 언어 고르기가 없어 줄에 보인다)
  onDownloadDrawn: () => drawUpdateBar(),
});
// ---- 주석 팝업(앱 7.8.5) ----
// 받아 둔 역본 중 biblename 셋째 줄이 commentary인 것. 팝업은 원문분해 팝업과 같은 자리(#ilDock)
/**
 * 메모에 적은 성경 참조(단 6:1 등)의 링크(2027-01-01 JC, 앱 MemoStyle.withRefs): 이름표는 지금 책 이름(NAMES, '역본의 책 이름'이면
 * 바뀐다) → 화면 언어 → 한국어 → 영어 → 나머지. 책 이름이 바뀔 때만 다시 만든다. 누르면 주석의 관주 미리 보기 창
 */
let memoRefCache = null, memoRefKey = '';
function memoRefs() {
  const k = NAMES.join('\n');
  if (!memoRefCache || k !== memoRefKey) {
    memoRefCache = { table: refTableFor(lang, NAMES), open: (target) => cmt.preview(target) };
    memoRefKey = k;
  }
  return memoRefCache;
}

const cmt = createCommentary({
  S, NAMES, prefs, savePrefs, label, showToast, placeVerseAbove, cachedBlob, getLocal, chapterRows, jumpTo, screenRoom, moveTo,
  versions: async () => pickableVersions(versionList, cachedSet, [], cacheOk),
  readingVersions: () => prefs.versions, // 참조 미리 보기에 쓸 역본(주석은 거기서 뺀다)
  // 주석 창 글·관주 미리 보기의 글자 모양과 글꼴(앱 글꼴 '모든 역본까지'면 읽을 성경 글꼴)
  verLook: (code) => ({ style: verStyleOf(prefs.verStyle, code), font: verFontCss(code) }),
  closeInterlinear: () => il.closePopup(),
  // 원문 탭: 주석 팝업은 본문 화면에서만 열리므로 절 수는 지금 본문의 것(원문분해 팝업과 같다)
  hasOriginal: (book0, chapter, verse) => il.hasOriginal(book0, chapter, verse, $verses.childElementCount),
  showOriginal: (book0, chapter, verse, backCode) => il.showPopup(book0, chapter, verse, $verses.childElementCount, undefined, backCode),
  openBox: (o) => il.openBox(o),
  closeBox: () => il.closeBox(),
  onChange: () => {
    updateSelBar();
    updateCmtSetting();
    // 주석인지 처음 알게 되면(넣은 파일 등 서버 목록에 종류가 없는 것) 칸으로 그렸던 주석을 상자로 다시 그린다
    if (!il.on && cmtKey() !== shownCmtKey) render();
  },
});
const selected = new Set(); // 고른 절 번호. 장을 다시 그리면 비운다
let marks = new Map(); // 지금 장의 형광펜: 역본 코드 → 칠한 절 번호(highlight.highlightMap)
let marksSeq = 0; // 늦게 끝난 옛 장의 형광펜 읽기를 버리려고

function setStatus(text, isError = false) {
  $status.textContent = text;
  $status.classList.toggle('error', isError);
  $status.hidden = !text;
}

// ---- 문구 채우기 ----
// 파이어폭스 119 전에는 el.ariaLabel 속성이 없어서 setAttribute로 넣는다
function label(el, text) {
  el.title = text;
  el.setAttribute('aria-label', text);
}
label($('smaller'), S.textSize + ' ' + S.smaller);
label($('larger'), S.textSize + ' ' + S.larger);
$('fontGroup').setAttribute('aria-label', S.textSize);
$('fontSizeLabel').textContent = S.textSize;
label($ref, S.pickBook);
label($chapterBtn, S.pickChapter);
label($('pickerClose'), S.close);
label($('verClose'), S.close);
$pickerBack.textContent = '◀ ' + S.backToBooks;
label($('menuBtn'), S.menu);
$('menuDownload').textContent = S.download;
$('menuVersions').textContent = S.pickVersions;
$('menuOneVersion').textContent = S.pickOneVersion;
$('menuSettings').textContent = S.settingsMenu;
$('menuSearch').textContent = S.search;
$('menuHelp').textContent = S.help;
$('helpTitle').textContent = S.help;
label($('helpClose'), S.close);
$('dlTitle').textContent = S.download;
label($('dlClose'), S.close);
$('dlCancel').textContent = S.close;
$('importTitle').textContent = S.importTitle;
label($('importClose'), S.close);
$('localTitle').textContent = S.localGroup;
$('localEmpty').textContent = S.noLocal;
$('localDelete').textContent = S.delete;
$('verDownload').textContent = S.moreVersions;
$('verEmpty').textContent = S.noVersions;
$('emptyDownload').textContent = S.download;
$('oneColumnLabel').textContent = S.oneColumn;
$verOk.textContent = S.ok;
$('importFilesBtn').textContent = S.importFiles;
$('importFolderBtn').textContent = S.importFolder;
$('importHint').textContent = S.importHint;
$('dropText').textContent = S.dropHere;
$('verCancel').textContent = S.cancel;
$('verTogether').textContent = S.readTogether;
label($('searchClose'), S.close);
$('searchTitle').textContent = S.search;
$('searchGo').textContent = S.search;
$('searchStop').textContent = S.stop;
$('qA').placeholder = S.keywordA;
$('qB').placeholder = S.keywordB;
label($('qA'), S.keywordA);
label($('qB'), S.keywordB);
label($('searchRange'), S.searchRange);
label($('searchVer'), S.searchVersion);
['sKindBible', 'sKindMemo', 'sKindCmt'].forEach((id, i) => { $(id).nextElementSibling.textContent = S.searchKinds[i]; });
label($('searchCmt'), S.searchKinds[2]);

// ---- 글자 크기 ----
function applyFont() {
  const size = Number.isFinite(prefs.fontSize) ? prefs.fontSize : FONT_DEFAULT;
  document.documentElement.style.setProperty('--verse-size', size + 'px');
  $('smaller').disabled = size <= FONT_MIN;
  $('larger').disabled = size >= FONT_MAX;
  $('fontSizeNow').textContent = size; // 본문화면설정의 글자 크기 칸. 미리보기 글도 --verse-size를 따른다
  $('fontRange').value = size;           // 퀵 메뉴 글자 크기 띠
  $('fontPopNow').textContent = size;
  $('fontPopMinus').disabled = size <= FONT_MIN;
  $('fontPopPlus').disabled = size >= FONT_MAX;
}

// ---- 퀵 메뉴(2026-12-19 JC): 바의 🔍 자리 단추 하나. 설정 > 메뉴 설정 > 퀵 메뉴에서 기능마다 체크로 고른다 ----
// 고른 것(원문분해 모드면 그 모드에 있는 것만)이 하나면 바에 그 기능 단추, 둘 이상이면 ⚡ 단추(all)가 누를 때
// 고른 것을 단추 위(바가 위면 아래)에 가로 한 줄로 펼친다(#quickPop), 없으면 숨김(규칙은 quickMenu.js).
// 부채꼴은 본문을 가리고 손가락 닿는 자리가 들쭉날쭉해 가로 줄로 했다. 처음에는 한 가지만 고르는 라디오(모두 펼치기·숨기기 포함)였다
// 브라우저가 못 하는 것(전체 화면·화면 켜 두기)과 이 화면에 고를 것이 없는 것(분해 항목)은 뺀다(앱 Host.available)
const quickAvailable = (k) => k === 'fullscreen' ? !!document.documentElement.requestFullscreen
  : k === 'keep_on' ? 'wakeLock' in navigator
  : k === 'layers' ? !!(il.on && il.menuState().layers)
  : k === 'ruby' ? rubyInstalled() : true; // 발음 표시는 읽기 표가 든 성경을 받아 두었을 때만(앱 RubyTables.anyInstalled)
const quickNow = () => usableQuick(quickItems(prefs), root.classList.contains('il-mode')).filter(quickAvailable);
const quickMode = () => quickBarMode(quickNow());
const quickName = (m) => ({
  search: S.search, text: S.pickOneVersion, parallel: S.pickVersions, parallel_on: S.parallelToggle, original: S.ilMenu,
  font: S.textSize, memo: S.quickMemo,
  bookmark: S.addBookmark, settings: S.settingsMenu, quick: S.quickSettings, all: S.quickMenu,
  bar_bottom: S.barBottom, verse_after_book: S.verseAfterBook, one_column: S.oneColumn,
  par_names: S.parNames, par_names_pos: S.parNamesPos,
  layers: S.ilLayers, line_gap: S.lineSpacing, verse_gap: S.verseSpacing, memo_mark: S.memoMarkHidden, night: S.nightMode,
  theme_next: S.themeNext, bookmarks: S.bookmarks, highlights: S.myHighlights, memos: S.myMemos, read_table: S.readStats,
  fullscreen: S.quickFullscreen, keep_on: S.keepOn, nav: S.navBar, swipe: S.swipeChapter, swipe_anim: S.swipeAnim,
  audio_read: S.ttsReadCheck, divider: S.verseDivider, words_ltr: S.wordsLtr, scroll_handle: S.scrollHandle, ruby: S.rubySize,
  download: S.download, app_font: S.appFont,
})[m];
const svgIcon = (d) => `<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path fill="currentColor" d="${d}"/></svg>`;
// 아이콘은 앱 퀵 메뉴 그림 그대로(2026-12-21 JC). js/quickIcons.js는 tools/app-quick-icons.js가 앱 res/drawable/ic_quick_*.xml에서
// 만든다(앱 그림이 바뀌면 다시 돌린다). 처음에는 Material 아이콘을 손으로 옮기고 켜진 것은 빗금을 덧그렸는데 앱과 모양이 달랐다
let slashSeq = 0;
/** 웹 키 → 앱 그림 이름이 다른 것(앱 QuickMenu 키). 책을 고른 뒤 절까지 선택은 앱 verse_pick, 퀵 메뉴 설정은 번개(all) */
const QUICK_APP = { verse_after_book: 'verse_pick', quick: 'all', par_names: 'names_when', par_names_pos: 'names_where' };
const appName = (m) => QUICK_APP[m] || m;
/** 목록 열기·분해 항목 단추 → ☰ 메뉴 키(앱 QuickMenu.MENU_KEY). 아이콘도 메뉴 아이콘이라 메뉴를 아이콘으로 볼 때와 같다 */
const QUICK_MENU_KEY = { bookmarks: 'bookmark', highlights: 'underline_list', memos: 'memo_list', read_table: 'read_check', layers: 'il_layers',
  download: 'download' };
/** ☰ 메뉴 아이콘을 퀵 단추 크기·글자색으로. 표 자리 mask id는 아이콘마다 따로(slashIcon과 같은 까닭) */
function menuQuickIcon(key) {
  const id = `qm${++slashSeq}`;
  return menuIconSvg(key).replace('<svg ', '<svg width="22" height="22" fill="currentColor" aria-hidden="true" ')
    .replaceAll('id="bm"', `id="${id}"`).replaceAll('url(#bm)', `url(#${id})`);
}
/**
 * 그릴 때마다 정하는 아이콘: 줄 간격·절 사이 간격은 누르면 될 다음 간격의 줄들(앱 spacingIcon), 테마 차례는 다음 테마의 바탕색 쪽에
 * 그 글자색 줄 셋(앱 themeIcon, 테두리는 지금 글자색을 옅게)
 */
function quickDynIcon(m) {
  if (m === 'line_gap' || m === 'verse_gap') {
    const verse = m === 'verse_gap';
    const list = verse ? VERSE_SPACINGS : LINE_SPACINGS;
    const level = list.indexOf(nextValue(list, verse ? verseSpacing(prefs.verseSpacing) : lineSpacing(prefs.lineSpacing)));
    const bars = spacingBars(verse, level).map(([x, y, w]) => `<rect x="${x}" y="${y}" width="${w}" height="2"/>`).join('');
    return `<svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor" aria-hidden="true">${bars}</svg>`;
  }
  const t = READER_THEMES.find((x) => x.key === nextThemeKey(READER_THEMES.map((x) => x.key), themeOf(prefs.fontColor, prefs.bgColor)));
  return `<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><rect x="3" y="2" width="18" height="20" rx="2.5" fill="${t.bg}"`
    + ` stroke="currentColor" stroke-opacity="0.6" stroke-width="1.5"/><g fill="${t.fg}"><rect x="6" y="7" width="12" height="2" rx="1"/>`
    + `<rect x="6" y="11.5" width="12" height="2" rx="1"/><rect x="6" y="16" width="8" height="2" rx="1"/></g></svg>`;
}
/** 아이콘: 바 위/아래만 지금 바 자리에 따라(설정 화면 줄도 이것) */
/** 아이콘(설정 화면 줄도 이것): 목록 열기·분해 항목은 ☰ 메뉴 아이콘, 간격·테마 차례는 다음 값을 그린 것, 나머지는 앱 그림 */
const quickIcon = (m) => QUICK_MENU_KEY[m] ? menuQuickIcon(QUICK_MENU_KEY[m])
  : m === 'line_gap' || m === 'verse_gap' || m === 'theme_next' ? quickDynIcon(m) : quickSetIcon(m);
/** 설정 값만으로 정해지는 앱 그림(앱 QuickMenu.icon(m, sp)): 바 위/아래는 갈 쪽, 켜진 설정은 빗금 판(_off), 이름 두 가지는 다음 값의 모양 */
function quickSetIcon(m) {
  switch (m) {
    case 'bar_bottom': return appQuickIcon(prefs.barTop ? 'bar_bottom' : 'bar_top');
    case 'fullscreen': return appQuickIcon(document.fullscreenElement ? 'fullscreen_exit' : 'fullscreen');
    case 'memo_mark': case 'swipe': case 'swipe_anim': case 'verse_after_book': case 'audio_read': case 'divider': case 'words_ltr': case 'scroll_handle':
      return appQuickIcon(appName(m) + (quickOn(m) ? '_off' : ''));
    case 'par_names': { // 다음 값(표시 안 함 → 첫 절 → 화면마다 → 모든 절)의 이름 표 모양
      const w = namesPref(prefs.parNamesWhen, prefs.parNamesWhere).when;
      return appQuickIcon(w === WHEN_OFF ? 'names_first' : w === WHEN_FIRST ? 'names_screen' : w === WHEN_SCREEN ? 'names_all' : 'names_off');
    }
    case 'ruby': // 80%면 다음이 끔이라 빗금(앱 QuickMenu.icon)
      return appQuickIcon(rubySize(prefs.rubySize) >= 80 ? 'ruby_off' : 'ruby');
    case 'app_font': { // 다음 값의 모양: 적용 안 함이면 화면 글씨(창 틀 T), 화면 글씨면 모든 역본(T와 본문 줄), 모든 역본이면 빗금
      const now = appFontMode(prefs.appFont);
      return appQuickIcon(now === 'ui' ? 'app_font_all' : now === 'all' ? 'app_font_off' : 'app_font');
    }
    case 'par_names_pos': // 다음 값의 모양: 지금 절 위 한 줄이면 글 앞 아이콘
      return appQuickIcon(namesPref(prefs.parNamesWhen, prefs.parNamesWhere).where === WHERE_LINE ? 'names_inline' : 'names_where');
    default: return appQuickIcon(appName(m));
  }
}
const quickPressable = (k) => k === 'memo' || QUICK_TOGGLES.has(k);
/** 켜졌는지 화면에 물어 보는 그림(앱 QuickMenu.icon(m, Host)): 켜졌으면 누르면 할 일의 모양 */
const QUICK_NOW = { parallel_on: 'parallel_off', bookmark: 'bookmark_on', memo: 'memo_off', one_column: 'two_columns', keep_on: 'keep_on_off', night: 'night_off' };
const quickNowIcon = (m) => QUICK_NOW[m] && (m === 'bookmark' ? bookmarkHere : quickOn(m)) ? appQuickIcon(QUICK_NOW[m]) : quickIcon(m);
/** 켜고 끄는 단추가 켜져 있는가 */
const quickOn = (m) => m === 'memo' ? memoMode
  : m === 'parallel_on' ? !(il.on ? prefs.il?.parallelOff : prefs.parallelOff)
  : m === 'verse_after_book' ? !!prefs.verseAfterBook
  : m === 'one_column' ? !!prefs.oneColumn
  : m === 'memo_mark' ? prefs.memoMarkHidden !== false
  : m === 'night' ? !!prefs.night
  : m === 'fullscreen' ? !!document.fullscreenElement
  : m === 'keep_on' ? !!prefs.keepOn
  : m === 'swipe' ? prefs.swipeChapter !== false
  : m === 'swipe_anim' ? prefs.swipeChapter !== false && prefs.swipeAnim !== false // 밀기를 끄면 꺼진 것으로(앱 prefOn)
  : m === 'audio_read' ? !!prefs.ttsReadCheck
  : m === 'divider' ? !!prefs.verseDivider
  : m === 'words_ltr' ? wordsLtr(prefs.wordsLtr, uiRtl())
  : m === 'scroll_handle' ? prefs.scrollHandle !== false : false;
/** 지금 절(맨 위 절)에 책갈피가 있는가. 펼친 줄을 열 때·책갈피를 바꿀 때 다시 본다(앱 Host.isOn('bookmark')) */
let bookmarkHere = false;
async function checkBookmarkHere() {
  let on = false;
  if (!il.on) {
    try {
      const at = here();
      on = bookmarkList(await allBookmarks()).some((b) => b.book === at.book && b.chapter === at.chapter && b.verse === at.verse);
    } catch { /* 못 읽으면 칠하지 않는다 */ }
  }
  if (on !== bookmarkHere) {
    bookmarkHere = on;
    applyQuick();
  }
}
/**
 * 작은 창(글자 크기 띠, 모두 펼치기 줄)을 퀵 메뉴 단추 바로 위(바가 위면 아래)에 놓는다. 띠는 단추 가운데에,
 * 줄(alignRight)은 오른쪽 끝을 바의 오른쪽 끝(☰ 단추 오른쪽)에 맞춰 왼쪽으로 펴진다(JC: 오른쪽 끝까지 붙게).
 * 줄은 right로 놓아 창 폭이 바뀌어도 바 끝에 붙어 따라가고, 창 크기가 바뀌면 열린 창을 다시 놓는다
 */
function placeAtQuick(pop, alignRight) {
  const r = $('searchBtn').getBoundingClientRect();
  const w = pop.offsetWidth;
  if (alignRight) {
    pop.style.right = Math.max(4, innerWidth - $('menuBtn').getBoundingClientRect().right) + 'px';
    pop.style.left = 'auto';
  } else {
    pop.style.left = Math.max(4, Math.min(innerWidth - w - 4, r.left + r.width / 2 - w / 2)) + 'px';
    pop.style.right = 'auto';
  }
  if (prefs.barTop) {
    pop.style.top = (r.bottom + 4) + 'px';
    pop.style.bottom = 'auto';
  } else {
    pop.style.bottom = (innerHeight - r.top + 4) + 'px';
    pop.style.top = 'auto';
  }
}
function openAtQuick(pop, alignRight = false) {
  pop.showModal();
  placeAtQuick(pop, alignRight);
}
addEventListener('resize', () => {
  if ($('quickPop').open) placeAtQuick($('quickPop'), true);
  if ($('fontPop').open) placeAtQuick($('fontPop'), false);
});
const openFontPop = () => openAtQuick($('fontPop'));
/**
 * 야간 모드(앱 NightMode, 8.0.9): 켜면 밤 색, 끄면 켜기 전 색. 퀵 메뉴의 밝게/어둡게를 이것으로 합쳤다(둘 다 밤에 어둡게 읽기라 겹침.
 * 야간 모드는 끄면 원래 색이라 테마를 망가뜨리지 않는다. 어두운 테마를 고르는 건 테마 차례로)
 */
function setNight(on) {
  for (const [k, v] of Object.entries(nightPrefs(prefs, on))) {
    if (v === undefined || v === null) delete prefs[k];
    else prefs[k] = v;
  }
  savePrefs();
  applyView();
  showToast(S.quickOnOff(S.nightMode, on));
}
/** 야간 모드 중에 테마나 색을 직접 고르면 그 선택이 남게 야간 모드를 끄고 기억한 색은 버린다(앱 NightMode.forget) */
function forgetNight() {
  delete prefs.night;
  delete prefs.nightSaved;
}
/** 테마 차례(앱 theme_next): 테마 목록의 다음 테마. 사용자 지정 색이면 첫 테마 */
function nextTheme() {
  const key = nextThemeKey(READER_THEMES.map((t) => t.key), themeOf(prefs.fontColor, prefs.bgColor));
  pickTheme(key);
  showToast(`${S.themeNext}: ${S.readerThemes[key]}`);
}

// 화면 켜 두기(앱 keep_on, 웹은 Screen Wake Lock). 탭을 떠나면 브라우저가 풀므로 돌아올 때 다시 잡는다
let keepLock = null; // 음성 읽기의 wakeLock과 따로(읽기가 끝나 풀어도 이것은 남게)
async function applyKeepOn() {
  if (!('wakeLock' in navigator)) return;
  if (prefs.keepOn && !document.hidden && !keepLock) {
    try {
      keepLock = await navigator.wakeLock.request('screen');
      keepLock.addEventListener('release', () => { keepLock = null; });
    } catch (e) {
      console.warn(e);
      showToast(S.keepOnFailed);
    }
  } else if (!prefs.keepOn && keepLock) {
    keepLock.release().catch(() => {});
    keepLock = null;
  }
}
document.addEventListener('visibilitychange', applyKeepOn);
// 전체 화면은 브라우저가 사용자 동작으로만 켜 주므로 저장하지 않는다. Esc·뒤로 가기로 나가면 단추 모양을 다시
document.addEventListener('fullscreenchange', () => applyQuick());

/** 책갈피 단추: 지금 절에 책갈피가 있으면 지우고, 없으면 더한다(앱 8.0.9: 칠해진 단추를 누르면 해제) */
async function toggleBookmark() {
  const at = here();
  try {
    if (bookmarkList(await allBookmarks()).some((b) => b.book === at.book && b.chapter === at.chapter && b.verse === at.verse)) {
      await deleteBookmark(at.book, at.chapter, at.verse);
      showToast(S.bookmarkRemoved(bmRef(at)));
    } else {
      await saveBookmark();
    }
  } catch (e) {
    console.warn(e);
    showToast(S.bookmarkFailed);
  }
  checkBookmarkHere();
}
/**
 * 설정을 바로 바꾸는 단추(2026-12-20 JC). 설정 화면의 같은 항목과 같은 값을 바꾸고 같은 일을 한다.
 * 화면에 바로 안 보이는 것은 "이름: 값" 안내
 */
function quickToggle(m) {
  if (m === 'parallel_on') {
    // 원문분해 모드는 따로 기억한다(앱 PREF_PARALLEL_ON_ORIG). 고른 것은 그대로 두고 그리지만 않는다
    if (il.on) {
      prefs.il ||= {};
      prefs.il.parallelOff = !prefs.il.parallelOff;
      savePrefs();
      il.render();
    } else {
      prefs.parallelOff = !prefs.parallelOff;
      savePrefs();
      render();
    }
  } else if (m === 'bar_bottom') {
    prefs.barTop = !prefs.barTop;
    savePrefs();
    applyView();
    // 열어 두기로 펼친 줄이 남아 있으면 옮긴 바를 따라가게 다시 놓는다(앱처럼. 예전에는 원래 자리에 떠 있었다, 2026-12-26 JC)
    if ($('quickPop').open) placeAtQuick($('quickPop'), true);
  } else if (m === 'verse_after_book') {
    prefs.verseAfterBook = !prefs.verseAfterBook;
    savePrefs();
    showToast(S.quickOnOff(S.verseAfterBook, prefs.verseAfterBook));
  } else if (m === 'one_column') {
    prefs.oneColumn = !prefs.oneColumn;
    savePrefs();
    if (prefs.versions.length > 1) render(); // 대조 보기일 때만 모양이 바뀐다
    else showToast(S.quickOnOff(S.oneColumn, prefs.oneColumn));
  } else if (m === 'memo_mark') {
    prefs.memoMarkHidden = !quickOn(m);
    savePrefs();
    paintMemos();
    showToast(S.quickOnOff(S.memoMarkHidden, prefs.memoMarkHidden));
  } else if (m === 'night') {
    setNight(!prefs.night);
  } else if (m === 'fullscreen') {
    if (document.fullscreenElement) document.exitFullscreen().catch(() => {});
    else document.documentElement.requestFullscreen().catch((e) => console.warn(e));
  } else if (m === 'keep_on') {
    prefs.keepOn = !prefs.keepOn;
    savePrefs();
    applyKeepOn();
    showToast(S.quickOnOff(S.keepOn, prefs.keepOn));
  } else if (m === 'swipe') {
    prefs.swipeChapter = !quickOn(m);
    savePrefs();
    showToast(S.quickOnOff(S.swipeChapter, prefs.swipeChapter));
  } else if (m === 'swipe_anim') {
    // 켜면 옆으로 밀기도 함께 켠다(앱 95517030: 밀기가 꺼져 있으면 애니메이션은 쓸 데가 없다)
    const on = !quickOn(m);
    prefs.swipeAnim = on;
    if (on) prefs.swipeChapter = true;
    savePrefs();
    showToast(S.quickOnOff(S.swipeAnim, on));
  } else if (m === 'audio_read') {
    prefs.ttsReadCheck = !prefs.ttsReadCheck;
    savePrefs();
    showToast(S.quickOnOff(S.ttsReadCheck, prefs.ttsReadCheck));
  } else if (m === 'divider') {
    prefs.verseDivider = !prefs.verseDivider;
    savePrefs();
    applyView();
    showToast(S.quickOnOff(S.verseDivider, prefs.verseDivider));
  } else if (m === 'line_gap' || m === 'verse_gap') {
    const verse = m === 'verse_gap';
    const list = verse ? VERSE_SPACINGS : LINE_SPACINGS;
    const v = nextValue(list, verse ? verseSpacing(prefs.verseSpacing) : lineSpacing(prefs.lineSpacing));
    prefs[verse ? 'verseSpacing' : 'lineSpacing'] = v;
    savePrefs();
    applyView();
    showToast(`${verse ? S.verseSpacing : S.lineSpacing}: ${(verse ? S.verseSpacings : S.lineSpacings)[list.indexOf(v)]}`);
  } else if (m === 'scroll_handle') {
    prefs.scrollHandle = !quickOn(m);
    savePrefs();
    $('setScrollHandle').checked = prefs.scrollHandle;
    checkScrollHandle();
    showToast(S.quickOnOff(S.scrollHandle, prefs.scrollHandle));
  } else if (m === 'words_ltr') {
    prefs.wordsLtr = !quickOn(m);
    savePrefs();
    $('setWordsLtr').checked = prefs.wordsLtr;
    render();
    showToast(S.quickOnOff(S.wordsLtr, prefs.wordsLtr));
  } else if (m === 'app_font') {
    // 앱 글꼴(2027-01-01 JC, 앱 QuickMenu app_font): 적용 안 함 → 화면 글씨에 → 모든 역본까지
    prefs.appFont = nextValue(APP_FONTS, appFontMode(prefs.appFont));
    savePrefs();
    $('setAppFont').value = prefs.appFont;
    applyAppFont();
    render();
    const main = prefs.versions[0];
    if (prefs.appFont !== 'off' && !mainFontId()) showToast(S.appFontNone(main?.name || main?.code || ''));
    else showToast(`${S.appFont}: ${S.appFontOptions[APP_FONTS.indexOf(prefs.appFont)]}`);
  } else if (m === 'ruby') {
    prefs.rubySize = nextValue(RUBY_SIZES, rubySize(prefs.rubySize));
    savePrefs();
    $('setRubySize').value = String(prefs.rubySize);
    applyRubySize();
    render();
    showToast(`${S.rubySize}: ${rubySizeName(prefs.rubySize)}`);
  } else if (m === 'nav') {
    prefs.navBar = nextValue(NAV_OPTIONS, NAV_OPTIONS.includes(prefs.navBar) ? prefs.navBar : NAV_DEFAULT);
    savePrefs();
    updateSideNav();
    showToast(`${S.navBar}: ${S.navBarOptions[prefs.navBar]}`);
  } else if (m === 'par_names' || m === 'par_names_pos') {
    const p = namesPref(prefs.parNamesWhen, prefs.parNamesWhere);
    if (m === 'par_names') prefs.parNamesWhen = nextValue(NAME_WHENS, p.when);
    else prefs.parNamesWhere = nextValue(NAME_WHERES, p.where);
    savePrefs();
    showNamesPref();
    render();
    showToast(m === 'par_names' ? `${S.parNames}: ${S.parNamesWhens[prefs.parNamesWhen]}`
      : `${S.parNamesPos}: ${S.parNamesWheres[prefs.parNamesWhere]}`);
  }
  applyQuick(); // 눌린 모양·바 위치 화살표
}
const QUICK_SETS = new Set([...QUICK_TOGGLES, ...QUICK_CYCLES, 'bar_bottom']);
QUICK_SETS.delete('theme_next');
function runQuick(m) {
  if (QUICK_SETS.has(m)) quickToggle(m);
  else if (m === 'font') openFontPop();
  else if (m === 'memo') toggleMemoMode();
  else if (m === 'theme_next') nextTheme();
  else if (m === 'bookmark') toggleBookmark();
  else if (m === 'bookmarks') openBookmarks();
  else if (m === 'highlights') openHighlights();
  else if (m === 'memos') openMemoList();
  else if (m === 'read_table') openStats();
  // 받기 창을 마지막으로 보던 탭으로(앱 DataDownload TAB_LAST). ☰ 메뉴의 다운로드는 늘 성경 탭
  else if (m === 'download') openDownload([], DL_TABS.some(([t]) => t === prefs.dlLastTab) ? prefs.dlLastTab : 'bible');
  else if (m === 'layers') il.pickLayers();
  else if (m === 'settings') openSettings();
  else if (m === 'quick') openSettings('quick'); // 퀵 메뉴 설정 바로(펼친 줄 맨 끝 번개)
  else if (m === 'all') { openAtQuick($('quickPop'), true); checkBookmarkHere(); }
  // 읽을 성경·여러 역본: 본문이면 다른성경보기·역본대조보기, 원문분해 모드면 그 모드의 다른 역본·병행 역본 고르기(메뉴와 같은 대응)
  else if (m === 'text') openVerPicker('one'); // 원문분해 모드에는 없다(QUICK_RD)
  else if (m === 'parallel') { if (il.on) il.pickParallel(); else openVerPicker('multi'); }
  else if (m === 'original') il.openFromReading(pos.book, pos.chapter, Number(firstVisible()?.id.slice(1)) || 1, $verses.childElementCount);
  else openSearch();
}
// 펼친 줄: 기능 모두를 만들어 두고 applyQuick이 고른 것(쓸 수 있는 것)만 보인다
$('quickPop').replaceChildren(...QUICK_ITEMS.map((m) => {
  const b = document.createElement('button');
  b.type = 'button';
  b.className = 'icon';
  b.dataset.quick = m;
  b.innerHTML = quickIcon(m);
  label(b, quickName(m));
  b.addEventListener('click', () => {
    // 열어 두기(앱 quick_menu_keep_open)면 그 자리에서 바뀌는 단추는 줄을 닫지 않는다. 다른 창을 여는 단추는 늘 닫는다
    if (!(prefs.quickKeepOpen && quickStays(m))) $('quickPop').close();
    runQuick(m);
  });
  // 꾹 누르면(PC는 오른쪽 클릭) 단추 이름(앱 2210d0c2: 아이콘만으로는 무엇인지 모를 때)
  b.addEventListener('contextmenu', (e) => {
    e.preventDefault();
    showToast(quickName(m));
  });
  return b;
}));
/** 그 자리에서 바뀌고 다른 창을 열지 않는 단추(앱 QuickMenu.staysOpen). 전체 화면은 화면이 바뀌므로 닫는다 */
const quickStays = (m) => (QUICK_SETS.has(m) && m !== 'fullscreen') || m === 'memo' || m === 'theme_next';
$('quickPop').addEventListener('click', (e) => { if (e.target === $('quickPop')) $('quickPop').close(); });
const DYN_QUICK = new Set(['line_gap', 'verse_gap', 'theme_next']);
/** 다음 값의 모양을 앱 그림으로 보이는 단추(앱 names_when·names_where): 값이 바뀌면 다시 그린다 */
const NAME_QUICK = ['par_names', 'par_names_pos'];
/** 바의 단추 모양·이름과, 메모 모드가 켜져 있으면 메모 단추를 눌린 모양으로 */
function applyQuick() {
  const now = quickNow(), m = quickBarMode(now), btn = $('searchBtn');
  btn.classList.toggle('quick-none', !m);
  // 바 위/아래는 화살표, 켜고 끄기 단추는 빗금이 바뀐다
  const look = m === 'bar_bottom' ? `bar_bottom:${!!prefs.barTop}` : quickPressable(m) ? `${m}:${quickOn(m)}`
    : m === 'bookmark' ? `bookmark:${bookmarkHere}` : DYN_QUICK.has(m) ? `${m}:${quickDynIcon(m)}`
    : NAME_QUICK.includes(m) ? `${m}:${prefs.parNamesWhen}:${prefs.parNamesWhere}`
    : m === 'all' || m === 'quick' ? `${m}:${!!prefs.night}` : m ?? '';
  if (btn.dataset.mode !== look) { // 원문분해 모드가 바뀔 때마다 불리므로 모양이 같으면 다시 넣지 않는다
    btn.dataset.mode = look;
    // 검색도 앱 그림(2026-12-21 JC: 아이콘을 앱과 같게. 전에는 처음부터 있던 🔍 글자)
    // 야간 모드면 바의 번개 대신 달(앱 8.0.9: 밤에 어울리고 번개 노랑은 눈부심). 누르면 똑같이 펼친다
    if ((m === 'all' || m === 'quick') && prefs.night) btn.innerHTML = appQuickIcon('night');
    else btn.innerHTML = m ? quickNowIcon(m) : '';
    btn.classList.toggle('bolt', m === 'all' || m === 'quick');
    btn.classList.toggle('moon', (m === 'all' || m === 'quick') && !!prefs.night);
    label(btn, m ? quickName(m) : S.quickMenu);
  }
  // 정한 순서대로 다시 놓는다(append는 옮기기). 퀵 메뉴 설정 앞 세로선은 없앴다(JC 2026-12-20)
  const pop = $('quickPop');
  pop.append(...quickOrder(prefs).map((k) => pop.querySelector(`[data-quick=${k}]`)));
  for (const b of pop.querySelectorAll('[data-quick]')) b.hidden = !now.includes(b.dataset.quick);
  pop.querySelector('[data-quick=bar_bottom]').innerHTML = quickIcon('bar_bottom');
  for (const k of [...DYN_QUICK, ...NAME_QUICK]) pop.querySelector(`[data-quick=${k}]`).innerHTML = quickIcon(k); // 다음 값을 그린 아이콘
  const bm = pop.querySelector('[data-quick=bookmark]');
  if (bm.dataset.marked !== String(bookmarkHere)) {
    bm.dataset.marked = String(bookmarkHere);
    bm.innerHTML = quickNowIcon('bookmark');
  }
  bm.classList.toggle('marked', bookmarkHere);
  if (!m && $('quickPop').open) $('quickPop').close();
  // 켜고 끄기 단추는 켜졌으면 빗금 아이콘(보이는 모양은 아이콘만, 화면 읽기 프로그램에는 aria-pressed로 켜짐을 알린다)
  if (quickPressable(m)) btn.setAttribute('aria-pressed', String(quickOn(m)));
  else btn.removeAttribute('aria-pressed');
  for (const k of ['memo', ...QUICK_TOGGLES]) {
    const b = pop.querySelector(`[data-quick=${k}]`);
    if (b.dataset.on !== String(quickOn(k))) {
      b.dataset.on = String(quickOn(k));
      b.innerHTML = quickNowIcon(k);
    }
    b.setAttribute('aria-pressed', String(quickOn(k)));
  }
}
$('fontRange').min = FONT_MIN;
$('fontRange').max = FONT_MAX;
$('fontRange').step = FONT_STEP;
label($('fontRange'), S.textSize);
$('fontPopPlus').addEventListener('click', () => changeFont(FONT_STEP));
$('fontPopMinus').addEventListener('click', () => changeFont(-FONT_STEP));
label($('fontPopPlus'), S.textSize + ' +');
label($('fontPopMinus'), S.textSize + ' −');
// 움직이는 동안 바로 바꾸고, 놓으면 저장한다(밀 때마다 저장하지 않게)
$('fontRange').addEventListener('input', () => {
  prefs.fontSize = Number($('fontRange').value);
  applyFont();
  queueVerseBtn();
  il.queueNames();
  queueNameRows();
});
$('fontRange').addEventListener('change', () => savePrefs());
$('fontPop').addEventListener('click', (e) => { if (e.target === $('fontPop')) $('fontPop').close(); });

function changeFont(delta) {
  const now = Number.isFinite(prefs.fontSize) ? prefs.fontSize : FONT_DEFAULT;
  prefs.fontSize = Math.min(FONT_MAX, Math.max(FONT_MIN, now + delta));
  savePrefs();
  applyFont();
  queueVerseBtn(); // 글자 크기가 바뀌면 맨 위 절도 바뀔 수 있다
  il.queueNames(); // 원문분해보기 '화면마다 한 번' 이름 자리도
  queueNameRows(); // 본문 화면도
}

// ---- 역본 ----
async function loadVersionList() {
  let text = null, old = false;
  try {
    const res = await fetch(DATA_ROOT + 'biblelist.txt', { cache: 'no-cache' });
    if (!res.ok) throw new Error('HTTP ' + res.status);
    text = await res.text();
    parseBibleList(text); // 깨진 목록은 저장하지 않는다(여기서 예외)
    try { localStorage.setItem(LIST_KEY, text); } catch { /* 없어도 된다 */ }
  } catch (e) {
    // 오프라인이면 전에 받아 둔 목록. 그것도 없으면 고른 역본만(보관본이 있으면 읽을 수 있다)
    try { text = localStorage.getItem(LIST_KEY); } catch { text = null; }
    old = true;
    if (!text && !prefs.versions.length) setStatus(S.listFailed + ': ' + e.message, true);
  }
  if (!old) loadLangNames(); // 기다리지 않는다(본문 보기를 늦추지 않게). 받으면 열린 받기 창을 다시 그린다
  if (!old) loadDataInfo(); // 받기 창 ⓘ 설명표(같은 방식)
  let list = [];
  try { list = text ? parseBibleList(text) : []; } catch { list = []; }
  listOld = old;
  // 목록을 못 받았으면 고른 역본 중 서버 것만이라도(보관본이 있으면 읽을 수 있다)
  serverList = list.length ? list : prefs.versions.filter((v) => !v.local);
  // 서버 목록에서 빠진 역본의 받아 둔 파일은 지우고, 주소만 바뀐 것은 새 주소로 옮긴다. 새 목록을 받았을 때만(오프라인 목록으로는 지우지 않는다)
  // 기다린다: 옮기기 전에 아래 refreshCached가 돌면 '받지 않음'으로 보이고 다시 받을 수 있다
  if (!old && list.length) await pruneLfa(list.map((v) => v.url)).catch((e) => console.warn('prune failed', e));
  localList = await listLocal();
  await fillLocalLangs(); // 언어 기능 전에 넣은 역본은 처음 한 번 살펴본다
  versionList = mergeLocal(serverList, localList, lang);
  cacheOk = await canCache();
  await refreshCached();
  // 고른 역본을 목록 기준으로 고친다(서버에서 주소·이름이 바뀌었을 수 있다). 목록에서 빠진 것은 뺀다
  syncPrefsVersions();
  // 업데이트 확인은 기다리지 않는다(본문 보기를 늦추지 않게). 오프라인 목록이면 하지 않는다
  if (!old && list.length) updateCheck = checkUpdates();
}

async function refreshCached() {
  cachedSet = await cachedUrls();
  // 받거나 지운 역본에 주석이 있는지 다시 본다(기다리지 않는다: 본문 보기를 늦추지 않게)
  cmt.refresh().catch((e) => console.warn('commentary check failed', e));
}

/**
 * 받아 둔 역본 중 서버 파일이 바뀐 것을 찾는다(앱 7.7.3 UpdateList와 같은 비교: 파일 MD5 ↔ 서버 updatelist.txt).
 * biblelist.txt의 크기 비교는 하지 않는다(MD5로 충분하고, 웹은 크기를 따로 적어 두지 않는다)
 */
const HOLD_SEEN_KEY = 'lifove.updateHoldSeen'; // 마지막으로 본 updatelist.txt 내용의 해시와 처음 본 서버 시각

async function checkUpdates() {
  try {
    const res = await fetch(DATA_ROOT + 'updatelist.txt', { cache: 'no-cache' });
    if (!res.ok) throw new Error('HTTP ' + res.status);
    const text = await res.text();
    serverMd5 = parseUpdateList(text);
    // 배포한 지 30분이 안 됐으면 업데이트를 보이지 않는다: 파일은 아직 캐시의 옛 판일 수 있다(앱 7.8.9).
    // 같은 목록을 본 지 30분이 지났으면 쉬지 않는다(앱 8.0.8: 공지만 push해도 다시 쉬던 것)
    const date = res.headers.get('Date');
    const hash = contentHash(text);
    let seen = {};
    try { seen = JSON.parse(localStorage.getItem(HOLD_SEEN_KEY)) || {}; } catch { seen = {}; }
    const hold = holdLeftMsSeen(res.headers.get('Last-Modified'), date, hash, seen.hash, seen.at);
    const now = date ? Date.parse(date) : NaN;
    if (hash !== seen.hash && now > 0) {
      try { localStorage.setItem(HOLD_SEEN_KEY, JSON.stringify({ hash, at: now })); } catch { /* 없어도 된다 */ }
    }
    holdUntil = hold ? Date.now() + hold : 0;
    serverTimes = parseUpdateTimes(text);
    serverNowAt = { server: now > 0 ? now : 0, local: Date.now() };
    await refreshOutdated();
    return true;
  } catch (e) {
    console.warn('update check failed', e); // 못 받으면 업데이트 표시만 없다
    return false;
  }
}

async function refreshOutdated() {
  if (!serverTimes.size || !serverNowAt.server) {
    // 시각 줄이 없는 옛 목록: 목록 단위로 쉰다
    outdatedSet = holdLeft() ? new Set() : await outdatedUrls(serverMd5);
    return;
  }
  // 파일마다(앱 8.0.9와 같다): 올린 지 30분이 안 된 파일만 쉬고, 가장 먼저 풀리는 때에 다시 확인한다(holdUntil)
  const now = serverNowAt.server + (Date.now() - serverNowAt.local);
  const ready = new Set();
  let first = 0;
  for (const url of await outdatedUrls(serverMd5)) {
    const left = entryHoldLeftMs(serverTimes.get(updateNameOf(url)) ?? OLD, now, 0);
    if (left > 0) first = first ? Math.min(first, left) : left;
    else ready.add(url);
  }
  outdatedSet = ready;
  holdUntil = first ? Date.now() + first : 0;
}

/**
 * 목록(versionList)이나 받은 것(cachedSet)이 바뀐 뒤 고른 역본을 맞춘다. 없어진 것은 빼고,
 * 다 빠지면 받은 것 중 하나(처음 쓰는 사람이면 기본 역본을 받는다. compare.fallbackVersions)
 */
function syncPrefsVersions() {
  // 단 차례는 사용자가 고른 순서 그대로(역본 순서로 다시 섞지 않는다. 아래 updateDraft 참고)
  prefs.versions = prefs.versions.map((v) => versionList.find((x) => x.code === v.code)).filter(Boolean);
  if (!prefs.versions.length) {
    prefs.versions = fallbackVersions(versionList, cachedSet, cacheOk, DEFAULT_VERSION[lang], !prefs.started);
  }
  savePrefs();
}

/** 넣거나 지운 뒤 목록을 다시 만든다. 지금 보는 역본의 읽을 곳이 바뀌었으면 true(다시 그려야 함) */
async function reloadLocal() {
  cmt.forget(); // 넣은 파일은 주소가 같아도 내용이 바뀐다
  localList = await listLocal();
  await fillLocalLangs();
  versionList = mergeLocal(serverList, localList, lang);
  // 같은 코드라도 넣은 파일 ↔ 서버 파일로 url이 바뀐다. 열어 둔 것은 다시 연다(보관본에서 금방 열린다)
  opened.clear();
  const before = prefs.versions.map((v) => v.url).join();
  syncPrefsVersions();
  return before !== prefs.versions.map((v) => v.url).join();
}

/**
 * 언어를 아직 살펴보지 않은 넣은 역본(언어 기능 전에 넣었거나 드라이브에서 언어 없이 받은 것)의 언어를 한 번 정해 저장한다.
 * 모르면 ''로 저장해 다시 살펴보지 않는다. 넣은 시각(addedAt)은 그대로라 동기화가 다시 올리지 않는다
 */
async function fillLocalLangs() {
  for (const l of localList) {
    if (l.lang != null) continue;
    try {
      const rec = await getLocal(l.code);
      if (!rec) continue;
      rec.lang = (await detectLang(rec).catch(() => null)) || '';
      await putLocal(rec);
      l.lang = rec.lang;
    } catch (e) {
      console.warn('language check failed', l.code, e);
    }
  }
}

/** 역본 파일을 연다. 처음이면 받는다(진행률 표시) */
async function openVersion(v) {
  const done = opened.get(v.url);
  if (done) return done;
  let promise = opening.get(v.url);
  if (!promise) {
    const load = v.local
      // 직접 넣은 파일은 다시 받을 수 없다. 브라우저가 지웠으면 다시 넣어 달라고 한다
      ? getLocal(v.code).then((rec) => {
        if (!rec) throw new Error(S.localMissing);
        return openRecord(rec);
      })
      : getLfa(v.url, (got, total) => {
        downloads.set(v.url, { name: v.name, got, total });
        showDownloads();
      }).then((buf) => new LfaFile(buf));
    promise = load.finally(() => {
      opening.delete(v.url);
      downloads.delete(v.url);
    });
    opening.set(v.url, promise);
  }
  const lfa = await promise;
  // 받는 사이 역본 고르기를 바꿨으면 메모리에 남기지 않는다
  if (prefs.versions.some((x) => x.url === v.url)) opened.set(v.url, lfa);
  return lfa;
}

/** 받는 중인 역본들의 진행률. 여러 역본을 처음 고르면 한꺼번에 받는다 */
function showDownloads() {
  if (!downloads.size) return;
  const parts = [...downloads.values()].map(({ name, got, total }) => {
    const amount = total ? `${Math.floor((got / total) * 100)}% (${mb(got)} / ${mb(total)})` : mb(got);
    return downloads.size > 1 ? `${name} ${amount}` : amount;
  });
  setStatus(S.downloading + ' ' + parts.join(' · '));
}

function mb(bytes) {
  return (bytes / 1024 / 1024).toFixed(1) + 'MB';
}

/** 한 역본의 장. 그 장이 없으면 null. 형식이 깨진 줄이 있으면 예외(e.partial에 앞부분) */
async function chapterRows(v, p) {
  const lfa = await openVersion(v);
  const text = await lfa.chapterText(p.book, p.chapter);
  if (text == null) return null; // 장 수가 1189가 아닌 역본이 있다(enggnt, grestg, latvul)
  const rows = readChapter(text, p.book, p.chapter, S.missingVerse);
  rows.ruby = await rubyTableOf(lfa, p, v.code); // 글자 위 읽기 표(없거나 끔이면 null). verseItem·compareItem이 쓴다
  return rows;
}

// ---- 글자 위 읽기(병음·후리가나·국한문 독음, 앱 8.0.11, sync-format 6j) ----
// 읽기 표는 역본 파일 안(`ruby`·.lfy). 앱의 WordFlowView·RubySpan 대신 <ruby>로 그려 줄바꿈과 줄 높이는 브라우저가 맞춘다
// (앱 aa82052a의 여러 단 첫 줄 잘림 같은 문제가 없다). 크기는 설정 '발음 표시'(prefs.rubySize, 끔·50~80%, 처음 50)
// 아래 셋은 함수 선언이어야 한다: 시작할 때 퀵 아이콘을 그리는 코드(quickAvailable('ruby'))가 이 줄보다 앞에서 부른다
/** 읽기 표가 든 것으로 본 역본 코드(localStorage lifove.rubyCodes, 기기마다). 퀵 단추를 보일지 */
function rubyCodeSet() {
  if (!rubyCodeSet.set) {
    try {
      rubyCodeSet.set = new Set(JSON.parse(localStorage.getItem('lifove.rubyCodes')) || []);
    } catch {
      rubyCodeSet.set = new Set();
    }
  }
  return rubyCodeSet.set;
}

/** 역본 파일의 이 장 읽기 표. 파일 자신의 표가 아니거나 설정이 끔이거나 이 장에 없으면 null */
async function rubyTableOf(lfa, p, code) {
  if (!lfa?.ownRuby || !(await lfa.ownRuby())) return null;
  const codes = rubyCodeSet();
  if (!codes.has(code)) {
    codes.add(code);
    localStorage.setItem('lifove.rubyCodes', JSON.stringify([...codes]));
    applyQuick(); // 퀵 메뉴 발음 단추가 이제 보인다
  }
  if (!rubySize(prefs.rubySize)) return null;
  const table = await lfa.rubyChapter(p.book, p.chapter);
  return table.size ? table : null;
}

/** 읽기 표가 있는 역본을 받아 두었나(퀵 메뉴 발음 단추. 앱 RubyTables.anyInstalled) */
function rubyInstalled() {
  const codes = rubyCodeSet();
  if (!codes.size) return false;
  return versionList.some((v) => codes.has(v.code) && (v.local || cachedSet.has(v.url)))
    || prefs.versions.some((v) => codes.has(v.code));
}

/** 글 상자에 절 글을 넣는다. 읽기 줄(row)이 맞으면 낱말 위에 <rt>. 본문은 글자로만 넣는다(HTML로 해석하지 않음) */
function fillRuby(box, text, row) {
  const pieces = row ? rubyPieces(text, row) : null;
  if (!pieces) {
    box.textContent = text;
    return;
  }
  for (const run of rubyRuns(pieces)) {
    if (run.s) {
      box.append(run.s);
      continue;
    }
    // 한글이 섞인 낱말(국한문 '太初에')은 한 덩이로(<ruby>와 '에' 사이에서 줄이 갈리지 않게)
    const host = run.nowrap ? document.createElement('span') : box;
    if (run.nowrap) host.className = 'ruby-word';
    for (const p of run.pieces) {
      if (!p.r) {
        host.append(p.t);
        continue;
      }
      const ruby = document.createElement('ruby');
      const rt = document.createElement('rt');
      rt.textContent = p.r;
      ruby.append(p.t, rt);
      host.append(ruby);
    }
    if (host !== box) box.append(host);
  }
}

/** 읽기 크기를 CSS 변수로(rt 글자 크기 = 본문 × 이 값) */
function applyRubySize() {
  document.documentElement.style.setProperty('--ruby-scale', String((rubySize(prefs.rubySize) || RUBY_SIZES[1]) / 100));
}
applyRubySize();

/**
 * 책 장 이름이 칸보다 길면 글자를 조금씩 줄여 다 보이게 한다. 폰 폭(360px)에서 바가 한 줄이라
 * "데살로니가전서 5장"이 30px쯤 모자라다. 줄임표(…)로 자르면 무슨 책인지 알기 어려워서
 */
function fitRef() {
  $ref.style.fontSize = '';
  let size = parseFloat(getComputedStyle($ref).fontSize);
  while ($ref.scrollWidth > $ref.clientWidth && size > 12) {
    size -= 1;
    $ref.style.fontSize = size + 'px';
  }
}
window.addEventListener('resize', fitRef);

// ---- 본문 ----
/**
 * 장의 원문분해·주석 상자(본문 그리기와 옆 장 미리 보기가 같이 쓴다, 2026-12-20 JC: 넘길 때 상자가 늦게 붙었다).
 * 상자는 본문마다 따로 만든다: 1단이면 절 아래에 모아 붙이고(boxes: 절 → 상자들), 여러 단이면 본문마다 칸 하나(colOrder, 앱 통합 보기 parallelCols)
 */
async function chapterBoxes(p, vers, mainRows, parOff, cmtCodes) {
  const verseNos = mainRows.filter((r) => !r.missing).map((r) => r.verse);
  const llaKeys = p.book < 66 && !parOff ? readLla() : [];
  const names = namesPref(prefs.parNamesWhen, prefs.parNamesWhere);
  const boxSets = await Promise.all([
    ...llaKeys.map((k) => il.readingBoxes(p.book, p.chapter, verseNos, mainRows.length, [k])
      .catch((e) => { console.warn('reading boxes failed', e); return new Map(); })),
    ...cmtCodes.map((c) => cmt.readingBoxes(p.book, p.chapter, verseNos, [c], ctxLook, names.when)
      .catch((e) => { console.warn('commentary boxes failed', e); return new Map(); })),
  ]);
  // 이 장에 상자가 하나도 없는 본문은 칸도 두지 않는다(앱: 글도 장 개요·책 해설도 없으면 칸 없음)
  const boxCols = [...llaKeys, ...cmtCodes].map((key, i) => ({ key, cmt: i >= llaKeys.length, boxes: boxSets[i] }))
    .filter((c) => c.boxes.size);
  // 여러 단: 성경과 원문분해는 역본 순서(ver_setting) 한 줄로(함께 읽을 성경 창과 같은 차례, 읽을 성경은 맨 앞), 주석은 그 뒤
  const columns = !prefs.oneColumn && boxCols.length;
  const boxes = new Map();
  if (!columns) {
    // 원문 상자 뒤에 주석 상자(앱과 같은 차례)
    for (const c of boxCols) for (const [v, bs] of c.boxes) boxes.set(v, [...(boxes.get(v) || []), ...bs]);
  }
  return { boxes, colOrder: columns ? boxColumnOrder(vers, boxCols) : null, names };
}

async function render() {
  const seq = ++renderSeq;
  const slide = slideDir; // 이번 그리기에만 쓴다(뒤로 가기 등 다른 길로 그릴 때는 움직이지 않게)
  slideDir = null;
  clearSelection(); // 다른 장(또는 다른 역본)에서 고른 절이 남지 않게
  applyAppFont(); // 읽을 성경이나 그 글꼴이 바뀌었을 수 있다(앱 글꼴)
  if (il.on) { // 원문분해보기 모드: 바·이동 버튼·메모판은 그대로 두고 본문만 interlinear.js가 그린다
    il.render(slide);
    return;
  }
  shown = { rows: [], names: [], codes: [] };
  marks = new Map();
  memos = new Map();
  rangeMemos = [];
  const name = NAMES[pos.book];
  $ref.textContent = name;
  $chapterBtn.textContent = pos.chapter; // 앱처럼 숫자만("장"을 붙이면 폰 폭에서 책 이름 칸이 좁아진다)
  fitRef();
  document.title = S.ref(name, pos.chapter) + ' - Lifove Bible';

  // 읽던 곳이 바뀐 시각(동기화 device 파일의 position.at. 다른 기기가 "여기로 갈까요?"를 제안할 때 쓴다)
  if (prefs.pos?.book !== pos.book || prefs.pos?.chapter !== pos.chapter) prefs.posAt = Date.now();
  prefs.pos = pos;
  savePrefs();
  // 장이 바뀌었으면 최근목록의 지금 칸을 고친다(이전/다음 장, 브라우저 뒤로 가기). 앱도 장 이동은 새 칸을 만들지 않는다
  const cur = hist.list[hist.index];
  if (!cur || cur.book !== pos.book || cur.chapter !== pos.chapter) {
    saveHistory(updateHistory(hist, { ...pos, verse: pendingVerse?.verse || 1 }));
  }
  cameToLast = false;
  updateSideNav();
  updateReadCheck();

  // 함께 읽을 성경으로 고른 주석은 단(칸)이 아니라 절 아래 상자로(앱 통합 보기, 2026-12-19 JC). 읽을 성경(첫째)은 그대로
  // 퀵 메뉴로 함께 읽을 것을 숨겼으면 읽을 성경만(고른 것은 그대로, 앱 PREF_PARALLEL_ON, 2026-12-20 JC)
  const parOff = !!prefs.parallelOff;
  const cmtCodes = parOff ? [] : prefs.versions.slice(1).filter(isCmtVersion).map((v) => v.code);
  shownCmtKey = cmtKey();
  const vers = prefs.versions.filter((v, i) => i === 0 || (!parOff && !isCmtVersion(v)));
  // 받은 역본을 다 지웠으면 성경다운로드로 안내. 목록을 못 받았으면 오류는 이미 보였다
  $('emptyBox').hidden = vers.length > 0 || !versionList.length;
  if (!vers.length) {
    firstInfo = null;
    shownVersemap = null;
    if (applyBookNames()) showRefName();
    $verses.replaceChildren();
    updateVerseBtn();
    if (versionList.length) setStatus(S.noVersions);
    ttsAfterRender();
    return;
  }
  // 한 역본이 실패해도 나머지는 보이게 따로따로 기다린다
  const results = await Promise.allSettled(vers.map((v) => chapterRows(v, pos)));
  if (seq !== renderSeq) return;
  // 첫 역본의 books·versemap. 장을 읽었으니 파일은 이미 열려 있다(넣은 bdf 파일에는 info가 없다)
  const first = opened.get(vers[0].url);
  firstInfo = first?.info ? await first.info() : null;
  if (seq !== renderSeq) return;
  if (applyBookNames()) showRefName();
  shownVersemap = vers.length === 1 ? firstInfo?.versemap || null : null;

  const errors = [];
  const chapters = results.map((r, i) => {
    if (r.status === 'fulfilled') return r.value;
    errors.push((vers.length > 1 ? vers[i].name + ': ' : '') + r.reason.message);
    return r.reason.partial?.length ? r.reason.partial : null;
  });

  // 함께 읽을 원문분해 본문·주석: 절 아래 상자. 그린 뒤에 붙이면 줄 높이가 바뀌어 보던 절이 밀리므로 먼저 만든다
  const { boxes, colOrder, names } = await chapterBoxes(pos, vers, chapters[0] || [], parOff, cmtCodes);
  if (seq !== renderSeq) return;
  const withBoxes = (li) => {
    const bs = boxes.get(Number(li.id.slice(1)));
    if (bs) li.append(...bs);
    return li;
  };

  // 여러 단 대조 보기는 본문 폭 제한을 풀고 역본 수만큼 넓힌다(CSS main.wide, --nver)
  const nCols = colOrder ? colOrder.length : vers.length;
  const wide = nCols > 1 && !prefs.oneColumn;
  $main.classList.toggle('wide', wide);
  $main.style.setProperty('--nver', nCols);
  // 본문 언어를 lang으로 알린다. 일본어·중국어는 CSS가 줄바꿈 규칙을 바꾸고(keep-all이면 쉼표에서만 끊긴다), 글꼴도 맞는 것을 고른다
  if (vers.length === 1 && vers[0].lang) $verses.lang = vers[0].lang;
  else $verses.removeAttribute('lang');
  if (vers.length === 1 && !colOrder) {
    $verses.className = rtlRows(chapters[0]) ? 'rtl' : ''; // 오른쪽 읽기 본문: 절 번호 '자동'이면 오른쪽, 본문은 rtl(css)
    $verses.replaceChildren(...(chapters[0] || []).map((r) => withBoxes(verseItem(r, chapters[0].ruby))));
    shown = { rows: rowsOfSingle(chapters[0] || []), names: [vers[0].name], codes: [vers[0].code] };
  } else {
    $verses.className = 'compare ' + (prefs.oneColumn ? 'one' : 'two');
    const names = vers.map((v) => v.name);
    const rows = alignChapters(chapters, S.missingVerse);
    const rtls = chapters.map(rtlRows);
    // 단의 역본 이름은 짧은 이름이 있으면 그것(색 점 창에서 정함). 복사·전송 글(shown.names)은 원래 이름
    const shortNames = vers.map((v) => shownName(prefs.verStyle, v.code, v.name));
    const tags = nameTags(vers, rows);
    const tables = chapters.map((c) => c?.ruby);
    $verses.replaceChildren(...rows.map((r) => withBoxes(compareItem(r, shortNames, vers.map((v) => v.lang), rtls, colOrder, tags, tables))));
    shown = { rows, names, codes: vers.map((v) => v.code) };
  }
  markTwoCols();
  fitNumColumn();
  colorVerses();
  // 성경 이름 표 '화면마다 한 번'(1단·여러 단 모두): 이름 둘 절(li.named)을 정하고 나머지는 CSS로 감춘다
  $verses.classList.toggle('names-screen', !!$verses.querySelector('.il-namebox') && names.when === WHEN_SCREEN);
  markNameRows();
  if (cmtCodes.length && !colOrder && names.when === WHEN_SCREEN) markCmtNames();
  loadHighlights();
  loadMemos();
  playSlide(slide);

  if (errors.length) setStatus(S.loadFailed + ': ' + errors.join(', '), true);
  else if (!$verses.childElementCount) setStatus(S.noChapter);
  else setStatus('');
  showPendingVerse();
  ttsAfterRender(); // 맨 위로 스크롤한 뒤에(읽는 절로 스크롤한 것이 덮이지 않게)
  updateVerseBtn(); // 스크롤이 그대로(맨 위)면 scroll 이벤트가 오지 않아서 직접
  openVersesAfterPick();
  il.reopenAfterReturn(); // 원문분해 팝업에서 전체 화면으로 갔다가 돌아왔으면 그 팝업을 다시(앱 7.8.7)
  const m = afterMove; // 팝업 ◀ ▶가 장 끝에서 옮긴 장이면 그 절의 팝업을 다시(앱 7.8.7 commentaryMoveTo)
  afterMove = null;
  if (m && m.book === pos.book && m.chapter === pos.chapter) m.then($verses.childElementCount);
}

/**
 * 여러 단이 딱 2단일 때 칸이 홀수면 마지막 칸이 두 단을 다 쓴다(JC 2026-12-20, 앱 통합 보기·다역본 보기와 같음: 2단이면 혼자 남은
 * 역본이 줄 전체, 3단 이상은 단을 맞추려고 남는 자리를 비운다). 단 수는 auto-fit이 화면 폭·글자 크기로 정하므로 CSS만으로는
 * 알 수 없어, 그려진 격자의 칸 수를 재서 #verses.cols2를 단다(CSS가 마지막 홀수 칸을 1 / -1로)
 */
function markTwoCols() {
  const cells = $verses.classList.contains('two') && $verses.querySelector('.cells');
  const cols = cells ? getComputedStyle(cells).gridTemplateColumns.split(' ').filter(Boolean).length : 0;
  $verses.classList.toggle('cols2', cols === 2);
}
// 창 폭·글자 크기가 바뀌면 단 수도 바뀐다(글자를 키우면 본문 높이가 바뀌어 여기로 온다). 같은 값이면 클래스가 그대로라 되풀이되지 않는다
new ResizeObserver(() => markTwoCols()).observe($verses);

let afterMove = null; // {book, chapter, then(절 수)}: moveTo로 옮긴 장을 다 그린 뒤 할 일

/**
 * 주석·원문분해 팝업 ◀ ▶가 장 끝에서 이전·다음 장으로 넘어갈 때(설정 '장 끝에서 이전·다음 장으로', 앱 7.8.7). 본문을 그 장·절로
 * 옮기고(최근목록에 남아 ← 로 돌아온다), 다 그린 뒤 then(새 장의 절 수)으로 팝업을 다시 연다. 장이 바뀌면 판은 닫히므로
 */
function moveTo(book0, chapter, verse, then) {
  afterMove = { book: book0, chapter, then };
  jumpTo({ book: book0, chapter }, verse, true);
}

/** 본문 화면 높이(창에서 책·장 바를 뺀 것). 팝업 최대 높이(설정 %)의 기준(앱 ReadingLayout.screenRoom) */
function screenRoom() {
  return innerHeight - document.querySelector('.bar').offsetHeight;
}

/**
 * 절 단추: 맨 위에 보이는 절과 마지막 절 번호(앱 getVersePositionInfo). 어디까지 읽었고 얼마나 남았는지 보이게.
 * 대조 보기도 한 절이 한 줄(li)이라 줄 수가 절 수다(앱은 단 수로 나눠 셈한다)
 */
function updateVerseBtn() {
  const last = $verses.childElementCount;
  const now = last ? Number(firstVisible()?.id.slice(1)) || 1 : 0;
  // 원래 절 번호가 있는 역본은 글자만 바꾼다(앱 VerseLabels.position. 시 3편 야와어 KJV 1/8 → 1-2/9)
  const shownNow = displayVerse(shownVersemap, pos.book, pos.chapter, now);
  const shownLast = displayVerse(shownVersemap, pos.book, pos.chapter, last);
  $('verseNow').textContent = last ? shownNow : '-';
  $('verseLast').textContent = last ? shownLast : '';
  $verseBtn.disabled = !last;
  label($verseBtn, last ? S.pickVerse + ' (' + S.versePos(shownNow, shownLast) + ')' : S.pickVerse);
}
// 스크롤할 때마다 세지 않고 화면을 그릴 때 한 번만
let verseBtnFrame = 0;
const queueVerseBtn = () => {
  if (!verseBtnFrame) verseBtnFrame = requestAnimationFrame(() => { verseBtnFrame = 0; updateVerseBtn(); });
};
window.addEventListener('scroll', queueVerseBtn, { passive: true });
window.addEventListener('resize', queueVerseBtn);

/**
 * 검색 결과에서 왔으면 그 절로 스크롤하고 잠깐 칠한다(flash). 최근목록에서 왔으면 읽던 절을 맨 위에.
 * 아니면 맨 위로
 */
function showPendingVerse() {
  const p = pendingVerse;
  pendingVerse = null;
  const li = p && p.book === pos.book && p.chapter === pos.chapter ? $('v' + p.verse) : null;
  if (!li) {
    window.scrollTo(0, 0);
    return;
  }
  if (!p.flash) {
    if (p.verse > 1) scrollToTop(li);
    else window.scrollTo(0, 0);
    return;
  }
  // 책갈피는 저장할 때 맨 위 절이었으므로 맨 위로(읽던 자리 그대로). 검색 결과 등은 눈에 띄게 가운데로
  if (p.top) scrollToTop(li);
  else li.scrollIntoView({ block: 'center' });
  li.classList.remove('flash');
  void li.offsetWidth; // 같은 절을 또 눌러도 다시 칠해지게
  li.classList.add('flash');
}

/**
 * 역본별 글자색(ver_setting.text_color, 앱 VerseAdapter의 gVerTextColor). 지정한 역본만 절(대조 보기는 그 칸)에 색을 준다.
 * 칸에 주므로 형광펜의 글자색(.text의 클래스)이 그 위에서 이긴다
 */
function colorVerses(root = $verses, codes = shown.codes) {
  // 지금 배경과 대비가 3:1 미만인 색은 기본 글자색으로(sync-format 4a). 배경은 body(--page-bg)에서 읽는다
  // root·codes: 옆 장 미리 보기(장 넘김 애니메이션)도 같은 색으로 칠하려고 받는다
  const bg = cssColorToHex(getComputedStyle(document.body).backgroundColor);
  const colors = (codes || []).map((c) => readableColor(verOrderOf(verOrder, c)?.color, bg) || '');
  // 역본별 글자 모양(굵게·기울임·크기, 함께 읽을 성경 창의 색 점에서 정함, 앱 VerStyle 2026-12-19). 본문 글에만(절 번호는 그대로)
  const styles = (codes || []).map((c) => ({ ...verStyleOf(prefs.verStyle, c), css: verFontCss(c) }));
  const put = (node, st) => {
    if (!node) return;
    node.style.fontWeight = st.bold ? 'bold' : '';
    node.style.fontStyle = st.italic ? 'italic' : '';
    node.style.fontSize = st.size === 100 ? '' : st.size + '%';
    node.style.fontFamily = st.css; // 역본별 글꼴(앱 VerFont 2026-12-27), 앱 글꼴 '모든 역본까지'면 읽을 성경 글꼴
  };
  if (colors.length === 1) {
    for (const li of root.children) {
      li.style.color = colors[0];
      put(li.querySelector(':scope > .text'), styles[0]);
    }
    return;
  }
  for (const li of root.children) {
    li.querySelectorAll('.cell').forEach((cell, n) => {
      const i = verIndex(cell, n);
      cell.style.color = colors[i] || '';
      put(cell.querySelector('.cbody'), styles[i]);
    });
  }
}

/** 대조 칸이 몇째 역본(shown.codes 번호)인가. 여러 단에 원문분해 칸이 끼면 칸 차례가 역본 차례와 달라 칸에 적어 둔다(data-vi) */
function verIndex(cell, n) {
  const vi = cell?.dataset.vi;
  return vi != null ? Number(vi) : n;
}

/** 역본(또는 원문분해 본문) 언어: 글꼴 고르기 창 맨 앞 글꼴 묶음. 목록 항목에 없으면(원문분해 창의 목록) 찾아본다 */
const verLangOf = (item) => item.lang || (isLla(item.key) ? il.readingTexts().find((t) => t.key === item.key)?.lang
  : versionList.find((v) => v.code === item.key)?.lang) || '';

// ---- 앱 글꼴(js/appFont.js, 2027-01-01 JC, 앱 AppFont) ----
/** 읽을 성경에 정한 글꼴 저장 값('' = 없음) */
const mainFontId = () => verStyleOf(prefs.verStyle, prefs.versions[0]?.code || '').font || '';
/** 역본(주석·원문분해 본문 포함) 글에 쓸 CSS font-family('' = 기본): 앱 글꼴 '모든 역본까지'면 읽을 성경 글꼴 */
function verFontCss(key) {
  return fontCss(verFontId(prefs.appFont, verStyleOf(prefs.verStyle, key).font, mainFontId()));
}
/** 고르기 창(읽을 성경·함께 읽을 성경) 역본 이름의 모양: 본문에 보이는 색·글꼴·굵게·기울임(앱 PickList.row, 2027-01-01 JC) */
function nameLook(key) {
  const st = verStyleOf(prefs.verStyle, key);
  return {
    color: readableColor(verOrderOf(verOrder, key)?.color, cssColorToHex(getComputedStyle(document.body).backgroundColor)) || '',
    font: verFontCss(key),
    bold: !!st.bold,
    italic: !!st.italic,
  };
}
/** 화면 글씨의 글꼴(--ui-font). 읽을 성경·그 글꼴·설정이 바뀌면 다시 부른다(applyView) */
function applyAppFont() {
  const css = fontCss(uiFontId(prefs.appFont, mainFontId()));
  if (css) document.documentElement.style.setProperty('--ui-font', css);
  else document.documentElement.style.removeProperty('--ui-font');
}

/** 메모책 글꼴(앱 VerFont.memoKey, 2026-12-27 JC): 기기 설정 prefs.memoFonts {메모책 uid: 저장 값}. CSS font-family('' = 기본) */
const memoFontCss = (uid) => fontCss(prefs.memoFonts?.[uid || DEFAULT_MEMO_BOOK] || '');

/** 색 점의 색(정한 색 그대로, 정하지 않았으면 빈 글 = 본문 글자색) */
const verDotColor = (key) => verOrderOf(verOrder, key)?.color || '';

/**
 * 함께 읽을 성경 창의 색 점(앱 ColorPickerDialog, 2026-12-19 JC: 앱처럼 처음부터 다). 색은 ver_setting(동기화),
 * 글자 모양·짧은 이름은 이 기기에만(prefs.verStyle, 앱도 동기화하지 않음). 바꿨으면 true
 */
async function pickVerColor(item) {
  const key = item.key;
  const cs = getComputedStyle(document.body);
  const fg = cssColorToHex(cs.color), bg = cssColorToHex(cs.backgroundColor);
  const current = verDotColor(key) || null;
  const res = await openColorPicker({
    S, sample: item.name, current, style: verStyleOf(prefs.verStyle, key), boxed: !!item.comment || isLla(key),
    fg, bg, basePx: parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--verse-size')) || 18,
    lang: verLangOf(item) || lang, uiLang: lang, // 글꼴 고르기 창 맨 앞: 역본 언어(모르면 화면 언어)
  });
  if (!res) return false;
  // 초기화면 색도 지운다(null). 정한 색이 없던 역본은 확인만 눌러도 본문 글자색이 박히지 않게 색을 그대로 둔다
  // (앱은 이때 본문 글자색을 정한 색으로 저장하는데, 그러면 어두운 화면에서 안 보일 수 있다)
  const color = res.color == null ? null : !current && res.color === fg ? undefined : res.color;
  prefs.verStyle = withVerStyle(prefs.verStyle, key, res.style);
  savePrefs();
  if (color !== undefined) {
    const full = await fullVersionOrder();
    if (item.comment && !full.includes(key)) full.push(key); // 주석 색도 같은 표에(차례는 주석 설정이 정하므로 끝에)
    try {
      await saveVerOrder(full, new Map([[key, color == null ? null : hexToAndroid(color)]]));
      await loadVerOrder();
    } catch (e) {
      console.warn('ver_setting save', e);
      showToast(e.message || String(e));
    }
  }
  return true;
}

/**
 * 절 번호 칸 폭을 이 장에서 가장 긴 번호의 글자 수(--num-n)에 맞춘다(css #verses li).
 * 예전에는 세 자리(시 119:176)가 들어가는 1.6em 고정이라 한두 자리 장에서 폰 왼쪽 여백이 너무 넓었다.
 * 한 장 안에서는 같은 폭이라 절마다 본문 시작 위치는 그대로 같다
 */
function fitNumColumn(root = $verses) {
  let n = 1;
  for (const el of root.querySelectorAll('.num')) n = Math.max(n, el.textContent.length);
  root.style.setProperty('--num-n', n);
}

function verseNum(verse) {
  const num = document.createElement('span');
  num.className = 'num';
  num.textContent = displayVerse(shownVersemap, pos.book, pos.chapter, verse); // 줄(li id)은 KJV 절 그대로
  return num;
}

/** ruby: 그 절의 읽기 줄(rubyText.parseLfy, 없으면 null) */
function verseText(text, missing, ruby) {
  const body = document.createElement('span');
  body.className = missing ? 'text missing' : 'text'; // .text: 형광펜을 칠할 곳(paintHighlights)
  fillRuby(body, text, missing ? null : ruby); // 본문은 글자로만 넣는다(HTML로 해석하지 않음)
  return body;
}

/** table: 그 역본 장의 읽기 표(chapterRows가 붙인 rows.ruby) */
function verseItem(r, table) {
  const li = document.createElement('li');
  li.id = 'v' + r.verse;
  li.append(verseNum(r.verse), ' ', verseText(r.text, r.missing, table?.get(r.verse)));
  return li;
}

/** 한 역본의 장이 오른쪽부터 읽는 글인가(앞 몇 절의 글자로. verseLayout.isRtlText) */
function rtlRows(rows) {
  return isRtlText((rows || []).slice(0, 5).map((r) => r.text || ''));
}

/**
 * 대조 보기 한 절. 앱처럼 역본마다 이름을 붙인다.
 * 2단이면 역본을 둘씩 나란히(앱의 VerseAdapterTwoParallel), 1단이면 위아래로. 배치는 CSS가 한다.
 * rtls[i]: 그 역본이 오른쪽부터 읽는 글인가(칸에 .rtl)
 */
/**
 * 여러 단의 칸 차례: 성경 칸(번호 i)과 상자 칸(원문분해·주석). 읽을 성경은 맨 앞, 나머지 성경과 원문분해는 역본 순서(ver_setting)로
 * 섞고(함께 읽을 성경 창 drawPickList와 같다), 주석은 설정 > 주석 차례로 맨 뒤(앱 통합 보기의 보이는 차례)
 */
function boxColumnOrder(vers, boxCols) {
  const rest = [...vers.slice(1).map((v, i) => ({ key: v.code, bible: i + 1 })),
    ...boxCols.filter((c) => !c.cmt).map((c) => ({ key: c.key, box: c }))];
  return [{ bible: 0 }, ...orderVersions(rest.map((x) => x.key), verOrder).map((k) => rest.find((x) => x.key === k)),
    ...boxCols.filter((c) => c.cmt).map((c) => ({ box: c }))];
}

/**
 * 본문 화면 대조 보기의 성경 이름 표(앱 통합 보기 ParallelNames, JC 2026-12-19). 함께 읽을 성경(읽을 성경 말고)이 이 장에
 * 글이 하나라도 있을 때만, 그때는 읽을 성경 칸에도. 1단·여러 단 모두 설정대로 글 앞 또는 절 위 한 줄(JC 2026-12-21: 전에는
 * 여러 단이면 늘 절 위 한 줄이었다. 칸 첫 절에만 이름을 두던 때의 규칙이라 '모든 절에'에서는 줄만 늘었다). 주석 상자 이름은 따로(cmt.readingBoxes)
 */
function nameTags(vers, rows) {
  const p = namesPref(prefs.parNamesWhen, prefs.parNamesWhere);
  const firstOf = vers.map((v, i) => rows.find((r) => !r.cells[i]?.missing && r.cells[i]?.text)?.verse);
  const plainCount = firstOf.slice(1).filter((v) => v != null).length;
  if (!namesOn(p.when) || !namesEnough(plainCount)) return null;
  const own = p.where === WHERE_LINE;
  return {
    own,
    // 여러 단도 '언제'는 이름 그대로(앱은 여러 단의 '모든 절에'를 칸 첫 절 한 번으로 했는데 JC가 이름대로 하자고 함, 2026-12-20)
    show: (i, verse) => showNameTag(p.when, firstOf[i] === verse, plainCount),
    label: (i) => tagLabel(vers[i].name, verStyleOf(prefs.verStyle, vers[i].code).shortName, !own),
  };
}

/** 이름 표(원문분해보기와 같은 모양 .il-namebox). 색은 칸의 역본 색을 따른다(테두리 currentColor) */
function nameTagEl(text, own) {
  const box = document.createElement('span');
  box.className = own ? 'il-namebox own' : 'il-namebox';
  const tag = document.createElement('span');
  tag.className = 'il-name';
  tag.textContent = text;
  box.append(tag);
  if (own) box.append(document.createElement('br'));
  return box;
}

/** '화면마다 한 번': 이름 둘 절을 화면 높이로 정한다(원문분해보기 markScreenNames와 같다). 창·글자 크기가 바뀌면 다시 */
function markNameRows(root = $verses) {
  if (il.on || !root.classList.contains('names-screen')) return;
  const lis = [...root.children];
  for (const li of lis) li.classList.remove('named');
  const area = viewArea();
  screenMarks(lis.length, (i, named) => {
    if (named) lis[i].classList.add('named');
    const r = lis[i].getBoundingClientRect();
    return { top: r.top, bottom: r.bottom };
  }, area.bottom - area.top);
}
let nameRowsTimer = 0;
const queueNameRows = () => {
  clearTimeout(nameRowsTimer);
  nameRowsTimer = setTimeout(markNameRows, 200);
};
window.addEventListener('resize', queueNameRows);

// 상자(주석·원문분해) 위에서 휠을 굴리다 상자 끝에 닿으면 남은 휠을 바로 본문 스크롤로(JC 2026-12-19). 브라우저는 한 번 굴리기를
// 처음 상자에 묶어 두어서, 끝에 닿아도 휠을 잠깐 멈췄다 다시 굴려야 본문이 움직였다. 터치는 브라우저 규칙 그대로
$verses.addEventListener('wheel', (e) => {
  if (e.ctrlKey || !e.deltaY) return; // ctrl+휠은 확대
  const box = e.target.closest('.cmt-box-text, .il-wbox');
  if (!box || box.scrollHeight <= box.clientHeight) return;
  const atEnd = e.deltaY > 0
    ? box.scrollTop + box.clientHeight >= box.scrollHeight - 1
    : box.scrollTop <= 0;
  if (!atEnd) return;
  e.preventDefault();
  const unit = e.deltaMode === 1 ? 16 : e.deltaMode === 2 ? innerHeight : 1;
  window.scrollBy(0, e.deltaY * unit);
}, { passive: false });

/** tables[i]: i번 역본 장의 읽기 표(없으면 null) */
function compareItem(r, names, langs, rtls, colOrder, tags, tables) {
  const li = document.createElement('li');
  li.id = 'v' + r.verse;
  const cells = document.createElement('div');
  cells.className = 'cells';
  if (colOrder) {
    // 여러 단에 원문분해·주석 칸이 있을 때: 칸 차례대로. 상자 칸은 .cell이 아니라 .xcell(색·형광펜·복사는 성경 칸만 센다)
    for (const c of colOrder) {
      if (c.box) {
        const x = document.createElement('div');
        x.className = 'xcell';
        x.dataset.key = c.box.key;
        x.append(...(c.box.boxes.get(r.verse) || []));
        cells.append(x);
      } else {
        cells.append(compareCell(r, r.cells[c.bible], c.bible, names, langs, rtls, tags, tables));
      }
    }
    li.append(cells);
    return li;
  }
  // 절 번호는 역본 칸마다 붙인다(사용자 요청). 여러 단에서 오른쪽·아래 칸도 몇 절인지 바로 보이게.
  // 칸 안에서 번호와 본문을 나눠(단일 보기와 같게) 본문이 여러 줄이어도 번호 밑으로 들어가지 않는다
  r.cells.forEach((c, i) => cells.append(compareCell(r, c, i, names, langs, rtls, tags, tables)));
  li.append(cells);
  return li;
}

function compareCell(r, c, i, names, langs, rtls, tags, tables) {
  const cell = document.createElement('div');
  cell.className = 'cell';
  cell.dataset.vi = i;
  if (langs[i]) cell.lang = langs[i];
  if (rtls[i]) cell.classList.add('rtl'); // 칸마다(히브리어와 한글을 나란히 둘 때 칸마다 다르게)
  const body = document.createElement('span');
  body.className = 'cbody'; // 절 정렬을 받을 칸(격자 칸이라 블록. 안의 .text는 줄 안 글이라 정렬이 안 먹는다)
  if (tags && !c.missing && c.text && tags.show(i, r.verse)) body.append(nameTagEl(tags.label(i), tags.own));
  body.append(' ', verseText(c.text, c.missing, tables?.[i]?.get(r.verse)));
  cell.append(verseNum(r.verse), ' ', body);
  return cell;
}

// ---- 절 고르기 ----
// 앱처럼 절을 누르면 고름 표시가 되고 다시 누르면 풀린다(여러 절). 앱은 절을 꾹 눌러 메뉴를 띄우지만
// 웹은 꾹 누르기가 글자 고르기·브라우저 메뉴와 겹쳐서, 하나라도 고르면 책·장 바 옆에 동작 바(#selBar)를 보인다.
// 형광펜·메모도 이 바에 붙일 예정
const $selBar = $('selBar');
$('selCopy').textContent = S.copy;
$('selShare').textContent = S.share;
label($('selCopy'), S.copyVerses);
label($('selShare'), S.shareVerses);
label($('selClear'), S.clearSelection);
$('selShare').hidden = typeof navigator.share !== 'function'; // PC 파이어폭스 등은 공유가 없다

$verses.addEventListener('click', (e) => {
  // 끌어서 글자를 고른 뒤 손을 뗀 것이면 절 고르기가 아니다
  if (!window.getSelection()?.isCollapsed) return;
  const rb = e.target.closest('.rm-box');
  if (rb) { // 여러 절 메모 상자: 절을 고르지 않고 상자 일만
    onRangeBoxClick(e, rb);
    return;
  }
  if (il.on) { // 원문분해: 단어 → 사전, 절 번호·메모 → 메모
    il.onClick(e);
    return;
  }
  const li = e.target.closest('#verses > li');
  if (!li) return;
  const verse = Number(li.id.slice(1));
  if (e.target.closest('.memo-mark')) { // 숨긴 메모의 연필: 고르지 않고 입력판(여러 절 메모가 걸쳐 있으면 고르는 창)
    openMemoOrChoose(verse);
    return;
  }
  if (memoMode) {
    // 메모 모드: 여럿을 고르지 않고 누른 절 하나만 고른 채로 그 절의 입력판을 연다.
    // 고르면 동작 바(형광펜·복사·공유)가 그대로 뜬다
    clearSelection();
    selected.add(verse);
    li.classList.add('selected');
    updateSelBar();
    openMemo(verse);
    return;
  }
  if (selected.has(verse)) selected.delete(verse);
  else selected.add(verse);
  li.classList.toggle('selected', selected.has(verse));
  updateSelBar();
});

function updateSelBar() {
  const n = selected.size;
  $selBar.hidden = !n;
  showTtsBtn(); // 절을 고르면 ▶는 '고른 절부터 듣기'

  if (!n) return;
  const can = highlightActions(targetsOf(shown.rows, selected, shown.codes), marks);
  $('selHl').hidden = !can.add;
  $('selHlOff').hidden = !can.remove;
  $('selMemo').hidden = n !== 1; // 메모는 한 절에 하나라 한 절만 골랐을 때
  $('selRange').hidden = n < 2; // 여러 절 메모는 둘 이상
  $('selGather').hidden = selectedMemoVerses().length < 2; // 메모 모으기는 고른 절에 한 절 메모가 둘 이상일 때
  $('selIl').hidden = n !== 1 || !il.hasTexts(); // 원문분해 팝업도 한 절, 받아 둔 원문이 있을 때만
  $('selCmt').hidden = n !== 1 || !cmt.available(); // 주석도 한 절, 켠 주석이 있을 때만(앱 절 메뉴 '주석 보기')
  // 절 수 글("2절 선택")은 줄이지 않는다. 예전에는 안 들어가면 숫자만 남겼는데(스페인어 "1 versículo"가 "1.."로 잘려서),
  // 폰에서 늘 숫자만 보여 JC가 글을 다 보이게 하자고 함(2026-12-19). 이제 절 수 글이나 단추가 한 줄에 안 들어가면 두 줄로 놓는다
  const $count = $('selCount');
  const full = S.selCount(n);
  $count.textContent = full;
  $count.title = full;
  $count.setAttribute('aria-label', full);
  $selBar.classList.remove('wrap');
  // 단추마다 잘렸는지 보던 때(scrollWidth > clientWidth + 1)는 '원문분해'로 줄인 뒤 넘침이 몇 px뿐이라 단추 여럿이
  // 1px 밑으로 나눠 줄어 못 알아채고 모두 "…"로 보였다(2026-12-19). 절 수 글과 단추를 줄이지 않은 채(.measure)
  // 마지막 단추(✕)의 오른쪽 끝이 바 안쪽을 넘는지 소수점까지 잰다
  $selBar.classList.add('measure');
  const inner = $selBar.getBoundingClientRect().right - parseFloat(getComputedStyle($selBar).paddingRight);
  const cut = $('selClear').getBoundingClientRect().right > inner + 0.01;
  $selBar.classList.remove('measure');
  $selBar.classList.toggle('wrap', cut);
}

function clearSelection() {
  selected.clear();
  for (const li of $verses.querySelectorAll('li.selected')) li.classList.remove('selected');
  updateSelBar();
}

function selectedText() {
  const rows = shown.rows.filter((r) => selected.has(r.verse));
  return formatVerses(NAMES[pos.book], pos.chapter, rows, shown.names);
}

/** 클립보드에 넣는다. navigator.clipboard는 https·localhost에서만 있어서, 없으면 예전 방법(execCommand) */
async function copyText(text) {
  try {
    await navigator.clipboard.writeText(text);
    return;
  } catch { /* 아래 예전 방법으로 */ }
  const ta = document.createElement('textarea');
  ta.value = text;
  ta.setAttribute('readonly', '');
  ta.style.position = 'fixed';
  ta.style.opacity = '0';
  document.body.append(ta);
  ta.select();
  const ok = document.execCommand('copy');
  ta.remove();
  if (!ok) throw new Error('copy failed');
}

$('selCopy').addEventListener('click', async () => {
  const text = selectedText();
  if (!text) return;
  try {
    await copyText(text);
    showToast(S.copied); // 앱은 복사한 뒤에도 고른 채로 둔다
  } catch (e) {
    console.warn(e);
    showToast(S.copyFailed);
  }
});
$('selShare').addEventListener('click', async () => {
  const text = selectedText();
  if (!text) return;
  try {
    await navigator.share({ text });
  } catch (e) {
    if (e.name !== 'AbortError') { // 공유 창을 그냥 닫은 것은 알리지 않는다
      console.warn(e);
      showToast(S.shareFailed);
    }
  }
});
$('selClear').addEventListener('click', clearSelection);

// 장 전체 복사·전송(☰ 메뉴). 대조 보기면 보이는 역본 모두
$('menuCopyChapter').textContent = S.copyChapter;
$('menuSendChapter').textContent = S.sendChapter;
$('menuSendChapter').hidden = typeof navigator.share !== 'function';

const chapterText = () => formatChapter(S.ref(NAMES[pos.book], pos.chapter), shown.rows, shown.names);

async function copyChapter() {
  const text = chapterText();
  if (!text) return;
  try {
    await copyText(text);
    showToast(S.copiedChapter);
  } catch (e) {
    console.warn(e);
    showToast(S.copyFailed);
  }
}
async function sendChapter() {
  const text = chapterText();
  if (!text) return;
  try {
    await navigator.share({ text });
  } catch (e) {
    if (e.name !== 'AbortError') {
      console.warn(e);
      showToast(S.shareFailed);
    }
  }
}

// ---- 본문 오류 신고(☰ 메뉴) ----
// 앱 Util.sendVerseErrorReport. 메일 앱을 mailto로 연다. 웹은 메일 앱이 열렸는지 알 수 없어서(PC에 메일 앱이 없으면
// 아무 일도 안 일어난다) 늘 주소 안내를 알림으로 띄운다
$('menuReportError').textContent = S.reportVerseError;

async function reportVerseError() {
  let web = '?';
  try { // 웹 앱 버전 = 서비스 워커 캐시 이름(lifove-app-<VERSION>). 새 버전이 기다리는 중이면 둘
    web = (await caches.keys()).filter((k) => k.startsWith('lifove-app-')).map((k) => k.slice(11)).join(', ') || '?';
  } catch { /* Cache Storage가 없는 주소 */ }
  const vers = prefs.versions.map((v) => v.code + (v.local ? ' (local)' : '')).join(', ');
  const mail = verseErrorMail({
    subject: S.verseErrorSubject,
    ref: S.ref(NAMES[pos.book], pos.chapter),
    guide: S.verseErrorGuide,
    verses: selected.size ? selectedText() : '',
    info: [['Browser', navigator.userAgent], ['Lifove Bible Web version', web], ['Language', lang], ['Bibles', vers]],
  });
  const a = document.createElement('a');
  a.href = mail.url;
  a.click();
  showToast(S.reportMailHint);
}

// ---- 형광펜 ----
// 앱 my_underline. 역본마다 따로 칠한다. 대조 보기에서 칠하면 보이는 역본 모두에(앱은 2단의 두 역본에) 칠한다.
// 칠한 절의 본문(.text)에 .hl을 붙이고, 모양·색은 본문화면설정의 형광펜 묶음(applyView가 뿌리에 클래스)을 CSS가 입힌다
$('selHl').textContent = S.highlight;
$('selHlOff').textContent = S.highlightOff;
label($('selHl'), S.highlightVerses);
label($('selHlOff'), S.removeHighlight);

/** 지금 장의 형광펜을 읽어 칠한다. IndexedDB를 못 쓰면(개인 정보 보호 모드 등) 칠하지 않고 넘어간다 */
async function loadHighlights() {
  const seq = ++marksSeq;
  const at = { book: pos.book, chapter: pos.chapter };
  let map = new Map();
  try {
    map = highlightMap(await highlightsOfChapter(at.book, at.chapter));
  } catch (e) {
    console.warn('highlights unavailable', e);
  }
  if (seq !== marksSeq || at.book !== pos.book || at.chapter !== pos.chapter) return;
  marks = map;
  paintHighlights();
  updateSelBar();
}

/** 절마다 역본 칸(.text, 역본 순서)에 칠한 표시를 맞춘다 */
function paintHighlights() {
  for (const li of $verses.children) {
    const verse = Number(li.id.slice(1));
    li.querySelectorAll('.text').forEach((el, n) => {
      const i = verIndex(el.closest('.cell'), n);
      el.classList.toggle('hl', !el.classList.contains('missing') && !!marks.get(shown.codes[i])?.has(verse));
    });
  }
}

async function changeHighlights(on) {
  const targets = targetsOf(shown.rows, selected, shown.codes);
  if (!targets.length) return;
  try {
    await setHighlights(pos.book, pos.chapter, targets, on);
  } catch (e) {
    console.warn(e);
    showToast(S.highlightFailed);
    return;
  }
  // 칠한 뒤 고름을 푼다. 고름 표시에 가려 칠한 색이 잘 보이지 않아서
  clearSelection();
  loadHighlights();
}
$('selHl').addEventListener('click', () => changeHighlights(true));
$('selHlOff').addEventListener('click', () => changeHighlights(false));
// 동작 바 높이를 --sel-h로 알린다(아래쪽 이동 버튼·알림이 가리지 않게). 숨기면 0
new ResizeObserver(([e]) => {
  document.documentElement.style.setProperty('--sel-h',`${Math.ceil(e.borderBoxSize?.[0]?.blockSize ?? e.target.offsetHeight)}px`);
}).observe($selBar);

// ---- 메모 ----
// 앱 my_memo. 지금 메모책의 메모만 보인다. 절 아래에 메모 글을 작게 보인다(앱 directmemo_preferences, 기본 켬).
// 숨기면 본문 앞에 메모색 연필만(앱 7.8.5, 예전엔 ★. 설정으로 끌 수 있다), 연필을 누르면 입력판. 쓰기는 화면 아래에 붙는 입력판(앱 MemoPanel).
// 입력 방식(저장하면 다음 절로 등)은 메모책마다(앱 MemoInput, 메모책 설정). 입력판 제목 줄 아이콘으로 둘을 바로 바꾼다
const $memoPanel = $('memoPanel'), $memoText = memoEditor($('memoText')), $memoAsk = $('memoAsk');
// 굵게·기울임 단추(2026-12-29 JC, 앱과 같이 입력 방식 아이콘 앞에)
$('memoOpt0').before(...styleButtons($memoText, [S.memoStyleBold, S.memoStyleItalic]));
let memos = new Map(); // 지금 장의 메모: 절 번호 → 글(memo.memoMap)
let rangeMemos = []; // 지금 장에 걸친 여러 절 메모(rangeMemo.rangesInChapter, 메모책과 상관없이 모두)
let rangeLinks = new Map(); // 여러 절 메모 uid → 연동한 절 메모 [{chapter, verse, text}]
let rangeLinksEditable = new Set(); // 연동한 절 메모를 여기서 고칠 수 있는 것(연동할 메모책이 지금 메모책)
let memosSeq = 0; // 늦게 끝난 옛 장의 메모 읽기를 버리려고
// 입력판이 가리키는 절 {book, chapter, verse, original(읽어 온 글), exists, ver}. 닫혀 있으면 null.
// 열어 둔 채 다른 장으로 가도 그 절을 그대로 가리킨다(제목에 위치가 보인다. 앱도 저장은 처음 절에 한다)
let memoAt = null;
let memoAskNext = null; // 저장을 묻는 동안 미뤄 둔 일
let memoPinUntil = 0; // 이때까지는 입력판·키보드 높이가 바뀌면 절을 다시 맞춘다(앱 MemoPanel.pin)
let memoAskOnCancel = null; // 저장을 묻다가 취소했을 때 할 일(메모책 바꾸기를 되돌리기)
// 메모책(앱 memo_book). 고른 메모책은 기기마다 다르므로 앱처럼 DB가 아니라 화면 설정(prefs.memoBook)에 둔다
// (DB에 두면 동기화 때 다른 기기의 선택을 덮어쓴다. 앱 MemoBookList.PREF_CURRENT)
let memoBooks = [defaultMemoBookRow()]; // 지운 것 뺀 메모책, 목록 순서(memoBook.memoBookList)
let memoBook = DEFAULT_MEMO_BOOK; // 지금 메모책 uid
let memoBooksReady = null; // 메모책 목록 읽기(처음 한 번은 loadMemos가 기다린다)
let memoWaiters = []; // 어느 장의 메모를 다 읽으면 부를 것들(waitMemos)
$('selMemo').textContent = S.memo;
label($('selMemo'), S.memoVerse);
$('memoSave').textContent = S.save;
$('memoClose').textContent = S.close;
$('memoDel').textContent = S.del;
$('memoAskText').textContent = S.memoSaveChanges;
$('memoAskSave').textContent = S.save;
$('memoAskDiscard').textContent = S.memoDiscard;
$('memoAskCancel').textContent = S.cancel;

// 메모 모드(앱 7.7.2 Util.gMemoMode): 켜면 메모를 늘 보이고 절을 누르면 바로 그 절의 입력판이 열린다.
// 설정에 저장하지 않는다(새로고침하면 꺼짐): 메모창이 뜨는 걸 잊은 채 읽는 일을 막으려고. 앱은 뒤로 가기로 본문을 나갈 때 꺼진다
let memoMode = prefs.memoMode === true; // 설정으로 남겨 새로 열어도 유지한다
const memoShown = () => memoMode || prefs.memoShown !== false;

/** 메모책 목록을 다시 읽고 지금 메모책을 맞춘다. 고른 메모책이 없어졌으면 기본으로(앱 MemoBookList.current) */
function refreshMemoBooks() {
  memoBooksReady = (async () => {
    let rows = [];
    try {
      rows = await allMemoBooks();
    } catch (e) {
      console.warn('memo books unavailable', e);
    }
    // 기본 메모책 행은 DB를 만들 때 넣지만, 혹시 없어도(앱 백업으로 바꾸기 등) 늘 보이게
    if (!rows.some((r) => r.uid === DEFAULT_MEMO_BOOK && !r.deleted)) rows = [defaultMemoBookRow(), ...rows];
    memoBooks = memoBookList(rows);
    memoBook = currentMemoBook(prefs.memoBook, memoBooks);
    if (prefs.memoBook && prefs.memoBook !== memoBook) {
      delete prefs.memoBook;
      savePrefs();
    }
  })();
  return memoBooksReady;
}

/** 메모책 uid → 보일 이름(이름이 없으면 번역된 기본 이름. 앱 MemoBookList.displayName) */
const memoBookTitle = (uid) => memoBookName(memoBooks.find((b) => b.uid === uid), S.memoBookDefault);

/** 지금 메모책을 바꿔 남긴다(앱 MemoBookList.setCurrent) */
function setMemoBook(uid) {
  memoBook = uid;
  if (uid === DEFAULT_MEMO_BOOK) delete prefs.memoBook;
  else prefs.memoBook = uid;
  savePrefs();
}

/** 메모가 가리키는 책(0부터)·장. 원문분해보기에서는 원문 장(KJV 장과 다른 곳은 메모를 쓸 수 없다) */
const mpos = () => (il.on ? il.memoPos() : pos);

/** 지금 장의 메모를 읽어 보인다. IndexedDB를 못 쓰면 보이지 않고 넘어간다 */
async function loadMemos() {
  const seq = ++memosSeq;
  const at = { book: mpos().book, chapter: mpos().chapter };
  let map = new Map();
  let ranges = { list: [], links: new Map(), editable: new Set() };
  try {
    await (memoBooksReady || refreshMemoBooks());
    const rows = await memosOfChapter(at.book, at.chapter);
    map = memoMap(rows, memoBook);
    ranges = await loadRangeMemos(at, rows);
  } catch (e) {
    console.warn('memos unavailable', e);
  }
  if (seq !== memosSeq || at.book !== mpos().book || at.chapter !== mpos().chapter) return;
  memos = map;
  rangeMemos = ranges.list;
  rangeLinks = ranges.links;
  rangeLinksEditable = ranges.editable;
  paintMemos();
  memoWaiters = memoWaiters.filter((w) => {
    if (w.book !== at.book || w.chapter !== at.chapter) return true;
    w.resolve(true);
    return false;
  });
}

/** 그 장을 그리고 메모까지 읽으면 true. 못 그리면(파일 오류 등) 몇 초 뒤 false */
function waitMemos(book, chapter) {
  return new Promise((resolve) => {
    const w = { book, chapter, resolve };
    memoWaiters.push(w);
    setTimeout(() => {
      memoWaiters = memoWaiters.filter((x) => x !== w);
      resolve(false);
    }, 8000);
  });
}

/**
 * 절마다 메모를 맞춘다. 보이기면 절 끝에 메모 글(.memo), 숨기기면 본문 앞에 연필(.memo-mark, 설정 memoMarkHidden이 꺼지면 없음).
 * 대조 보기는 앱처럼 한 절에 한 번(첫 역본 칸에 연필, 메모 글은 절 맨 아래)
 */
function paintMemos() {
  const shownMode = memoShown();
  const chapter = mpos().chapter;
  for (const li of $verses.children) {
    li.querySelector(':scope > .memo')?.remove();
    li.querySelectorAll(':scope > .rm-box').forEach((x) => x.remove());
    li.querySelector('.memo-mark')?.remove();
    // 원문분해 줄은 원문 절 번호가 id이고 메모가 붙는 KJV 절 번호는 data-mv에 있다(없으면 ''→0)
    const verse = li.dataset.mv !== undefined ? Number(li.dataset.mv) : Number(li.id.slice(1));
    const text = memos.get(verse);
    // 여러 절 메모는 첫 절에 붙는다(한 절 메모 뒤, 날짜가 최근인 것이 위. 앱 bindRanges)
    const ranges = verse > 0 ? rangesStartingAt(rangeMemos, chapter, verse) : [];
    if (text == null && !ranges.length) continue;
    if (shownMode) {
      if (text != null) {
        const m = document.createElement('div');
        m.className = li.querySelector(':scope > .il-flow[dir="rtl"]') ? 'memo memo-rtl' : 'memo'; // 히브리어 원문 줄이면 오른쪽 정렬
        memoInto(m, text, [], memoRefs()); // 꾸밈(굵게 등)과 성경 참조 링크를 입혀서. 사용자 글은 글자 노드로만
        m.style.fontFamily = memoFontCss(memoBook);
        li.append(m);
      }
      li.append(...ranges.map(rangeBox));
    } else if (!il.on && prefs.memoMarkHidden !== false) { // 원문분해 줄은 단어 열이 길어 연필 한 줄도 자리를 차지하므로 숨기면 연필도 없다(앱과 같다)
      const mark = document.createElement('button');
      mark.type = 'button';
      mark.className = 'memo-mark';
      mark.append(pencilIcon());
      label(mark, S.memoOpen(S.verseRef(NAMES[pos.book], pos.chapter, verse)));
      // 단일 보기의 li는 번호·본문 두 칸 격자라 칸을 늘리지 않게 본문(.text) 안 맨 앞에 넣는다
      li.querySelector('.text')?.prepend(mark, ' ');
    }
  }
}

/** 숨긴 메모 표시 연필. 앱 drawable/ic_memo_mark(머티리얼 아이콘 edit, Apache License 2.0)의 경로 그대로 */
function pencilIcon() {
  const NS = 'http://www.w3.org/2000/svg';
  const svg = document.createElementNS(NS, 'svg');
  svg.setAttribute('viewBox', '0 0 24 24');
  svg.setAttribute('aria-hidden', 'true');
  const path = document.createElementNS(NS, 'path');
  path.setAttribute('d', 'M3,17.25V21h3.75L17.81,9.94l-3.75,-3.75L3,17.25zM20.71,7.04c0.39,-0.39 0.39,-1.02 0,-1.41l-2.34,-2.34c-0.39,-0.39 -1.02,-0.39 -1.41,0l-1.83,1.83 3.75,3.75 1.83,-1.83z');
  svg.append(path);
  return svg;
}

/** 메모 보이기/숨기기(앱 toggleMemoDisplay). 앱처럼 설정으로 남는다 */
function toggleMemos() {
  prefs.memoShown = prefs.memoShown === false; // 설정 값만 뒤집는다(메모 모드가 켜져 있어도 설정은 그대로)
  savePrefs();
  paintMemos();
}

/** 메모 모드 켜기/끄기. 켜면 고른 절을 풀고(절 하나를 눌러 메모를 여는 방식이라) 메모를 보인다. 끄면 설정대로 */
function toggleMemoMode() {
  memoMode = !memoMode;
  prefs.memoMode = memoMode;
  savePrefs();
  if (memoMode) clearSelection();
  paintMemos();
  showToast(memoMode ? S.memoModeOnToast : S.memoModeOffToast);
  applyQuick(); // 퀵 메뉴 메모 단추의 눌린 모양
}

/** 지금 장의 한 절에 대한 입력판을 연다. 키보드가 뜨도록 기다리지 않고 바로(이미 읽어 둔 memos를 쓴다) */
function openMemo(verse) {
  if (memoAt) {
    if (memoAt.book === mpos().book && memoAt.chapter === mpos().chapter && memoAt.verse === verse) {
      $memoText.focus(); // 같은 절이면 그대로 두고 다시 맞추기만
      pinMemo();
      return;
    }
    closeMemoOrAsk(() => openMemo(verse)); // 다른 절: 쓰던 것부터 정리
    return;
  }
  memoAt = memoTarget(verse, memoBook);
  bindMemoPanel();
}

/**
 * 지금 장의 한 절을 가리키는 입력판 상태(이미 읽어 둔 memos를 쓴다). 입력 방식은 메모책에서 읽는다
 * (연속 입력으로 다음 절에 갈 때도 다시 읽는다. 앱 moveTo → load)
 */
function memoTarget(verse, book) {
  const original = memos.get(verse) ?? '';
  return {
    book: mpos().book, chapter: mpos().chapter, verse, original, exists: memos.has(verse), ver: prefs.versions[0]?.code || '',
    memoBook: book, // 열 때의 메모책. 저장·삭제는 여기에
    opts: memoBookOptions(memoBooks.find((b) => b.uid === book)),
  };
}

/** memoAt을 입력판에 보인다(처음 열 때와 연속 입력으로 옮길 때. 앱 bind) */
function bindMemoPanel() {
  const original = memoAt.original;
  showMemoTitle();
  showMemoOptions();
  $memoText.value = original;
  $memoText.style.fontFamily = memoFontCss(memoAt.memoBook);
  $('memoDel').hidden = !memoAt.exists; // 지울 메모가 있을 때만
  $('memoToRange').hidden = memoAt.exists; // 메모가 없는 절만(앱 MemoPanel: 새 메모일 때)
  $memoPanel.hidden = false;
  $memoText.focus();
  $memoText.setSelectionRange(original.length, original.length); // 이어 쓰기 쉽게 커서를 끝으로
  $memoText.scrollTop = $memoText.scrollHeight;
  pinMemo();
}

// 입력 방식 아이콘(앱 ic_memo_*_on/off를 옮긴 것, 24×24). 차례는 MEMO_OPTIONS. 동그라미는 [cx, cy, r(켜짐), r(꺼짐)]
const OPTION_ICONS = [
  { lines: ['M12,4 L12,19', 'M6,13 L12,19 L18,13'] },
  { lines: ['M3.5,17 C4.5,7 15.5,6 19,14.5', 'M14.5,13 L19,15 L21.5,10.5'], dot: [12, 20.2, 1.8, 1.44] },
  { lines: ['M3,12 L16,12', 'M11,7 L16,12 L11,17', 'M20.5,5 L20.5,19'] },
  { lines: ['M19,5 L19,13 L6,13', 'M10,9 L6,13 L10,17'] },
];

/** 입력 방식 아이콘 SVG. 켜짐은 굵은 선(2.6), 꺼짐은 가는 선(1.5)에 조금 흐리게(앱 optionIcon과 같다) */
function memoOptionIcon(i, on) {
  const NS = 'http://www.w3.org/2000/svg';
  const svg = document.createElementNS(NS, 'svg');
  svg.setAttribute('viewBox', '0 0 24 24');
  svg.setAttribute('aria-hidden', 'true');
  svg.classList.add('opt-icon');
  if (!on) svg.classList.add('off');
  for (const d of OPTION_ICONS[i].lines) {
    const path = document.createElementNS(NS, 'path');
    path.setAttribute('d', d);
    path.setAttribute('fill', 'none');
    path.setAttribute('stroke', 'currentColor');
    path.setAttribute('stroke-width', on ? '2.6' : '1.5');
    path.setAttribute('stroke-linecap', 'round');
    path.setAttribute('stroke-linejoin', 'round');
    svg.append(path);
  }
  const dot = OPTION_ICONS[i].dot;
  if (dot) {
    const c = document.createElementNS(NS, 'circle');
    c.setAttribute('cx', dot[0]);
    c.setAttribute('cy', dot[1]);
    c.setAttribute('r', on ? dot[2] : dot[3]);
    c.setAttribute('fill', 'currentColor');
    svg.append(c);
  }
  return svg;
}

// 입력판에서 바로 바꾸는 옵션: 저장하면 다음 절로(0), 엔터를 누르면 저장(3), 장 끝에서 다음 장으로(2).
// 앱 PANEL_OPTIONS는 0·3뿐이지만(제목 줄이 붐벼서) 웹은 사용자 요청으로 2를 더했다. 건너뛰기(1)는 메모책 고치기 창에서만
const PANEL_OPTIONS = [0, 3, 2]; // 화면 차례. 새 2를 맨 끝에 두어 기존 아이콘 자리가 밀리지 않게

/** 입력판의 아이콘 모양과 엔터 방식을 지금 옵션에 맞춘다(앱 bindOptions, applyEnter) */
function showMemoOptions() {
  for (const i of PANEL_OPTIONS) {
    const btn = $('memoOpt' + i);
    const on = memoAt.opts[MEMO_OPTIONS[i][0]];
    btn.replaceChildren(memoOptionIcon(i, on));
    btn.setAttribute('aria-pressed', String(on));
    label(btn, S.memoOptions[i]);
    // 다음 장은 연속 입력이 켜져 있어야 뜻이 있다(고치기 창과 같다. 값은 그대로 남는다)
    if (i === 2) btn.disabled = !memoAt.opts.continuous;
  }
  // 엔터 저장이면 폰 키보드의 엔터 자리에 다음(연속 입력)·완료가 오게. 글 칸은 여러 줄 그대로(긴 글은 줄을 넘겨 보인다)
  if (memoAt.opts.enterSaves) $memoText.enterKeyHint = memoAt.opts.continuous ? 'next' : 'done';
  else $memoText.removeAttribute('enterkeyhint');
}

/** 아이콘을 누르면 그 옵션을 바꿔 메모책에 바로 저장하고 "~: 켜짐/꺼짐"을 알린다(앱 toggleOption) */
async function toggleMemoOption(i) {
  const a = memoAt;
  if (!a) return;
  const key = MEMO_OPTIONS[i][0];
  const on = !a.opts[key];
  a.opts = { ...a.opts, [key]: on };
  showMemoOptions();
  showToast(on ? S.memoOptionOn(S.memoOptions[i]) : S.memoOptionOff(S.memoOptions[i]));
  try {
    // 이 입력판의 메모책에. 그 사이 다른 곳에서 지웠으면 저장되지 않고 이 입력판에만 남는다(앱과 같다)
    await updateMemoBook(a.memoBook, null, { [key]: on });
    await refreshMemoBooks();
  } catch (e) {
    console.warn(e);
    showToast(S.memoBookFailed);
  }
}
for (const i of PANEL_OPTIONS) {
  const btn = $('memoOpt' + i);
  // 눌러도 글 칸의 초점(폰 키보드)이 빠지지 않게
  btn.addEventListener('pointerdown', (e) => e.preventDefault());
  btn.addEventListener('click', () => toggleMemoOption(i));
}

const memoChanged = () => !!memoAt && $memoText.value !== memoAt.original;

/**
 * 입력판 제목. 메모책이 둘 이상이면 "참조 · 메모책 ▾"로 보이고 눌러서 바꾼다. 하나뿐이면 참조만
 * (메모책을 쓰지 않는 사람에게 군더더기가 되지 않게. 앱 MemoPanel.bind)
 */
function showMemoTitle() {
  if (!memoAt) return;
  const ref = S.verseRef(NAMES[memoAt.book], memoAt.chapter, memoAt.verse);
  const many = memoBooks.length > 1;
  const t = $('memoTitle');
  // 메모책이 둘 이상이면 참조에 밑줄만 긋고 누르면 메모책을 고른다(앱 2027-01-01: "참조 · 메모책 ▾"는 자리를 너무 차지).
  // 메모책 이름은 마우스를 올리면(title) 보인다
  t.textContent = ref;
  t.disabled = !many;
  t.classList.toggle('underlined', many);
  t.title = many ? `${memoBookTitle(memoAt.memoBook)} · ${S.memoBookPick}` : '';
}

function closeMemo() {
  memoAt = null;
  $memoPanel.hidden = true;
  $memoText.blur();
}

/** 바뀐 게 없으면 닫고, 있으면 저장 / 저장 안 함 / 취소를 묻는다. 닫히면 next, 취소하면 onCancel */
function closeMemoOrAsk(next, onCancel) {
  if (!memoChanged()) {
    closeMemo();
    next?.();
    return;
  }
  memoAskNext = next || null;
  memoAskOnCancel = onCancel || null;
  $memoAsk.showModal();
  $('memoAskSave').focus();
}

/** 저장한다. 바뀐 게 없으면 쓰지 않고(updated_at을 괜히 바꾸지 않게) 닫는다. 비웠으면 지운다. 실패하면 false */
async function saveMemoPanel() {
  const a = memoAt;
  if (!a) return true;
  const text = $memoText.value;
  if (text !== a.original && (a.exists || !isBlankMemo(text))) {
    try {
      await saveMemo(a.book, a.chapter, a.verse, text, a.ver, a.memoBook);
    } catch (e) {
      console.warn(e);
      showToast(S.memoFailed);
      return false;
    }
  }
  if (memoAt === a) closeMemo();
  if (a.book === mpos().book && a.chapter === mpos().chapter) loadMemos();
  return true;
}

/**
 * [저장] 단추, Ctrl+Enter, 엔터 저장. 연속 입력이 켜진 메모책이면 저장한 뒤 입력판을 닫지 않고 다음 절로 옮긴다
 * (앱 saveAndGoOn). 저장을 묻는 창의 [저장](closeMemoOrAsk)은 넘어가지 않는다: 떠나려는 것이므로
 */
async function saveAndGoOn() {
  const a = memoAt;
  if (!a) return;
  const text = $memoText.value;
  const sameChapter = a.book === mpos().book && a.chapter === mpos().chapter;
  // 바뀐 게 없으면 쓰지 않는다. 연속 입력이면 그냥 다음 절로(필사 중 빈 절을 넘길 때)
  if (text === a.original) {
    if (a.opts.continuous && sameChapter) goToNextVerse(a);
    else closeMemo();
    return;
  }
  // 비운 채 저장(=지우기)이거나 입력판을 연 채 다른 장으로 넘어갔으면 예전처럼 저장하고 닫는다
  if (!a.opts.continuous || isBlankMemo(text) || !sameChapter) {
    await saveMemoPanel();
    return;
  }
  try {
    await saveMemo(a.book, a.chapter, a.verse, text, a.ver, a.memoBook);
  } catch (e) {
    console.warn(e);
    showToast(S.memoFailed);
    return;
  }
  if (memoAt !== a) return;
  // 다시 읽지 않고 본문에 바로 보인다(다음 절을 고를 때 건너뛰기가 이 절을 알게)
  if (a.memoBook === memoBook && a.book === mpos().book && a.chapter === mpos().chapter) {
    memos.set(a.verse, text);
    paintMemos();
  }
  a.original = text;
  goToNextVerse(a);
}

/** 다음에 쓸 절로 옮긴다. 장 끝이면 옵션에 따라 다음 장으로, 아니면 닫고 알린다(앱 goToNext) */
async function goToNextVerse(a) {
  const filled = a.memoBook === memoBook ? memos : null; // 지금 장의 메모(이 메모책)
  const lastVerse = () => (il.on ? il.lastMemoVerse() : $verses.childElementCount); // 원문분해는 KJV 절 수
  let next = nextMemoVerse(a.verse, lastVerse(), filled, a.opts.skipFilled);
  if (next > 0) {
    moveMemoTo(a, next);
    return;
  }
  const to = il.on ? il.nextPos() : nextChapter(pos);
  if (a.opts.nextChapter && to) {
    const loaded = waitMemos(to.book, to.chapter);
    goChapter('next');
    if (await loaded && memoAt === a) {
      next = nextMemoVerse(0, lastVerse(), a.memoBook === memoBook ? memos : null, a.opts.skipFilled);
      if (next > 0) {
        moveMemoTo(a, next);
        return;
      }
    }
  }
  if (memoAt === a) closeMemo();
  showToast(S.memoNoNextVerse);
}

/** 열린 입력판을 그대로 둔 채 지금 장의 다른 절로(닫았다 열면 폰 키보드가 내려갔다 올라와 깜빡인다) */
function moveMemoTo(a, verse) {
  if (memoAt !== a) return;
  memoAt = memoTarget(verse, a.memoBook);
  bindMemoPanel();
}

async function deleteMemoPanel() {
  const a = memoAt;
  if (!a || !confirm(S.memoDeleteConfirm)) return; // 취소하면 입력판으로 돌아간다
  try {
    await deleteMemo(a.book, a.chapter, a.verse, a.memoBook);
  } catch (e) {
    console.warn(e);
    showToast(S.memoFailed);
    return;
  }
  if (memoAt === a) closeMemo();
  if (a.book === mpos().book && a.chapter === mpos().chapter) loadMemos();
}

$('selMemo').addEventListener('click', () => {
  const verse = [...selected][0];
  if (!verse) return;
  clearSelection(); // 고름 표시가 남으면 입력판 위의 절이 가려 보인다
  openMemoOrChoose(verse);
});
$('memoSave').addEventListener('click', saveAndGoOn);
$('memoClose').addEventListener('click', () => closeMemoOrAsk());
$('memoDel').addEventListener('click', deleteMemoPanel);
let memoShiftDown = false; // 엔터 저장에서 Shift+엔터는 줄바꿈으로 두려고(폰 키보드는 keydown이 오지 않아 beforeinput에서 본다)
$memoText.addEventListener('keydown', (e) => {
  memoShiftDown = e.shiftKey;
  if (e.key === 'Escape') {
    e.preventDefault();
    closeMemoOrAsk();
  } else if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) { // PC: Ctrl+Enter로 저장
    e.preventDefault();
    saveAndGoOn();
  } else if (e.key === 'Enter' && !e.shiftKey && !e.isComposing && memoAt?.opts.enterSaves) {
    // 한글 조합 중 엔터(isComposing)는 글자를 끝내는 것이라 저장으로 치지 않는다
    e.preventDefault();
    saveAndGoOn();
  }
});
$memoText.addEventListener('keyup', (e) => { memoShiftDown = e.shiftKey; });
// 폰 키보드는 엔터를 keydown(229)으로 알려 주지 않는 일이 많아서 줄바꿈을 넣으려는 순간에 막는다.
// 여러 줄을 붙여 넣는 것(insertFromPaste)은 그대로 둔다: 앱도 붙여 넣은 줄바꿈은 남는다
$memoText.addEventListener('beforeinput', (e) => {
  if (!memoAt?.opts.enterSaves || memoShiftDown) return;
  if (e.inputType !== 'insertLineBreak' && e.inputType !== 'insertParagraph') return;
  e.preventDefault();
  saveAndGoOn();
});
$memoText.addEventListener('focus', pinMemo);

$('memoAskSave').addEventListener('click', async () => {
  memoAskOnCancel = null;
  $memoAsk.close();
  const next = memoAskNext;
  memoAskNext = null;
  if (await saveMemoPanel()) next?.();
});
$('memoAskDiscard').addEventListener('click', () => {
  memoAskOnCancel = null;
  $memoAsk.close();
  const next = memoAskNext;
  memoAskNext = null;
  closeMemo();
  next?.();
});
$('memoAskCancel').addEventListener('click', () => $memoAsk.close());
// 취소나 Esc: 미뤄 둔 일은 버리고 계속 쓴다
$memoAsk.addEventListener('close', () => {
  memoAskNext = null;
  const cancel = memoAskOnCancel;
  memoAskOnCancel = null;
  cancel?.();
  if (memoAt) $memoText.focus();
});
// 입력판 제목을 눌러 메모책 바꾸기(앱 MemoPanel.switchBook). 쓰던 것을 정리한 뒤 새 메모책으로 같은 절을 다시 연다.
// 다른 장으로 넘어간 뒤면 그 절이 화면에 없으니 닫기만 한다. 저장을 묻다가 취소하면 메모책도 되돌린다
$('memoTitle').addEventListener('click', () => {
  const a = memoAt;
  if (!a) return;
  pickMemoBook(() => {
    const sameChapter = () => a.book === mpos().book && a.chapter === mpos().chapter;
    closeMemoOrAsk(async () => {
      await loadMemos();
      if (!memoAt && sameChapter()) openMemo(a.verse);
    }, () => setMemoBook(a.memoBook));
  });
});
// 쓰던 메모가 있는데 탭을 닫거나 다른 주소로 가면 브라우저가 묻게
window.addEventListener('beforeunload', (e) => {
  if (memoChanged()) e.preventDefault();
});

/**
 * 입력판을 열거나 키보드가 오르내리는 동안 잠깐(1.5초) 높이가 바뀔 때마다 절을 입력판 바로 위에 맞춘다.
 * 그 뒤로는 사용자가 앞뒤 절을 보려고 스크롤한 자리를 건드리지 않는다(앱 MemoPanel.watch와 같은 생각)
 */
function pinMemo() {
  memoPinUntil = performance.now() + 1500;
  requestAnimationFrame(revealMemoVerse);
}

/** 입력판의 절이 지금 장에 있으면 보이는 곳(바·동작 바·입력판을 뺀 곳)에 들어오게. 절이 길면 처음을 맞춘다 */
function revealMemoVerse() {
  if (!memoAt || memoAt.book !== mpos().book || memoAt.chapter !== mpos().chapter) return;
  const li = il.on ? il.rowOfMemo(memoAt.verse) : $('v' + memoAt.verse);
  if (!li) return;
  const area = viewArea();
  const r = li.getBoundingClientRect();
  if (r.bottom > area.bottom) window.scrollBy(0, Math.min(r.bottom - area.bottom + 4, r.top - area.top));
  else if (r.top < area.top) window.scrollBy(0, r.top - area.top);
}

// 입력판 높이를 --memo-h로 알린다(동작 바·이동 버튼·알림을 그 위로, 마지막 절이 가리지 않게). 숨기면 0
new ResizeObserver(([e]) => {
  document.documentElement.style.setProperty('--memo-h', `${Math.ceil(e.borderBoxSize?.[0]?.blockSize ?? e.target.offsetHeight)}px`);
  if (performance.now() < memoPinUntil) requestAnimationFrame(revealMemoVerse);
}).observe($memoPanel);
// 원문분해 사전·팝업 판의 높이도 같은 식으로 --dock-h에(판이 입력판 바로 위에 쌓이므로 동작 바·이동 버튼·알림은 그 위로)
new ResizeObserver(([e]) => {
  document.documentElement.style.setProperty('--dock-h', `${Math.ceil(e.borderBoxSize?.[0]?.blockSize ?? e.target.offsetHeight)}px`);
}).observe($('ilDock'));

// 화면 키보드. 안드로이드 크롬은 viewport의 interactive-widget=resizes-content로 화면이 줄어 따로 할 일이 없다.
// 아이폰 사파리는 화면이 줄지 않고 키보드가 아래를 덮어서, 덮인 높이(--kb)만큼 입력판을 올린다
if (window.visualViewport) {
  const vv = window.visualViewport;
  const fitKeyboard = () => {
    const kb = Math.max(0, Math.round(innerHeight - vv.height - vv.offsetTop));
    document.documentElement.style.setProperty('--kb', `${kb}px`);
    document.documentElement.classList.toggle('kb-open', kb > 80); // 키보드가 떴으면 아래쪽 책·장 바는 키보드에 덮이므로 입력판을 키보드에 붙인다
    if (performance.now() < memoPinUntil) requestAnimationFrame(revealMemoVerse);
  };
  vv.addEventListener('resize', fitKeyboard);
  vv.addEventListener('scroll', fitKeyboard);
}

// ---- 여러 절 메모(앱 range_memo, 2026-12-27, 앱 저장소 docs/multi-verse-memo.md) ----
// 여러 절에 메모 하나. 메모책에 속하지 않아 지금 메모책과 상관없이 늘 보인다(memo_book은 연동할 메모책일 뿐). 첫 절에 접힌 상자로
// 붙고(제목 한 줄, 누르면 펼침, 펼친 것은 이 기기에 기억 prefs.rangeOpen), 메모를 숨기면 상자도 숨는다. 계산은 rangeMemo.js

/** 자동 제목·날짜 글의 꼴(언어마다) */
const rangeFmt = () => ({ date: S.rmDate, dateShort: S.rmDateShort, weekdays: S.rmWeekdays, periods: S.rmPeriods });
/** 화면에 보일 제목(적은 제목, 비었으면 날짜·때·범위) */
const rangeTitle = (r) => rangeShownTitle(r, rangeFmt(), NAMES[r.book_id]);

/**
 * 이 장의 여러 절 메모와 연동한 것의 절 메모(앱 loadRangeMemos). 절 메모는 그 여러 절 메모의 연동할 메모책(지워졌으면
 * 기본 메모책) 것이고, 다른 장에 걸친 범위는 그 장 메모도 읽는다. chapterRows: 이미 읽은 이 장의 메모 행
 */
async function loadRangeMemos(at, chapterRows) {
  const list = rangesInChapter(await rangeMemosOfBook(at.book), at.book, at.chapter);
  const links = new Map(), editable = new Set();
  const aliveBooks = new Set(memoBooks.map((b) => b.uid));
  const byChapter = new Map([[at.chapter, chapterRows]]);
  for (const r of list) {
    if (!r.link_verses) continue;
    if (linkBookOf(r, aliveBooks) === memoBook) editable.add(r.uid); // 연동한 절 메모는 그 메모책을 보고 있을 때만 여기서 고친다
    const rows = [];
    for (let ch = r.chapter_no; ch <= r.chapter_to; ch++) {
      if (!byChapter.has(ch)) byChapter.set(ch, await memosOfChapter(at.book, ch));
      rows.push(...byChapter.get(ch));
    }
    links.set(r.uid, linkedNotes(r, rows, aliveBooks));
  }
  return { list, links, editable };
}

const rangeOpenSet = () => new Set(Array.isArray(prefs.rangeOpen) ? prefs.rangeOpen : []);

/** 상자 접고 펴기. 기기 설정에만 두고 동기화하지 않는다(JC 2026-12-27: 기기마다 화면이 달라서) */
function toggleRangeOpen(uid) {
  const set = rangeOpenSet();
  if (!set.delete(uid)) set.add(uid);
  prefs.rangeOpen = [...set];
  savePrefs();
  paintMemos();
}

/** 여러 절 메모 그림(앱 ic_memo_range: 여러 줄을 묶는 꺾쇠 + 작은 연필). 글자색으로 칠한다 */
function rangeIcon() {
  const NS = 'http://www.w3.org/2000/svg';
  const svg = document.createElementNS(NS, 'svg');
  svg.setAttribute('viewBox', '0 0 24 24');
  svg.setAttribute('aria-hidden', 'true');
  svg.classList.add('rm-icon');
  for (const d of ['M3 4h4.5v2H5v12h2.5v2H3z', 'M9.5 5h11.5v2H9.5zM9.5 10h11.5v2H9.5zM9.5 15h4.5v2H9.5z']) {
    const p = document.createElementNS(NS, 'path');
    p.setAttribute('d', d);
    svg.append(p);
  }
  const g = document.createElementNS(NS, 'g');
  g.setAttribute('transform', 'translate(12.4 11.9) scale(0.48)');
  const pen = document.createElementNS(NS, 'path');
  pen.setAttribute('d', 'M3 17.25V21h3.75L17.81 9.94l-3.75-3.75L3 17.25zM20.71 7.04a1 1 0 0 0 0-1.41l-2.34-2.34a1 1 0 0 0-1.41 0l-1.83 1.83 3.75 3.75 1.83-1.83z');
  g.append(pen);
  svg.append(g);
  return svg;
}

/**
 * 본문 사이 상자(앱 bindRanges): 주석 상자와 같은 틀 + 메모 색 왼쪽 띠. 접으면 제목 한 줄, 펼치면 ✏️(메모 창), 자기 글,
 * 연동이면 범위 안 절 메모(이 장 것은 누르면 그 절 메모 입력판). 글은 고를 수 있다(복사)
 */
function rangeBox(r) {
  const open = rangeOpenSet().has(r.uid);
  const box = document.createElement('div');
  box.className = open ? 'rm-box open' : 'rm-box';
  box.dataset.uid = r.uid;
  box.style.fontFamily = memoFontCss(r.memo_book); // 연동할 메모책의 글꼴(앱과 같다)
  const head = document.createElement('div');
  head.className = 'rm-head';
  head.setAttribute('role', 'button');
  head.tabIndex = 0;
  head.setAttribute('aria-expanded', String(open));
  const title = document.createElement('span');
  title.className = 'rm-title';
  title.textContent = rangeTitle(r);
  const arrow = document.createElement('span');
  arrow.className = 'rm-arrow';
  arrow.textContent = open ? '▾' : '▸';
  head.append(rangeIcon(), title, arrow);
  if (open) {
    const edit = document.createElement('button');
    edit.type = 'button';
    edit.className = 'rm-edit icon';
    edit.append(pencilIcon());
    label(edit, S.rmMenu);
    head.append(edit);
  }
  box.append(head);
  if (!open) return box;
  if ((r.memo ?? '').trim()) {
    const t = document.createElement('div');
    t.className = 'rm-text';
    memoInto(t, r.memo, [], memoRefs());
    box.append(t);
  }
  const notes = rangeLinks.get(r.uid);
  if (r.link_verses && notes?.length) {
    const div = document.createElement('div');
    div.className = 'rm-divider';
    div.textContent = S.rmLinkedDivider;
    box.append(div);
    const many = r.chapter_no !== r.chapter_to;
    const chapter = mpos().chapter;
    for (const n of notes) {
      const line = document.createElement('div');
      line.className = 'rm-note';
      // 절 번호 + 꾸민 메모(여러 줄이어도 번호 오른쪽에 붙게 두 칸)
      const num = document.createElement('span');
      num.className = 'rm-note-num';
      num.textContent = String(many ? `${n.chapter}:${n.verse}` : n.verse);
      const body = document.createElement('div');
      body.className = 'rm-note-body';
      memoInto(body, n.text.trim(), [], memoRefs());
      line.append(num, body);
      if (n.chapter === chapter && rangeLinksEditable.has(r.uid)) {
        line.classList.add('editable');
        line.dataset.verse = n.verse;
      }
      box.append(line);
    }
  }
  return box;
}

/** 상자 안을 누른 것(본문 click에서 먼저 받는다: 절 고르기가 되지 않게) */
function onRangeBoxClick(e, box) {
  const r = rangeMemos.find((x) => x.uid === box.dataset.uid);
  if (!r) return;
  if (e.target.closest('.rm-edit')) {
    openRangeEditor(r);
    return;
  }
  const note = e.target.closest('.rm-note.editable');
  if (note) {
    openMemo(Number(note.dataset.verse));
    return;
  }
  if (e.target.closest('.rm-head')) toggleRangeOpen(r.uid);
}
$verses.addEventListener('keydown', (e) => {
  if ((e.key !== 'Enter' && e.key !== ' ') || !e.target.classList?.contains('rm-head')) return;
  e.preventDefault();
  const box = e.target.closest('.rm-box');
  if (box) toggleRangeOpen(box.dataset.uid);
});

/** 고르는 창(앱 choiceTitle + setItems): 제목, 작은 안내, 누를 수 있는 줄들. 줄을 누르면 창을 닫고 그 일 */
function showChoices(title, hint, items) {
  const body = document.createElement('div');
  body.className = 'rm-choices';
  if (hint) {
    const h = document.createElement('p');
    h.className = 'rm-hint';
    h.textContent = hint;
    body.append(h);
  }
  for (const it of items) {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'rm-choice';
    const [main, sub] = it.text.split('\n');
    const m = document.createElement('span');
    m.className = 'rm-choice-main';
    m.textContent = main;
    b.append(m);
    if (sub) {
      const x = document.createElement('span');
      x.className = 'rm-choice-sub';
      x.textContent = sub;
      b.append(x);
    }
    b.addEventListener('click', () => {
      il.closeBox();
      it.run();
    });
    body.append(b);
  }
  il.openBox({ title, body });
}

/** 확인 창(글 하나와 [ok]/[취소]) */
function askBox(title, text, okText, onOk, cancelText) {
  const p = document.createElement('p');
  p.className = 'rm-ask';
  p.textContent = text;
  il.openBox({ title, body: p, okText, onOk, cancelText });
}

const firstLine = (s, max) => {
  const t = s.trim().split('\n')[0];
  return t.length > max ? t.slice(0, max) + '…' : t;
};

/**
 * 연필·절 동작 바 '메모': 그 절을 포함하는 여러 절 메모가 있으면 고르는 창(이 절 메모, 여러 절 메모들, 새 여러 절 메모),
 * 없으면 예전처럼 이 절 메모 입력판(앱 openMemoOrChoose). 하나뿐이어도 고르는 창: 바로 열면 그 절의 한 절 메모를 쓸 길이 없어서
 */
function openMemoOrChoose(verse) {
  const at = mpos();
  const ranges = rangesCovering(rangeMemos, at.chapter, verse);
  if (!ranges.length) {
    openMemo(verse);
    return;
  }
  const own = memos.get(verse);
  showChoices(S.rmChooserTitle(S.verseRef(NAMES[at.book], at.chapter, verse)), null, [
    // 앱은 한 줄에 공백으로 잇지만 HTML은 공백이 줄어들어 미리보기를 둘째 줄로 둔다
    { text: own != null ? `${S.rmThisVerse}\n${firstLine(own, 40)}` : S.rmAddVerse, run: () => openMemo(verse) },
    // 제목을 직접 쓴 것은 범위가 안 보이므로 둘째 줄에 범위
    ...ranges.map((r) => ({ text: (r.title ?? '').trim() ? `${rangeTitle(r)}\n${rangeLabel(r)}` : rangeTitle(r), run: () => openRangeEditor(r) })),
    { text: S.rmAddRange, run: () => openRangeMemoAt(verse) },
  ]);
}

/** 그 절에서 시작하고 끝나는 새 여러 절 메모(창에서 끝을 고친다. 입력판 [여러 절 메모로], 고르는 창 [＋ 여러 절 메모 쓰기]) */
function openRangeMemoAt(verse) {
  const at = mpos();
  if (verse < 1) return;
  openRangeEditor(newRange(memoBook, at.book, at.chapter, verse, at.chapter, verse));
}

/** 고른 절(둘 이상)로 새 여러 절 메모. 띄엄띄엄 고르면(3, 7, 12절) 처음~끝 범위로 쓸지 먼저 묻는다(앱 rangeMemoFromSelection) */
function rangeMemoFromSelection() {
  const vs = [...selected].sort((a, b) => a - b);
  if (vs.length < 2) {
    showToast(S.rmPickFirst);
    return;
  }
  const at = { book: pos.book, chapter: pos.chapter };
  const lo = vs[0], hi = vs[vs.length - 1];
  const go = () => {
    clearSelection(); // 고른 절은 범위로 넘어갔다
    openRangeEditor(newRange(memoBook, at.book, at.chapter, lo, at.chapter, hi));
  };
  if (hasGaps(vs)) askBox(S.rmMenu, S.rmGapConfirm(`${S.verseRef(NAMES[at.book], at.chapter, lo)}–${hi}`), S.rmGapOk, go);
  else go();
}

/** 고른 절 가운데 한 절 메모(지금 메모책)가 있는 것, 절 차례 */
const selectedMemoVerses = () => [...selected].filter((v) => (memos.get(v) ?? '').trim()).sort((a, b) => a - b);

/**
 * 메모 모으기(앱 gatherMemos): 고른 절의 한 절 메모(지금 메모책)를 복사해서 새 여러 절 메모로(저장하면 원래 메모를 지울지 묻는다) /
 * 연동해서 새 여러 절 메모로(글은 비우고 link_verses) / 이 절들에 걸친 여러 절 메모에 복사해서 이어 붙이기(범위가 모자라면 넓힘).
 * 날짜·시간은 원래 메모 가운데 가장 먼저 고친 때
 */
async function gatherMemos() {
  const vs = selectedMemoVerses();
  if (vs.length < 2) {
    showToast(S.rmGatherPickFirst);
    return;
  }
  const book = memoBook, at = { book: pos.book, chapter: pos.chapter };
  let rows = [];
  try {
    rows = await memosOfChapter(at.book, at.chapter);
  } catch (e) {
    console.warn(e);
    showToast(S.memoFailed);
    return;
  }
  const seen = new Set();
  const notes = rows.filter((r) => !r.deleted && r.memo_book === book && vs.includes(r.verse_no) && (r.memo ?? '').trim()
    && !seen.has(r.verse_no) && seen.add(r.verse_no))
    .map((r) => ({ chapter: r.chapter_no, verse: r.verse_no, text: r.memo, updated_at: r.updated_at || 0 }));
  if (notes.length < 2) return;
  const lo = vs[0], hi = vs[vs.length - 1];
  const text = gatherText(notes, S.rmVerseLabel, S.rmVerseLabelCh);
  const first = earliest(notes);
  const targets = rangeMemos.filter((r) => r.book_id === at.book && vs.some((v) => rangesCovering([r], at.chapter, v).length));
  const start = (kind, target) => {
    clearSelection();
    let m;
    if (target) {
      m = extendTo({ ...target, memo: appendText(target.memo, text) }, at.chapter, lo, hi);
    } else {
      m = newRange(book, at.book, at.chapter, lo, at.chapter, hi);
      if (first > 0) {
        const w = localWhen(first);
        m.memo_date = w.date;
        m.memo_time = w.time;
      }
      if (kind === 'copy') m.memo = text;
      else m.link_verses = 1; // 연동할 메모책은 지금 메모책(newRange)
    }
    openRangeEditor(m, (saved) => {
      if (!saved || kind === 'link') return;
      askBox(S.rmGather, S.rmDeleteOriginals, S.del, async () => {
        try {
          await deleteMemos(book, at.book, at.chapter, vs);
        } catch (e) {
          console.warn(e);
          showToast(S.memoFailed);
        }
        loadMemos();
      }, S.rmKeepOriginals);
    });
  };
  showChoices(S.rmGatherTitle(notes.length), S.rmGatherHint, [
    { text: S.rmGatherCopy, run: () => start('copy') },
    { text: S.rmGatherLink, run: () => start('link') },
    ...targets.map((r) => ({ text: S.rmGatherAppend(rangeTitle(r)), run: () => start('append', r) })),
  ]);
}

// 여러 절 메모 창(앱 RangeMemoEditor): 범위(시작·끝 장절, 고칠 수 있음), 제목(비우면 자동 제목이 회색 안내로), 날짜·시간
// (브라우저 고르기, 요일 표시, 시간은 ✕로 비움), 글, 범위 안 절 메모 함께 보기, 연동할 메모책(켜고 메모책이 둘 이상일 때만), 지우기.
// 입력판(아래에 붙는 한 절 메모)이 아니라 창으로 연다: 칸이 많고 긴 설교 메모를 쓰는 곳이라서(앱과 같다)
const $rmBox = $('rmBox');
let rmEdit = null; // { m(열 때의 행), isNew, done }
$('rmRangeLabel').textContent = S.rmRange;
label($('rmRangeBtn'), S.rmRange);
memoEditor($('rmMemo'));
$('rmMemo').dataset.placeholder = S.rmMemoHint;
$('rmMemoTools').append(...styleButtons($('rmMemo'), [S.memoStyleBold, S.memoStyleItalic]));
label($('rmMemo'), S.rmMemoHint);
$('rmLinkLabel').textContent = S.rmLink;
$('rmLinkBookLabel').textContent = S.rmLinkBook('\u0000').split('\u0000')[0].trim(); // "연동할 메모책:" (뒤의 이름·▾는 고르기 상자가)
label($('rmTimeClear'), S.rmNoTime);
$('rmDelete').textContent = S.del;
$('rmCancel').textContent = S.close; // 닫기 = 예전 취소(묻지 않고 저장하지 않음, 앱과 같게)
$('rmSave').textContent = S.save;
for (const id of ['rmCh1', 'rmV1', 'rmCh2', 'rmV2']) label($(id), S.rmRange);

/** 창의 범위 칸을 읽은 행(숫자가 아닌 칸은 NaN) */
function rmFields() {
  const n = (id) => Number.parseInt($(id).value, 10);
  return {
    ...rmEdit.m,
    chapter_no: n('rmCh1'), verse_no: n('rmV1'), chapter_to: n('rmCh2'), verse_to: n('rmV2'),
    title: $('rmTitleIn').value, memo_date: $('rmDate').value, memo_time: $('rmTime').value, memo: $('rmMemo').value,
    link_verses: $('rmLinkIn').checked ? 1 : 0,
    memo_book: $('rmLinkBook').value || rmEdit.m.memo_book,
  };
}

/** 제목 안내(자동 제목)·요일·시간 ✕·연동할 메모책을 지금 칸에 맞춘다 */
function rmRefresh() {
  if (!rmEdit) return;
  const f = rmFields();
  const ok = [f.chapter_no, f.verse_no, f.chapter_to, f.verse_to].every(Number.isInteger);
  const shown = ok ? normalizeRange(f) : rmEdit.m;
  $('rmTitleIn').placeholder = S.rmTitleAuto(rangeAutoTitle(shown, rangeFmt(), NAMES[f.book_id]));
  // 제목 줄: 범위(책 이름 + 3:16–21), 짧은 날짜(올해면 연도 없이), 시간(없으면 '시간 없음')
  $('rmRangeBtn').textContent = `${NAMES[f.book_id] || ''} ${rangeLabel(shown)}`.trim();
  $('rmDateBtn').textContent = rangeShortDate(f.memo_date, rangeFmt(), new Date().getFullYear()) || '—';
  $('rmTimeBtn').textContent = f.memo_time || S.rmNoTime;
  $('rmTimeClear').hidden = !f.memo_time;
  $('rmLinkBookRow').hidden = !f.link_verses || memoBooks.length < 2;
}

function rmNote(text) {
  $('rmNote').textContent = text;
  $('rmNote').hidden = !text;
}

/** 창을 연다. uid가 없으면 새 메모. 저장하면 done(true), 지우면 done(false). 취소하면 부르지 않는다 */
function openRangeEditor(m, done) {
  if (memoAt) { // 쓰던 한 절 메모부터 정리(입력판과 창이 같이 떠 있지 않게)
    closeMemoOrAsk(() => openRangeEditor(m, done));
    return;
  }
  rmEdit = { m: { ...m }, isNew: !m.uid, done: done || null };
  $('rmRangeRow').hidden = true;
  $('rmBook').textContent = NAMES[m.book_id] || '';
  $('rmCh1').value = m.chapter_no;
  $('rmV1').value = m.verse_no;
  $('rmCh2').value = m.chapter_to;
  $('rmV2').value = m.verse_to;
  $('rmTitleIn').value = m.title || '';
  $('rmDate').value = m.memo_date || '';
  $('rmTime').value = m.memo_time || '';
  $('rmMemo').value = m.memo || '';
  $('rmLinkIn').checked = !!m.link_verses;
  // 연동할 메모책: 그 메모책이 지워졌으면 기본 메모책으로 보인다(앱 showLinkBook)
  const alive = new Set(memoBooks.map((b) => b.uid));
  $('rmLinkBook').replaceChildren(...memoBooks.map((b) => option(b.uid, memoBookTitle(b.uid))));
  $('rmLinkBook').value = linkBookOf(m, alive);
  $('rmDelete').hidden = rmEdit.isNew;
  rmNote('');
  rmRefresh();
  // 비모달로 연다: 창 밖(뒤 본문)을 스크롤·누를 수 있게(앱 FLAG_NOT_TOUCH_MODAL과 같게). 창 높이는 --rm-h로 알려 본문 아래 여백에
  $rmBox.show();
  (rmEdit.isNew && !m.memo ? $('rmTitleIn') : $('rmMemo')).focus();
}

new ResizeObserver(() => {
  document.documentElement.style.setProperty('--rm-h', $rmBox.open ? `${Math.ceil($rmBox.offsetHeight)}px` : '0px');
}).observe($rmBox);

// 제목 줄의 범위를 누르면 범위 칸을 펼치고 접는다(앱은 작은 창)
$('rmRangeBtn').addEventListener('click', () => {
  $('rmRangeRow').hidden = !$('rmRangeRow').hidden;
  if (!$('rmRangeRow').hidden) $('rmCh1').focus();
});
/** 날짜·시간 글자 단추: 숨은 입력 칸의 브라우저 고르기를 띄운다(showPicker가 없는 옛 브라우저는 칸을 누른 것처럼) */
function openNativePicker(input) {
  try {
    if (input.showPicker) { input.showPicker(); return; }
  } catch { /* 아래로 */ }
  input.focus();
  input.click();
}
$('rmDateBtn').addEventListener('click', () => openNativePicker($('rmDate')));
$('rmTimeBtn').addEventListener('click', () => openNativePicker($('rmTime')));

for (const id of ['rmCh1', 'rmV1', 'rmCh2', 'rmV2', 'rmDate', 'rmTime', 'rmLinkIn']) {
  $(id).addEventListener('input', rmRefresh);
  $(id).addEventListener('change', rmRefresh);
}
$('rmTimeClear').addEventListener('click', () => {
  $('rmTime').value = '';
  rmRefresh();
});

async function saveRangeEditor() {
  const e = rmEdit;
  if (!e) return;
  const f = rmFields();
  const chapters = CHAPTERS[f.book_id] || 150;
  if (!validRange(f, chapters)) {
    rmNote(S.rmBadRange);
    $('rmRangeRow').hidden = false; // 접혀 있으면 고칠 칸이 보이게
    return;
  }
  // 새 것인데 아무것도 쓰지 않았으면 만들지 않는다(앱과 같다)
  if (e.isNew && !f.title.trim() && !f.memo.trim() && !f.link_verses) {
    closeRangeEditor();
    return;
  }
  try {
    await saveRangeMemo(f); // 그 사이 다른 곳(다른 탭·동기화)에서 지웠으면 쓰지 않는다
  } catch (err) {
    console.warn(err);
    rmNote(S.memoFailed);
    return;
  }
  closeRangeEditor();
  await loadMemos();
  e.done?.(true);
}

async function deleteRangeEditor() {
  const e = rmEdit;
  if (!e || e.isNew || !confirm(S.rmDeleteConfirm)) return;
  try {
    await deleteRangeMemo(e.m.uid);
  } catch (err) {
    console.warn(err);
    rmNote(S.memoFailed);
    return;
  }
  closeRangeEditor();
  await loadMemos();
  e.done?.(false);
}

function closeRangeEditor() {
  rmEdit = null;
  if ($rmBox.open) $rmBox.close();
  document.documentElement.style.setProperty('--rm-h', '0px');
}
$('rmSave').addEventListener('click', saveRangeEditor);
$('rmDelete').addEventListener('click', deleteRangeEditor);
$('rmCancel').addEventListener('click', closeRangeEditor);
$rmBox.addEventListener('close', () => {
  rmEdit = null;
  document.documentElement.style.setProperty('--rm-h', '0px');
});
// PC: Ctrl+Enter로 저장(입력판과 같게). 창 밖을 눌러도 닫지 않는다: 긴 글을 쓰다 잘못 눌러 잃지 않게
$rmBox.addEventListener('keydown', (e) => {
  if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) {
    e.preventDefault();
    saveRangeEditor();
  } else if (e.key === 'Escape') { // 비모달 창은 Esc로 닫히지 않아서 직접(취소와 같다)
    e.preventDefault();
    closeRangeEditor();
  }
});

$('selRange').textContent = S.rmMenu;
$('selGather').textContent = S.rmGather;
$('selRange').addEventListener('click', rangeMemoFromSelection);
$('selGather').addEventListener('click', gatherMemos);
$('memoToRange').textContent = S.rmToRange;
// 이 절 메모 입력판의 [여러 절 메모로](메모가 없을 때만): 입력판을 닫고 이 절에서 시작하는 여러 절 메모 창
$('memoToRange').addEventListener('click', () => {
  const a = memoAt;
  if (!a) return;
  closeMemoOrAsk(() => openRangeEditor(newRange(a.memoBook, a.book, a.chapter, a.verse, a.chapter, a.verse)));
});

/** 위치를 바꾼다. 주소 뒤 #책:장을 바꾸면 hashchange에서 그린다(뒤로 가기가 되게) */
function go(newPos) {
  if (!newPos) return;
  const hash = formatHash(newPos);
  if (location.hash === hash) render();
  else location.hash = hash;
}

/** 이전/다음 장(‹ › 버튼, ←/→ 키, 위·아래 버튼, 옆으로 밀기). 앱처럼 새 장이 그쪽에서 미끄러져 들어온다 */
function goChapter(dir) {
  if (il.on) {
    il.goChapter(dir);
    return;
  }
  const to = dir === 'next' ? nextChapter(pos) : prevChapter(pos);
  if (!to) return;
  slideDir = dir;
  go(to);
}

/** 그린 뒤 본문을 옆에서 들어오게 한다(앱 slide_left_in/slide_right_in). 움직임 줄이기 설정이면 CSS에서 끈다 */
function playSlide(dir) {
  $verses.classList.remove('slide-next', 'slide-prev', 'slide-far');
  const far = slideFar;
  slideFar = false;
  if (swipePending) { // 손가락으로 끌어 넘긴 장이 다 그려졌다: 밖에 밀어 둔 본문을 이제야 제자리로(먼저 돌리면 옛 장이 번쩍 보였다)
    const swap = swipePending.swap;
    clearTimeout(swipePending.timer);
    swipePending = null;
    endDrag();
    if (swap) return; // 옆 장 미리 보기가 이미 제자리에 있었으니 맞바꾸기만(다시 움직이면 두 번 들어오는 것처럼 보인다)
  }
  if (!dir || !swipeAnimOn()) return;
  void $verses.offsetWidth; // 같은 쪽으로 연달아 넘겨도 다시 움직이게
  $verses.classList.add('slide-' + dir);
  if (far) $verses.classList.add('slide-far'); // 손가락으로 끌어 넘겼으면 옆에서 멀리부터 들어온다
}

/** 장 넘김 애니메이션(앱 swipe_animation_preference, 8.0.9, 처음 켬). 옆으로 밀기를 끄면 같이 꺼진 것으로(앱 QuickMenu.prefOn) */
let slideFar = false;
function swipeAnimOn() {
  return prefs.swipeChapter !== false && prefs.swipeAnim !== false && !matchMedia('(prefers-reduced-motion: reduce)').matches;
}

// ---- 옆으로 밀어 장 넘기기 ----
// 넘길지는 손가락을 뗄 때 한 번만 판정한다(앱과 같게). passive로 받아 세로 스크롤은 건드리지 않는다.
// 장 넘김 애니메이션이 켜져 있으면 옆으로 미는 동안 본문이 손가락을 따라 움직인다(앱 8.0.9, 2026-12-20 웹도).
// 예전에는 세로 스크롤과 부딪힐까 봐 쓰지 않았다: 처음 10px에서 기울기(SWIPE_MAX_SLOPE)로 옆 밀기로 정한 뒤에만 끌고,
// 세로로 정해진 터치는 끝까지 끌지 않는다. 옆 장은 미리 보기로 그려 함께 끈다(buildPeek, 앱과 같게).
// 터치만 본다. 마우스 끌기는 글자 선택이고 PC에는 ←/→ 키와 ‹ › 버튼이 있다
let touchStart = null;
/** 끌고 있으면 true. 끌기를 접을 때 본문을 제자리로 */
let dragging = false;
/** 놓아서 장을 넘기는 중: {swap(옆 장 미리 보기와 맞바꾸나), timer}. playSlide가 새 장을 그린 뒤 정리한다 */
let swipePending = null;
/**
 * 옆 장 미리 보기(2026-12-20 JC: 미는 동안 옆이 비고 놓을 때 깜빡였다). 앱처럼 옆 장을 그려 지금 장 옆에 붙여 함께 끈다.
 * 진짜 그리기(render)는 최근목록·읽던 곳 저장·TTS까지 건드려서, 끌다가 되돌릴 수 있는 동안에는 쓸 수 없다.
 * 그래서 같은 줄 만들기(verseItem·compareItem)와 상자(chapterBoxes)로 그린다: 형광펜·메모 표시만 넘긴 뒤에 붙는다.
 * #verses의 CSS를 그대로 받으려고 같은 id를 잠깐 단다(JS는 처음 잡은 $verses만 쓰고, 미리 보기는 누를 수 없다)
 * @type {{dir: string, el: HTMLOListElement, ready: boolean, off: number}|null}
 */
let peek = null;
async function buildPeek(dir) {
  const to = il.on ? null : dir === 'next' ? nextChapter(pos) : prevChapter(pos);
  const el = document.createElement('ol');
  el.id = 'verses';
  el.setAttribute('aria-hidden', 'true');
  el.inert = true;
  const r = $verses.getBoundingClientRect();
  const x0 = new DOMMatrixReadOnly(getComputedStyle($verses).transform).m41 || 0; // 지금 끌린 만큼은 빼고 제자리를 잰다
  // 새 장은 맨 위부터 보인다(그린 뒤 맨 위로 스크롤하므로): 문서 맨 위일 때 본문이 오는 높이에 둔다
  const top = Math.max(0, r.top + window.scrollY);
  Object.assign(el.style, {
    position: 'fixed', top: top + 'px', left: (r.left - x0) + 'px', width: r.width + 'px', margin: '0',
    height: `calc(100vh - ${top}px)`, overflow: 'hidden', pointerEvents: 'none', transition: 'none', visibility: 'hidden',
  });
  const p = { dir, el, ready: false, off: dir === 'next' ? window.innerWidth : -window.innerWidth };
  peek = p;
  if (!to) return;
  const parOff = !!prefs.parallelOff;
  const vers = prefs.versions.filter((v, i) => i === 0 || (!parOff && !isCmtVersion(v)));
  if (!vers.length) return;
  const cmtCodes = parOff ? [] : prefs.versions.slice(1).filter(isCmtVersion).map((v) => v.code);
  const chapters = (await Promise.allSettled(vers.map((v) => chapterRows(v, to)))).map((x) => (x.status === 'fulfilled' ? x.value : null));
  if (peek !== p || !chapters[0]) return;
  // 글을 먼저 보이고, 원문분해·주석 상자는 준비되면 넣어 다시 그린다(처음 여는 원문은 읽는 데 시간이 걸려 끌기에 늦지 않게)
  $verses.after(el);
  fillPeek(el, to, vers, chapters, cmtCodes, null);
  p.ready = true;
  el.style.transform = `translateX(${peekX()}px)`;
  el.style.visibility = '';
  if (!cmtCodes.length && !(to.book < 66 && !parOff && readLla().length)) return;
  const bx = await chapterBoxes(to, vers, chapters[0], parOff, cmtCodes);
  if (peek !== p) return;
  fillPeek(el, to, vers, chapters, cmtCodes, bx);
}
/**
 * 미리 보기에 장을 그린다: 진짜 그리기(render)와 같은 줄 만들기·색·번호 칸·이름 표. bx: chapterBoxes 결과(없으면 글만).
 * el은 문서에 붙어 있어야 한다(이름 표 '화면마다 한 번'이 줄 높이를 잰다)
 */
function fillPeek(el, to, vers, chapters, cmtCodes, bx) {
  const boxes = bx?.boxes, colOrder = bx?.colOrder || null;
  const withBoxes = (li) => {
    const bs = boxes?.get(Number(li.id.slice(1)));
    if (bs) li.append(...bs);
    return li;
  };
  let items;
  const saved = pos;
  pos = to; // verseNum은 지금 장(pos)으로 절 번호를 단다. 아래는 기다림 없이 한 번에 끝나므로 다른 코드가 끼지 않는다
  try {
    if (vers.length === 1 && !colOrder) {
      el.className = rtlRows(chapters[0]) ? 'rtl' : '';
      if (vers[0].lang) el.lang = vers[0].lang;
      items = chapters[0].map((r) => withBoxes(verseItem(r, chapters[0].ruby)));
    } else {
      el.className = 'compare ' + (prefs.oneColumn ? 'one' : 'two') + ($verses.classList.contains('cols2') ? ' cols2' : '');
      el.removeAttribute('lang');
      const rows = alignChapters(chapters, S.missingVerse);
      const shortNames = vers.map((v) => shownName(prefs.verStyle, v.code, v.name));
      const tags = nameTags(vers, rows);
      const tables = chapters.map((c) => c?.ruby);
      items = rows.map((row) => withBoxes(compareItem(row, shortNames, vers.map((v) => v.lang), chapters.map(rtlRows), colOrder, tags, tables)));
    }
  } finally {
    pos = saved;
  }
  el.replaceChildren(...items);
  for (const x of el.querySelectorAll('[id]')) x.removeAttribute('id'); // 절 id(v1…)가 진짜 본문과 겹치지 않게
  colorVerses(el, vers.map((v) => v.code));
  fitNumColumn(el);
  // 이름 표 '화면마다 한 번'도 진짜 그리기처럼(안 하면 절마다 이름이 붙어 맞바꿀 때 줄이 움직인다). 자리는 맨 위일 때라 넘긴 뒤와 같다
  const when = namesPref(prefs.parNamesWhen, prefs.parNamesWhere).when;
  el.classList.toggle('names-screen', !!el.querySelector('.il-namebox') && when === WHEN_SCREEN);
  markNameRows(el);
  if (cmtCodes.length && !colOrder && when === WHEN_SCREEN) markCmtNames(el);
}
/** 미리 보기 자리: 지금 본문이 끌린 만큼 + 화면 한 폭 옆 */
function peekX(x) {
  if (x == null) x = new DOMMatrixReadOnly(getComputedStyle($verses).transform).m41 || 0;
  return x + peek.off;
}
function dropPeek() {
  peek?.el.remove();
  peek = null;
}
function dragTo(x, ms) {
  $verses.style.transition = ms ? `transform ${ms}ms ease-out, opacity ${ms}ms ease-out` : 'none';
  $verses.style.transform = x ? `translateX(${x}px)` : '';
  if (peek?.ready) {
    peek.el.style.transition = ms ? `transform ${ms}ms ease-out` : 'none';
    peek.el.style.transform = `translateX(${peekX(x)}px)`;
  }
}
function endDrag() {
  dragging = false;
  $verses.style.transition = '';
  $verses.style.transform = '';
  $verses.style.opacity = '';
  dropPeek();
}
$main.addEventListener('touchmove', (e) => {
  const s = touchStart;
  if (!s || s.vertical || e.touches.length !== 1 || !swipeAnimOn() || swipePending) return;
  if (!window.getSelection()?.isCollapsed || (window.visualViewport?.scale ?? 1) > 1.01) return;
  const t = e.touches[0];
  const dx = t.clientX - s.x, dy = t.clientY - s.y;
  if (!dragging) {
    if (Math.abs(dx) < 10 && Math.abs(dy) < 10) return;
    const w = window.innerWidth;
    if (s.x < SWIPE_EDGE || s.x > w - SWIPE_EDGE || Math.abs(dy) / Math.max(1, Math.abs(dx)) >= SWIPE_MAX_SLOPE) {
      s.vertical = true; // 세로 스크롤(또는 가장자리 제스처)로 시작한 터치는 끌지 않는다
      return;
    }
    dragging = true;
  }
  // 갈 장이 없는 쪽(창세기 1장의 이전 등)은 조금만 끌려 넘어가지 않음을 보인다
  const dir = dx < 0 ? 'next' : 'prev';
  const can = dir === 'next' ? (il.on ? il.hasNext() : nextChapter(pos)) : (il.on ? il.hasPrev() : prevChapter(pos));
  if (can && !il.on && peek?.dir !== dir) { // 끄는 쪽이 바뀌면 그쪽 장을 새로 그린다
    dropPeek();
    buildPeek(dir);
  }
  dragTo(can ? dx : dx * 0.2, 0);
}, { passive: true });
/** 넘기지 않고 제자리로 */
function snapBack() {
  dragTo(0, 150);
  setTimeout(endDrag, 160);
}
$main.addEventListener('touchcancel', () => {
  touchStart = null;
  if (dragging && !swipePending) snapBack();
}, { passive: true });
$main.addEventListener('touchstart', (e) => {
  // 두 손가락(확대)이면 이번 터치는 장을 넘기지 않는다
  // 시각은 튕기기(빠르게 짧게 밀기) 판정에 쓴다
  touchStart = e.touches.length === 1 ? { x: e.touches[0].clientX, y: e.touches[0].clientY, t: e.timeStamp } : null;
}, { passive: true });
$main.addEventListener('touchend', (e) => {
  const start = touchStart;
  touchStart = null;
  if (swipePending) return; // 앞서 넘긴 장을 그리는 중
  const wasDragging = dragging;
  if (!start || e.touches.length || prefs.swipeChapter === false) {
    if (wasDragging && !e.touches.length) snapBack();
    return;
  }
  // 길게 눌러 글자를 고르는 중이거나, 화면을 확대해서 옆으로 움직여 보는 중이면 넘기지 않는다
  const t = e.changedTouches[0];
  let dir = null;
  if (window.getSelection()?.isCollapsed && (window.visualViewport?.scale ?? 1) <= 1.01) {
    dir = swipeDirection(start, { x: t.clientX, y: t.clientY, t: e.timeStamp }, window.innerWidth);
  }
  const can = dir && (dir === 'next' ? (il.on ? il.hasNext() : nextChapter(pos)) : (il.on ? il.hasPrev() : prevChapter(pos)));
  if (!wasDragging) {
    if (dir) goChapter(dir);
    return;
  }
  if (!can) { // 넘기지 않으면 제자리로
    snapBack();
    return;
  }
  // 끌던 쪽으로 마저 밀어낸다. 옆 장 미리 보기가 있으면 함께 들어와 제자리에 서고, 진짜 장을 다 그리면 맞바꾼다.
  // 본문은 새 장을 그릴 때까지 밖에 둔다(전에는 여기서 제자리로 돌려 옛 장이 한 번 번쩍 보였다)
  const swap = !!(peek?.ready && peek.dir === dir);
  if (!swap) dropPeek();
  dragTo(dir === 'next' ? -window.innerWidth : window.innerWidth, 180);
  if (!swap) $verses.style.opacity = '0.3';
  dragging = false;
  // 그리기가 playSlide에 닿지 않는 길(오류 등)이어도 화면이 밖에 남지 않게
  swipePending = { swap, timer: setTimeout(() => { swipePending = null; endDrag(); }, 3000) };
  setTimeout(() => {
    if (!swap) slideFar = true; // 미리 보기가 없었으면(원문분해 보기, 아직 못 그림) 새 장이 옆 멀리서 들어온다
    goChapter(dir);
  }, 190);
}, { passive: true });

window.addEventListener('hashchange', () => {
  const o = parseIlHash(location.hash); // #o책:장 = 원문분해보기(뒤로 가기로 본문과 오간다)
  if (o) {
    il.open(o.book, o.chapter, il.il.pendingVerse);
    return;
  }
  const p = parseHash(location.hash);
  if (!p) return;
  il.close();
  pos = p;
  render();
});

// ---- 책·장·절 고르기 ----
// 앱처럼 단추마다 따로 연다. 책 → (장이 여럿이면) 장, 장 단추는 지금 책의 장(◀ 책 목록으로 갈 수 있다), 절 단추는 지금 장의 절
function openPicker(show) {
  $picker.showModal();
  show(); // 열린 뒤에 그려야 지금 책·절로 스크롤이 된다
}

/**
 * 가장 긴 낱말이 단추 폭에 안 들어가는 책 단추는 글자를 줄인다(.long).
 * 프랑스어 Deutéronome·Thessaloniciens가 좁은 폰에서 "Deutéronom/e"처럼 글자 중간에 끊겼다.
 * CSS hyphens: auto는 사전이 없는 브라우저(Windows 크롬 등)에서 먹지 않았고, 책 이름에 보이지 않는
 * 하이픈을 넣으면 복사·검색·음성 읽기 글에 섞여 버렸다. 창이 열린 뒤 부르므로 폭을 잴 수 있다.
 * 일본어·중국어는 글자 사이에서 줄이 바뀌는 게 보통이라 그대로 둔다
 */
function fitLongBookNames(buttons) {
  if (lang === 'ja' || lang.startsWith('zh')) return;
  const ctx = document.createElement('canvas').getContext('2d');
  for (const btn of buttons) {
    const cs = getComputedStyle(btn);
    const room = btn.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight);
    ctx.font = `${cs.fontWeight} ${cs.fontSize} ${cs.fontFamily}`;
    const widest = Math.max(...btn.textContent.split(/\s+/).map((w) => ctx.measureText(w).width));
    if (room > 0 && widest > room) btn.classList.add('long');
  }
}

function showBooks() {
  if (il.on) return il.showBooks();
  $pickerTitle.textContent = S.pickBook;
  $pickerBack.hidden = true;
  const section = (title, from, to) => {
    const h = document.createElement('h3');
    h.textContent = title;
    const grid = document.createElement('div');
    grid.className = 'grid books';
    for (let b = from; b < to; b++) {
      const btn = document.createElement('button');
      btn.textContent = NAMES[b];
      if (b === pos.book) btn.classList.add('current');
      // 첫 역본에 없는 책은 흐리게(앱 BookList와 같음. 누르면 빈 장이 보인다). books 항목이 없으면 66권 모두 가진 역본
      if (firstInfo?.books && !firstInfo.books.has(b)) btn.classList.add('absent');
      btn.addEventListener('click', () => {
        // 한 장짜리 책(오바댜, 빌레몬서, 요한2·3서, 유다서)은 바로 연다
        if (CHAPTERS[b] === 1) pick({ book: b, chapter: 1 }, true);
        else showChapters(b, true);
      });
      grid.append(btn);
    }
    return [h, grid];
  };
  $pickerBody.replaceChildren(...section(S.ot, 0, OT_COUNT), ...section(S.nt, OT_COUNT, BOOK_COUNT));
  fitLongBookNames($pickerBody.querySelectorAll('.grid.books button'));
  $pickerBody.scrollTop = 0;
  $pickerBody.querySelector('.current')?.scrollIntoView({ block: 'center' });
}

/** fromBook: 책 단추 → 책 고르기에서 온 것(설정 '책을 고른 뒤 절까지 선택'은 이때만. 장 단추로 연 것은 아니다, 앱과 같다) */
function showChapters(book, fromBook = false) {
  if (il.on) return il.showChapters(book);
  $pickerTitle.textContent = NAMES[book];
  $pickerBack.hidden = false;
  const grid = document.createElement('div');
  grid.className = 'grid chapters';
  for (let c = 1; c <= CHAPTERS[book]; c++) {
    const btn = document.createElement('button');
    btn.textContent = c;
    if (book === pos.book && c === pos.chapter) btn.className = 'current';
    btn.addEventListener('click', () => pick({ book, chapter: c }, fromBook));
    grid.append(btn);
  }
  $pickerBody.replaceChildren(grid);
  $pickerBody.scrollTop = 0;
  // 고른 역본 모두 읽은 장은 앱(DialogChapterSelectionTable)처럼 체크 색으로
  const codes = prefs.versions.map((v) => v.code);
  loadReadSets(codes).then((sets) => {
    const read = readChaptersOf(sets, codes, book);
    for (const btn of grid.children) {
      if (read.has(Number(btn.textContent))) {
        btn.classList.add('read');
        label(btn, S.ref(NAMES[book], btn.textContent) + ' ✓');
      }
    }
  }).catch((e) => console.warn('read checks unavailable', e));
}

function pick(p, fromBook = false) {
  $picker.close();
  // 새 장을 다 그린 뒤에 절 고르기를 연다(그려야 절 수를 안다. 앱도 같다)
  versesAfterPick = fromBook && prefs.verseAfterBook ? p : null;
  jumpTo(p);
}

/** render 끝에서: 고른 장을 그렸으면 절 고르기를 연다. 다른 장이 그려졌으면(그 사이 뒤로 가기 등) 버린다 */
function openVersesAfterPick() {
  const p = versesAfterPick;
  versesAfterPick = null;
  if (p && p.book === pos.book && p.chapter === pos.chapter && $verses.childElementCount && !$picker.open) openPicker(showVerses);
}

/** 지금 장의 절 번호. 누르면 그 절을 맨 위로(앱 DialogVerseSelectionTable). 같은 장이라 최근목록은 그대로 */
function showVerses() {
  if (il.on) return il.showVerses();
  $pickerTitle.textContent = S.pickVerse;
  $pickerBack.hidden = true;
  const now = firstVisible();
  const grid = document.createElement('div');
  grid.className = 'grid chapters';
  for (const li of $verses.children) {
    const btn = document.createElement('button');
    btn.textContent = li.id.slice(1);
    if (li === now) btn.className = 'current';
    btn.addEventListener('click', () => {
      $picker.close();
      if (li === $verses.firstElementChild) window.scrollTo(0, 0);
      else scrollToTop(li);
      updateVerseBtn();
    });
    grid.append(btn);
  }
  $pickerBody.replaceChildren(grid);
  $pickerBody.scrollTop = 0;
  $pickerBody.querySelector('.current')?.scrollIntoView({ block: 'center' });
}

$ref.addEventListener('click', () => openPicker(showBooks));
$chapterBtn.addEventListener('click', () => openPicker(() => showChapters(il.on ? il.il.book : pos.book)));
$verseBtn.addEventListener('click', () => openPicker(showVerses));
$pickerBack.addEventListener('click', showBooks);
$('pickerClose').addEventListener('click', () => $picker.close());
// 바깥(배경)을 누르면 닫는다. 대화 상자 안쪽을 누르면 target이 안쪽 요소다
$picker.addEventListener('click', (e) => { if (e.target === $picker) $picker.close(); });

// ---- 읽음 표시 ----
// 앱 VerseList의 read_check: 바의 체크 상자로 지금 장을 읽음으로. 대조 보기면 고른 역본 모두에(앱도 그렇다),
// 모두 읽었을 때만 체크된 채로 보인다. 저장은 IndexedDB(userStore.js), 계산은 readCheck.js.
// 앱의 "자동 읽음 체크"(autoreadcheck_preference, 기본 끔)는 아직 옮기지 않았다
const $readCheck = $('readCheck');
const readSets = new Map(); // 역본 코드 → 읽은 장 모음. 처음 쓸 때 IndexedDB에서 읽어 두고, 고치면 지워서 다시 읽는다
let readSeq = 0; // 장을 빠르게 넘길 때 늦게 끝난 옛 결과로 체크 상자를 바꾸지 않게
label($readCheck, S.readCheck);

async function loadReadSets(codes) {
  await Promise.all(codes.filter((c) => !readSets.has(c)).map(async (c) => {
    readSets.set(c, readSet(await readChecksOf(c)));
  }));
  return readSets;
}

/** 체크 상자를 지금 장·고른 역본에 맞춘다(앱 setReadCheck) */
async function updateReadCheck() {
  const seq = ++readSeq;
  const codes = prefs.versions.map((v) => v.code);
  $readCheck.disabled = !codes.length;
  let read = false;
  try {
    read = isRead(await loadReadSets(codes), codes, pos.book, pos.chapter);
  } catch (e) {
    console.warn('read checks unavailable', e); // IndexedDB를 못 쓰는 브라우저(개인 정보 보호 모드 등)
  }
  if (seq === readSeq) $readCheck.checked = read;
}

$readCheck.addEventListener('change', async () => {
  ++readSeq; // 저장 중에 끝난 다른 updateReadCheck가 체크를 되돌리지 않게
  const codes = prefs.versions.map((v) => v.code);
  const checked = $readCheck.checked;
  try {
    await setReadCheck(codes, pos.book, pos.chapter, checked);
    for (const c of codes) readSets.delete(c);
    if (codes.length > 1) showToast(checked ? S.checkedAllTrans : S.uncheckedAllTrans);
    else showToast(checked ? S.checkedAsRead : S.uncheckedRead);
  } catch (e) {
    console.warn(e);
    showToast(S.readCheckFailed);
  }
  updateReadCheck();
});

// ---- 음성 읽기(TTS) ----
// 앱 VerseList의 오디오(▶ 단추, AudioControlBar, 읽는 절 따라가기, 장 끝에서 다음 장)를 따른다.
// 브라우저 speechSynthesis로 절마다 읽는다(계산은 tts.js). 멈춤은 pause() 대신 cancel()하고 그 조각부터
// 다시 읽는다: 안드로이드 크롬은 pause()가 듣지 않거나 resume() 뒤 소리가 안 나는 일이 있어서
const synth = window.speechSynthesis;
const $ttsBtn = $('ttsBtn'), $ttsBar = $('ttsBar'), $ttsPause = $('ttsPause');
let tts = null; // 읽는 중이면 {items, i, book, chapter, lang, voice, paused}
let ttsGen = 0; // 읽기 차례. 멈추거나 다시 읽으면 올려서 옛 조각의 onend·onerror를 버린다
let ttsGoing = null; // 다음 장으로 넘어가는 중이면 그 위치. 그 장을 그린 뒤 이어 읽는다(ttsAfterRender)
let ttsTouched = 0; // 사용자가 화면을 만진 때. 5초 동안은 읽는 절을 따라가지 않는다(앱 followCurrentVerse)
let ttsVoices = synth ? synth.getVoices() : []; // 크롬은 처음에 비어 있다가 voiceschanged로 온다
let wakeLock = null;
if (synth) synth.addEventListener?.('voiceschanged', () => { ttsVoices = synth.getVoices(); });
const ttsRate = () => (SPEEDS.includes(prefs.ttsRate) ? prefs.ttsRate : 1);

label($('ttsPrev'), S.prev);
label($('ttsNext'), S.next);
label($('ttsStop'), S.ttsStop);

// ▶·❚❚·■ 글자는 글꼴 줄 상자에서 위로 떠 보여(2027-01-02 JC) 그림으로(Material play_arrow·pause·stop)
// 함수 선언(끌어올림)이라 이 줄보다 앞에서 showTtsBtn이 불려도 된다(const였다면 uiRtl 때처럼 시작이 멈출 수 있음)
function ttsSvg(kind, size = 24) {
  const d = { play: 'M8 5v14l11-7z', pause: 'M6 19h4V5H6zm8-14v14h4V5z', stop: 'M6 6h12v12H6z' }[kind];
  return `<svg viewBox="0 0 24 24" width="${size}" height="${size}" aria-hidden="true"><path d="${d}" fill="currentColor"/></svg>`;
}
$('ttsStop').innerHTML = ttsSvg('stop');

function showTtsBtn() {
  $ttsBtn.hidden = !synth || prefs.ttsButton === false;
  if (tts) {
    $ttsBtn.textContent = speedLabel(ttsRate());
    label($ttsBtn, S.ttsSpeed(speedLabel(ttsRate())));
  } else {
    // ▶ 글자는 글꼴 줄 상자에서 위로 떠 보여(2027-01-02 JC) 그림으로
    $ttsBtn.innerHTML = ttsSvg('play', 20);
    label($ttsBtn, selected.size ? S.ttsPlayVerse : S.ttsPlay);
  }
  $ttsBtn.classList.toggle('from-verse', !tts && selected.size > 0);
  $ttsBar.hidden = !tts;
  if (tts) {
    const icon = tts.paused ? 'resume' : 'pause';
    if ($ttsPause.dataset.icon !== icon) { // 읽는 동안 자주 불리므로 모양이 같으면 다시 넣지 않는다
      $ttsPause.dataset.icon = icon;
      $ttsPause.innerHTML = ttsSvg(tts.paused ? 'play' : 'pause');
    }
    label($ttsPause, tts.paused ? S.ttsResume : S.ttsPause);
  }
}

/** 지금 장의 읽을 차례. 대조 보기면 첫 역본만(앱과 같다) */
function ttsChapter() {
  const lang = ttsLangNow();
  return { items: speechItems(shown.rows, chapterTitle(lang, pos.book, pos.chapter)), lang, book: pos.book, chapter: pos.chapter };
}

/** 지금 성경(첫 역본)을 읽을 언어 */
function ttsLangNow() {
  const v = prefs.versions[0];
  return speechLang(v?.lang, v?.code, shown.rows.slice(0, 5).map((r) => r.cells?.[0]?.text || ''));
}

function ttsStart() {
  const ch = ttsChapter();
  if (!ch.items.length) return;
  ttsVoices = synth.getVoices(); // 목소리를 새로 설치했는데 voiceschanged가 오지 않는 브라우저도 있어서
  const voice = chosenVoice(ttsVoices, ch.lang, prefs.ttsVoices);
  // 목소리 목록이 왔는데 이 언어가 없으면 앱처럼 '음성 데이터를 설치하시겠습니까?'(목소리 창에서 설치 안내로).
  // 목록이 비어 있으면(아직 안 왔거나 알려 주지 않는 브라우저) lang만 주고 해 본다
  if (ttsVoices.length && !voice) {
    openVoiceBox(true);
    return;
  }
  // 절을 골랐으면 그 절(여럿이면 맨 앞)부터. 앱의 '꾹 누른 절 TTS 듣기'. 장 제목은 건너뛴다
  const from = selected.size ? Math.min(...selected) : 0;
  const i = from ? ch.items.findIndex((it) => it.verse >= from) : 0;
  if (i < 0) return; // 고른 절부터 끝까지 읽을 것이 없다(빠진 절만)
  tts = { ...ch, i, voice, paused: false };
  if (from) clearSelection();
  showTtsBtn();
  ttsWake(true);
  ttsSpeak();
}

function ttsSpeak() {
  const gen = ++ttsGen;
  synth.cancel();
  const it = tts.items[tts.i];
  ttsMark(it.verse);
  const u = new SpeechSynthesisUtterance(it.text);
  u.lang = utterLang(tts.lang, tts.voice); // 고른 목소리의 언어로(안드로이드 크롬은 voice보다 lang을 따름)
  if (tts.voice) u.voice = tts.voice;
  u.rate = speechRate(ttsRate());
  u.onend = () => { if (gen === ttsGen) ttsAdvance(); };
  u.onerror = (e) => {
    if (gen !== ttsGen || e.error === 'interrupted' || e.error === 'canceled') return;
    console.warn('speech error', e.error);
    showToast(S.ttsFailed);
    ttsStop();
  };
  synth.speak(u);
}

function ttsAdvance() {
  tts.i++;
  if (tts.i < tts.items.length) ttsSpeak();
  else ttsChapterDone();
}

/** 장을 다 읽었다(앱 onCompletion): 설정이면 읽음 표시, 다음 장으로 넘어가 이어 읽는다. 요한계시록 끝이면 멈춤 */
async function ttsChapterDone() {
  const { book, chapter } = tts;
  if (prefs.ttsReadCheck) {
    const codes = prefs.versions.map((v) => v.code);
    try {
      await setReadCheck(codes, book, chapter, true);
      for (const c of codes) readSets.delete(c);
    } catch (e) {
      console.warn(e);
    }
    updateReadCheck();
  }
  if (!tts) return; // 읽음 표시를 저장하는 사이에 멈췄으면
  ttsMove('next');
}

/** 읽으면서 이전/다음 장으로(재생 줄 ‹ ›, 장 끝). 그 장을 그린 뒤 처음부터 읽는다 */
function ttsMove(dir) {
  const to = dir === 'next' ? nextChapter(tts) : prevChapter(tts);
  if (!to) {
    ttsStop();
    return;
  }
  ++ttsGen;
  synth.cancel();
  ttsGoing = to;
  slideDir = dir; // goChapter처럼 새 장이 그쪽에서 들어오게
  go(to);
}

/**
 * 장을 그린 뒤(render 끝). 넘어가던 장이면 이어 읽고, 읽는 중에 사용자가 다른 장으로 옮겼으면 멈춘다
 * (앱 audioReset: 장을 옮기면 재생을 멈춘다). 같은 장을 다시 그렸으면(역본 바꾸기 등) 그 절 강조만 다시
 */
function ttsAfterRender() {
  if (!tts) return;
  const going = ttsGoing;
  ttsGoing = null;
  if (going && going.book === pos.book && going.chapter === pos.chapter) {
    const ch = ttsChapter();
    if (!ch.items.length) { // 이 장이 없는 역본(신약만 있는 역본 등)
      ttsStop();
      return;
    }
    Object.assign(tts, ch, { i: 0, paused: false, voice: chosenVoice(ttsVoices, ch.lang, prefs.ttsVoices) || tts.voice });
    showTtsBtn();
    ttsWake(true);
    ttsSpeak();
  } else if (tts.book === pos.book && tts.chapter === pos.chapter) {
    ttsMark(tts.items[tts.i]?.verse);
  } else {
    ttsStop();
  }
}

function ttsPauseToggle() {
  if (!tts) return;
  tts.paused = !tts.paused;
  if (tts.paused) {
    ++ttsGen;
    synth.cancel();
  } else {
    ttsSpeak(); // 멈춘 조각부터 다시
  }
  ttsWake(!tts.paused);
  showTtsBtn();
}

function ttsStop() {
  ++ttsGen;
  ttsGoing = null;
  if (synth) synth.cancel();
  tts = null;
  ttsMark(null);
  ttsWake(false);
  showTtsBtn();
}

/** 읽는 절을 칠하고, 보이지 않으면 맨 위로 스크롤한다. 장 제목(0)이면 칠하지 않는다 */
function ttsMark(verse) {
  $verses.querySelector('li.tts-now')?.classList.remove('tts-now');
  if (!verse) return;
  const li = $('v' + verse);
  if (!li) return;
  li.classList.add('tts-now');
  if (Date.now() - ttsTouched < 5000) return;
  const r = li.getBoundingClientRect(), area = viewArea();
  if (r.top < area.top || r.bottom > area.bottom) scrollToTop(li);
}

/** 읽는 동안 화면이 꺼지지 않게(꺼지면 브라우저가 읽기를 멈춘다). 지원하지 않거나 거절되면 그냥 둔다 */
async function ttsWake(on) {
  try {
    if (on && !wakeLock && navigator.wakeLock && document.visibilityState === 'visible') {
      wakeLock = await navigator.wakeLock.request('screen');
      wakeLock.addEventListener('release', () => { wakeLock = null; });
    } else if (!on && wakeLock) {
      await wakeLock.release();
      wakeLock = null;
    }
  } catch (e) {
    console.warn('wake lock', e);
  }
}

// 다른 앱에 다녀오면 화면 켜짐을 다시 잡고(보이지 않으면 저절로 풀린다), 브라우저가 읽기를 멈췄으면 그 조각부터 다시
document.addEventListener('visibilitychange', () => {
  if (document.visibilityState !== 'visible' || !tts || tts.paused || ttsGoing) return;
  ttsWake(true);
  if (!synth.speaking && !synth.pending) ttsSpeak();
});
// 본문을 만지거나 굴릴 때만 센다(▶·재생 줄 단추를 누른 것은 빼려고)
const ttsTouch = () => { ttsTouched = Date.now(); };
$main.addEventListener('touchstart', ttsTouch, { passive: true });
window.addEventListener('wheel', ttsTouch, { passive: true });

// 앱처럼 읽지 않을 때는 시작, 읽는 동안에는 속도 바꾸기. 바꾼 속도는 다음에도 쓴다(앱은 멈추면 1.0x로 돌아간다)
$ttsBtn.addEventListener('click', () => {
  if (!tts) {
    ttsStart();
    return;
  }
  prefs.ttsRate = nextSpeed(ttsRate());
  savePrefs();
  showTtsBtn();
  if (!tts.paused && !ttsGoing) ttsSpeak(); // 읽던 조각을 새 속도로 다시
});
$ttsPause.addEventListener('click', ttsPauseToggle);
$('ttsStop').addEventListener('click', ttsStop);
$('ttsPrev').addEventListener('click', () => tts && ttsMove('prev'));
$('ttsNext').addEventListener('click', () => tts && ttsMove('next'));
window.addEventListener('pagehide', () => synth?.cancel()); // 페이지를 떠난 뒤에도 읽지 않게
showTtsBtn();

// ---- 목소리 고르기(앱 Settings.showVoiceList) ----
// 언어별로 voiceURI를 prefs.ttsVoices에 남긴다(앱 saveVoice). 비우면 '폰 기본'(pickVoice가 고름).
// 앱 설정은 앱 백업에 없어서 앱과 주고받지 않는다
const $voiceBox = $('voiceBox'), $voiceList = $('voiceList');
let voicePick = null; // 창이 열려 있으면 {lang, picked: voiceURI|'', missing}
const sampleTexts = new Map(); // 역본 코드 → 창세기 1:1(미리 듣기, 앱 sampleText)
$('voiceTitle').textContent = S.ttsVoice;
$('voiceInstall').textContent = S.ttsOpenSettings;
$('voiceCancel').textContent = S.cancel;
$('voiceOk').textContent = S.ok;

/** 설정 줄과 창에 보일 "현재 성경 언어: 한국어 / 폰 기본"(앱 updateVoiceSummary) */
function voiceSummary(lang) {
  const list = voicesFor(ttsVoices, lang);
  const uri = prefs.ttsVoices?.[voiceKey(lang)];
  const i = list.findIndex((v) => v.voiceURI === uri);
  const name = i < 0 ? S.ttsVoiceDefault : voiceLabels(list, S.ttsVoiceItem, S.ttsVoiceNetwork)[i];
  return S.ttsVoiceSummary(langNameOf()(lang), name);
}

/** @param fromPlay ▶를 눌렀는데 목소리가 없을 때(앱 text_tts_no_language: 설치하시겠습니까?) */
function openVoiceBox(fromPlay = false) {
  const lang = ttsLangNow();
  ttsVoices = synth.getVoices();
  if (tts && !tts.paused) ttsPauseToggle(); // 미리 듣기가 읽던 것을 끊으므로 멈춰 둔다
  const uri = prefs.ttsVoices?.[voiceKey(lang)] || '';
  voicePick = { lang, fromPlay, picked: voicesFor(ttsVoices, lang).some((v) => v.voiceURI === uri) ? uri : '' };
  drawVoiceList();
  $voiceBox.showModal();
}

function drawVoiceList() {
  const { lang, fromPlay, picked } = voicePick;
  const list = voicesFor(ttsVoices, lang);
  const none = !list.length;
  $('voiceNote').textContent = none ? (fromPlay ? S.ttsNoLanguage : S.ttsNoVoice) : voiceSummary(lang);
  $('voiceOk').hidden = none;
  const labels = voiceLabels(list, S.ttsVoiceItem, S.ttsVoiceNetwork);
  const row = (uri, text, voice) => {
    const l = document.createElement('label');
    l.className = 'check';
    const r = document.createElement('input');
    r.type = 'radio';
    r.name = 'voicePick';
    r.checked = uri === voicePick.picked;
    // 다시 눌러도 또 들려주게 change가 아니라 click
    r.addEventListener('click', () => {
      voicePick.picked = uri;
      voiceSample(lang, voice || pickVoice(ttsVoices, lang));
    });
    l.append(r, text);
    return l;
  };
  $voiceList.replaceChildren(...(none ? [] : [row('', S.ttsVoiceDefault, null), ...list.map((v, i) => row(v.voiceURI, labels[i], v))]));
  $voiceList.hidden = none;
  // 고른 목소리가 목록에서 없어졌으면 '폰 기본'으로
  if (picked && !list.some((v) => v.voiceURI === picked)) voicePick.picked = '';
}

/** 미리 듣기: 지금 역본의 창세기 1:1. 못 읽으면 장 제목, 그것도 없으면 언어 이름 */
async function voiceSample(lang, voice) {
  const v = prefs.versions[0];
  let text = v && sampleTexts.get(v.code);
  if (!text) {
    try {
      const rows = await chapterRows(v, { book: 0, chapter: 1 });
      text = cleanForSpeech(rows?.find((r) => !r.missing)?.text);
    } catch (e) {
      console.warn(e);
    }
    text ||= chapterTitle(lang, 0, 1) || langNameOf()(lang);
    if (v) sampleTexts.set(v.code, text);
  }
  if (!$voiceBox.open) return;
  ++ttsGen; // 멈춰 둔 읽기의 옛 조각이 이어지지 않게
  synth.cancel();
  const u = new SpeechSynthesisUtterance(text);
  u.lang = utterLang(lang, voice);
  if (voice) u.voice = voice;
  u.rate = speechRate(ttsRate());
  synth.speak(u);
}

$('voiceOk').addEventListener('click', () => {
  const key = voiceKey(voicePick.lang);
  const saved = { ...prefs.ttsVoices };
  if (voicePick.picked) saved[key] = voicePick.picked;
  else delete saved[key];
  prefs.ttsVoices = saved;
  savePrefs();
  if (tts && voiceKey(tts.lang) === key) tts.voice = chosenVoice(ttsVoices, tts.lang, saved); // 이어 읽을 때부터
  $('setTtsVoiceHint').textContent = voiceSummary(voicePick.lang);
  $voiceBox.close();
});
$('voiceCancel').addEventListener('click', () => $voiceBox.close());
$('voiceInstall').addEventListener('click', () => {
  $voiceBox.close();
  openHelp('helpVoices');
});
$voiceBox.addEventListener('click', (e) => { if (e.target === $voiceBox) $voiceBox.close(); });
// 미리 듣기를 멈춘다. 읽던 것은 창을 열 때 멈춰 두었으므로 재생 줄의 ▶로 이어 듣는다
$voiceBox.addEventListener('close', () => {
  synth.cancel();
  voicePick = null;
});
// 목소리 목록이 늦게 오거나(크롬) 바뀌면 창을 다시 그린다
if (synth) synth.addEventListener?.('voiceschanged', () => { if (voicePick) drawVoiceList(); });

// ---- 책갈피 ----
// 앱 BookmarkStore·HistoryList. 역본과 상관없이 위치(책·장·절)만 남긴다. 추가는 맨 위에 보이는 절(앱 topVerseNumber)
const $bmBox = $('bmBox'), $bmList = $('bmList');
$('menuAddBookmark').textContent = S.addBookmark;
$('menuBookmarks').textContent = S.bookmarks;
$('bmTitle').textContent = S.bookmarks;
label($('bmClose'), S.close);
$('bmEmpty').textContent = S.bmEmpty;

const bmRef = (it) => S.verseRef(NAMES[it.book], it.chapter, it.verse);

async function saveBookmark() {
  const at = here();
  try {
    await addBookmark(at.book, at.chapter, at.verse);
    showToast(S.bookmarkAdded(bmRef({ book: at.book, chapter: at.chapter, verse: at.verse })));
  } catch (e) {
    console.warn(e);
    showToast(S.bookmarkFailed);
  }
}

function bmNote(text, error = false) {
  const note = $('bmNote');
  note.textContent = text;
  note.classList.toggle('error', error);
  note.hidden = !text;
}

function openBookmarks() {
  bmNote('');
  $bmList.replaceChildren();
  $bmBox.showModal();
  drawBookmarks();
}

async function drawBookmarks() {
  let rows = [];
  try {
    rows = await allBookmarks();
  } catch (e) {
    console.warn('bookmarks unavailable', e);
    bmNote(S.bmLoadFailed, true);
  }
  const items = bookmarkList(rows);
  $('bmCount').textContent = items.length;
  $('bmEmpty').hidden = items.length > 0;
  $bmList.replaceChildren(...items.map(bmItem));
}

/** 한 줄: 참조(앱처럼 위치만). 누르면 그 절로, 오른쪽 🗑 */
function bmItem(it) {
  const li = document.createElement('li');
  const btn = document.createElement('button');
  btn.type = 'button';
  btn.className = 'go';
  const ref = document.createElement('span');
  ref.className = 'sref';
  ref.textContent = bmRef(it);
  btn.append(ref);
  btn.addEventListener('click', () => {
    $bmBox.close();
    jumpTo({ book: it.book, chapter: it.chapter }, it.verse, true);
  });
  const del = document.createElement('button');
  del.type = 'button';
  del.className = 'icon del';
  del.textContent = '🗑';
  label(del, S.bmDelete(bmRef(it)));
  del.addEventListener('click', async () => {
    // 앱은 꾹 눌러 나오는 메뉴로 지우지만 웹은 단추라 잘못 누르기 쉬워서 묻는다
    if (!confirm(S.bmDeleteConfirm(bmRef(it)))) return;
    try {
      await deleteBookmark(it.book, it.chapter, it.verse);
    } catch (e) {
      console.warn(e);
      bmNote(S.bookmarkFailed, true);
      return;
    }
    drawBookmarks();
  });
  li.append(btn, del);
  return li;
}

$('bmClose').addEventListener('click', () => $bmBox.close());
$bmBox.addEventListener('click', (e) => { if (e.target === $bmBox) $bmBox.close(); });

// ---- 나의형광펜목록 ----
// 앱 UnderlineList. 모든 역본의 형광펜을 한 목록으로. 정렬은 창을 열 때마다 최근목록순(앱도 화면을 새로 열면 최근순)
const $hlBox = $('hlBox'), $hlList = $('hlList'), $hlOrder = $('hlOrder');
let hlItems = [];
$('menuHighlights').textContent = S.myHighlights;
$('hlTitle').textContent = S.myHighlights;
label($('hlClose'), S.close);
$('hlSend').textContent = S.hlSend;
$('hlDeleteAll').textContent = S.deleteAll;
$('hlEmpty').textContent = S.hlEmpty;

function hlNote(text, error = false) {
  const note = $('hlNote');
  note.textContent = text;
  note.classList.toggle('error', error);
  note.hidden = !text;
}

const verName = (code) => versionList.find((v) => v.code === code)?.name || code;
const hlRef = (it) => `${S.verseRef(NAMES[it.book], it.chapter, it.verse)} · ${verName(it.ver)}`;

/**
 * 나의형광펜목록·나의메모목록 정렬 세 가지(앱 ListOrder, 2026-12-31): 최근 만든 순, 최근 고친 순, 책장절순.
 * 앱은 메뉴 단추 하나를 눌러 돌리지만 웹은 고르기 칸이라 지금 정렬이 글로 보여서 그대로 고르기 칸에 셋을 둔다.
 * option()은 아래쪽 const라 처음 열 때 부른다
 */
const orderOptions = () => [option('recent', S.orderRecent), option('edited', S.orderEdited), option('book', S.orderBook)];
const savedOrder = (v) => (v === 'edited' || v === 'book' ? v : 'recent');

async function openHighlights() {
  hlNote('');
  // option()은 아래쪽 const라 처음 열 때 채운다(맨 위에서 부르면 아직 없다)
  if (!$hlOrder.options.length) $hlOrder.append(...orderOptions());
  $hlOrder.value = savedOrder(prefs.hlOrder); // 고른 정렬은 남긴다(앱 underline_list_order, 2026-12-31)
  $hlList.replaceChildren();
  $hlBox.showModal();
  drawHighlights();
}

async function drawHighlights() {
  const order = $hlOrder.value;
  let rows = [];
  try {
    rows = await allHighlights();
  } catch (e) {
    console.warn('highlights unavailable', e);
    hlNote(S.hlLoadFailed, true);
  }
  if ($hlOrder.value !== order) return; // 그 사이 정렬을 바꿨다
  hlItems = highlightList(rows, order);
  $('hlCount').textContent = hlItems.length;
  $('hlEmpty').hidden = hlItems.length > 0;
  $('hlSend').disabled = !hlItems.length; // 앱도 없으면 보내기 메뉴를 숨긴다
  $('hlDeleteAll').disabled = !hlItems.length;
  $hlList.replaceChildren(...hlItems.map(hlItem));
}

/** 한 줄: 참조 · 역본, 아래 칠한 본문(앱 RefListAdapter). 오른쪽 🗑 */
function hlItem(it) {
  const li = document.createElement('li');
  const btn = document.createElement('button');
  btn.type = 'button';
  btn.className = 'go';
  const ref = document.createElement('span');
  ref.className = 'sref';
  ref.textContent = hlRef(it);
  const body = document.createElement('span');
  body.className = 'htext';
  body.textContent = it.text; // 글자로만(HTML로 해석하지 않음)
  btn.append(ref, body);
  btn.addEventListener('click', () => goHighlight(it));
  const del = document.createElement('button');
  del.type = 'button';
  del.className = 'icon del';
  del.textContent = '🗑';
  label(del, S.hlDelete(S.verseRef(NAMES[it.book], it.chapter, it.verse)));
  del.addEventListener('click', async () => {
    // 앱은 꾹 눌러 삭제(확인 없음)지만 웹은 단추라 잘못 누르기 쉬워서 묻는다
    if (!confirm(S.hlDeleteConfirm(hlRef(it)))) return;
    try {
      await deleteHighlight(it.ver, it.book, it.chapter, it.verse);
    } catch (e) {
      console.warn(e);
      hlNote(S.highlightFailed, true);
      return;
    }
    drawHighlights();
    loadHighlights(); // 지금 장에 있던 것이면 본문에서도 지운다
  });
  li.append(btn, del);
  return li;
}

/**
 * 그 절로 간다. 그 역본을 지금 보고 있으면 그대로, 아니면 앱처럼 그 역본 하나로 바꾼다
 * (앱은 늘 그 역본 하나로 바꾸지만, 대조 보기 중에 보던 역본이면 대조를 풀 까닭이 없어서)
 */
function goHighlight(it) {
  if (!showVersionOf(it.ver)) {
    hlNote(S.noSuchVersion(verName(it.ver)), true);
    return;
  }
  $hlBox.close();
  jumpTo({ book: it.book, chapter: it.chapter }, it.verse);
}

/** 그 역본을 보고 있지 않으면 그 역본 하나로 바꾼다. 역본 목록에 없으면 false(역본이 비었으면 그대로 true) */
function showVersionOf(ver) {
  if (!ver || prefs.versions.some((v) => v.code === ver)) return true;
  const v = versionList.find((x) => x.code === ver);
  if (!v) return false;
  useVersions([v]);
  return true;
}

/** 목록 보내기. 앱은 공유 또는 텍스트 파일로 저장. 웹은 공유가 있으면 공유, 없으면 클립보드(결과는 note로) */
async function sendListText(text, note, copiedMsg) {
  if (typeof navigator.share === 'function') {
    try {
      await navigator.share({ text });
      return;
    } catch (e) {
      if (e.name === 'AbortError') return; // 공유 창을 그냥 닫았다
      console.warn(e);
    }
  }
  try {
    await copyText(text);
    note(copiedMsg);
  } catch (e) {
    console.warn(e);
    note(S.copyFailed, true);
  }
}

$hlOrder.addEventListener('change', () => {
  prefs.hlOrder = $hlOrder.value;
  savePrefs();
  drawHighlights();
});
$('hlSend').addEventListener('click', () => {
  if (hlItems.length) sendListText(highlightsText(hlItems, hlRef), hlNote, S.hlCopiedAll);
});
$('hlDeleteAll').addEventListener('click', async () => {
  if (!hlItems.length || !confirm(S.hlDeleteAllConfirm)) return;
  try {
    await clearHighlights();
  } catch (e) {
    console.warn(e);
    hlNote(S.highlightFailed, true);
    return;
  }
  await drawHighlights();
  hlNote(S.hlDeletedAll);
  loadHighlights();
});
$('hlClose').addEventListener('click', () => $hlBox.close());
$hlBox.addEventListener('click', (e) => { if (e.target === $hlBox) $hlBox.close(); });

// ---- 나의메모목록 ----
// 앱 MemoList. 지금 메모책의 메모를 한 목록으로. 정렬은 창을 열 때마다 책장절순(앱 기본), 검색은 입력하는 대로 거른다
// (앱 MemoFilter: 띄어 쓴 단어가 모두 참조·역본·메모 어딘가에 있으면). 메모는 3줄까지만 보이고 누르면 그 절로
const $mlBox = $('mlBox'), $mlList = $('mlList'), $mlOrder = $('mlOrder'), $mlSearch = $('mlSearch');
const ML_PAGE = 300; // 한 번에 그리는 수. 모든 절에 메모를 쓰면 3만 개가 넘어서(앱 MemoList 주석)
let mlAll = []; // 지금 메모책의 모든 메모(정렬됨). 보내기·전체삭제는 검색과 상관없이 이것(앱과 같다)
let mlShown = []; // 검색으로 걸러진 것
let mlWords = [];
let mlDrawn = 0;
let mlBook = DEFAULT_MEMO_BOOK; // 목록에 보이는 메모책(지우기·전체삭제는 여기에)
// '여러 절 메모'를 보는 중인가. 메모책과 따로 고르는 고정 항목이고 다음에 열 때도 그대로(앱 memolist_range_mode)
let mlRange = prefs.mlRange === true;
$('menuMemoList').textContent = S.myMemos;
label($('mlClose'), S.close);
$mlSearch.placeholder = S.mlSearchHint;
label($mlSearch, S.mlSearchHint);
label($('mlSearchClear'), S.mlSearchClear);
$('mlSend').textContent = S.mlSend;
$('mlDeleteAll').textContent = S.deleteAll;

function mlNote(text, error = false) {
  const note = $('mlNote');
  note.textContent = text;
  note.classList.toggle('error', error);
  note.hidden = !text;
}

const mlPlace = (it) => S.verseRef(NAMES[it.book], it.chapter, it.verse);
const mlRef = (it) => it.ref ?? (it.ver ? `${mlPlace(it)} · ${verName(it.ver)}` : mlPlace(it));
/** 지우기 묻는 말 등에 쓰는 이름. 여러 절 메모는 제목 */
const mlName = (it) => it.ref ?? mlPlace(it);

function openMemoList() {
  // 입력판에 쓰던 메모가 있으면 먼저 정리한다(목록에서 지운 메모를 입력판이 되살리지 않게)
  if (memoAt) {
    closeMemoOrAsk(openMemoList);
    return;
  }
  mlNote('');
  if (!$mlOrder.options.length) $mlOrder.append(...orderOptions());
  // 처음은 앱처럼 최근 만든 순(전에는 책장절순), 고른 정렬은 남긴다(앱 memo_list_order, 2026-12-31)
  $mlOrder.value = savedOrder(prefs.mlOrder);
  $mlSearch.value = ''; // 앱도 화면을 새로 열면 검색어가 없다
  $('mlSearchClear').hidden = true;
  $mlList.replaceChildren();
  $('mlEmpty').hidden = true;
  $('mlCount').textContent = '';
  showMlTitle();
  $mlBox.showModal();
  drawMemoList();
}

/**
 * 메모책이 둘 이상이면 제목 자리에 지금 메모책 이름을 보이고 눌러서 바꾼다. 하나뿐이면 예전 제목 그대로
 * (입력판 제목과 같은 규칙. 앱 MemoList.updateHeader)
 */
function showMlTitle() {
  const many = memoBooks.length > 1;
  const t = $('mlTitle');
  // '여러 절 메모'는 메모책이 하나여도 고를 수 있어 제목은 늘 누를 수 있다(앱 MemoList.updateHeader)
  t.textContent = `${mlRange ? S.rmListName : many ? memoBookTitle(memoBook) : S.myMemoList} ▾`;
  t.disabled = false;
  t.title = S.memoBookPick;
}

/**
 * 여러 절 메모 목록의 한 줄. 참조 자리에 보이는 제목, 직접 쓴 제목이면 뒤에 "· 책 범위"(앱 loadRanges).
 * 누르면 첫 절로 간다
 */
function rangeListItem(r) {
  const own = (r.title ?? '').trim() !== '';
  return {
    range: r, book: r.book_id, chapter: r.chapter_no, verse: r.verse_no, text: r.memo ?? '', ver: null,
    ref: own ? `${rangeTitle(r)} · ${NAMES[r.book_id]} ${rangeLabel(r)}` : rangeTitle(r),
  };
}

async function drawMemoList() {
  const order = $mlOrder.value;
  await (memoBooksReady || refreshMemoBooks());
  const book = memoBook;
  const range = mlRange;
  let rows = [];
  try {
    rows = range ? await allRangeMemos() : await allMemos();
  } catch (e) {
    console.warn('memos unavailable', e);
    mlNote(S.memoLoadFailed, true);
  }
  if ($mlOrder.value !== order || memoBook !== book || mlRange !== range) return; // 그 사이 정렬이나 메모책을 바꿨다
  mlBook = book;
  showMlTitle();
  mlAll = range ? rangeList(rows, order).map(rangeListItem) : memoList(rows, order, book);
  $('mlSend').disabled = !mlAll.length; // 앱도 없으면 보내기 메뉴를 숨긴다
  $('mlDeleteAll').disabled = !mlAll.length;
  filterMemoList();
}

/** 검색어로 걸러 처음부터 다시 그린다. 개수는 검색 중이면 '찾은 수 / 전체'(앱 updateHeader) */
function filterMemoList() {
  mlWords = memoWords($mlSearch.value);
  mlShown = mlWords.length ? mlAll.filter((it) => memoMatches(`${mlRef(it)}\n${memoPlain(it.text)}`, mlWords)) : mlAll; // 표시(**)를 뺀 글에서
  $('mlCount').textContent = mlWords.length ? `${mlShown.length} / ${mlAll.length}` : mlAll.length;
  $('mlEmpty').textContent = mlAll.length ? S.mlSearchNone : S.mlEmpty;
  $('mlEmpty').hidden = mlShown.length > 0;
  $mlList.replaceChildren();
  $mlList.scrollTop = 0;
  mlDrawn = 0;
  showMoreMemos();
}

function showMoreMemos() {
  $mlList.querySelector(':scope > .more')?.remove();
  const more = mlShown.slice(mlDrawn, mlDrawn + ML_PAGE);
  $mlList.append(...more.map(mlItem));
  mlDrawn += more.length;
  const left = mlShown.length - mlDrawn;
  if (left > 0) {
    const li = document.createElement('li');
    li.className = 'more';
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.textContent = S.more(left);
    btn.addEventListener('click', showMoreMemos);
    li.append(btn);
    $mlList.append(li);
  }
}

/** 찾은 단어를 <mark>로 칠한 글(글자로만 넣는다. HTML로 해석하지 않음) */
function markedText(el, text, words) {
  if (!words.length) {
    el.textContent = text;
    return;
  }
  for (const part of highlightParts(text, words)) {
    if (part.hit) {
      const mark = document.createElement('mark');
      mark.textContent = part.text;
      el.append(mark);
    } else {
      el.append(part.text);
    }
  }
}

/** 목록의 메모를 고친다: 여러 절 메모는 본문과 같은 창, 한 절 메모는 글 칸 하나(비우고 저장하면 지움) */
function mlEdit(it) {
  if (it.range) {
    openRangeEditor(it.range, () => drawMemoList());
    return;
  }
  const ta = memoEditor(document.createElement('div'));
  ta.classList.add('ml-edit');
  ta.style.fontFamily = mlFont(it);
  ta.value = it.text;
  const wrap = document.createElement('div');
  const tools = document.createElement('div');
  tools.className = 'mm-tools';
  tools.append(...styleButtons(ta, [S.memoStyleBold, S.memoStyleItalic]));
  wrap.append(tools, ta);
  il.openBox({
    title: mlRef(it),
    body: wrap,
    okText: S.save,
    cancelText: S.cancel,
    onOk: async () => {
      const text = ta.value;
      try {
        if (!text.trim()) await deleteMemo(it.book, it.chapter, it.verse, mlBook);
        else await saveMemo(it.book, it.chapter, it.verse, text, it.ver, mlBook);
      } catch (e) {
        console.warn(e);
        mlNote(S.memoFailed, true);
        return;
      }
      await loadMemos();   // 본문에 보이는 메모도
      await drawMemoList();
    },
  });
}

/** 목록 메모의 글꼴: 한 절 메모는 보는 메모책, 여러 절 메모는 연동할 메모책 */
const mlFont = (it) => memoFontCss(it.range ? it.range.memo_book : mlBook);

/** 목록의 메모 자리로(예전에는 줄을 누르면 바로 이렇게 갔다) */
function mlGo(it) {
  // 앱처럼 메모를 쓴 역본으로 간다. 그 역본이 없어졌으면 지금 보던 역본에서 그 절로(메모는 절에 붙은 것이라).
  // 여러 절 메모는 쓴 역본이 따로 없어 첫 절로
  if (!it.range) showVersionOf(it.ver);
  $mlBox.close();
  jumpTo({ book: it.book, chapter: it.chapter }, it.verse);
}

/** 한 줄: 참조 · 역본, 아래 메모(3줄까지, 앱 MEMO_MAX_LINES). 오른쪽 🗑 */
function mlItem(it) {
  const li = document.createElement('li');
  const btn = document.createElement('button');
  btn.type = 'button';
  btn.className = 'go';
  const ref = document.createElement('span');
  ref.className = 'sref';
  markedText(ref, mlRef(it), mlWords);
  const body = document.createElement('span');
  body.className = 'mtext';
  body.style.fontFamily = mlFont(it);
  memoInto(body, it.text, mlWords);
  btn.append(ref, body);
  // 누르면 바로 가지 않고 창에 메모 전체(JC 2026-12-27: 검색 결과처럼, 앱 MemoList와 같게). 글은 골라 복사, '그 절로 가기'
  btn.addEventListener('click', () => {
    const text = document.createElement('div');
    text.className = 'search-memo-text';
    text.style.fontFamily = mlFont(it);
    memoInto(text, it.text, mlWords, memoRefs());
    il.openBox({
      title: mlRef(it),
      body: text,
      okText: S.cmtGoVerse,
      cancelText: S.close,
      onOk: () => mlGo(it),
    });
  });
  // ✏: 그 자리에서 고치기(JC 2026-12-27. 앱은 꾹 누르기, 웹은 꾹 누르기가 글자 고르기와 겹쳐 단추로)
  const edit = document.createElement('button');
  edit.type = 'button';
  edit.className = 'icon del';
  edit.textContent = '✏\uFE0E';
  label(edit, S.mlEdit(mlName(it)));
  edit.addEventListener('click', () => mlEdit(it));
  const del = document.createElement('button');
  del.type = 'button';
  del.className = 'icon del';
  del.textContent = '🗑';
  label(del, S.mlDelete(mlName(it)));
  del.addEventListener('click', async () => {
    // 앱은 꾹 눌러 지우는 메뉴가 있지만 동작하지 않는다. 웹은 형광펜 목록처럼 단추로, 잘못 누르기 쉬워서 묻는다
    if (!confirm(S.mlDeleteConfirm(mlName(it)))) return;
    try {
      if (it.range) await deleteRangeMemo(it.range.uid);
      else await deleteMemo(it.book, it.chapter, it.verse, mlBook);
    } catch (e) {
      console.warn(e);
      mlNote(S.memoFailed, true);
      return;
    }
    // 다시 읽지 않고 빼기만 한다(그려 둔 자리와 스크롤을 그대로 두려고)
    mlAll = mlAll.filter((x) => x !== it);
    mlShown = mlShown.filter((x) => x !== it);
    mlDrawn--;
    li.remove();
    $('mlCount').textContent = mlWords.length ? `${mlShown.length} / ${mlAll.length}` : mlAll.length;
    $('mlEmpty').textContent = mlAll.length ? S.mlSearchNone : S.mlEmpty;
    $('mlEmpty').hidden = mlShown.length > 0;
    $('mlSend').disabled = !mlAll.length;
    $('mlDeleteAll').disabled = !mlAll.length;
    loadMemos(); // 지금 장에 있던 것이면 본문에서도 지운다
  });
  li.append(btn, edit, del);
  return li;
}

$mlOrder.addEventListener('change', () => {
  prefs.mlOrder = $mlOrder.value;
  savePrefs();
  drawMemoList();
});
$mlSearch.addEventListener('input', () => {
  $('mlSearchClear').hidden = !$mlSearch.value;
  filterMemoList();
});
// 키보드의 검색(Enter): 이미 걸러져 있으니 키보드만 내린다(앱과 같다)
$mlSearch.addEventListener('keydown', (e) => {
  if (e.key === 'Enter') {
    e.preventDefault();
    $mlSearch.blur();
  }
});
$('mlSearchClear').addEventListener('click', () => {
  $mlSearch.value = '';
  $('mlSearchClear').hidden = true;
  filterMemoList();
  $mlSearch.focus();
});
// 검색 중이면 Esc(뒤로)는 먼저 검색어를 지운다(앱 onBackPressed)
$mlBox.addEventListener('cancel', (e) => {
  if (!$mlSearch.value) return;
  e.preventDefault();
  $mlSearch.value = '';
  $('mlSearchClear').hidden = true;
  filterMemoList();
});
$('mlSend').addEventListener('click', () => {
  if (mlAll.length) sendListText(memosText(mlAll, mlName), mlNote, S.mlCopiedAll);
});
$('mlDeleteAll').addEventListener('click', async () => {
  if (!mlAll.length || !confirm(mlRange ? S.rmDeleteAllConfirm : S.mlDeleteAllConfirm)) return;
  try {
    // '여러 절 메모'를 보는 중이면 여러 절 메모만, 아니면 지금 메모책만(앱 deleteAllRangeMemos / deleteAllMemo(memoBook))
    if (mlRange) await clearRangeMemos();
    else await clearMemos(mlBook);
  } catch (e) {
    console.warn(e);
    mlNote(S.memoFailed, true);
    return;
  }
  await drawMemoList();
  mlNote(S.mlDeletedAll);
  loadMemos();
});
$('mlClose').addEventListener('click', () => $mlBox.close());
$mlBox.addEventListener('click', (e) => { if (e.target === $mlBox) $mlBox.close(); });

// 목록 제목을 눌러 메모책 바꾸기(앱 MemoList: MemoBookList.pick(this, this::fillList))
// 메모책들 뒤에 '여러 절 메모' 고정 항목(앱 MemoBookList.pick의 extraName)
function setMlRange(on) {
  mlRange = on;
  prefs.mlRange = on;
  savePrefs();
}
$('mlTitle').addEventListener('click', () => pickMemoBook(() => {
  setMlRange(false);
  drawMemoList();
  loadMemos();
}, { name: S.rmListName, checked: mlRange, onExtra: () => {
  setMlRange(true);
  drawMemoList();
} }));

// ---- 메모책 ----
// 앱 MemoBookList(7.6.0). 고르기(입력판·나의메모목록 제목)와 관리(추가, 이름 고치기, 순서, 삭제).
// 앱은 설정 > 메모 설정 > 메모책에서 관리하는데, 웹은 본문화면설정 아래 "메모" 묶음과 고르기 창의 [메모책 관리]에서.
const $mbPick = $('mbPick'), $mbBox = $('mbBox'), $mbList = $('mbList'), $mbEdit = $('mbEdit'), $mbName = $('mbName');
let mbPicked = null; // 고르기 창에서 다른 메모책을 골랐을 때 할 일
let mbEditing = null; // 고치는 메모책 { row(새로 만들면 null), count }
$('mbPickTitle').textContent = S.memoBooks;
$('mbPickManage').textContent = S.memoBookManage;
$('mbPickCancel').textContent = S.cancel;
$('mbTitle').textContent = S.memoBooks;
label($('mbClose'), S.close);
$('mbEditCancel').textContent = S.cancel;
$('mbEditSave').textContent = S.save;
$('mbEditDel').textContent = S.del;
label($mbName, S.memoBookName);
$('setMemoBooksLabel').textContent = S.memoBooks;
$('setMemoBooksHint').textContent = S.memoBooksHint;

function mbNote(text, error = false) {
  const note = $('mbNote');
  note.textContent = text;
  note.classList.toggle('error', error);
  note.hidden = !text;
}

/**
 * 메모책 고르기(앱 MemoBookList.pick). 다른 것을 고르면 지금 메모책을 바꾸고 onPicked. 같은 것이면 닫기만.
 * extra {name, checked, onExtra}가 있으면 메모책들 뒤에 고정 항목 하나(나의메모목록의 '여러 절 메모').
 * 메모책이 아니라 고르면 onExtra만, 그 항목이 골라져 있을 때는 지금 메모책을 다시 골라도 onPicked
 */
function pickMemoBook(onPicked, extra = null) {
  mbPicked = onPicked;
  const rows = memoBooks.map((b) => {
    const l = document.createElement('label');
    l.className = 'check';
    const r = document.createElement('input');
    r.type = 'radio';
    r.name = 'mbPick';
    r.checked = !extra?.checked && b.uid === memoBook;
    // change는 이미 고른 것을 다시 누르면 오지 않아서 click으로(그때도 닫히게)
    r.addEventListener('click', () => {
      const f = mbPicked;
      mbPicked = null;
      $mbPick.close();
      if (b.uid === memoBook && !extra?.checked) return;
      if (b.uid !== memoBook) setMemoBook(b.uid);
      f?.();
    });
    l.append(r, memoBookTitle(b.uid));
    return l;
  });
  if (extra) {
    const l = document.createElement('label');
    l.className = 'check';
    const r = document.createElement('input');
    r.type = 'radio';
    r.name = 'mbPick';
    r.checked = !!extra.checked;
    r.addEventListener('click', () => {
      mbPicked = null;
      $mbPick.close();
      if (!extra.checked) extra.onExtra();
    });
    l.append(r, extra.name);
    rows.push(l);
  }
  $('mbPickList').replaceChildren(...rows);
  $mbPick.showModal();
  $mbPick.querySelector('input:checked')?.focus();
}
$('mbPickCancel').addEventListener('click', () => $mbPick.close());
$mbPick.addEventListener('close', () => { mbPicked = null; });
$mbPick.addEventListener('click', (e) => { if (e.target === $mbPick) $mbPick.close(); });
$('mbPickManage').addEventListener('click', () => {
  $mbPick.close();
  openMemoBooks();
});

/** 메모책 관리 창. 입력판에 쓰던 메모가 있으면 먼저 정리한다(그 메모책을 지우거나 이름이 바뀌어도 꼬이지 않게) */
function openMemoBooks() {
  if (memoAt) {
    closeMemoOrAsk(openMemoBooks);
    return;
  }
  mbNote('');
  $mbList.replaceChildren();
  $mbBox.showModal();
  drawMemoBooks();
}

async function drawMemoBooks() {
  await refreshMemoBooks();
  let counts = new Map();
  try {
    counts = memoCounts(await allMemos());
  } catch (e) {
    console.warn('memos unavailable', e);
    mbNote(S.memoLoadFailed, true);
  }
  const add = document.createElement('li');
  const addBtn = document.createElement('button');
  addBtn.type = 'button';
  addBtn.className = 'go add';
  addBtn.textContent = S.memoBookAdd;
  addBtn.addEventListener('click', () => openMemoBookEdit(null, 0));
  add.append(addBtn);
  $mbList.replaceChildren(...memoBooks.map((b, i) => mbItem(b, i, counts.get(b.uid) || 0)), add);
}

/** 한 줄: 이름과 메모 수(누르면 고치기), ↑ ↓, 🗑(기본 메모책은 지울 수 없어 자리만 둔다) */
function mbItem(b, i, count) {
  const name = memoBookTitle(b.uid);
  const li = document.createElement('li');
  const go = document.createElement('button');
  go.type = 'button';
  go.className = 'go';
  const n = document.createElement('span');
  n.className = 'mname';
  n.textContent = name;
  const sum = document.createElement('span');
  sum.className = 'msum';
  sum.textContent = memoBookSummary(b, count);
  go.append(n, sum);
  go.addEventListener('click', () => openMemoBookEdit(b, count));
  const icon = (text, aria, enabled, fn) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'icon';
    btn.textContent = text;
    label(btn, aria);
    btn.disabled = !enabled;
    btn.addEventListener('click', fn);
    return btn;
  };
  li.append(go,
    icon('↑', S.memoBookMoveUp(name), i > 0, () => moveMemoBook(i, -1)),
    icon('↓', S.memoBookMoveDown(name), i < memoBooks.length - 1, () => moveMemoBook(i, 1)),
    icon('🗑', S.memoBookDelete(name), b.uid !== DEFAULT_MEMO_BOOK, () => confirmDeleteMemoBook(b, count)));
  return li;
}

/** 이름 아래 설명: 메모 수와 켜 둔 입력 방식(앱 summaryOf. 건너뛰기·다음 장은 연속 입력이 켜졌을 때만) */
function memoBookSummary(b, count) {
  const o = memoBookOptions(b);
  const parts = [S.memoBookCount(count)];
  if (o.continuous) {
    parts.push(S.memoOptions[0]);
    if (o.skipFilled) parts.push(S.memoOptions[1]);
    if (o.nextChapter) parts.push(S.memoOptions[2]);
  }
  if (o.enterSaves) parts.push(S.memoOptions[3]);
  return parts.join(' · ');
}

/** 메모책이 바뀐 뒤: 관리 창, 본문의 메모, 열려 있는 나의메모목록을 다시 */
async function afterMemoBooksChanged() {
  await drawMemoBooks();
  loadMemos();
  if ($mlBox.open) drawMemoList();
}

async function moveMemoBook(i, dir) {
  const uids = movedUids(memoBooks, i, dir);
  if (!uids) return;
  try {
    await setMemoBookOrder(uids);
  } catch (e) {
    console.warn(e);
    mbNote(S.memoBookFailed, true);
    return;
  }
  await afterMemoBooksChanged();
  // 옮긴 줄의 같은 단추에 초점을 두어 거듭 누를 수 있게(맨 끝에 닿아 꺼졌으면 반대쪽)
  const row = $mbList.children[i + dir];
  const btns = row?.querySelectorAll('.icon');
  if (btns) (btns[dir < 0 ? 0 : 1].disabled ? btns[dir < 0 ? 1 : 0] : btns[dir < 0 ? 0 : 1]).focus();
}

/** 메모책을 지우면 그 메모도 모두 지운 표시가 된다(앱 deleteMemoBook). 그래서 한 번 더 묻는다 */
async function confirmDeleteMemoBook(b, count) {
  const name = memoBookTitle(b.uid);
  if (!confirm(count > 0 ? S.memoBookDeleteConfirm(name, count) : S.memoBookDeleteConfirmEmpty(name))) return false;
  try {
    await deleteMemoBook(b.uid);
  } catch (e) {
    console.warn(e);
    mbNote(S.memoBookFailed, true);
    return false;
  }
  await afterMemoBooksChanged(); // 지운 것이 지금 메모책이었으면 refreshMemoBooks가 기본으로 되돌린다
  return true;
}

/** 추가(row가 null)와 고치기를 같이 하는 창(앱 showEditDialog: 이름과 입력 방식) */
function openMemoBookEdit(row, count) {
  mbEditing = { row, count };
  const isDefault = row?.uid === DEFAULT_MEMO_BOOK;
  $('mbEditTitle').textContent = row ? memoBookTitle(row.uid) : S.memoBookNew;
  $mbName.value = row?.name || '';
  // 기본 메모책은 비워 두면 번역된 기본 이름이 보인다(언어를 바꿔도 따라감). 그래서 힌트로 보여 준다(앱과 같다)
  $mbName.placeholder = isDefault ? S.memoBookDefault : S.memoBookName;
  $('mbEditDel').hidden = !row || isDefault;
  const opts = memoBookOptions(row);
  mbOptInputs.forEach((input, i) => { input.checked = opts[MEMO_OPTIONS[i][0]]; });
  showMbOpts();
  mbFont = row ? prefs.memoFonts?.[row.uid] || '' : '';
  showMbFont();
  updateMbSave();
  $mbEdit.showModal();
  $mbName.focus();
}

// 입력 방식 체크 4개(앱 showEditDialog). 이름 뒤에 그 옵션의 아이콘, 체크하면 굵게(입력판 제목 줄과 같은 모양)
const mbOptInputs = MEMO_OPTIONS.map((_, i) => {
  const l = document.createElement('label');
  l.className = 'check';
  const input = document.createElement('input');
  input.type = 'checkbox';
  const icon = document.createElement('span');
  icon.className = 'opt-slot';
  l.append(input, S.memoOptions[i], icon);
  $('mbOpts').append(l);
  input.addEventListener('change', showMbOpts);
  return input;
});

/** 아이콘 굵기와, 연속 입력이 꺼졌을 때 건너뛰기·다음 장을 끄기(체크 값은 남겨 다시 켤 때 그대로. 앱과 같다) */
function showMbOpts() {
  const continuous = mbOptInputs[0].checked;
  mbOptInputs.forEach((input, i) => {
    if (i === 1 || i === 2) input.disabled = !continuous;
    input.parentElement.querySelector('.opt-slot').replaceChildren(memoOptionIcon(i, input.checked));
  });
}

// 메모책 글꼴(앱 2026-12-27): 이 기기에만(prefs.memoFonts, 앱도 동기화하지 않음). 저장 단추를 눌러야 저장
let mbFont = '';
function showMbFont() {
  $('mbFont').textContent = `${S.fontLabel}: ${mbFont ? idLabel(mbFont, lang) : S.fontDefault}`;
  $('mbFont').style.fontFamily = fontCss(mbFont);
}
$('mbFont').addEventListener('click', async () => {
  // 메모는 화면 언어로 쓸 테니 맨 앞은 화면 언어 글꼴(앱과 같다)
  const id = await openFontPicker({ S, lang, current: mbFont, uiLang: lang });
  if (id == null) return;
  mbFont = id;
  showMbFont();
});

/** 메모책 글꼴 저장(기본이면 칸을 뺀다) */
function saveMemoFont(uid, id) {
  const m = { ...(prefs.memoFonts || {}) };
  if (id) m[uid] = id;
  else delete m[uid];
  if (Object.keys(m).length) prefs.memoFonts = m;
  else delete prefs.memoFonts;
  savePrefs();
}

/** 고치기 창의 체크 → { continuous, skipFilled, nextChapter, enterSaves } */
const mbOptValues = () => Object.fromEntries(MEMO_OPTIONS.map(([k], i) => [k, mbOptInputs[i].checked]));

/** 만든 메모책은 이름이 있어야 저장된다: 이름 없는 메모책 여럿은 목록에서 구별할 수 없다(앱과 같다) */
function updateMbSave() {
  const isDefault = mbEditing?.row?.uid === DEFAULT_MEMO_BOOK;
  $('mbEditSave').disabled = !isDefault && !$mbName.value.trim();
}

$mbName.addEventListener('input', updateMbSave);
// 엔터로도 저장(폼 제출). 저장 단추가 꺼져 있으면 브라우저가 제출하지 않는다
$('mbEditForm').addEventListener('submit', async (e) => {
  e.preventDefault();
  const ed = mbEditing;
  if (!ed || $('mbEditSave').disabled) return;
  const name = $mbName.value.trim();
  const opts = mbOptValues();
  $mbEdit.close();
  try {
    const font = mbFont;
    if (ed.row) await updateMemoBook(ed.row.uid, name, opts);
    const uid = ed.row ? ed.row.uid : await addMemoBook(name, opts);
    saveMemoFont(uid, font);
  } catch (err) {
    console.warn(err);
    mbNote(S.memoBookFailed, true);
    return;
  }
  await afterMemoBooksChanged();
});
$('mbEditCancel').addEventListener('click', () => $mbEdit.close());
$('mbEditDel').addEventListener('click', async () => {
  const ed = mbEditing;
  if (!ed?.row) return;
  $mbEdit.close();
  await confirmDeleteMemoBook(ed.row, ed.count);
});
$mbEdit.addEventListener('close', () => { mbEditing = null; });
$('mbClose').addEventListener('click', () => $mbBox.close());
$mbBox.addEventListener('click', (e) => { if (e.target === $mbBox) $mbBox.close(); });
$('setMemoBooks').addEventListener('click', openMemoBooks);
// 설정 > 주석(앱 본문화면설정 > 주석): 받은 주석이 있을 때만 보이고, 요약은 켠 주석 이름을 한 줄에 하나
$('setCmtLabel').textContent = S.cmtPref;
function updateCmtSetting() {
  $('setCmt').hidden = !cmt.hasInstalled();
  $('setCmtHint').textContent = cmt.summary();
}
$('setCmt').addEventListener('click', () => cmt.openSettings());
$('selCmt').textContent = S.cmtButton; // 동작 바는 좁아 짧은 이름(앱 원문분해 팝업의 '주석' 단추 문구)
label($('selCmt'), S.cmtMenu);
$('selCmt').addEventListener('click', () => {
  const verse = [...selected][0];
  if (!verse) return;
  clearSelection();
  cmt.show(pos.book, pos.chapter, verse);
});
// 다른 기기에서 읽던 곳 제안 켜고 끄기(앱 9zv: 기기마다 따로, 끄면 묻지 않기만 하고 바로 옮기지는 않는다)
$('syncAskPosLabel').textContent = S.syncAskPos;
$('syncAskPos').checked = prefs.syncAskPos !== false;
$('syncAskPos').addEventListener('change', (e) => {
  prefs.syncAskPos = e.target.checked;
  savePrefs();
});
// 구글 드라이브 동기화(설정 맨 아래 > 동기화, syncUi.js). syncApi.changed(): 넣은 역본이 바뀌었다(파일째 올리려고)
const syncApi = setupSync($, S, {
  deviceInfo: syncDeviceInfo, askConflicts: askSyncConflicts, changed: () => reloadUserData(), suggest: syncSuggest,
  positionAt: () => prefs.posAt || 0, // 떠날 때 읽던 곳만 바뀌었어도 올린다
  when: (at) => new Date(at).toLocaleString(lang, { dateStyle: 'medium', timeStyle: 'short' }),
  serverCodes: () => serverList.map((v) => v.code),
  ask: (text, yes, no) => askSync(text, yes, no),
  suggestBibles: syncSuggestBibles,
  downloadBibles: (list, fetchOne) => downloadBibles(list, fetchOne),
  hasBible: (code) => localList.some((l) => codeKey(l.code) === codeKey(code)),
  // 앱 MemoBookList.otherBooksSummary: 지금 메모책이 아닌 것만, 메모책 목록 순서로 "이름 수"
  otherBooks: (counts) => memoBooks.filter((b) => b.uid !== memoBook && counts?.[b.uid] > 0)
    .map((b) => `${memoBookTitle(b.uid)} ${counts[b.uid]}`).join(', ') || null,
  // 동기화를 마쳤으면 '오래 백업 안 함' 알림은 필요 없다(기록이 드라이브에도 있다). 새 버전·DB 막힘 알림은 그대로
  synced: () => { if (updateBarKind === 'backup') hideUpdateBar(); },
});

// ---- 성경읽기통계 ----
// 앱 ReadCheckTable: 역본 하나를 골라 전체·구약·신약과 66권의 읽은 장 수·퍼센트·막대. 앱처럼 받아 둔 역본에서 고르고,
// 지운 역본이라도 읽음 기록이 남아 있으면 목록에 넣는다(기록은 역본 파일과 따로 남으므로). 책을 누르면 그 책의 장 고르기
const $statsBox = $('statsBox'), $statsVer = $('statsVer'), $statsList = $('statsList');
$('menuStats').textContent = S.readStats;
$('statsTitle').textContent = S.readStats;
label($('statsClose'), S.close);
label($statsVer, S.version);
$('statsDone').textContent = S.close;
$('statsReset').textContent = S.statsReset;

async function openStats() {
  $('statsNote').hidden = true;
  $statsVer.replaceChildren();
  $statsList.replaceChildren();
  $statsBox.showModal();
  await refreshCached();
  let withData = [];
  try {
    withData = await versWithReadChecks();
  } catch (e) {
    console.warn('read checks unavailable', e);
  }
  const list = pickableVersions(versionList, cachedSet, prefs.versions.map((v) => v.code), cacheOk);
  for (const code of withData) {
    if (!list.some((v) => v.code === code)) list.push(versionList.find((v) => v.code === code) || { code, name: code });
  }
  $statsVer.replaceChildren(...list.map((v) => option(v.code, v.name)));
  $statsVer.value = prefs.versions[0]?.code || list[0]?.code || '';
  $statsVer.disabled = !list.length;
  drawStats();
}

async function drawStats() {
  const code = $statsVer.value;
  $('statsReset').disabled = !code;
  let set = new Set();
  if (code) {
    try {
      set = (await loadReadSets([code])).get(code);
    } catch (e) {
      console.warn('read checks unavailable', e);
    }
    if ($statsVer.value !== code) return; // 그 사이 다른 역본을 골랐다
  }
  const st = readStats(set);
  $('statsAll').textContent = percent(st.all.read, st.all.total) + '%';
  $statsList.replaceChildren(
    statRow(S.statsTotal, st.all), statRow(S.ot, st.ot), statRow(S.nt, st.nt),
    ...st.books.map((b, i) => statRow(NAMES[i], b, i)),
  );
}

/** 한 줄: 이름과 "읽은 장 / 전체 · %" + 막대(앱 read_check_table_item). 다 읽으면 읽음 색, 읽는 중이면 읽는 중 색 */
function statRow(name, { read, total }, book) {
  const li = document.createElement('li');
  const row = document.createElement(book === undefined ? 'div' : 'button');
  row.className = book === undefined ? 'stat summary' : 'stat';
  const top = document.createElement('span');
  top.className = 'stat-top';
  const n = document.createElement('span');
  n.className = 'stat-name';
  n.textContent = name;
  const v = document.createElement('span');
  v.className = 'stat-value';
  v.textContent = S.statsValue(read, total, percent(read, total));
  top.append(n, v);
  const bar = document.createElement('span');
  bar.className = 'stat-bar';
  const fill = document.createElement('span');
  fill.className = read >= total && total > 0 ? 'done' : '';
  fill.style.width = (total ? (read / total) * 100 : 0) + '%';
  bar.append(fill);
  row.append(top, bar);
  if (book !== undefined) {
    row.addEventListener('click', () => {
      $statsBox.close();
      openPicker(() => showChapters(book));
    });
  }
  li.append(row);
  return li;
}

$statsVer.addEventListener('change', () => {
  $('statsNote').hidden = true;
  drawStats();
});
$('statsReset').addEventListener('click', async () => {
  const code = $statsVer.value;
  if (!code || !confirm(S.statsResetConfirm($statsVer.selectedOptions[0]?.textContent || code))) return;
  const note = $('statsNote');
  try {
    await clearReadChecks(code);
    readSets.delete(code);
    note.textContent = S.statsResetDone;
    note.classList.remove('error');
  } catch (e) {
    console.warn(e);
    note.textContent = S.readCheckFailed;
    note.classList.add('error');
  }
  note.hidden = false;
  drawStats();
  updateReadCheck();
});
$('statsClose').addEventListener('click', () => $statsBox.close());
$('statsDone').addEventListener('click', () => $statsBox.close());
$statsBox.addEventListener('click', (e) => { if (e.target === $statsBox) $statsBox.close(); });

// ---- 본문화면설정 ----
// 앱 설정의 "본문화면설정"(화면 구성, 색) 중 웹에 맞는 것. 앱처럼 바꾸면 바로 적용하고 저장한다.
// - 책·장 바를 아래에 표시(header_bottom_preference, 새로 설치하면 켜짐): 아래가 기본. 2단계부터 위쪽이었지만
//   앱과 같게 모두 아래로 시작한다(barTop이 true일 때만 위). 처음에는 메뉴에 바로 두었다가 앱처럼 여기로 옮겼다
// - 역본대조를 1단으로 보기: 역본대조보기 창의 체크와 같은 값
// - 역본명 보이기(앱 "여백 및 역본명 제거"의 반대)는 뺐다(2026-12-21 JC): 칸마다의 이름은 '함께 읽을 성경 이름'(성경 이름 표시)의 이름 표로만
// - 글자색·배경색: 본문 화면만(바·창은 테마 색). 고르지 않았으면 테마(밝게/어둡게)를 따른다
const root = document.documentElement;

/** 기기(브라우저) 언어가 오른쪽부터 쓰는 언어인가. 원문 단어 왼쪽부터의 처음 값에 쓴다(앱 VerseSide.uiRtl) */
// 함수 선언(끌어올림)이어야 한다: 시작할 때 퀵 아이콘을 만드는 코드(quickOn('words_ltr'))가 이 줄보다 앞에서 부른다.
// const 화살표 함수였을 때 33a6fce부터 모든 시작이 'Cannot access uiRtl before initialization'으로 멈췄다(2026-12-22)
function uiRtl() { return isRtlLang(navigator.languages?.[0] || navigator.language); }
function applyView() {
  root.classList.toggle('bar-top', !!prefs.barTop);
  // 바가 아래면 ☰ 메뉴가 ☰ 위로 펼쳐지므로 차례를 뒤집어 앞 항목을 ☰ 가까이(앱 8.0.8 menu_main_reverse_preference)
  root.classList.toggle('menu-rev', !!prefs.menuReverse && !prefs.barTop);
  const fg = validColor(prefs.fontColor), bg = validColor(prefs.bgColor);
  if (fg) root.style.setProperty('--page-fg', fg); else root.style.removeProperty('--page-fg');
  if (bg) root.style.setProperty('--page-bg', bg); else root.style.removeProperty('--page-bg');
  // 바·메뉴·창도 고른 배경의 밝기를 따른다(2026-12-19 JC, 앱 '상태바를 본문 배경색으로'와 비슷하게).
  // 배경을 고르지 않았으면 기기 모드 그대로. css 맨 위의 :root.ui-dark / .ui-light
  // 절 번호 위치(자동이면 클래스 없음: 오른쪽 읽기 줄만 오른쪽)와 절 정렬. 배치는 css "절 번호 위치·절 정렬"
  const side = numSide(prefs.numSide);
  root.classList.toggle('num-left', side === 'left');
  root.classList.toggle('num-right', side === 'right');
  const align = verseAlign(prefs.verseAlign);
  for (const a of VERSE_ALIGNS) root.classList.toggle('align-' + a, a === align);
  // 본문 줄 간격·절 사이 간격(spacing.js)과 절 구분선(앱 8.0.9 따라가기). css "줄 간격·절 사이 간격"
  const gap = spacingEm(prefs.verseSpacing, prefs.lineSpacing);
  root.style.setProperty('--line-h', String(lineHeight(prefs.lineSpacing)));
  root.style.setProperty('--verse-gap', gap.verse + 'em');
  root.style.setProperty('--version-gap', gap.version + 'em');
  root.style.setProperty('--stacked-gap', gap.stacked + 'em');
  root.classList.toggle('verse-divider', !!prefs.verseDivider);
  root.classList.toggle('night', !!prefs.night); // 책·장 바 단추 테두리 없애기(css)
  applyAppFont();
  const ui = uiScheme(prefs.bgColor);
  root.classList.toggle('ui-dark', ui === 'dark');
  root.classList.toggle('ui-light', ui === 'light');
  for (const m of document.querySelectorAll('meta[name="theme-color"]')) {
    const dark = ui ? ui === 'dark' : m.media.includes('dark');
    // 책·장 바 색(본문 배경, 고르지 않았으면 --bg)과 같게(브라우저 주소창·상태바)
    m.content = bg || (dark ? '#121212' : '#ffffff');
  }
  // 메모 글자색(앱 memocolor). 고르지 않았으면 css가 본문 글자색을 흐리게(--page-muted)
  const mc = validColor(prefs.memoColor);
  if (mc) root.style.setProperty('--memo-fg', mc); else root.style.removeProperty('--memo-fg');
  // 형광펜 모양·색. 고르지 않은 색은 CSS가 바탕색에 맞춰 섞는다(css "형광펜")
  for (const [cls, on] of styleClasses(prefs.hlStyle)) root.classList.toggle(cls, on);
  const hb = validColor(prefs.hlColor), hf = validColor(prefs.hlTextColor);
  if (hb) root.style.setProperty('--hl-bg', hb); else root.style.removeProperty('--hl-bg');
  if (hf) root.style.setProperty('--hl-fg', hf); else root.style.removeProperty('--hl-fg');
  colorVerses(); // 배경이 바뀌면 역본 글자색이 읽히는지 다시 본다
  // 주석·원문분해·사전 팝업 바탕과 큰 팝업(70% 이상)의 반투명 ◀ ▶(설정 > 주석·원문분해 설정, 앱 7.8.7)
  const pp = popupPrefs(prefs);
  root.style.setProperty('--popup-mix', BG_MIX[pp.bg] + '%');
  root.classList.toggle('popup-tall', pp.height >= TALL);
}
applyView();
// 배경을 고르지 않았으면 테마(밝게/어둡게)를 따르므로, 기기 테마가 바뀔 때도 다시 본다
matchMedia('(prefers-color-scheme: dark)').addEventListener('change', colorVerses);

label($('settingsClose'), S.close);
label($('settingsBack'), S.back);
$('groupScreen').textContent = S.groupScreen;
$('groupReading').textContent = S.groupReading;

// 설정의 하위 화면. 순서와 이름은 앱 preferences.xml의 PreferenceScreen(본문화면설정, 테마와 글자, 주석·원문분해 팝업,
// 메모, 형광펜, 음성, 목록 관리, 메뉴). 앱의 데이터 관리 화면은 웹에서는 ☰ 데이터 관리 창이라 여기 두지 않는다
const SET_PAGES = [
  ['screen', S.viewerSettings],
  ['theme', S.prefThemeText],
  ['popup', S.groupCmt],
  ['memo', S.prefMemo],
  ['highlight', S.groupHighlight],
  ['tts', S.groupTts],
  ['list', S.prefList],
  ['menu', S.prefMenu],
];
$('setMenu').replaceChildren(...SET_PAGES.map(([page, title]) => {
  const b = document.createElement('button');
  b.type = 'button';
  b.className = 'setting nav';
  b.dataset.page = page;
  b.textContent = title;
  b.addEventListener('click', () => showSetPage(page));
  return b;
}));
// 데이터 관리(앱 설정 맨 끝 text_title_pref_3, 메뉴 설정 다음). 하위 화면이 아니라 데이터 관리 창을 설정 위에 띄운다
// (닫으면 설정으로). 2026-12-19 ☰의 성경·주석 다운로드·데이터 관리를 처음부터 숨기면서 들어가는 길로 넣었다
{
  const b = document.createElement('button');
  b.type = 'button';
  b.className = 'setting nav';
  b.id = 'setDataManage';
  b.textContent = S.backupMenu;
  b.addEventListener('click', () => openBackupBox());
  $('setMenu').append(b);
}
function setMenuRow(page) {
  return $('setMenu').querySelector(`[data-page="${page}"]`);
}

/**
 * 창 안의 첫 화면(목록)과 하위 화면 바꾸기. 설정 창과 데이터 관리 창이 같이 쓴다(앱 설정 화면처럼).
 * pages: 하위 화면 요소들(data-page, 첫 화면은 data-page=""), title(page): 머리 줄 제목, row(page): 목록의 그 줄.
 * ← 단추와 Esc(뒤로 가기)는 하위 화면이면 먼저 목록으로. 돌려주는 show(page)는 ''이면 목록
 */
function pagedBox({ box, back, heading, body, pages, title, row, onShow, parent }) {
  // parent(page): 하위 화면 안의 하위 화면이면 그 위 화면(메뉴 설정 > 메인 메뉴·퀵 메뉴). 없으면 목록('')
  const up = (page) => (page && parent?.(page)) || '';
  function show(page) {
    const from = box.dataset.page || '';
    box.dataset.page = page;
    for (const el of box.querySelectorAll(pages)) el.hidden = el.dataset.page !== page;
    heading.textContent = title(page);
    back.classList.toggle('off', !page); // 숨기지 않고 자리는 남긴다(제목이 가운데에 있게)
    body.scrollTop = 0;
    onShow?.(page);
    // 목록으로 돌아오면 방금 본 줄에 초점(키보드로 다음 화면을 고르기 쉽게)
    if (from && up(from) === page) (page ? box.querySelector(`[data-sub="${from}"]`) : row(from))?.focus();
  }
  back.addEventListener('click', () => show(up(box.dataset.page)));
  box.addEventListener('cancel', (e) => {
    if (!box.dataset.page) return;
    e.preventDefault();
    show(up(box.dataset.page));
  });
  return show;
}
const showSetPage = pagedBox({
  box: $('settingsBox'), back: $('settingsBack'), heading: $('settingsTitle'), body: $('settingsBody'), pages: '.set-page',
  title: (page) => (!page ? S.settingsMenu : SET_SUB[page] ? SET_SUB[page][1] : SET_PAGES.find(([p]) => p === page)[1]),
  row: setMenuRow,
  parent: (page) => SET_SUB[page]?.[0],
  onShow: (page) => {
    if (page === 'menuMain') drawMenuPrefs();
    if (page === 'quick') quickActive = activeOf(prefs); // 창을 열 때마다 체크한 것을 사용 중으로
    if (page === 'menu' || page === 'quick') drawQuickPrefs();
  },
});
// 메뉴 설정 안의 하위 화면: 페이지 → [위 화면, 제목]
const SET_SUB = { menuMain: ['menu', S.menuMain], quick: ['menu', S.quickMenu] };
for (const b of document.querySelectorAll('#settingsBox [data-sub]')) b.addEventListener('click', () => showSetPage(b.dataset.sub));
$('setMenuMainRow').textContent = S.menuMain;
$('setQuickRow').textContent = S.quickMenu;
$('quickHint').textContent = S.quickMenuHint;
$('setQuickKeepLabel').textContent = S.quickKeepOpen;
$('setQuickKeep').addEventListener('change', (e) => {
  prefs.quickKeepOpen = e.target.checked;
  savePrefs();
});
$('quickAboutOk').textContent = S.ok;
$('quickAboutOk').addEventListener('click', () => $('quickAbout').close());
// 기능마다 체크. 줄마다 바에 보일 모양을 앞에, 오른쪽 끝에 순서 손잡이 ≡(JC 2026-12-19, 앱과 같음)
// 앱 8.0.9처럼 '사용 중'(쓰는 기능, 손잡이로 순서)과 여섯 묶음(쓰지 않는 기능, 고정 차례, 처음엔 접힘)으로 나눈다.
// 웹은 체크하는 즉시 저장하지만(앱은 확인), 줄은 '체크한 것 모으기'·'해제한 것 빼기'를 누르거나 창을 다시 열 때만 옮긴다:
// 누르자마자 줄이 다른 곳으로 가면 실수로 누른 것을 되돌리기 어렵다(앱과 같은 까닭)
let quickActive = []; // 창에 보이는 사용 중 차례(창을 열 때 activeOf로)
const quickRows = new Map(QUICK_ITEMS.map((m) => {
  const row = document.createElement('div');
  row.className = 'quick-row';
  row.dataset.quick = m;
  const l = document.createElement('label');
  l.className = 'setting quick-opt';
  const r = document.createElement('input');
  r.type = 'checkbox';
  r.name = 'quickItem';
  r.value = m;
  r.addEventListener('change', () => {
    prefs.quickItems = quickChecked();
    prefs.quickOrder = orderFrom(quickActive, prefs.quickItems); // 모으지 않은 체크도 바에는 바로(사용 중 뒤에)
    savePrefs();
    applyQuick();
    drawQuickPrefs();
  });
  const icon = document.createElement('span');
  icon.className = 'quick-icon';
  icon.innerHTML = quickIcon(m);
  const name = document.createElement('span');
  name.textContent = quickName(m);
  l.append(r, ' ', icon, ' ', name);
  const grip = document.createElement('button');
  grip.type = 'button';
  grip.className = 'icon quick-grip';
  grip.innerHTML = svgIcon('M20 9H4v2h16V9zM4 15h16v-2H4v2z');
  label(grip, `${S.quickDrag}: ${quickName(m)}`);
  dragQuickRow(row, grip);
  // 손잡이 바로 앞의 ?: 누르면 그 기능이 하는 일(2026-12-20 JC, 앱과 같음. 손잡이 옆이라 이름 길이와 상관없이 한 세로줄)
  const help = document.createElement('button');
  help.type = 'button';
  help.className = 'icon quick-help';
  help.innerHTML = svgIcon('M11 18h2v-2h-2v2zm1-16C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zm0-14c-2.21 0-4 1.79-4 4h2c0-1.1.9-2 2-2s2 .9 2 2c0 2-3 1.75-3 5h2c0-2.25 3-2.5 3-5 0-2.21-1.79-4-4-4z');
  label(help, `${S.quickHelp}: ${quickName(m)}`);
  help.addEventListener('click', () => {
    $('quickAboutTitle').textContent = quickName(m);
    $('quickAboutText').textContent = S.quickAbout[m];
    $('quickAbout').showModal();
  });
  row.append(l, help, grip);
  return [m, row];
}));
// 체크 상자는 줄 지도에서 찾는다: 줄이 문서에 붙기 전(창을 처음 열 때)에는 document에서 찾을 수 없다
const quickBoxes = () => [...quickRows.values()].map((r) => r.querySelector('input'));
const quickChecked = () => quickBoxes().filter((x) => x.checked).map((x) => x.value);
// 목록의 뼈대: 홀로 있는 번개 자리, 사용 중 머리·줄들, 묶음마다 접는 머리·줄들. 한 번만 만들고 줄만 옮긴다
// (체크할 때마다 다시 만들면 누른 체크 상자가 문서에서 빠져 포커스를 잃는다)
const quickSolo = document.createElement('div');
const quickInUseHead = document.createElement('h4');
quickInUseHead.className = 'quick-head';
const quickActiveBox = document.createElement('div');
quickActiveBox.className = 'quick-active';
const quickGroupBoxes = QUICK_GROUPS.map((_, g) => {
  const head = document.createElement('button');
  head.type = 'button';
  head.className = 'quick-head quick-fold';
  const box = document.createElement('div');
  box.className = 'quick-group';
  head.addEventListener('click', () => {
    const open = new Set(prefs.quickOpenGroups || []);
    if (open.has(g)) open.delete(g); else open.add(g);
    prefs.quickOpenGroups = [...open].sort();
    savePrefs();
    drawQuickPrefs();
  });
  return { head, box };
});
$('quickList').replaceChildren(quickSolo, quickInUseHead, quickActiveBox, ...quickGroupBoxes.flatMap((x) => [x.head, x.box]));
// 목록 위의 도구 단추: 모두 해제(번개만 남김, 앱과 같음) · 해제한 것 빼기 · 체크한 것 모으기
for (const [id, text, act] of [
  ['quickClearAll', S.parallelClearAll, () => {
    for (const r of quickBoxes()) r.checked = r.value === QUICK_BOLT;
    prefs.quickItems = quickChecked();
  }],
  ['quickRemoveUnchecked', S.quickRemoveUnchecked, () => { quickActive = removeUnchecked(quickActive, quickChecked()); }],
  ['quickGather', S.quickGather, () => { quickActive = gatherChecked(quickActive, quickChecked()); }],
]) {
  $(id).textContent = text;
  $(id).addEventListener('click', () => {
    act();
    prefs.quickOrder = orderFrom(quickActive, quickChecked());
    savePrefs();
    applyQuick();
    drawQuickPrefs();
  });
}
/** 사용 중 줄의 지금 차례를 순서로 저장하고 바·펼친 줄에 바로 반영 */
function saveQuickOrder() {
  quickActive = [...quickActiveBox.children].map((r) => r.dataset.quick);
  prefs.quickOrder = orderFrom(quickActive, quickChecked());
  savePrefs();
  applyQuick();
  drawQuickPrefs();
}
/** 끌 수 있는 줄: 사용 중 안의, 번개가 아닌 줄(번개는 늘 맨 앞에 고정) */
const quickMovable = (row) => row?.parentElement === quickActiveBox && row.dataset.quick !== QUICK_BOLT;
/**
 * 손잡이를 잡고 끌기(마우스·터치 모두 pointer 이벤트): 손가락이 이웃 줄의 가운데를 넘으면 그 줄과 자리를 바꾼다.
 * 놓으면 저장. 키보드는 손잡이에서 ↑↓로 한 칸씩. 사용 중 안에서만
 */
function dragQuickRow(row, grip) {
  let dragging = false, done = null;
  grip.addEventListener('pointerdown', (e) => {
    if (!quickMovable(row)) return;
    dragging = true;
    grip.setPointerCapture(e.pointerId);
    row.classList.add('dragging');
    e.preventDefault();
  });
  // 줄을 꾹 눌러도 끈다(앱 2026-12-20). 그때는 줄이 움직임을 받는다. 묶음의 줄은 끌지 않는다
  longPressDrag(row, (e, end) => {
    if (!quickMovable(row)) { end(); return; }
    dragging = true;
    done = end;
    row.setPointerCapture(e.pointerId);
    row.classList.add('dragging');
  }, '.grip, .quick-grip, .quick-help');
  const onMove = (e) => {
    if (!dragging) return;
    const prev = row.previousElementSibling, next = row.nextElementSibling;
    // 잡은 줄을 옮기면 손잡이가 문서에서 잠깐 빠져 pointer capture가 풀리므로 이웃 줄을 반대편으로 옮긴다
    if (quickMovable(prev)) { const b = prev.getBoundingClientRect(); if (e.clientY < b.top + b.height / 2) { row.after(prev); return; } }
    if (next) { const b = next.getBoundingClientRect(); if (e.clientY > b.top + b.height / 2) row.before(next); }
    // 창 끝 가까이면 그쪽으로 스크롤
    let sc = $('quickList').parentElement;
    while (sc && !(sc.scrollHeight > sc.clientHeight && /auto|scroll/.test(getComputedStyle(sc).overflowY))) sc = sc.parentElement;
    if (!sc) return;
    const r = sc.getBoundingClientRect();
    if (e.clientY < r.top + 40) sc.scrollTop -= 8;
    else if (e.clientY > r.bottom - 40) sc.scrollTop += 8;
  };
  const end = () => {
    if (!dragging) return;
    dragging = false;
    row.classList.remove('dragging');
    done?.();
    done = null;
    saveQuickOrder();
  };
  for (const t of [grip, row]) {
    t.addEventListener('pointermove', onMove);
    t.addEventListener('pointerup', end);
    t.addEventListener('pointercancel', end);
  }
  grip.addEventListener('keydown', (e) => {
    if (!quickMovable(row)) return;
    const list = [...quickActiveBox.children], i = list.indexOf(row);
    const to = e.key === 'ArrowUp' ? i - 1 : e.key === 'ArrowDown' ? i + 1 : -1;
    if (to < 0 || to >= list.length || !quickMovable(list[to])) return;
    e.preventDefault();
    quickActiveBox.replaceChildren(...moveItem(list, i, to));
    grip.focus();
    saveQuickOrder();
  });
}
/** box의 줄을 keys 차례로(같으면 건드리지 않아 포커스를 지킨다) */
function placeQuickRows(box, keys) {
  if ([...box.children].map((r) => r.dataset.quick).join() !== keys.join()) box.replaceChildren(...keys.map((m) => quickRows.get(m)));
}
function drawQuickPrefs() {
  const items = quickItems(prefs);
  for (const r of quickBoxes()) r.checked = items.includes(r.value);
  const bolt = quickActive.includes(QUICK_BOLT);
  placeQuickRows(quickSolo, bolt ? [] : [QUICK_BOLT]);
  placeQuickRows(quickActiveBox, quickActive);
  quickInUseHead.textContent = `${S.quickInUse} (${quickActive.length})`;
  const open = new Set(prefs.quickOpenGroups || []);
  quickGroupBoxes.forEach(({ head, box }, g) => {
    const shown = groupShown(g, quickActive), on = shown.filter((m) => items.includes(m)).length;
    // 접힌 묶음에도 체크한 것이 있으면 보이게: ✓개수와 강조색(앱과 같음)
    head.textContent = `${open.has(g) ? '▾' : '▸'} ${S.quickGroups[g]}${on ? ` ✓${on}` : ''} (${shown.length})`;
    head.classList.toggle('has-on', on > 0);
    head.setAttribute('aria-expanded', open.has(g));
    head.hidden = !shown.length;
    box.hidden = !open.has(g) || !shown.length;
    placeQuickRows(box, shown);
  });
  quickRows.get('bar_bottom').querySelector('.quick-icon').innerHTML = quickIcon('bar_bottom'); // 지금 바 자리에 따른 화살표
  // 다음 값·켜진 설정을 그린 아이콘(앱 설정 창 줄도 QuickMenu.icon(m, sp))
  for (const k of [...DYN_QUICK, ...NAME_QUICK, ...QUICK_TOGGLES]) {
    const icon = quickRows.get(k)?.querySelector('.quick-icon');
    if (icon) icon.innerHTML = quickIcon(k);
  }
  $('setQuickKeep').checked = !!prefs.quickKeepOpen;
  $('setQuickNow').textContent = items.length ? items.map(quickName).join(', ') : S.quickNone;
}
$('setBarBottomLabel').textContent = S.barBottom;
$('setMenuReverseLabel').textContent = S.menuReverse;
$('setMenuIconsLabel').textContent = S.menuIcons;
$('setMenuReverseHint').textContent = S.menuReverseHint;
$('setVerseAfterBookLabel').textContent = S.verseAfterBook;
$('setUpdateNoticeLabel').textContent = S.updateNotice;
$('setUpdateNoticeHint').textContent = S.updateNoticeHint;
$('setVerseAfterBookHint').textContent = S.verseAfterBookHint;
$('setOneColumnLabel').textContent = S.oneColumn;
$('setOneColumnHint').textContent = S.oneColumnHint;
$('setBookNamesLabel').textContent = S.versionBookNames;
$('setBookNamesHint').textContent = S.versionBookNamesHint;
$('setMemoMarkLabel').textContent = S.memoMarkHidden;
$('setMemoMarkHint').textContent = S.memoMarkHiddenHint;
$('fontColorLabel').textContent = S.fontColor;
$('bgColorLabel').textContent = S.bgColor;
$('colorSample').textContent = S.colorSample;
$('colorReset').textContent = S.colorReset;
$('themeLabel').textContent = S.theme;
$('themeExtraLabel').textContent = S.themeExtra;
$('themeExtra').addEventListener('change', (e) => {
  prefs.themeExtra = e.target.checked; // 앱 PREF_THEME_EXTRA, 기본 켬. 앱은 테마를 고를 때 저장하지만 웹은 바로
  savePrefs();
});

/** 테마 목록(앱 showThemeDialog): 줄마다 그 테마의 배경·글자색으로, 이름 뒤에 메모 색 Aa와 형광펜 견본 Aa. 지금 테마에 ✓ */
function drawThemes() {
  const cur = themeOf(prefs.fontColor, prefs.bgColor);
  const chosen = validColor(prefs.fontColor) || validColor(prefs.bgColor);
  // 색을 고르지 않았으면(기기 모드) 아무것도 쓰지 않는다: '사용자 지정'은 직접 고른 색일 때만
  $('themeNow').textContent = cur ? S.readerThemes[cur] : chosen ? S.themeCustom : '';
  $('themeList').replaceChildren(...READER_THEMES.map((t) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'theme';
    b.dataset.key = t.key;
    b.style.background = t.bg;
    b.style.color = t.fg;
    b.setAttribute('aria-pressed', String(cur === t.key));
    const name = document.createElement('span');
    name.className = 'tname';
    name.textContent = (cur === t.key ? '✓ ' : '') + S.readerThemes[t.key];
    const memoAa = document.createElement('span');
    memoAa.textContent = 'Aa';
    memoAa.style.color = t.memo;
    const hlAa = document.createElement('span');
    hlAa.className = 'thl';
    hlAa.textContent = 'Aa';
    hlAa.style.color = t.hlText;
    hlAa.style.background = t.hlBg;
    memoAa.setAttribute('aria-hidden', 'true');
    hlAa.setAttribute('aria-hidden', 'true');
    b.append(name, memoAa, hlAa);
    b.addEventListener('click', () => pickTheme(t.key));
    return b;
  }));
}

/** 테마 고르기(앱 applyTheme): 배경·글자색, 함께 바꾸기면 메모·형광펜 색도. 형광펜 모양·읽음 색은 그대로 */
function pickTheme(key) {
  forgetNight();
  Object.assign(prefs, themePrefs(key, prefs.themeExtra !== false));
  // 마지막에 고른 밝은·어두운 테마(예전 퀵 메뉴 밝게/어둡게가 쓰던 값, 지금은 남겨만 둔다)
  const t = READER_THEMES.find((x) => x.key === key);
  prefs[uiScheme(t.bg) === 'dark' ? 'lastDarkTheme' : 'lastLightTheme'] = key;
  savePrefs();
  applyView();
  showColorInputs();
  $('themeList').querySelector(`[data-key="${key}"]`)?.focus(); // 다시 그려도 고른 줄에 초점
}

// 메모 색(앱 memocolor, 메모 설정)
$('memoColorLabel').textContent = S.memoColor;
$('memoSample').textContent = S.colorSample;
$('memoColorReset').textContent = S.colorReset;
/** 고르지 않았으면 지금 보이는 메모 색(본문 글자색을 흐리게 한 색)을 견본에서 읽어 넣는다 */
function showMemoColorInput() {
  $('memoColorInput').value = validColor(prefs.memoColor)
    || cssColorToHex(getComputedStyle($('memoSample')).color) || '#888888';
}
$('memoColorInput').addEventListener('input', (e) => {
  forgetNight();
  prefs.memoColor = e.target.value;
  savePrefs();
  applyView();
});
$('memoColorReset').addEventListener('click', () => {
  forgetNight();
  delete prefs.memoColor;
  savePrefs();
  applyView();
  showMemoColorInput();
});

// 형광펜 설정. 앱은 고르지 않은 채 끄려 하면 알림(Toast)이지만 웹 창은 알림을 가리므로 묶음 안에 문구로
$('hlStyleLabel').textContent = S.hlStyle;
$('hlStyleHint').textContent = S.hlStyleHint;
$('hlColorLabel').textContent = S.hlColor;
$('hlTextColorLabel').textContent = S.hlTextColor;
$('hlNeedOne').textContent = S.hlNeedOne;
$('hlSample').textContent = S.colorSample;
$('hlReset').textContent = S.colorReset;
$('hlStyles').replaceChildren(...STYLES.map((key, i) => {
  const l = document.createElement('label');
  l.className = 'setting';
  const c = document.createElement('input');
  c.type = 'checkbox';
  c.dataset.key = key;
  c.addEventListener('change', () => {
    const { style, refused } = toggleStyle(prefs.hlStyle, key, c.checked);
    $('hlNeedOne').hidden = !refused;
    prefs.hlStyle = style;
    savePrefs();
    applyView();
    showHighlightInputs();
  });
  const t = document.createElement('span');
  t.textContent = S.hlStyles[i];
  l.append(c, ' ', t);
  return l;
}));

/** 체크와 색 칸. 고르지 않은 색은 견본에 지금 보이는 색(CSS가 섞은 색)을 읽어 넣는다 */
function showHighlightInputs() {
  const style = normalizeStyle(prefs.hlStyle);
  for (const c of $('hlStyles').querySelectorAll('input')) c.checked = style.includes(c.dataset.key);
  // 모양을 꺼 둔 색도 고를 수 있게, 잠깐 모든 모양을 켠 견본에서 읽는다
  const sample = $('hlSample');
  const off = STYLES.filter((k) => !style.includes(k)).map((k) => `hl-${k}`);
  root.classList.add(...off);
  const cs = getComputedStyle(sample);
  const bgNow = cssColorToHex(cs.backgroundColor), fgNow = cssColorToHex(cs.color);
  root.classList.remove(...off);
  $('hlColor').value = validColor(prefs.hlColor) || bgNow || '#ffe066';
  $('hlTextColor').value = validColor(prefs.hlTextColor) || fgNow || '#ebc83d';
}

$('hlColor').addEventListener('input', (e) => {
  forgetNight();
  prefs.hlColor = e.target.value;
  savePrefs();
  applyView();
});
$('hlTextColor').addEventListener('input', (e) => {
  forgetNight();
  prefs.hlTextColor = e.target.value;
  savePrefs();
  applyView();
});
$('hlReset').addEventListener('click', () => {
  forgetNight();
  delete prefs.hlColor;
  delete prefs.hlTextColor;
  savePrefs();
  applyView();
  showHighlightInputs();
});

/** page: 처음 보일 화면(퀵 메뉴 설정 단추는 'quick'). 없으면 목록 */
function openSettings(page = '') {
  $('hlNeedOne').hidden = true;
  $('setBarBottom').checked = !prefs.barTop;
  $('setMenuReverse').checked = !!prefs.menuReverse;
  $('setMenuIcons').checked = !!prefs.menuIcons;
  $('setVerseAfterBook').checked = !!prefs.verseAfterBook;
  $('setOneColumn').checked = !!prefs.oneColumn;
  $('setBookNames').checked = !!prefs.versionBookNames;
  $('setMemoMark').checked = prefs.memoMarkHidden !== false;
  $('setNavBar').value = String(NAV_OPTIONS.includes(prefs.navBar) ? prefs.navBar : NAV_DEFAULT);
  $('setNavUnit').value = NAV_UNITS.includes(prefs.navUnit) ? prefs.navUnit : NAV_UNIT_DEFAULT;
  $('setNavPos').value = navPosition(prefs.navPos);
  $('setNumSide').value = numSide(prefs.numSide);
  $('setVerseAlign').value = verseAlign(prefs.verseAlign);
  $('setLineSpacing').value = String(lineSpacing(prefs.lineSpacing));
  $('setVerseSpacing').value = String(verseSpacing(prefs.verseSpacing));
  $('setDivider').checked = !!prefs.verseDivider;
  $('setWordsLtr').checked = wordsLtr(prefs.wordsLtr, uiRtl());
  $('setRubySize').value = String(rubySize(prefs.rubySize));
  $('setAppFont').value = appFontMode(prefs.appFont);
  $('setScrollHandle').checked = prefs.scrollHandle !== false;
  const pp = popupPrefs(prefs);
  $('setPopupBg').value = pp.bg;
  $('setDictPos').value = pp.dict;
  $('setPopupHeight').value = String(pp.height);
  $('setPopupFixed').checked = pp.fixed;
  $('setPopupCross').checked = pp.cross;
  $('setPopupPlace').checked = pp.place;
  $('setSwipe').checked = prefs.swipeChapter !== false;
  $('setSwipeAnim').checked = prefs.swipeAnim !== false;
  $('setSwipeAnim').disabled = prefs.swipeChapter === false;
  $('setTtsBtn').checked = prefs.ttsButton !== false;
  $('setTtsRead').checked = !!prefs.ttsReadCheck;
  if (synth) $('setTtsVoiceHint').textContent = voiceSummary(ttsLangNow());
  $('themeExtra').checked = prefs.themeExtra !== false;
  showColorInputs();
  showSetPage(typeof page === 'string' ? page : ''); // 열 때마다 첫 화면(목록)부터
  $('settingsBox').showModal();
}

/** 색 칸에는 지금 보이는 색(고르지 않았으면 테마 색)을 넣는다. <input type="color">는 #rrggbb만 받는다 */
function showColorInputs() {
  const cs = getComputedStyle(root);
  const now = (name, saved) => validColor(saved) || toHex(cs.getPropertyValue(name)) || '#000000';
  $('fontColor').value = now('--fg', prefs.fontColor);
  $('bgColor').value = now('--bg', prefs.bgColor);
  drawThemes();
  showHighlightInputs(); // 형광펜 기본 색은 배경·글자색에 섞으므로 함께 바뀐다
  showMemoColorInput(); // 고르지 않은 메모 색은 본문 글자색을 흐리게 한 색이라 함께
}

/** CSS 변수에 쓴 #fff 같은 값을 #ffffff로 */
function toHex(v) {
  const m = v.trim().match(/^#([0-9a-f]{3}|[0-9a-f]{6})$/i);
  if (!m) return null;
  const h = m[1].length === 3 ? [...m[1]].map((c) => c + c).join('') : m[1];
  return '#' + h.toLowerCase();
}

function setColors(fg, bg) {
  forgetNight();
  prefs.fontColor = fg;
  prefs.bgColor = bg;
  savePrefs();
  applyView();
  showColorInputs();
}

$('setBarBottom').addEventListener('change', (e) => {
  prefs.barTop = !e.target.checked;
  savePrefs();
  applyView();
});
$('setMenuReverse').addEventListener('change', (e) => {
  prefs.menuReverse = e.target.checked;
  savePrefs();
  applyView();
});
$('setMenuIcons').addEventListener('change', (e) => {
  prefs.menuIcons = e.target.checked;
  savePrefs();
});
$('setUpdateNotice').addEventListener('change', (e) => {
  prefs.updateNotice = e.target.checked;
  savePrefs();
});
$('setMemoMark').addEventListener('change', (e) => {
  prefs.memoMarkHidden = e.target.checked; // 앱 memo_mark_hidden_preference, 기본 켬
  savePrefs();
  paintMemos();
});
$('setVerseAfterBook').addEventListener('change', (e) => {
  prefs.verseAfterBook = e.target.checked;
  savePrefs();
});
$('setOneColumn').addEventListener('change', (e) => {
  prefs.oneColumn = e.target.checked;
  savePrefs();
  if (prefs.versions.length > 1) render(); // 대조 보기일 때만 모양이 바뀐다
});
$('setBookNames').addEventListener('change', (e) => {
  prefs.versionBookNames = e.target.checked;
  savePrefs();
  if (applyBookNames()) showRefName(); // 바(책 이름)와 창 제목만 다시. 본문은 그대로
});
// input은 고르는 동안 계속 온다(바로 보이게). 한쪽만 바꿔도 다른 쪽은 지금 보이는 색으로 함께 저장한다
$('fontColor').addEventListener('input', (e) => setColors(e.target.value, $('bgColor').value));
$('bgColor').addEventListener('input', (e) => setColors($('fontColor').value, e.target.value));
$('colorReset').addEventListener('click', () => {
  forgetNight();
  delete prefs.fontColor;
  delete prefs.bgColor;
  savePrefs();
  applyView();
  showColorInputs();
});
$('settingsClose').addEventListener('click', () => $('settingsBox').close());
$('settingsBox').addEventListener('click', (e) => { if (e.target === $('settingsBox')) $('settingsBox').close(); });

// ---- 데이터 관리(동기화 줄, 데이터 백업·복구) ----
// 앱의 설정 > 데이터 백업 / 데이터 복구. 웹에는 설정 화면이 따로 없어 ☰ 메뉴에서 한 창으로 연다.
// 파일은 앱과 같은 SQLite(DB 12, appBackup.js)라 앱에서 바로 복구할 수 있다. sql.js는 이 창에서만 불러온다
const $backupBox = $('backupBox'), $backupNote = $('backupNote');
$('menuBackup').textContent = S.backupMenu;
label($('backupClose'), S.close);
label($('backupBack'), S.back);
$('backupDone').textContent = S.close;
// 첫 화면 줄 이름(앱 데이터 관리 화면의 줄과 같은 차례). 동기화 줄은 syncUi.js가 채운다
$('dmDownloadLabel').textContent = S.download;
$('dmDownloadHint').textContent = S.dmDownloadHint;
$('dmBackupLabel').textContent = S.backupSaveTitle;
$('dmRestoreLabel').textContent = S.restoreTitle;
$('dmDownload').addEventListener('click', () => openDownload()); // 받기 창을 이 창 위에(닫으면 여기로)
const DM_TITLES = { backup: S.backupSaveTitle, restore: S.restoreTitle };
const showDmPage = pagedBox({
  box: $backupBox, back: $('backupBack'), heading: $('backupTitle'), body: $('backupBody'), pages: '.dm-page',
  title: (page) => DM_TITLES[page] || S.backupMenu,
  row: (page) => $backupBox.querySelector(`.dm-page[data-page=""] [data-page="${page}"]`),
});
for (const id of ['dmBackup', 'dmRestore']) $(id).addEventListener('click', (e) => showDmPage(e.currentTarget.dataset.page));
$('backupSaveHint').textContent = S.backupSaveHint;
$('backupRun').textContent = S.backupRun;
$('backupMoveHint').textContent = S.backupMoveHint;
$('backupNoticeTitle').textContent = S.backupNoticeTitle;
$('backupNotice1').textContent = S.backupNotice1;
$('backupNotice2').textContent = S.backupNotice2;
$('backupNoticeSync').textContent = S.backupNoticeSync;
$('backupNotice3').textContent = S.backupNotice3;

// 마지막 백업 시각과 [나중에]로 미룬 때. 화면 설정처럼 localStorage에 둔다(사이트 데이터를 지우면 기록과 함께 사라지므로
// 따로 둘 까닭이 없다). { at: 마지막 백업 ms, snooze: 이때까지 묻지 않음 ms }
const BACKUP_KEY = 'lifove.backup';
function backupState() {
  try {
    return JSON.parse(localStorage.getItem(BACKUP_KEY)) || {};
  } catch {
    return {};
  }
}
function saveBackupState(patch) {
  try {
    localStorage.setItem(BACKUP_KEY, JSON.stringify({ ...backupState(), ...patch }));
  } catch {
    // 저장하지 못해도 백업 자체는 됐다. 알림이 조금 일찍 다시 뜰 뿐
  }
}

function showBackupLast() {
  const at = backupState().at;
  $('backupLast').textContent = at
    ? S.backupLast(new Date(at).toLocaleString(lang, { dateStyle: 'medium', timeStyle: 'short' }))
    : S.backupNever;
}

/** page: 'backup'이면 백업 화면으로 바로(위쪽 알림 바의 [백업]). 없으면 목록부터 */
function openBackupBox(page = '') {
  backupNote('');
  showDmPage(page);
  $('setUpdateNotice').checked = prefs.updateNotice !== false;
  showBackupLast();
  $backupBox.showModal();
  loadSqlJs().catch(() => {}); // 미리 불러 둔다(누를 때 기다리지 않게). 실패는 누를 때 알린다
}

function backupNote(text, error = false) {
  $backupNote.textContent = text;
  $backupNote.hidden = !text;
  $backupNote.classList.toggle('error', error);
}

/** 파일을 내려받게 한다. 브라우저는 사용자가 누른 동작 안에서만 저장할 수 있다 */
function saveFile(bytes, name) {
  const url = URL.createObjectURL(new Blob([bytes], { type: 'application/octet-stream' }));
  const a = document.createElement('a');
  a.href = url;
  a.download = name;
  document.body.append(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 60_000); // 바로 풀면 일부 브라우저가 받기 전에 끊는다
}

$('backupRun').addEventListener('click', async () => {
  const btn = $('backupRun');
  btn.disabled = true;
  backupNote(S.backupInProgress);
  try {
    const [SQL, data] = await Promise.all([loadSqlJs(), allUserData()]);
    const name = backupName();
    saveFile(buildBackup(SQL, data).bytes, name);
    backupNote(S.backupSaved(name));
    saveBackupState({ at: Date.now() });
    showBackupLast();
    if (updateBarKind === 'backup') hideUpdateBar();
  } catch (e) {
    console.error(e);
    backupNote(S.backupFailed, true);
  } finally {
    btn.disabled = false;
  }
});
$('backupClose').addEventListener('click', () => $backupBox.close());
$('backupDone').addEventListener('click', () => $backupBox.close());
$('backupImportLabel').textContent = S.importTitle;
$('backupImportHint').textContent = S.importRowHint;
// 동기화 줄처럼 데이터 관리 창 위에 넣기 창을 띄운다(닫으면 데이터 관리로 돌아온다)
$('backupImportOpen').addEventListener('click', () => openImport());
$backupBox.addEventListener('click', (e) => { if (e.target === $backupBox) $backupBox.close(); });

// 데이터 복구(앱 Settings의 복구: 파일 고르기 → 합치기(추천)/바꾸기 → 요약 → 메모 고르기).
// 계산은 appBackup.js(openBackup·readBackup·planMerge·planReplace), 쓰기는 한 거래(putUserRows·replaceUserRows)라
// 중간에 실패하면 지금 데이터는 그대로다
const $restoreAsk = $('restoreAsk'), $restoreResult = $('restoreResult'), $conflictBox = $('conflictBox');
$('restoreHint').textContent = S.restoreHint;
$('restoreRun').textContent = S.restoreRun;
$('restoreAskTitle').textContent = S.restoreTitle;
$('restoreCancel').textContent = S.cancel;
$('restoreGo').textContent = S.restoreRun;
$('restoreResultOk').textContent = S.ok;
for (const [id, [name, text]] of [['restoreMerge', S.restoreMerge], ['restoreReplace', S.restoreReplace]]) {
  const b = document.createElement('b');
  b.textContent = name; // 이름은 굵게, 설명은 그 아래(앱 restoreModeLabel)
  $(id).replaceChildren(b, text);
}
$('conflictLocalHead').textContent = S.conflictLocal;
$('conflictBackupHead').textContent = S.conflictBackup;
$('conflictPickLocal').textContent = S.conflictLocal;
$('conflictPickBackup').textContent = S.conflictBackup;
$('conflictPickBoth').textContent = S.conflictBoth;

let restoreFile = null; // 고른 파일(방식을 고르는 동안)

$('restoreRun').addEventListener('click', () => {
  $('restoreFile').value = ''; // 같은 파일을 또 골라도 change가 오게
  $('restoreFile').click();
});

$('restoreFile').addEventListener('change', () => {
  restoreFile = $('restoreFile').files[0] || null;
  if (!restoreFile) return;
  $('restoreAskFile').textContent = restoreFile.name;
  $restoreAsk.querySelector('input[value="merge"]').checked = true; // 늘 추천(합치기)부터
  $restoreAsk.showModal();
});

$('restoreCancel').addEventListener('click', () => $restoreAsk.close());
$('restoreGo').addEventListener('click', () => {
  const merge = $restoreAsk.querySelector('input[name="restoreMode"]:checked')?.value !== 'replace';
  $restoreAsk.close();
  runRestore(restoreFile, merge);
});

/** 백업을 합치거나 바꾸고, 결과를 보인 뒤 메모 고르기로(앱 runRestore) */
async function runRestore(file, merge) {
  if (!file) return;
  for (const id of ['backupRun', 'restoreRun']) $(id).disabled = true;
  backupNote(S.restoreInProgress);
  let message, conflicts = [];
  try {
    const [SQL, bytes] = await Promise.all([loadSqlJs(), file.arrayBuffer().then((b) => new Uint8Array(b))]);
    const { db } = openBackup(SQL, bytes);
    let tables;
    try {
      tables = readBackup(db);
    } finally {
      db.close();
    }
    const local = await allUserData();
    if (merge) {
      const plan = planMerge(local, tables);
      await putUserRows(plan.puts);
      message = mergeSummary(plan);
      conflicts = plan.conflicts;
    } else {
      await replaceUserRows(planReplace(local, tables, defaultMemoBookRow()).rows);
      // 이 기기 데이터를 통째로 바꿨으니 동기화가 '이미 합친 파일'로 기억한 것도 버린다(다음 동기화에서 다시 다 받아 합친다)
      await forgetSyncFiles().catch((e) => console.warn('[LifoveSync]', e));
      message = S.restoreDone;
    }
  } catch (e) {
    if (!e?.kind) console.error(e); // BackupError(백업 아님·새 버전·깨짐)는 알리기만
    // 지금 데이터는 그대로(쓰기는 한 거래, 파일 검사는 쓰기 전)
    message = e?.kind === 'newer' ? S.restoreNewer : e?.kind === 'notBackup' ? S.restoreNotBackup : S.restoreFailed;
  } finally {
    restoreFile = null;
    for (const id of ['backupRun', 'restoreRun']) $(id).disabled = false;
    backupNote('');
  }
  await reloadUserData();
  // 요약을 읽은 뒤 확인을 누르면 메모 고르기로(앱처럼)
  $('restoreResultText').textContent = message;
  $restoreResult.onclose = () => startConflicts(conflicts);
  $restoreResult.showModal();
}

/** 합친 결과 요약(앱 mergeSummary). 가져온 수는 백업 쪽으로 넣거나 바꾼 행(지운 표시 포함) */
function mergeSummary({ counts: c, conflicts }) {
  const memos = c.memos + (c.rangeMemos || 0); // 여러 절 메모도 메모 수에(앱 Settings와 같게, 문구를 늘리지 않음)
  let s = c.underlines + memos + c.readChecks + c.bookmarks === 0
    ? S.mergeNothing : S.mergeDone(c.underlines, memos, c.readChecks, c.bookmarks);
  if (conflicts.length) s += '\n\n' + S.mergeConflicts(conflicts.length);
  return s;
}

/**
 * 동기화 device 파일(sync-format 4절)에 넣을 것. 읽던 곳은 책·장까지만 기억하므로 절은 1.
 * 받아 둔 역본은 서버에서 받은 것과 직접 넣은 것 모두(코드만)
 */
function syncDeviceInfo() {
  const v = prefs.versions[0];
  const p = prefs.pos;
  return {
    name: browserModel(navigator.userAgent),
    position: v && isValidPosition(p) ? { ver: v.code, book_id: p.book, chapter_no: p.chapter, verse_no: 1, at: prefs.posAt || 0 } : null,
    translations: versionList.filter((x) => x.local || cachedSet.has(x.url)).map((x) => x.code),
  };
}

/** 동기화 제안 창: 예면 true, 아니오·Esc면 false */
function askSync(text, yes, no) {
  const $box = $('syncAsk');
  $('syncAskText').textContent = text;
  $('syncAskYes').textContent = yes;
  $('syncAskNo').textContent = no;
  return new Promise((resolve) => {
    let answer = false;
    $('syncAskYes').onclick = () => { answer = true; $box.close(); };
    $('syncAskNo').onclick = () => $box.close();
    $box.onclose = () => resolve(answer);
    $box.showModal();
  });
}

/**
 * 동기화 뒤 다른 기기의 device 파일로 제안한다(sync-format 4절·5a. 제안만, 자동으로 옮기지 않음).
 * 같은 제안을 동기화할 때마다 묻지 않게, 물어본 읽던 곳의 시각(prefs.syncPosSeen)과 역본 코드(prefs.syncVersSeen)를 남긴다.
 * 답이 예면 시험 창과 설정 창을 닫고 그리로 간다
 */
async function syncSuggest(devices) {
  const closeSettings = () => { for (const id of ['syncBox', 'backupBox', 'settingsBox']) if ($(id).open) $(id).close(); };
  // 읽던 곳: 책·장·절만 따라가고 역본은 이 기기의 지금 역본
  // 동기화 창에서 끈 브라우저는 읽던 곳을 묻지 않는다(prefs.syncAskPos, 기본 켬. 역본 제안은 그대로)
  const p = prefs.syncAskPos === false ? null
    : suggestPosition(devices, { book: pos.book, chapter: pos.chapter, at: prefs.posAt || 0 }, prefs.syncPosSeen || 0);
  if (p && isValidPosition({ book: p.book, chapter: p.chapter })) {
    prefs.syncPosSeen = p.at;
    savePrefs();
    if (await askSync(S.syncPositionAsk(p.name, S.verseRef(NAMES[p.book], p.chapter, p.verse)), S.syncGo, S.close)) {
      closeSettings();
      jumpTo({ book: p.book, chapter: p.chapter }, p.verse, true);
    }
  }
  // 역본: 서버에서 받을 수 있는 것만. 받은 것을 알 수 없는 주소(http://192.168.x.x, 보관 못 함)에서는 묻지 않는다
  if (!cacheOk) return;
  const have = versionList.filter((x) => x.local || cachedSet.has(x.url)).map((x) => x.code);
  const codes = suggestTranslations(devices, have, serverList.map((v) => v.code), prefs.syncVersSeen || []);
  if (!codes.length) return;
  prefs.syncVersSeen = [...(prefs.syncVersSeen || []), ...codes];
  savePrefs();
  const names = codes.map((c) => versionList.find((v) => v.code === c)?.name || c).join(', ');
  if (await askSync(S.syncVersionsAsk(names), S.download, S.close)) {
    closeSettings();
    openDownload(codes);
  }
}

/**
 * 다른 기기가 드라이브에 올린 역본 파일(sync-format 6b)을 받을지 묻는다. 자동으로 받지 않는다(수 MB, 데이터 요금).
 * 없는 역본은 한 번에 묻고, 이 기기에도 있지만 다른 기기가 더 나중에 넣은 것은 하나씩 바꿀지 묻는다.
 * 같은 제안(코드와 넣은 시각)은 다시 묻지 않는다(prefs.syncFilesSeen). 결과 글을 돌려준다(동기화 창 아래 줄)
 * @param fetchOne (항목) => Promise<{record}|{reason}> 드라이브에서 받아 넣을 행으로
 */
async function syncSuggestBibles(offers, fetchOne) {
  const seen = new Set(prefs.syncFilesSeen || []);
  const fresh = offers.filter((d) => !seen.has(offerKey(d)));
  if (!fresh.length) return null;
  prefs.syncFilesSeen = [...seen, ...fresh.map(offerKey)].slice(-200);
  savePrefs();
  const nameOf = (d) => d.name || officialName(d.code, lang) || d.code;
  const want = [];
  const adds = fresh.filter((d) => !d.replace);
  if (adds.length && await askSync(S.syncFilesAsk(adds.map(nameOf).join(', ')), S.syncGet, S.close)) want.push(...adds);
  for (const d of fresh.filter((x) => x.replace)) {
    if (await askSync(S.syncFileReplaceAsk(nameOf(d)), S.syncReplace, S.close)) want.push(d);
  }
  if (!want.length) return null;
  return downloadBibles(want, fetchOne);
}

/**
 * 드라이브의 역본을 받아 넣는다(받기 제안과 동기화 창의 [다운로드]가 같이 쓴다). 결과 글을 돌려준다
 * @param fetchOne (항목) => Promise<{record}|{reason}>
 */
async function downloadBibles(want, fetchOne) {
  const nameOf = (d) => d.name || officialName(d.code, lang) || d.code;
  showToast(S.downloading);
  const got = [], failed = [];
  for (const d of want) {
    try {
      const r = await fetchOne(d);
      if (r.reason) {
        failed.push(`${nameOf(d)} (${S.reasons[r.reason] || r.reason})`);
        continue;
      }
      // 대소문자만 다른 코드로 이미 넣어 두었으면 이 기기의 코드 그대로(고른 역본·기록이 그 코드를 쓴다)
      const old = localList.find((l) => codeKey(l.code) === codeKey(d.code));
      if (old) r.record.code = old.code;
      if (old && !r.record.name) r.record.name = old.name || null; // 드라이브 쪽에 이름이 없으면 이 기기에 있던 이름을 지킨다
      if (old?.userName) r.record.userName = old.userName; // ✎로 고친 이름은 이 기기 것이라 그대로
      await putLocal(r.record);
      got.push(nameOf(d));
    } catch (e) {
      console.warn('[LifoveSync]', e);
      failed.push(`${nameOf(d)} (${e.message || e})`);
    }
  }
  const changed = await reloadLocal();
  if ($importBox.open) drawLocalList();
  if (changed) render();
  const lines = [];
  if (got.length) lines.push(S.imported(got.join(', ')));
  if (failed.length) lines.push(S.importFailed(failed.join(', ')));
  showToast(lines.join('\n'));
  return lines.join('\n');
}

/** 복구·동기화 뒤 화면의 형광펜·메모·읽음·메모책을 다시 읽는다 */
async function reloadUserData() {
  // 역본 순서는 고르기 목록에만 쓰므로 단 차례는 그대로. 색만 다시 칠한다
  if (await loadVerOrder()) colorVerses();
  await refreshMemoBooks();
  loadHighlights();
  loadMemos();
  updateReadCheck();
}

$('restoreResultOk').addEventListener('click', () => $restoreResult.close());

// 메모 고르기(앱 MemoConflictDialogs). 고르지 않고 닫으면(Esc) 남은 것은 이 기기 메모 그대로다:
// 합치기는 충돌 메모를 쓰지 않았으므로 안전하다. 결과 알림은 백업 창 아래 줄에(모달 창이 #toast를 가려서)
let conflictList = [], conflictAt = 0;
// 동기화가 연 메모 고르기: { picks, resolve }. 고른 것을 쓰지 않고 sync.js에 돌려준다(쓰기는 sync.js가 한 거래로)
let conflictSync = null;

/**
 * 동기화의 메모 충돌을 묻는다: [이 기기][다른 기기][둘 다]. 충돌마다 고른 것(멈추면 null)을 돌려준다
 * @param conflicts syncMerge.planSync의 conflicts
 */
function askSyncConflicts(conflicts) {
  return new Promise((resolve) => {
    conflictSync = { picks: conflicts.map(() => null), resolve };
    for (const id of ['conflictBackupHead', 'conflictPickBackup']) $(id).textContent = S.conflictOther;
    startConflicts(conflicts.map(({ local, other }) => ({
      memo_book: local.memo_book, book_id: local.book_id, chapter_no: local.chapter_no, verse_no: local.verse_no,
      // 지움과 고침이 부딪힌 충돌도 있다(sync-format 5절): 지운 쪽은 '(지운 메모)'로 보인다
      localMemo: local.deleted ? S.conflictDeleted : local.memo, backupMemo: other.deleted ? S.conflictDeleted : other.memo,
    })));
  });
}

function endSyncConflicts() {
  for (const id of ['conflictBackupHead', 'conflictPickBackup']) $(id).textContent = S.conflictBackup;
  const done = conflictSync;
  // 도중에 닫았으면 남은 것은 이 기기 것 그대로, 다음 동기화에서 다시 묻는다(앱 memo_conflict_stopped_sync)
  if (done.picks.some((p) => p == null)) showToast(S.conflictStoppedSync);
  conflictSync = null;
  conflictList = [];
  done.resolve(done.picks);
}

function startConflicts(list) {
  conflictList = list;
  conflictAt = 0;
  if (list.length) showConflict();
}

function showConflict() {
  const c = conflictList[conflictAt];
  const n = conflictList.length;
  $('conflictTitle').textContent = S.conflictTitle(conflictAt + 1, n);
  const ref = S.verseRef(NAMES[c.book_id] ?? c.book_id + 1, c.chapter_no, c.verse_no);
  // 메모책이 둘 이상이면 어느 메모책인지도(같은 절이 메모책마다 따로 충돌할 수 있어서. 앱과 같다)
  $('conflictRef').textContent = memoBooks.length > 1 ? `${ref} · ${memoBookTitle(c.memo_book)}` : ref;
  $('conflictLocal').textContent = c.localMemo ?? '';
  $('conflictBackup').textContent = c.backupMemo ?? '';
  const rest = n - conflictAt - 1;
  $('conflictRestRow').hidden = rest < 1;
  $('conflictRest').checked = false;
  $('conflictRestText').textContent = S.conflictApplyRest(rest);
  $conflictBox.querySelector('.conflict-body').scrollTop = 0;
  if (!$conflictBox.open) $conflictBox.showModal();
}

/** 고른 것을 쓰고 다음으로. '남은 것에도'면 남은 것 모두(앱 choose) */
async function pickConflict(pick) {
  const end = $('conflictRest').checked ? conflictList.length : conflictAt + 1;
  if (conflictSync) {
    for (let k = conflictAt; k < end; k++) conflictSync.picks[k] = pick;
    conflictAt = end;
    if (conflictAt < conflictList.length) {
      showConflict();
      return;
    }
    $conflictBox.close();
    endSyncConflicts();
    return;
  }
  try {
    for (let k = conflictAt; k < end; k++) {
      const c = conflictList[k];
      const text = resolveMemo(c.localMemo, c.backupMemo, pick);
      if (text == null) continue;
      // [이 기기]로 글이 그대로여도 쓴다: vv에 백업 쪽 항목을 합치고 이 기기를 찍는다(앱 applyMemoChoice, 판 2)
      await savePickedMemo(c, text);
    }
  } catch (e) {
    console.error(e);
    conflictList = [];
    $conflictBox.close();
    backupNote(S.restoreFailed, true);
    loadMemos();
    return;
  }
  conflictAt = end;
  if (conflictAt < conflictList.length) {
    showConflict();
    return;
  }
  conflictList = [];
  $conflictBox.close();
  backupNote(S.conflictDone);
  loadMemos();
}

$('conflictPickLocal').addEventListener('click', () => pickConflict(PICK_LOCAL));
$('conflictPickBackup').addEventListener('click', () => pickConflict(PICK_OTHER));
$('conflictPickBoth').addEventListener('click', () => pickConflict(PICK_BOTH));
// Esc로 닫으면 멈춤(앱 setOnCancelListener). 바깥 누르기로는 닫지 않는다(앱 setCanceledOnTouchOutside(false))
$conflictBox.addEventListener('cancel', () => {
  if (conflictSync) {
    endSyncConflicts(); // 남은 것은 고르지 않음(null): 이 기기 글 그대로, 다음 동기화에서 다시 묻는다
    return;
  }
  if (!conflictList.length) return;
  conflictList = [];
  backupNote(S.conflictStopped);
});

// ---- 메뉴 ----
// 앱의 옵션 메뉴처럼 오른쪽 위 ☰. 받기·넣기는 여기서만 한다(본문 화면의 역본 고르기는 받은 것만)
function openMenu() {
  applyMenuLayout();
  // 메모 보이기/숨기기는 장에 메모가 있을 때만(앱 onPrepareOptionsMenu)
  $('menuMemoToggle').hidden = !memos.size || memoMode; // 메모 모드는 메모를 늘 보이므로 숨기기는 감춘다
  $('menuMemoToggle').textContent = memoShown() ? S.memoHide : S.memoShow;
  $('menuMemoMode').textContent = memoMode ? S.memoModeOff : S.memoModeOn;
  if (il.on) { // 원문분해 모드: 고를 것이 없으면 감춘다(앱 onPrepareOptionsMenu)
    const st = il.menuState();
    $('menuIlLayers').hidden = !st.layers;
    $('menuIlParallel').hidden = !st.parallel;
  }
  $menu.showModal();
  dressMenuIcons(); // 연 뒤에: 보이는 칸은 열려 있어야 가린다(offsetParent)
  // 첫 항목을 숨겼을 수 있어 보이는 것 중 첫째에(display: none은 offsetParent가 없다)
  [...$menu.querySelectorAll('button')].find((b) => b.offsetParent)?.focus();
}

// ---- 아이콘 메뉴(앱 IconMenu, 2026-12-20 JC) ----
// 설정 '메뉴를 아이콘으로'(prefs.menuIcons)가 켜져 있으면 ☰ 메뉴를 아이콘 격자로(css .menu-icons). 아이콘은 CSS mask(--mi)라
// 단추 글자는 그대로 둔다(메모 보이기 등은 열 때마다 글자를 바꾸고, 화면 읽기 프로그램도 그 글자를 읽는다).
// 아이콘을 꾹 누르면 이름: 알림(#toast)은 모달 메뉴 뒤에 가려 메뉴 맨 위 줄(.menu-tip)에 보인다
const IL_MENU_KEY = { menuIlClose: 'il_close', menuIlLayers: 'il_layers', menuIlParallel: 'il_parallel', menuIlDownload: 'il_download' };
const menuTip = document.createElement('div');
menuTip.className = 'menu-tip';
menuTip.hidden = true;
$menu.prepend(menuTip);
let menuTipTimer = 0, menuPressTimer = 0, menuPressed = false;

function dressMenuIcons() {
  const on = !!prefs.menuIcons;
  root.classList.toggle('menu-icons', on);
  menuTip.hidden = true;
  const btns = [...$menu.querySelectorAll('button')];
  for (const b of btns) {
    const url = on ? menuIconUrl(b.dataset.key || IL_MENU_KEY[b.id], { memoShown: memoShown(), memoMode }) : null;
    b.classList.toggle('mi', !!url); // 아이콘이 없는 칸은 글자(앱과 같음)
    if (url) b.style.setProperty('--mi', url); else b.style.removeProperty('--mi');
    if (on) b.title = b.textContent; else b.removeAttribute('title');
    b.style.gridRow = b.style.gridColumn = '';
  }
  menuTip.style.gridRow = '';
  if (!on) return;
  const shown = btns.filter((b) => b.offsetParent);
  const cols = gridColumns(shown.length, window.innerWidth);
  $menu.style.setProperty('--mcols', cols);
  // 바가 아래일 때 뒤집기: 차례를 거꾸로 하지 않고 첫 줄을 맨 아래에(☰ 가까이, 앱과 같음)
  if (root.classList.contains('menu-rev')) {
    shown.forEach((b, i) => {
      const { row, col } = reversedCell(i, shown.length, cols);
      b.style.gridRow = row;
      b.style.gridColumn = col;
    });
    menuTip.style.gridRow = 1; // 이름 줄은 맨 위(빈 줄은 높이 0)
  }
}

$menu.addEventListener('pointerdown', (e) => {
  const b = e.target.closest('button');
  menuPressed = false;
  clearTimeout(menuPressTimer);
  if (!b || !root.classList.contains('menu-icons')) return;
  menuPressTimer = setTimeout(() => {
    menuPressed = true;
    menuTip.textContent = b.textContent;
    menuTip.hidden = false;
    clearTimeout(menuTipTimer);
    menuTipTimer = setTimeout(() => { menuTip.hidden = true; }, 2000);
  }, 500);
});
for (const t of ['pointerup', 'pointercancel', 'pointerleave']) $menu.addEventListener(t, () => clearTimeout(menuPressTimer));
// 꾹 누른 뒤 손을 떼면 그 메뉴를 실행하지 않는다(이름만 본다)
$menu.addEventListener('click', (e) => {
  if (!menuPressed) return;
  menuPressed = false;
  e.stopImmediatePropagation();
  e.preventDefault();
}, true);
// 폰 브라우저의 꾹 누르기 메뉴(복사·링크 등)를 막는다
$menu.addEventListener('contextmenu', (e) => { if (root.classList.contains('menu-icons')) e.preventDefault(); });

/**
 * 설정 > 메뉴 설정대로 ☰ 메뉴를 늘어놓는다(앱 MenuPrefs.apply). 키가 있는 항목만 차례대로 끝에 다시 붙이므로
 * 원문분해 모드 항목(il-only, 키 없음)은 맨 위 그대로. 숨김은 클래스로: hidden 속성은 화면 조건(메모 보이기 등)이 쓴다
 */
function applyMenuLayout() {
  const { order, hidden } = menuLayout(prefs);
  const btns = new Map([...$menu.querySelectorAll('button[data-key]')].map((b) => [b.dataset.key, b]));
  for (const k of order) {
    const b = btns.get(k);
    if (!b) continue;
    $menu.append(b);
    b.classList.toggle('user-off', hidden.has(k));
  }
}

// 설정 > 메뉴 설정 > 메인 메뉴의 이름. 메모 보이기·메모 모드는 바뀌는 이름이라 앱처럼 켜는 쪽 이름으로
const MENU_LABELS = {
  bookmark_add: S.addBookmark, copy_chapter: S.copyChapter, send_chapter: S.sendChapter,
  report_verse_error: S.reportVerseError, search: S.search, sel_one_ver: S.pickOneVersion, sel_ver: S.pickVersions,
  interlinear: S.ilMenu, bookmark: S.bookmarks, underline_list: S.myHighlights, memo_list: S.myMemos,
  memo_show: S.memoShow, memo_mode: S.memoModeOn, read_check: S.readStats, download: S.download,
  data_manage: S.backupMenu, settings: S.settingsMenu, help: S.help,
};
$('menuPrefsHint').textContent = S.menuMainHint;
$('menuPrefsReset').textContent = S.menuReset;
$('menuPrefsReset').addEventListener('click', () => {
  saveMenuLayout(prefs, MAIN_KEYS.slice(), new Set(MAIN_DEFAULT_HIDDEN)); // 기본값: 처음부터 숨기는 항목은 숨김
  savePrefs();
  drawMenuPrefs();
});

/** 메뉴 설정 목록: 체크(보일지) + 손잡이 ≡(차례, 앱 LayerOrderList처럼 끌어서). 앱처럼 숨길 수 없는 항목은 흐린 체크와
 *  '(항상 보임)'. 바꾸면 바로 저장. focusKey: 옮긴 뒤 다시 그려도 그 항목의 손잡이에 초점이 남게 */
function drawMenuPrefs(focusKey) {
  const { order, hidden } = menuLayout(prefs);
  const save = (o, h) => {
    saveMenuLayout(prefs, o, h);
    savePrefs();
  };
  $('menuPrefsList').replaceChildren(...order.map((k, i) => {
    const li = document.createElement('li');
    const row = document.createElement('label');
    row.className = 'setting';
    const c = document.createElement('input');
    c.type = 'checkbox';
    const locked = MAIN_REQUIRED.has(k);
    c.checked = locked || !hidden.has(k);
    c.disabled = locked;
    c.addEventListener('change', () => {
      const h = new Set(hidden);
      if (c.checked) h.delete(k); else h.add(k);
      save(order, h);
      drawMenuPrefs();
    });
    const t = document.createElement('span');
    t.textContent = MENU_LABELS[k];
    // 줄 앞 아이콘(앱 메뉴 설정 창과 같음, 2026-12-20 JC): 아이콘 격자의 어느 아이콘이 어느 메뉴인지
    // 이름이 '메모 보이기'·'메모 모드 켜기'라 지금 상태가 아니라 그 이름의 아이콘(앱 설정 창도 같음)
    const url = menuIconUrl(k, { memoShown: false, memoMode: false });
    if (url) {
      const ic = document.createElement('i');
      ic.className = 'mi-row';
      ic.setAttribute('aria-hidden', 'true');
      ic.style.setProperty('--mi', url);
      row.append(c, ic, t);
    } else row.append(c, t);
    if (locked) {
      const sm = document.createElement('small');
      sm.textContent = S.menuAlwaysShown;
      t.append(sm);
    }
    const grip = document.createElement('button');
    grip.type = 'button';
    grip.className = 'grip';
    grip.innerHTML = GRIP_SVG; // 두 줄 손잡이(앱과 같음, 예전에는 글자 ≡)
    label(grip, S.menuDragItem(MENU_LABELS[k]));
    // 끌기는 손잡이에서만(touch-action: none): 줄의 다른 곳은 목록 스크롤 그대로
    grip.addEventListener('pointerdown', (e) => dragMenuItem(e, li, hidden));
    // 키보드: 손잡이에 초점을 두고 ↑ ↓로 한 칸씩
    grip.addEventListener('keydown', (e) => {
      const dir = e.key === 'ArrowUp' ? -1 : e.key === 'ArrowDown' ? 1 : 0;
      if (!dir) return;
      e.preventDefault();
      if (i + dir < 0 || i + dir >= order.length) return;
      save(moveMenuKey(order, i, dir), hidden);
      drawMenuPrefs(k);
    });
    li.dataset.key = k;
    li.append(row, grip);
    longPressDrag(li, (ev, done) => dragMenuItem(ev, li, hidden, done)); // 줄을 꾹 눌러도 끈다
    return li;
  }));
  if (focusKey) $('menuPrefsList').querySelector(`li[data-key="${focusKey}"] .grip`)?.focus();
}

/**
 * 손잡이를 끄는 동안 그 줄을 DOM에서 직접 옮긴다(손가락이 이웃 줄의 가운데를 넘으면 자리를 바꿈). 놓으면 저장.
 * 목록 창 위·아래 끝 가까이에서는 저절로 스크롤한다(18줄이라 폰에서는 한 화면에 다 안 들어간다)
 */
function dragMenuItem(e, li, hidden, done) {
  if (e.button !== 0) return;
  e.preventDefault();
  const list = $('menuPrefsList'), scroller = $('settingsBody'), grip = e.currentTarget;
  grip.setPointerCapture(e.pointerId);
  li.classList.add('dragging');
  let y = e.clientY;
  // 끄는 줄(li)은 DOM에서 떼지 않고 이웃 줄을 앞뒤로 옮긴다. li를 옮기면 손잡이가 잠깐 문서에서 빠져
  // pointer capture가 풀리고, 그 뒤 움직임이 오지 않았다(2026-12-19 위로 끌기가 안 되던 것)
  const place = () => {
    let prev = li.previousElementSibling, next = li.nextElementSibling;
    while (prev && y < mid(prev)) { list.insertBefore(prev, li.nextElementSibling); prev = li.previousElementSibling; }
    while (next && y > mid(next)) { list.insertBefore(next, li); next = li.nextElementSibling; }
  };
  const mid = (el) => { const r = el.getBoundingClientRect(); return r.top + r.height / 2; };
  const EDGE = 48;
  const timer = setInterval(() => {
    const r = scroller.getBoundingClientRect();
    const step = y < r.top + EDGE ? -8 : y > r.bottom - EDGE ? 8 : 0;
    if (!step) return;
    scroller.scrollTop += step;
    place();
  }, 16);
  const move = (ev) => { y = ev.clientY; place(); };
  const end = () => {
    clearInterval(timer);
    grip.removeEventListener('pointermove', move);
    grip.removeEventListener('pointerup', end);
    grip.removeEventListener('pointercancel', end);
    li.classList.remove('dragging');
    done?.();
    const order = [...list.children].map((x) => x.dataset.key);
    saveMenuLayout(prefs, order, hidden);
    savePrefs();
    drawMenuPrefs(li.dataset.key);
  };
  grip.addEventListener('pointermove', move);
  grip.addEventListener('pointerup', end);
  grip.addEventListener('pointercancel', end);
}

/** 메뉴를 닫고 고른 창을 연다 */
function fromMenu(open) {
  return () => {
    $menu.close();
    open();
  };
}

$('menuBtn').addEventListener('click', openMenu);
$('menuDownload').addEventListener('click', fromMenu(openDownload));
$('menuBackup').addEventListener('click', fromMenu(() => openBackupBox()));
$('menuSettings').addEventListener('click', fromMenu(openSettings));
$('menuOneVersion').addEventListener('click', fromMenu(() => openVerPicker('one')));
$('menuVersions').addEventListener('click', fromMenu(() => openVerPicker('multi')));
$('menuStats').addEventListener('click', fromMenu(openStats));
$('menuHighlights').addEventListener('click', fromMenu(openHighlights));
$('menuMemoList').addEventListener('click', fromMenu(openMemoList));
$('menuMemoToggle').addEventListener('click', fromMenu(toggleMemos));
$('menuMemoMode').addEventListener('click', fromMenu(toggleMemoMode));
$('menuAddBookmark').addEventListener('click', fromMenu(saveBookmark));
$('menuCopyChapter').addEventListener('click', fromMenu(copyChapter));
$('menuSendChapter').addEventListener('click', fromMenu(sendChapter));
$('menuReportError').addEventListener('click', fromMenu(reportVerseError));
$('menuBookmarks').addEventListener('click', fromMenu(openBookmarks));
$('menuSearch').addEventListener('click', fromMenu(openSearch));
$('menuIl').addEventListener('click', fromMenu(() => il.openFromReading(
  pos.book, pos.chapter, Number(firstVisible()?.id.slice(1)) || 1, $verses.childElementCount)));
$('menuIlClose').addEventListener('click', fromMenu(() => go(pos)));
$('menuIlLayers').addEventListener('click', fromMenu(() => il.pickLayers()));
$('menuIlParallel').addEventListener('click', fromMenu(() => il.pickParallel()));
$('menuIlDownload').addEventListener('click', fromMenu(() => il.openDownload()));
$('selIl').addEventListener('click', () => {
  const verse = [...selected][0];
  if (!verse) return;
  clearSelection();
  il.showPopup(pos.book, pos.chapter, verse, $verses.childElementCount);
});
$('menuHelp').addEventListener('click', fromMenu(openHelp));
// 메뉴 밖(배경)을 누르면 닫는다
$menu.addEventListener('click', (e) => { if (e.target === $menu) $menu.close(); });

// ---- 도움말 ----
// 내용은 help/<언어>.html(우리 파일이라 innerHTML로 넣는다). 앱 파일로 캐시되어 오프라인에서도 열린다.
// 한 번 넣으면 다시 받지 않는다(펼친 항목도 그대로 둔다)
const $helpBox = $('helpBox'), $helpBody = $('helpBody'), $helpTabs = $('helpTabs');
let helpLoaded = false;

/**
 * 도움말이 길어 탭으로 나눴다(2026-12-01 사용자: 설치 · 사용법 · 앱 정보). 열 때마다 첫 탭(설치)부터.
 * @param section 도움말 안의 절 id(예 'helpVoices'). 주면 그 절이 든 탭을 열고 그 절로 스크롤한다
 */
async function openHelp(section) {
  $helpBox.showModal();
  await loadHelp();
  // 메뉴에서 열면 section 자리에 클릭 이벤트가 온다. 그때 false가 되지 않게 null로
  const target = (typeof section === 'string' && $helpBody.querySelector('#' + section)) || null;
  // 그냥 열면 지금까지처럼 설치 탭부터(맨 앞의 공지 탭은 공지 창의 '공지 전체 보기'로 연다)
  showHelpTab(target?.closest('section[data-tab]')?.dataset.tab || 'install');
  if (target?.id === 'helpNotice') return; // 탭 맨 위부터
  if (target) target.scrollIntoView({ block: 'start' });
}

/** 탭 하나만 보인다. 모르는 id면 첫 탭 */
function showHelpTab(id) {
  const tabs = [...$helpBody.querySelectorAll('section[data-tab]')];
  if (!tabs.length) return;
  const cur = tabs.find((s) => s.dataset.tab === id) || tabs[0];
  for (const s of tabs) s.hidden = s !== cur;
  for (const b of $helpTabs.children) b.setAttribute('aria-selected', String(b.dataset.tab === cur.dataset.tab));
  $helpBody.scrollTop = 0;
  const box = cur.querySelector('[data-faq]');
  if (box) loadFaq(box);
}

// FAQ 탭: 안드로이드 앱과 같은 서버 파일(https://lifovebible.github.io/help/<언어>/faq.md)을 탭을 처음 열 때 받는다
// (2026-12-02 사용자: 배포 없이 FAQ 고친 것이 바로 보이게). 받은 것은 Cache Storage에 두어 오프라인이면 그것을 보인다.
// 서비스 워커는 /web/ 밖 주소라 손대지 않는다. 로컬(localhost)에서도 같은 주소를 쓴다(GitHub Pages가 CORS를 연다)
const FAQ_BASE = 'https://lifovebible.github.io/help/';
const FAQ_CACHE = 'lifove-help'; // sw.js가 지우는 이름(lifove-app-)과 겹치지 않게
let faqLoaded = false;

async function loadFaq(box) {
  if (faqLoaded) return;
  faqLoaded = true;
  const md = await fetchFaq();
  if (md == null) {
    box.textContent = box.dataset.failed;
    faqLoaded = false; // 다음에 탭을 열면 다시 해 본다
    return;
  }
  box.innerHTML = markdownToHtml(md, { foldLevel: 3 }); // 우리 서버 파일이고 변환기가 HTML을 이스케이프한다
}

/** 언어 차례(helpFolders)대로 서버 → 저장본. 처음 찾은 것. 못 찾으면 null */
async function fetchFaq() {
  let cache = null;
  try { cache = await caches.open(FAQ_CACHE); } catch { /* http 주소 등 Cache Storage가 없으면 저장 없이 */ }
  for (const folder of helpFolders(lang)) {
    const url = `${FAQ_BASE}${folder}/faq.md`;
    try {
      const res = await fetch(url, { cache: 'no-cache' });
      if (res.status === 404) { await cache?.delete(url); continue; }
      if (!res.ok) throw new Error(res.status);
      const md = await res.text();
      if (isBlankMarkdown(md)) { await cache?.delete(url); continue; } // 앱처럼 빈 파일은 없는 것으로
      await cache?.put(url, new Response(md, { headers: { 'Content-Type': 'text/markdown; charset=utf-8' } }));
      return md;
    } catch (e) {
      const hit = await cache?.match(url);
      if (hit) return hit.text();
      console.warn('faq unavailable', url, e);
    }
  }
  return null;
}

/**
 * 도움말 맨 앞의 공지 탭(앱 도움말의 공지 탭 자리, 2026-12-19 JC): 이번 판 안내 다음에 환영 안내. 이번 판에서 처음 온 사람은
 * 환영 안내만. 지난 판 글은 쌓지 않으므로 늘 최신 공지 하나
 */
function noticeSection() {
  const sec = document.createElement('section');
  sec.id = 'helpNotice';
  sec.dataset.tab = 'notice';
  sec.dataset.label = S.noticeTitle;
  sec.className = 'release-notes';
  let welcomeId = null;
  try { welcomeId = localStorage.getItem(RELEASE_WELCOME_KEY); } catch { /* 모르면 전부터 쓰던 사람으로 */ }
  const isNew = isNewUser(welcomeId) || (!hadDataBefore && !releaseSeenAtStart);
  sec.innerHTML = noticeTabHtml(lang, S, isNew, isStandalone(window)); // 우리가 쓴 고정 글(releaseNotes.js)
  return sec;
}

function drawHelpTabs() {
  $helpTabs.replaceChildren(...[...$helpBody.querySelectorAll('section[data-tab]')].map((s) => {
    const b = document.createElement('button');
    b.setAttribute('role', 'tab');
    b.dataset.tab = s.dataset.tab;
    b.textContent = s.dataset.label;
    b.addEventListener('click', () => showHelpTab(s.dataset.tab));
    return b;
  }));
}

async function loadHelp() {
  if (helpLoaded) return;
  try {
    const res = await fetch(`help/${lang}.html`);
    if (!res.ok) throw new Error(res.status);
    $helpBody.innerHTML = await res.text();
    $helpBody.prepend(noticeSection());
    // 사용법의 메모 꾸밈 예시(2026-12-30 JC): 아래 칸은 위 칸의 글을 메모와 같은 규칙으로 꾸민다(예시와 실제가 어긋나지 않게)
    for (const ex of $helpBody.querySelectorAll('.memo-ex')) {
      const raw = ex.querySelector('.memo-raw'), out = ex.querySelector('.memo-out');
      if (raw && out) memoInto(out, raw.textContent);
    }
    helpLoaded = true;
    drawHelpTabs();
  } catch {
    $helpBody.textContent = S.helpFailed;
    return;
  }
  // 설치하는 법은 지금 기기 항목만 펼쳐 둔다. 이미 설치한 앱이면 그렇다고 알린다
  const platform = detectPlatform(navigator.userAgent, navigator.maxTouchPoints);
  for (const d of $helpBody.querySelectorAll('details[data-platform]')) d.open = d.dataset.platform === platform;
  if (isStandalone(window)) for (const p of $helpBody.querySelectorAll('[data-installed]')) p.hidden = false;
  $helpBody.scrollTop = 0;
}

$('helpClose').addEventListener('click', () => $helpBox.close());
$helpBox.addEventListener('click', (e) => { if (e.target === $helpBox) $helpBox.close(); });

// ---- 언어 이름 ----
/** 받아 둔 이름표 파일 하나. 없으면 null */
function storedLangNames(file) {
  try { return file ? localStorage.getItem(LANGNAMES_KEY + file) : null; } catch { return null; }
}
let langNames = makeLangNames(storedLangNames('base.txt'), storedLangNames(langNamesFile(lang)));

/** 서버 이름표를 받아 둔다. 하나라도 못 받으면 그 파일은 받아 둔 것(앱 LangNames.fetchOrCache와 같다) */
async function loadLangNames() {
  const fetchOne = async (file) => {
    if (!file) return null;
    try {
      const res = await fetch(LANGNAMES_URL + file, { cache: 'no-cache' });
      if (!res.ok) throw new Error('HTTP ' + res.status);
      const text = await res.text();
      try { localStorage.setItem(LANGNAMES_KEY + file, text); } catch { /* 없어도 된다 */ }
      return text;
    } catch {
      return storedLangNames(file);
    }
  };
  const [base, ui] = await Promise.all([fetchOne('base.txt'), fetchOne(langNamesFile(lang))]);
  langNames = makeLangNames(base, ui);
  if ($dlBox.open && !dlRun && !isLlaTab(dlTab)) drawDownload();
}

// ---- 데이터 설명(받기 창 ⓘ, 앱 sync-format 6h) ----
function storedDataInfo(file) {
  try { return file ? localStorage.getItem(DATAINFO_KEY + file) : null; } catch { return null; }
}
let dataInfo = makeDataInfo(storedDataInfo('en.txt'), storedDataInfo(langNamesFile(lang)));

/** 설명표를 받아 둔다. 못 받으면 받아 둔 것. 받으면 열린 받기 창을 다시 그린다 */
async function loadDataInfo() {
  const fetchOne = async (file) => {
    if (!file) return null;
    try {
      const res = await fetch(DATAINFO_URL + file, { cache: 'no-cache' });
      if (!res.ok) throw new Error('HTTP ' + res.status);
      const text = await res.text();
      try { localStorage.setItem(DATAINFO_KEY + file, text); } catch { /* 없어도 된다 */ }
      return text;
    } catch {
      return storedDataInfo(file);
    }
  };
  const [en, ui] = await Promise.all([fetchOne('en.txt'), fetchOne(langNamesFile(lang))]);
  dataInfo = makeDataInfo(en, ui);
  if ($dlBox.open && !dlRun) {
    if (isLlaTab(dlTab)) il.showDownload(dlTab, false);
    else drawDownload();
  }
}

/** 받기 창 항목 오른쪽 끝 ⓘ 단추(설명이 있을 때만, 없으면 null). 누르면 퀵 메뉴 ? 와 같은 설명 창 */
function dataInfoButton(name, key) {
  const text = dataInfo.text(key);
  if (!text) return null;
  const b = document.createElement('button');
  b.type = 'button';
  b.className = 'icon data-info';
  b.innerHTML = svgIcon('M11 7h2v2h-2V7zm0 4h2v6h-2v-6zm1-9C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8z');
  label(b, `${S.dataInfo}: ${name}`);
  b.addEventListener('click', (e) => {
    e.preventDefault();
    $('quickAboutTitle').textContent = name;
    $('quickAboutText').textContent = text;
    $('quickAbout').showModal();
  });
  return b;
}

/** 브라우저가 아는 언어 이름. 모르면 null(Intl.DisplayNames는 모르는 코드를 그대로 돌려준다) */
function systemLangNameOf() {
  const names = typeof Intl.DisplayNames === 'function'
    ? new Intl.DisplayNames([lang], { type: 'language' }) : null;
  return (code) => {
    try { const n = names?.of(code); return n && n.toLowerCase() !== code.toLowerCase() ? n : null; } catch { return null; }
  };
}

/** 언어 이름: 서버 이름표(화면 언어 → 영어) → 브라우저 이름 → 코드 */
function langNameOf() {
  const sys = systemLangNameOf();
  return (code) => (code ? tableLangName(langNames, code, sys) : '?');
}

/** 지금 고른 역본에서 빼고, 다 빠지면 다른 받은 역본으로. 화면을 다시 그린다 */
function dropFromSelection(code) {
  if (!prefs.versions.some((v) => v.code === code)) return;
  prefs.versions = prefs.versions.filter((v) => v.code !== code);
  syncPrefsVersions();
  render();
}

// ---- 역본 고르기 ----
// 앱처럼 메뉴에서 두 가지로 연다. 다른성경보기('one')는 라디오로 하나, 역본대조보기('multi')는 체크 목록
// (하나면 그 역본만, 여럿이면 대조 보기). 앱의 다른성경보기는 마지막에 하나 고른 역본을 따로 기억하지만
// 웹은 지금 주 역본(첫째)을 고른 채로 연다.
// 앱처럼 받아 둔 역본과 직접 넣은 역본만 보인다(compare.pickableVersions). 받기는 성경다운로드에서
let draft = []; // 창에서 고르는 중인 코드들(순서대로). 확인을 눌러야 적용
let verMode = 'multi';
let oneMoved = false; // 읽을 성경 창에서 순서·색·글자 모양을 바꿨나(닫을 때 다시 그린다)
let oneSaving = Promise.resolve(); // 읽을 성경 창에서 끈 순서 저장(닫을 때 끝난 뒤의 순서로 단을 놓으려고)

async function openVerPicker(mode) {
  verMode = mode;
  const one = mode === 'one';
  $('verTitle').textContent = one ? S.pickOneVersion : S.pickVersions;
  // 두 창 모두 앱처럼 안내 글 대신 맨 위 고정 줄(함께 읽을 성경: '읽을 성경: ○○', 읽을 성경: '✓ 고른 이름', pickList).
  // 읽을 성경 창의 안내 글(pickOneHint)은 2026-12-23 손잡이 목록으로 바꾸며 뺐다
  $('verHint').textContent = '';
  $('verHint').hidden = true;
  pp = null;
  oneMoved = false;
  $oneColumn.closest('label').hidden = one; // 1단/2단은 대조 보기에만
  // 읽을 성경 선택은 앱처럼 '이 성경만 보기'(확인 자리)와 '함께 읽기' 두 단추(2026-12-21 JC). 함께 읽을 성경 창은 확인 하나
  $verOk.textContent = one ? S.mainBibleOnly : S.ok;
  $('verTogether').hidden = !one;
  $('verNames').hidden = true; // 이름 표시는 함께 읽을 성경 창에만(drawPickList가 켠다)
  draft = one ? prefs.versions.slice(0, 1).map((v) => v.code) : prefs.versions.map((v) => v.code);
  $oneColumn.checked = !!prefs.oneColumn;
  $verList.replaceChildren();
  $verPicker.showModal();
  await refreshCached();
  drawVerList();
}

function drawVerList() {
  const list = orderVersions(pickableVersions(versionList, cachedSet, prefs.versions.map((v) => v.code), cacheOk), verOrder);
  // 주석은 일반 역본 아래에 '주석' 제목으로 모아 주석 설정 차례로(앱 8.0.0, 2026-12-15 JC). 예전에는 언어 묶음·역본 순서 속에
  // 역본과 섞여 있었다
  const { bibles, commentaries } = splitCommentaries(list, cmt.orderedCodes());
  if (verMode === 'multi') {
    drawPickList(bibles, commentaries);
    return;
  }
  // 함께 읽을 성경 창과 같은 목록(✓·이름·색 점·≡ 손잡이)에서 하나만(앱 pickText의 PickList single, 2026-12-23 JC).
  // 예전에는 라디오 목록이라 순서를 바꾸거나 색·글자 모양을 정할 수 없었고, 역본 순서가 없으면 언어별로 묶었다.
  // 주석은 읽을 성경이 될 수 없다(앱 통합 보기 '읽을 성경 선택'과 같다, 2026-12-19 JC). 주석은 함께 읽을 성경 창에서만
  const items = bibles.map((v) => ({ key: v.code, name: v.name, lang: v.lang }));
  const checked = new Set(draft);
  const one = createPickList({
    items, checked, single: true, mainName: '', foot: [], scroller: $('verBody'), S, label,
    colorOf: verDotColor,
    lookOf: nameLook,
    onChange: () => {
      draft = [...checked];
      updateDraft();
    },
    onDot: async (it) => { if (await pickVerColor(it)) oneMoved = true; },
    onVersionOrder: (keys) => {
      oneMoved = true;
      oneSaving = saveVersionOrder(keys);
    },
    onCommentOrder: null,
  });
  $verList.replaceChildren(one.el);
  $('verEmpty').hidden = bibles.length > 0;
  updateDraft();
}

// ---- 함께 읽을 성경·주석 선택(2026-12-19 JC: 앱 통합 보기 pickParallel과 똑같이, js/pickList.js) ----
// 지금 읽는 성경(prefs.versions[0])은 목록에서 빼고 맨 위 고정 줄에 보인다. 고른 것은 목록 차례(= 역본 순서 ver_setting,
// 주석은 설정 > 주석 차례)로 단을 놓는다. 예전(2026-11-30)에는 고른 순서로 단을 놓았는데, 이제 ≡ 손잡이로 차례를 바꿀 수 있어 앱과 같게.
// ✕·Esc·창 밖을 누르면 고른 것을 적용하고(앱: 뒤로 가기·창 밖), 취소 단추는 버린다
let pp = null; // { list(pickList), checked, before, moved }

/** 고른 역본이 주석인가(서버 목록 종류, 또는 받아 둔 파일을 읽어 안 것) */
function isCmtVersion(v) {
  return isCommentaryEntry(versionList.find((x) => x.code === v.code) || v);
}
/** 지금 고른 것 가운데 주석으로 아는 코드들(주석인지 늦게 알면 다시 그리려고) */
const cmtKey = () => prefs.versions.slice(1).filter(isCmtVersion).map((v) => v.code).join(',');
let shownCmtKey = '';
/** 역본 색·글자 모양(원문분해 병행 줄과 같은 규칙) */
const ctxLook = (key) => ({
  color: readableColor(verOrderOf(verOrder, key)?.color, cssColorToHex(getComputedStyle(document.body).backgroundColor)) || '',
  style: verStyleOf(prefs.verStyle, key),
  font: verFontCss(key),
});

/**
 * '화면마다 한 번'(앱 firstCommentSinceMark): 화면 높이로 이름 둘 절을 정하고(parallelNames.screenMarks),
 * 그 절부터 다음 그런 절 앞까지에서 주석마다 처음 나오는 상자에 이름(.show-name). 장 첫 상자는 늘 이름
 */
function markCmtNames(root = $verses) {
  const lis = [...root.children];
  if (!lis.length) return;
  const area = viewArea();
  const marks = new Set(screenMarks(lis.length, (i) => {
    const r = lis[i].getBoundingClientRect();
    return { top: r.top, bottom: r.bottom };
  }, area.bottom - area.top));
  const seen = new Set();
  lis.forEach((li, i) => {
    if (marks.has(i)) seen.clear();
    for (const box of li.querySelectorAll('.cmt-box')) {
      if (!seen.has(box.dataset.code)) box.classList.add('show-name');
      seen.add(box.dataset.code);
    }
  });
}

/** 본문 화면에서 함께 읽을 원문분해 본문 키들('lla:<id>', 고른 차례). 지운 원문은 상자를 만들 때 건너뛴다 */
function readLla() {
  return Array.isArray(prefs.readLla) ? prefs.readLla.filter((k) => typeof k === 'string' && isLla(k)) : [];
}

function drawPickList(bibles, commentaries) {
  const main = prefs.versions[0];
  const not = (v) => v.code !== main?.code;
  // 받아 둔 원문분해 본문도 역본 순서 한 목록에(앱 통합 보기와 같게 `* 이름`, 각주. 2026-12-19 JC). 고르면 절 아래 낱말 분해 상자
  const vs = [...bibles.filter(not).map((v) => ({ key: v.code, name: v.name, lang: v.lang })), ...il.readingTexts()];
  const at = new Map(vs.map((v) => [v.key, v]));
  const items = [
    ...orderVersions(vs.map((v) => v.key), verOrder).map((k) => at.get(k)),
    ...commentaries.filter(not).map((v) => ({ key: v.code, name: v.name, comment: true, lang: v.lang })),
  ];
  // 다시 그려도(받기 뒤 등) 고르던 것은 그대로
  const checked = pp?.checked ?? new Set([...prefs.versions.slice(1).map((v) => v.code), ...readLla()]);
  pp = { checked, before: pp?.before ?? new Set(checked), moved: pp?.moved || false, list: null };
  pp.list = createPickList({
    items, checked, mainName: main?.name || '', foot: il.footFor(items.map((it) => it.key)), scroller: $('verBody'), S, label,
    colorOf: verDotColor,
    lookOf: nameLook,
    onDot: async (it) => { if (await pickVerColor(it)) pp.moved = true; },
    onVersionOrder: (keys) => {
      pp.moved = true;
      saveVersionOrder(keys);
    },
    onCommentOrder: (keys) => {
      pp.moved = true;
      cmt.saveOrder(keys);
    },
  });
  // 아래 줄의 '성경 이름 표시: …'(앱 통합 보기 namesLink, 원문분해보기 창과 같다): 바꾸면 닫을 때 다시 그린다
  $('verNames').textContent = namesSummary(S, namesPref(prefs.parNamesWhen, prefs.parNamesWhere));
  $('verNames').hidden = false;
  $verList.replaceChildren(pp.list.el);
  $('verEmpty').hidden = items.length > 0;
  $verOk.disabled = false; // 함께 읽을 성경은 하나도 안 골라도 된다(읽을 성경만)
}

/**
 * 역본 줄을 끌어 옮겼을 때: 고를 수 있는 일반 역본 전체 차례에서 목록에 있던 자리만 새 차례로(지금 읽는 성경은 제자리,
 * 앱 saveSubsetOrder) ver_setting에 저장한다. 동기화로 다른 기기에도 간다(sync-format 5a: 없는 역본의 행은 제자리)
 */
/** 역본 순서의 전체 차례: 일반 역본과 원문분해 본문을 한 목록으로(앱 versionKeysInOrder, sync-format 3절 'lla:<id>' 행) */
async function fullVersionOrder() {
  const all = pickableVersions(versionList, cachedSet, prefs.versions.map((v) => v.code), cacheOk);
  const { bibles } = splitCommentaries(all, cmt.orderedCodes());
  return orderVersions([...bibles.map((v) => v.code), ...il.textKeys()], verOrder);
}

async function saveVersionOrder(keys) {
  const full = await fullVersionOrder();
  try {
    await saveVerOrder(subsetOrder(full, keys));
    await loadVerOrder();
  } catch (e) {
    console.warn('ver_setting save', e);
    showToast(e.message || String(e));
  }
}

/** 함께 읽을 성경 창을 닫는다. apply면 고른 것을 적용(바뀌었을 때만), 아니면 버리되 순서를 바꿨으면 그 차례로 다시 그린다 */
function closePickList(apply) {
  const p = pp;
  $verPicker.close();
  if (!p?.list) return;
  const main = prefs.versions[0];
  const keys = p.list.keys();
  const same = p.checked.size === p.before.size && [...p.checked].every((k) => p.before.has(k));
  const oneColumn = $oneColumn.checked !== !!prefs.oneColumn;
  if (apply && (!same || p.moved || oneColumn)) {
    prefs.oneColumn = $oneColumn.checked;
    const picked = keys.filter((k) => p.checked.has(k) && !isLla(k)).map((c) => versionList.find((v) => v.code === c)).filter(Boolean);
    // 원문분해 본문은 prefs.versions(역본 파일 목록, 동기화 device 파일에도 쓴다)에 섞지 않고 따로
    prefs.readLla = keys.filter((k) => p.checked.has(k) && isLla(k));
    useVersions([main, ...picked].filter(Boolean));
    render();
  } else if (p.moved) {
    // 취소해도 순서를 바꿨으면 고른 단들을 새 차례로(앱: 순서·색을 바꿨으면 닫을 때 다시 그린다)
    const rest = prefs.versions.slice(1);
    const at = (v) => { const i = keys.indexOf(v.code ?? v); return i < 0 ? Infinity : i; };
    prefs.versions = [main, ...[...rest].sort((a, b) => at(a) - at(b))].filter(Boolean);
    prefs.readLla = [...readLla()].sort((a, b) => at(a) - at(b));
    savePrefs();
    $verses.replaceChildren();
    render();
  }
}

/**
/** 읽을 성경 창의 단추들: 하나는 꼭 골라야 확인(이 성경만 보기), 함께 읽을 것이 있어야 함께 읽기 */
function updateDraft() {
  $verOk.disabled = !draft.length; // 앱처럼 하나는 꼭 골라야 한다
  // 함께 읽기: 고른 성경 말고 함께 읽을 것(성경·주석·원문분해)이 하나도 없으면 흐리게(눌러도 한 성경만 보임). 고를 때마다 다시
  // (앱 2026-12-21 JC: 창을 연 본문 기준으로만 정해 다른 성경을 골라도 흐린 채였다)
  if (verMode === 'one') $('verTogether').disabled = !draft.length || !parallelsBesides(draft[0]).length && !readLla().length;
}

/** 함께 읽을 것으로 골라 둔 역본(읽을 성경 code는 뺀다) */
const parallelsBesides = (code) => prefs.versions.slice(1).filter((v) => v.code !== code);

function applyVersions() {
  if (verMode === 'multi') {
    closePickList(true);
    return;
  }
  applyMainBible(false);
}

/**
 * 읽을 성경 선택의 두 단추(앱 pickText, 2026-12-21 JC). 고른 성경을 읽을 성경(첫째)으로 두고 함께 읽을 것은 그대로 둔 채,
 * together면 보이고 아니면 숨긴다(퀵 메뉴 '함께 읽기 보이기'와 같은 prefs.parallelOff). 예전에는 확인 하나뿐이라 고른 성경
 * 하나만 남고 함께 읽던 성경은 빠졌다. 고른 성경이 함께 읽을 것이었으면 그 자리에서는 뺀다(같은 글이 두 번 나오지 않게)
 */
function applyMainBible(together) {
  const main = versionList.find((v) => v.code === draft[0]);
  $verPicker.close();
  if (!main) return;
  const changed = main.code !== prefs.versions[0]?.code;
  if (!changed && together === !prefs.parallelOff) return;
  oneMoved = false; // 아래에서 다시 그린다
  useVersions([main, ...parallelsBesides(main.code)]);
  prefs.parallelOff = !together;
  savePrefs();
  render();
}
$('verTogether').addEventListener('click', () => applyMainBible(true));

/** 고른 역본을 바꾼다(그리기는 부르는 쪽이). 역본대조보기·다른성경보기·나의형광펜목록에서 */
function useVersions(chosen) {
  if (chosen.length > 1) prefs.parallelOff = false; // 숨겨 둔 채로 함께 읽을 것을 골랐으면 보인다(앱과 같음)
  prefs.versions = chosen;
  savePrefs();
  // 고르지 않은 역본은 메모리에서 내린다(파일 하나가 2~15MB)
  for (const url of [...opened.keys()]) {
    if (!chosen.some((v) => v.url === url)) opened.delete(url);
  }
  $verses.replaceChildren();
  cmt.refreshVersions(); // 열린 주석 팝업의 표제어(.lfq)도 새 역본으로(앱 7.8.9)
}

$verOk.addEventListener('click', applyVersions);
$('verCancel').addEventListener('click', () => (verMode === 'multi' ? closePickList(false) : $verPicker.close()));
$('verClose').addEventListener('click', () => (verMode === 'multi' ? closePickList(true) : $verPicker.close()));
$verPicker.addEventListener('click', (e) => {
  if (e.target !== $verPicker) return;
  if (verMode === 'multi') closePickList(true);
  else outsideMainBible();
});
/** 읽을 성경 선택을 창 밖·Esc로 닫으면: 다른 성경을 골랐으면 지금 보는 방식(함께 읽기 켬/끔) 그대로 적용(앱과 같음) */
function outsideMainBible() {
  if (draft[0] && draft[0] !== prefs.versions[0]?.code) applyMainBible(!prefs.parallelOff);
  else $verPicker.close();
}
// Esc·뒤로 가기: 함께 읽을 성경 창은 고른 것을 적용한다(앱 2026-12-15: 확인을 안 누르고 나가면 다시 골라야 했다)
$verPicker.addEventListener('cancel', (e) => {
  e.preventDefault();
  if (verMode === 'multi') closePickList(true);
  else outsideMainBible();
});
// 읽을 성경 창에서 순서·색을 바꾸고 닫았으면(적용해 다시 그린 경우는 빼고) 함께 읽을 단을 새 역본 순서로 다시 그린다
// (앱 pickText onDismiss: 병행 줄 차례·색도 새로). 주석은 차례를 주석 설정이 정하므로 역본 뒤에 그대로
$verPicker.addEventListener('close', async () => {
  if (verMode !== 'one' || !oneMoved) return;
  oneMoved = false;
  await oneSaving;
  const [main, ...rest] = prefs.versions;
  const bibles = orderVersions(rest.filter((v) => !isCmtVersion(v)), verOrder);
  prefs.versions = [main, ...bibles, ...rest.filter(isCmtVersion)].filter(Boolean);
  savePrefs();
  $verses.replaceChildren();
  render();
});
$('verNames').addEventListener('click', async () => {
  const p = await openNamesDialog(S, namesPref(prefs.parNamesWhen, prefs.parNamesWhere));
  if (!p) return;
  prefs.parNamesWhen = p.when;
  prefs.parNamesWhere = p.where;
  savePrefs();
  showNamesPref();
  $('verNames').textContent = namesSummary(S, p);
  if (pp) pp.moved = true;
});
$('verDownload').addEventListener('click', () => {
  $verPicker.close();
  openDownload();
});

// ---- 성경다운로드 ----
// 앱의 AddBibleData처럼 받을 역본을 체크해서 한꺼번에 받는다(하나씩 차례로). 받은 역본은 "받음"과 지우기.
// 창을 닫아도 받기는 계속되고, 다시 열면 진행 상태가 보인다
let dlChecked = new Set(); // 체크한 코드
let dlRun = null; // 받는 중이면 { codes, done, failed, now: {name, got, total} }
let dlResult = ''; // 마지막 받기 결과 문구

/** @param preselect 처음부터 체크해 둘 코드(동기화의 "없는 역본을 받을까요?"에서 예) */
// 받기 창의 탭(앱 DataDownload TAB_BIBLE·TAB_COMMENTARY·TAB_INTERLINEAR·TAB_OTHER, 2026-12-19 JC 요청).
// 성경·주석은 이 파일(.lfa), 원문분해·기타는 interlinear.js(.lla)가 그린다. 판(.dl-pane)이 탭에 따라 바뀐다
const DL_TABS = [['bible', S.dlTabBible], ['cmt', S.dlTabCommentary], ['il', S.ilSecInterlinear], ['other', S.ilSecOther]];
const isLlaTab = (tab) => tab === 'il' || tab === 'other';
let dlTab = 'bible';
let dlLlaLoaded = false; // 이번에 창을 열고 원문분해 목록을 읽었나(처음 그 탭들을 볼 때 읽는다)
$('dlTabs').replaceChildren(...DL_TABS.map(([tab, text]) => {
  const b = document.createElement('button');
  b.type = 'button';
  b.setAttribute('role', 'tab');
  b.dataset.tab = tab;
  b.textContent = text;
  b.addEventListener('click', () => selectDlTab(tab));
  return b;
}));
$('ilDlCancel').textContent = S.close;

// 찾기 칸·상태 고르기(앱 DataDownload의 찾기와 상태 스피너). 창을 열 때마다 비우고 '전체'로
let dlQuery = '', dlStateFilter = 'all';
$('dlSearch').placeholder = S.dlSearchHint;
$('dlSearch').setAttribute('aria-label', S.dlSearchHint);
$('dlState').replaceChildren(...DL_STATES.map((v, i) => {
  const o = document.createElement('option');
  o.value = v;
  o.textContent = S.dlStates[i];
  return o;
}));
$('dlSearch').addEventListener('input', () => {
  dlQuery = normQuery($('dlSearch').value);
  redrawDlPane();
});
$('dlState').addEventListener('change', () => {
  const old = dlStateFilter;
  dlStateFilter = $('dlState').value;
  // '받은 것'은 모든 언어로 보이고, 다른 상태로 바꾸면 고르던 언어로 되돌린다(앱 stateSpinner)
  if (dlStateFilter === 'installed') {
    for (const t of ['bible', 'cmt']) {
      if (dlLangOf[t]) { dlLangBefore[t] = dlLangOf[t]; dlLangOf[t] = ''; }
    }
  } else if (old === 'installed') {
    for (const t of ['bible', 'cmt']) {
      if (dlLangBefore[t] != null) dlLangOf[t] = dlLangBefore[t];
      dlLangBefore[t] = null;
    }
  }
  redrawDlPane();
});

// 언어 고르기(앱 DataDownload.fillLanguages, 2026-12-24 JC): 언어 제목 묶음 대신. 탭(성경·주석)마다 고른 언어를 따로 기억한다.
// 처음 값은 '화면 언어 + 브라우저 언어 + 영어' 줄(그 언어가 둘 이상 있을 때), 없으면 화면 언어. 찾는 중에는 모든 언어에서 찾는다
const dlLangOf = { bible: null, cmt: null }; // null이면 아직 안 정함(창을 열 때마다)
const dlLangBefore = { bible: null, cmt: null }; // '받은 것'으로 바꾸기 전의 언어
$('dlLang').setAttribute('aria-label', S.dlAllLangs);
$('dlLang').addEventListener('change', () => {
  if (isLlaTab(dlTab)) return;
  dlLangOf[dlTab] = $('dlLang').value;
  dlLangBefore[dlTab] = null;
  drawDownload();
});

/** 집 언어(앞부분 코드): 화면 언어, 브라우저의 다른 언어, 영어(앱 homeLangs: 기기 언어, 나라 언어, 영어) */
const dlHomeBases = () => [...new Set([lang.toLowerCase().split('-')[0], ...dlHomeLangs()])];

/** 이 탭(성경·주석)의 언어 고르기 줄을 채운다. 목록이 바뀔 때마다 부른다(개수가 바뀐다) */
function fillDlLanguages(items) {
  const sel = $('dlLang');
  const nameOf = (l) => (l ? langNameOf()(l) : S.dlLangOther);
  const sys = systemLangNameOf();
  const labelOf = (l) => (l ? langLabel(langNames, l, sys) : S.dlLangOther); // 현지 이름이 다르면 함께(스와힐리어 · Kiswahili)
  const home = dlHomeBases();
  const c = languageChoices(items.map((v) => v.lang || ''), lang, home, nameOf);
  const opts = [['', `${S.dlAllLangs} (${c.total})`]];
  if (c.combo) opts.push([MINE_AND_EN, `${c.combo.langs.map(nameOf).join(' + ')} (${c.combo.count})`]);
  for (const x of c.langs) opts.push([x.lang, `${labelOf(x.lang)} (${x.count})`]);
  if (dlLangOf[dlTab] == null) {
    let first = defaultLanguage(c, lang);
    // '받은 것'으로 열었으면 모든 언어로 시작하고, 다른 상태로 바꾸면 처음 값으로(앱과 같다)
    if (dlStateFilter === 'installed' && first) { dlLangBefore[dlTab] = first; first = ''; }
    dlLangOf[dlTab] = first;
  }
  if (!opts.some(([v]) => v === dlLangOf[dlTab])) dlLangOf[dlTab] = ''; // 그 언어가 다 지워졌으면
  sel.replaceChildren(...opts.map(([v, text]) => {
    const o = document.createElement('option');
    o.value = v;
    o.textContent = text;
    return o;
  }));
  sel.value = dlLangOf[dlTab];
  return home;
}
$('dlUpdAll').textContent = S.dlUpdateAll;
$('dlUpdAll').addEventListener('click', updateAllDownloads);

function resetDlFilter() {
  dlQuery = '';
  dlStateFilter = 'all';
  $('dlSearch').value = '';
  $('dlState').value = 'all';
  dlLangOf.bible = dlLangOf.cmt = null;
  dlLangBefore.bible = dlLangBefore.cmt = null;
}

/** 지금 탭의 목록을 다시 그린다(찾기·상태가 바뀌었을 때) */
function redrawDlPane() {
  if (isLlaTab(dlTab)) il.showDownload(dlTab, false);
  else drawDownload();
}

/** 받기 목록의 성경·주석 상태(상태 고르기·업데이트 띠). 직접 넣은 것은 받은 것으로 친다 */
const lfaState = (v) => (v.local ? 'installed'
  : cacheOk && isCached(v, cachedSet) ? (isCached(v, outdatedSet) ? 'update' : 'installed') : 'new');

/** 찾기에 쓸 언어 이름들: 서버 이름표(현지·영어·화면 언어)와 브라우저 이름 */
function dlLangTextOf() {
  const sys = systemLangNameOf();
  return (l) => langNames.searchText(l) + '\n' + (sys(l) || '').toLowerCase();
}

/**
 * 업데이트 띠(앱 DataDownload updateBar): 모든 탭을 합친 개수, 탭마다 한 줄에 언어별 개수.
 * 탭·언어를 누르면 그 탭을 '업데이트 있음'으로 거른다. 받는 중에는 숨긴다(앱과 같다)
 */
function drawUpdateBar() {
  const ups = versionList.filter((v) => !v.local && lfaState(v) === 'update' && serverList.some((x) => x.code === v.code))
    .map((v) => ({ tab: isCommentaryEntry(v) ? 'cmt' : 'bible', lang: v.lang || '' }));
  ups.push(...il.downloadUpdates());
  const nameOf = langNameOf();
  const sum = updateSummary(ups, lang, nameOf);
  const bar = $('dlUpdBar');
  bar.hidden = !sum.total || !!dlRun || il.downloadBusy();
  if (bar.hidden) return;
  const link = (text, tab, l) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'linkish';
    b.textContent = text;
    b.addEventListener('click', () => showUpdates(tab, l));
    return b;
  };
  const head = document.createElement('strong');
  head.textContent = S.dlUpdates(sum.total);
  const lines = [head];
  const tabName = Object.fromEntries(DL_TABS);
  for (const t of sum.tabs) {
    const line = document.createElement('div');
    line.append(link(tabName[t.tab] + ' ' + t.count, t.tab, ''));
    if (t.langs.length) {
      line.append(' (');
      t.langs.forEach((x, i) => {
        if (i) line.append(' \u00B7 ');
        const label = (x.lang ? nameOf(x.lang) : S.localGroup) + ' ' + x.count;
        line.append(x.lang ? link(label, t.tab, x.lang) : label); // 언어를 모르는 것은 그 묶음으로 굴릴 수 없어 글만
      });
      line.append(')');
    }
    lines.push(line);
  }
  $('dlUpdText').replaceChildren(...lines);
}

/** 띠의 탭·언어를 눌렀을 때: 그 탭을 '업데이트 있음'으로, 언어를 눌렀으면 그 언어로 거른다 */
function showUpdates(tab, l) {
  resetDlFilter();
  dlStateFilter = 'update';
  $('dlState').value = 'update';
  if (!isLlaTab(tab)) dlLangOf[tab] = l || ''; // 탭을 누르면 모든 언어, 언어를 누르면 그 언어(앱 showUpdates)
  selectDlTab(tab);
}

/** '모두 업데이트': 성경·주석 다음 원문분해. 받는 쪽 탭으로 옮겨 진행이 보이게 한다 */
async function updateAllDownloads() {
  if (dlRun || il.downloadBusy()) return;
  const codes = versionList.filter((v) => !v.local && lfaState(v) === 'update').map((v) => v.code);
  if (codes.length) {
    if (isLlaTab(dlTab)) selectDlTab(codes.every((c) => isCommentaryEntry(versionList.find((v) => v.code === c))) ? 'cmt' : 'bible');
    dlChecked = new Set(codes);
    await runDownload();
  }
  if (il.downloadUpdates().length) {
    if (!isLlaTab(dlTab)) selectDlTab(il.downloadUpdates().every((u) => u.tab === 'other') ? 'other' : 'il');
    await il.updateAllDownloads();
  }
  drawUpdateBar();
}

function selectDlTab(tab) {
  dlTab = tab;
  if (prefs.dlLastTab !== tab) { prefs.dlLastTab = tab; savePrefs(); } // 퀵 메뉴 다운로드가 이 탭으로 연다(앱 data_download_last_tab)
  for (const b of $('dlTabs').children) {
    b.setAttribute('aria-selected', String(b.dataset.tab === tab));
    // 프랑스어처럼 탭 이름이 길면 탭 줄이 옆으로 밀리므로, 고른 탭(원문분해 메뉴로 열 때 등)이 보이게 한다
    if (b.dataset.tab === tab) b.scrollIntoView({ block: 'nearest', inline: 'nearest' });
  }
  const lla = isLlaTab(tab);
  for (const el of $dlBox.querySelectorAll('.dl-pane')) el.hidden = (el.dataset.pane === 'lla') !== lla;
  $('dlLang').hidden = lla; // 원문분해·기타는 항목이 적어 언어 고르기를 숨긴다(앱과 같다)
  if (lla) {
    il.showDownload(tab, !dlLlaLoaded);
    dlLlaLoaded = true;
  } else {
    drawDownload();
  }
}

/** 받기 목록의 주석(서버 목록 종류 칸 commentary, 또는 받아 둔 파일이 주석) */
const isCommentaryEntry = (v) => v.kind === 'commentary' || cmt.isCommentary(v.code);

/**
 * preselect: 체크해 둘 역본 코드(업데이트 안내). tab: 처음 보일 탭. 없으면 성경, 체크해 둘 것이 모두 주석이면 주석
 */
async function openDownload(preselect = [], tab) {
  markUpdateNewsShown(); // 받기 창을 직접 열어도 업데이트 안내를 본 것으로(확인과 안내 사이에 받은 것을 또 안내하지 않게, 앱과 같다)
  const pre = Array.isArray(preselect) ? preselect : []; // 단추에 바로 걸면 클릭 이벤트가 온다
  if (!dlRun) {
    dlChecked = new Set(pre);
    dlResult = '';
  }
  dlLlaLoaded = false;
  resetDlFilter();
  $('dlUpdBar').hidden = true;
  $dlList.replaceChildren();
  $dlBox.showModal();
  refreshDelUi();
  const first = typeof tab === 'string' ? tab
    : pre.length && pre.every((c) => isCommentaryEntry(versionList.find((v) => v.code === c) || { code: c })) ? 'cmt' : 'bible';
  selectDlTab(first);
  // 업데이트 띠가 원문분해 쪽도 세도록 그 목록도 읽어 둔다(앱도 창을 열 때 모두 읽는다). 기다리지 않는다
  if (!dlLlaLoaded) {
    il.showDownload('il', true);
    dlLlaLoaded = true;
  }
  // 원문분해 탭으로 열어도 성경·주석 쪽 준비는 한다(나중에 그 탭을 누르면 바로 맞는 상태로)
  await refreshCached();
  if (holdUntil && !holdLeft() && !dlRun) updateCheck = checkUpdates(); // 쉬던 시간이 지났으면 다시 확인
  await updateCheck; // 처음 한 번은 받아 둔 파일의 MD5를 계산한다(파일마다 수십 ms)
  if (!isLlaTab(dlTab)) drawDownload();
}

/**
 * 받기 창에서 화면 언어 다음에 둘 언어: 브라우저에 설정한 다른 언어들, 그다음 영어(2026-12-23 JC, 앱 8.0.12: 영어 성경·주석은
 * 대개 다들 받고, 사는 나라의 언어가 화면 언어와 다를 수 있음). 앱은 통신망의 나라로 아는데 웹은 그 정보가 없어 브라우저 언어 목록으로
 */
function dlHomeLangs() {
  const out = [];
  for (const l of navigator.languages || []) {
    const b = String(l).toLowerCase().split('-')[0];
    if (b && !out.includes(b)) out.push(b);
  }
  if (!out.includes('en')) out.push('en');
  return out;
}

function drawDownload() {
  // 서버 목록만(서버에 없는 직접 넣은 역본은 성경 파일 넣기 창에). 탭에 맞는 것(성경 또는 주석)만.
  // 앱처럼 언어 제목 없이 한 목록, 언어는 위의 고르기로 거른다(2026-12-24 JC)
  const langText = dlLangTextOf();
  const inTab = versionList.filter((v) => (!v.local || serverList.some((x) => x.code === v.code))
    && isCommentaryEntry(v) === (dlTab === 'cmt'));
  const home = fillDlLanguages(inTab);
  const sel = dlLangOf[dlTab];
  const server = inTab.filter((v) => (dlQuery || langOk(sel, v.lang, home)) // 찾는 중에는 모든 언어에서
    && matchesState(dlStateFilter, lfaState(v)) && matchesQuery(dlQuery, v, langText));
  $dlList.replaceChildren(...(server.length ? [makeDlList(server.map(dlRow))] : []));
  $('dlEmpty').textContent = S.dlEmpty;
  $('dlEmpty').hidden = server.length > 0;
  drawUpdateBar();
  // 배포 직후 쉬는 업데이트는 따로 알리지 않는다(2026-12-19 JC: '몇 분 뒤' 안내가 헷갈림. 앱 8.0.8과 같음). 쉬는 시간이 지나면 다시 확인해 업데이트로 보인다
  const note = [listOld ? S.listOld : '', cacheOk ? '' : S.noCache]
    .filter(Boolean).join('\n');
  $('dlNote').textContent = note;
  $('dlNote').hidden = !note;
  updateDownloadFoot();
}

/** 받기 창 줄(앱 RowAdapter): 체크 + 이름, 아래 '언어 · 크기 · 받음/업데이트 있음', ⓘ. 받은 것은 꾹 눌러 지우기 선택 */
function dlRow(v) {
  const st = lfaState(v);
  const key = 'b:' + v.code;
  const selecting = dlDelApi.active();
  // 직접 넣은 것은 그 파일로 읽으므로 받지 않고, 지우기도 성경 파일 넣기 창에서 한다
  const deletable = !v.local && st !== 'new' && !dlRun;
  const sub = [v.lang ? langNameOf()(v.lang) : '', v.size > 0 ? sizeText(v.size) : '',
    v.local ? S.localBadge : st === 'update' ? S.dlUpdate : st === 'installed' ? S.downloaded : ''].filter(Boolean).join(' \u00B7 ');
  const toggle = () => {
    if (dlChecked.has(v.code)) dlChecked.delete(v.code);
    else dlChecked.add(v.code);
    drawDownload();
  };
  return makeDlRow({
    name: v.name,
    sub,
    subStrong: st === 'update',
    checked: st === 'installed' || dlChecked.has(v.code) || !!dlRun?.codes.includes(v.code),
    installed: st === 'installed',
    enabled: selecting ? deletable : !dlRun && st !== 'installed',
    selecting,
    deletable,
    marked: dlDelApi.has(key),
    // 주석 탭은 ⓘ(JC 2026-12-22: 주석·원문분해·기타). 성경 탭은 설명표에 있는 역본만(앱 f0e1b1d6: 병음·후리가나 같은 읽기 데이터)
    info: !v.local ? dataInfoButton(v.name, v.code) : null,
    onClick: selecting ? () => dlDelApi.toggle(key, v.size) : toggle,
    onLongPress: deletable ? () => dlDelApi.press(key, v.size) : null,
  });
}

// ---- 받기 창 지우기 선택 모드(앱 askDelete·confirmDeleteMany·refreshButton, 2026-12-24 JC) ----
// 받은 것을 꾹 누르면(PC는 오른쪽 클릭) 선택 모드가 되고 그 항목이 골라진다. 동그라미로 여러 개 고르고, 떠 있는 '🗑 지우기 N개 (크기)'를
// 누르면 한 번 묻고 지운다. 뒤로 가기·Esc로 끝. 키는 'b:<역본 코드>'(성경·주석), 'l:<id>'(원문분해·기타). 탭을 바꿔도 고른 것은 남는다
let dlDel = null; // 선택 모드면 Map(키 → 크기)
const dlDelApi = {
  active: () => !!dlDel,
  has: (key) => !!dlDel?.has(key),
  /** 꾹 누름: 선택 모드가 아니면 시작하고, 그 항목 고르기를 바꾼다 */
  press(key, size) {
    if (dlRun || il.downloadBusy()) return;
    if (!dlDel) dlDel = new Map();
    this.toggle(key, size);
  },
  toggle(key, size) {
    if (!dlDel) return;
    if (dlDel.has(key)) dlDel.delete(key);
    else dlDel.set(key, size > 0 ? size : 0);
    redrawDlPane();
    refreshDelUi();
  },
  end() {
    if (!dlDel) return;
    dlDel = null;
    redrawDlPane();
    refreshDelUi();
  },
};

/** 떠 있는 지우기 단추·아래 안내·받기 단추(선택 모드에서는 숨김, 앱과 같다) */
function refreshDelUi() {
  const on = !!dlDel;
  const fab = $('dlDelFab');
  fab.hidden = !on || !dlDel.size;
  if (on) {
    const total = [...dlDel.values()].reduce((a, b) => a + b, 0);
    fab.textContent = '\u{1F5D1} ' + S.dlDeleteN(dlDel.size, sizeText(total));
  }
  const hint = $('dlDelHint');
  hint.textContent = on ? S.dlDeleteNone : S.dlLongPress;
  hint.classList.toggle('on', on);
  $dlGo.hidden = on;
  $('ilDlGo').hidden = on;
}

$('dlDelFab').addEventListener('click', async () => {
  if (!dlDel?.size) return;
  const keys = [...dlDel.keys()];
  if (!confirm(S.dlDeleteMany(keys.length))) return;
  const codes = keys.filter((k) => k.startsWith('b:')).map((k) => k.slice(2));
  const ids = keys.filter((k) => k.startsWith('l:')).map((k) => k.slice(2));
  dlDel = null;
  refreshDelUi();
  for (const code of codes) {
    const v = versionList.find((x) => x.code === code);
    if (!v || v.local) continue;
    await deleteLfa(v.url);
    opened.delete(v.url);
    dlChecked.delete(code);
  }
  if (codes.length) {
    await refreshCached();
    await refreshOutdated();
    // 지금 고른 역본에서 뺀다. 다 빠지면 다른 받은 역본으로(dropFromSelection을 한 번에)
    const before = prefs.versions.length;
    prefs.versions = prefs.versions.filter((v) => !codes.includes(v.code));
    if (prefs.versions.length !== before) {
      syncPrefsVersions();
      render();
    }
  }
  if (ids.length) await il.deleteDownloads(ids);
  redrawDlPane();
  showToast(S.dlDeletedN(keys.length));
});

// 선택 모드에서 Esc·뒤로 가기는 창을 닫지 않고 선택 모드만 끝낸다(앱 onBackPressed)
$dlBox.addEventListener('cancel', (e) => {
  if (!dlDel) return;
  e.preventDefault();
  dlDelApi.end();
});
$dlBox.addEventListener('close', () => {
  if (dlDel) { dlDel = null; refreshDelUi(); }
});

function updateDownloadFoot() {
  $dlGo.disabled = !!dlRun || !dlChecked.size;
  // '받기 N개 (크기)'(앱 refreshButton). 업데이트로 다시 받는 것도 센다
  const todo = versionList.filter((v) => dlChecked.has(v.code) && !v.local);
  $dlGo.textContent = todo.length ? S.dlGet(todo.length, totalSizeText(todo.map((v) => v.size))) : S.dlGetNone;
  const st = $('dlStatus');
  if (dlRun) {
    const n = dlRun.now;
    const amount = !n ? '' : n.total
      ? `${n.name} ${Math.floor((n.got / n.total) * 100)}% (${mb(n.got)} / ${mb(n.total)})`
      : `${n.name} ${mb(n.got)}`;
    st.textContent = S.downloadAll(dlRun.done + 1, dlRun.codes.length) + ' ' + amount;
    st.classList.remove('error');
  } else {
    st.textContent = dlResult;
    st.classList.toggle('error', dlResult !== '' && dlResult !== S.downloadDone);
  }
  st.hidden = !st.textContent;
}

async function runDownload() {
  if (dlRun || !dlChecked.size) return;
  // 목록 순서대로 받는다
  const todo = versionList.filter((v) => dlChecked.has(v.code) && !v.local);
  dlRun = { codes: todo.map((v) => v.code), done: 0, failed: [], now: null };
  dlChecked = new Set();
  dlResult = '';
  drawDownload();
  let updated = false;
  // 받기 한 번을 집계 Worker가 받기 시도 하나로 세게, 실제로 받는 첫 파일에 표시를 붙인다(2026-12-27).
  // 그 파일이 실패하면 다음 파일에 다시 붙인다(끝까지 받은 파일만 세므로 두 번 세지 않는다)
  let batch = batchTag(todo.length, 0, todo.filter((v) => isCached(v, outdatedSet)).length);
  for (const v of todo) {
    dlRun.now = { name: v.name, got: 0, total: 0 };
    updateDownloadFoot();
    try {
      const update = isCached(v, outdatedSet);
      // 본문 화면이 같은 역본을 받는 중이면 그것을 기다린다(두 번 받지 않게)
      if (opening.has(v.url) && !update) await opening.get(v.url);
      else {
        await getLfa(v.url, (got, total) => {
          dlRun.now = { name: v.name, got, total };
          updateDownloadFoot();
        }, { update, batch });
        batch = '';
        if (update) {
          opened.delete(v.url); // 메모리의 예전 본문을 버린다(다시 그릴 때 새 파일로 연다)
          updated = true;
        }
      }
    } catch (e) {
      console.warn('download failed', v.code, e);
      dlRun.failed.push(v.name);
    }
    dlRun.done++;
  }
  const failed = dlRun.failed;
  dlRun = null;
  dlResult = failed.length ? S.downloadFailed(failed.join(', ')) : S.downloadDone;
  await refreshCached();
  await refreshOutdated();
  if ($dlBox.open) drawDownload();
  // 읽을 역본이 없던 사람이면 받은 역본으로 바로 본다
  if (!prefs.versions.length) {
    syncPrefsVersions();
    render();
  } else if (updated) {
    render(); // 보고 있는 역본이 바뀌었을 수 있다
  }
}

$dlGo.addEventListener('click', runDownload);
$('dlCancel').addEventListener('click', () => $dlBox.close());
$('dlClose').addEventListener('click', () => $dlBox.close());
$dlBox.addEventListener('click', (e) => { if (e.target === $dlBox) $dlBox.close(); });
$('emptyDownload').addEventListener('click', openDownload);

// ---- 성경 파일 넣기 ----
// 파일 고르기, 폴더 고르기, 끌어다 놓기 모두 importItems로 모인다.
// 넣기 전에 검사하고(localBible.prepareGroup), IndexedDB에 보관한다(localStore.js)
let importing = false;

function openImport() {
  showImportNote('');
  drawLocalList();
  $importBox.showModal();
}

/** 넣은 역본 목록에서 체크한 코드. 줄마다 🗑 대신 체크하고 아래 [삭제]로 한꺼번에(2026-12-03 사용자 요청) */
const localPicked = new Set();
let localDeleting = false;

function drawLocalList() {
  const list = versionList.filter((v) => v.local);
  for (const c of [...localPicked]) if (!list.some((v) => v.code === c)) localPicked.delete(c); // 사라진 줄의 체크는 버린다
  $('localList').replaceChildren(...list.map((v) => {
    const li = document.createElement('li');
    const lab = document.createElement('label');
    const box = document.createElement('input');
    box.type = 'checkbox';
    box.checked = localPicked.has(v.code);
    box.addEventListener('change', () => {
      if (box.checked) localPicked.add(v.code); else localPicked.delete(v.code);
      drawLocalButtons();
    });
    const name = document.createElement('span');
    name.className = 'name';
    name.textContent = v.name;
    lab.append(box, name);
    const edit = document.createElement('button');
    edit.className = 'icon edit';
    edit.textContent = '✎';
    label(edit, S.localRename(v.name));
    edit.addEventListener('click', () => renameLocal(v));
    li.append(lab, edit);
    return li;
  }));
  $('localEmpty').hidden = list.length > 0;
  $('localActions').hidden = !list.length;
  drawLocalButtons();
}

function drawLocalButtons() {
  $('localDelete').disabled = localDeleting || !localPicked.size;
}

$('localDelete').addEventListener('click', async () => {
  const list = versionList.filter((v) => v.local && localPicked.has(v.code));
  if (!list.length || !confirm(S.deleteLocalConfirm(list.map((v) => v.name)))) return;
  localDeleting = true;
  drawLocalButtons();
  try {
    // 드라이브에 올린 파일은 남는다(6b). 지운 역본은 다음 동기화에서 "받을까요?"로 다시 물을 수 있다(자기 드라이브 파일로 되찾게, 앱과 같음)
    for (const v of list) await deleteLocal(v.code);
  } catch (e) {
    console.warn('delete failed', e);
    showImportNote(S.reasons.storeFailed, true);
  }
  localPicked.clear();
  // 서버에도 있는 역본이면 서버 역본으로 돌아간다. 받아 두지 않았으면 고른 역본에서 뺀다
  const changed = await reloadLocal();
  for (const v of list) {
    const back = versionList.find((x) => x.code === v.code);
    if (!back || !pickableVersions([back], cachedSet, [], cacheOk).length) dropFromSelection(v.code);
  }
  if (changed) render();
  localDeleting = false;
  drawLocalList();
});

/**
 * 넣은 역본의 이름을 사용자가 정한다(userName. 파일 안 이름 name은 그대로). 비우면 원래 이름(mergeLocal 차례)으로.
 * 이 기기에만 둔다: addedAt을 그대로 두어 동기화가 다시 올리지 않는다. 이름을 드라이브로 주고받는 일은
 * 앱도 이름 고치기를 만든 뒤 sync-format에 정해서 함께 한다(2026-11-28 사용자 결정)
 * 이 칸을 두기 전(64271c6)에 고친 이름은 name에 들어 있어 원래 이름처럼 다룬다
 */
async function renameLocal(v) {
  const row = localList.find((l) => l.code === v.code);
  const cur = row?.userName || '';
  const original = mergeLocal(serverList, row ? [{ ...row, userName: null }] : [], lang).find((x) => x.code === v.code)?.name || v.code;
  const input = prompt(S.localRenamePrompt(original, v.code), cur || original);
  if (input == null) return;
  let name = input.trim() || null;
  if (name === original) name = null; // 원래 이름 그대로 두면 고친 것이 아니다(나중에 표·목록 이름이 바뀌면 따라가게)
  if (name === (cur || null)) return;
  try {
    const rec = await getLocal(v.code);
    if (!rec) return;
    rec.userName = name;
    await putLocal(rec);
  } catch (e) {
    console.warn('rename failed', v.code, e);
    showImportNote(S.reasons.storeFailed, true);
    return;
  }
  await reloadLocal(); // 고른 역본(prefs.versions)의 이름도 목록에서 다시 가져온다
  drawLocalList();
  render(); // 대조 보기 머리 등 이름이 보이는 곳
}

function showImportNote(text, isError = false) {
  const note = $('importNote');
  note.textContent = text;
  note.classList.toggle('error', isError);
  note.hidden = !text;
}

/**
 * .lifove(다른 기기에서 보낸 역본 묶음, 앱 docs/lifove-format.md)를 검사하고 넣을지 묻는다.
 * 넣기로 하면 안의 .lfa/.bdf를 보통 파일처럼 넣기 항목으로 돌려준다. 받지 않으면 null(실패는 failed에)
 * @param packMeta 코드(소문자) → 묶음의 역본 정보(이름·언어를 넣을 때 쓴다)
 */
async function openLifove(item, failed, packMeta) {
  const fileName = item.path.split(/[\\/]/).pop();
  showImportNote(S.importing);
  let r, buf;
  try {
    buf = await item.file.arrayBuffer();
    r = await readLifovePack(buf);
  } catch (e) {
    console.warn('lifove read failed', fileName, e);
    r = { ok: false, reason: 'badLifove' };
  }
  if (!r.ok) {
    failed.push(`${fileName} (${S.reasons[r.reason]})`);
    return null;
  }
  // 넣기 전에 목록을 보여 주고 묻는다(4절). 이 기기에 이미 있는 역본(넣은 것, 받아 둔 서버 역본)은 '바꿈' 표시
  const lines = r.versions.map((v) => {
    const key = codeKey(v.code);
    const server = serverList.find((x) => codeKey(x.code) === key);
    const name = server?.name || v.name || officialName(key, lang) || v.code;
    const have = localList.some((l) => codeKey(l.code) === key) || (server && cachedSet.has(server.url));
    return '- ' + name + (have ? ' ' + S.lifoveReplace : '');
  });
  if (!confirm(S.lifoveConfirm(lines.join('\n')))) return null;
  for (const v of r.versions) packMeta.set(codeKey(v.code), v);
  return packItems(buf, r.versions);
}

/** @param {{path: string, file: File}[]} items */
async function importItems(items) {
  if (importing) return;
  if (!$importBox.open) openImport(); // 결과와 넣은 역본을 바로 보이려고
  importing = true;
  $('importProgress').hidden = false;
  const added = [], failed = [];
  const packMeta = new Map();
  let sawPack = false;
  try {
    const plain = [];
    for (const it of items) {
      if (!isLifoveName(it.path)) {
        plain.push(it);
        continue;
      }
      sawPack = true;
      plain.push(...((await openLifove(it, failed, packMeta)) || []));
    }
    const { groups } = groupFiles(plain);
    for (const [i, g] of groups.entries()) {
      const fileLabel = g.kind === 'lfa' ? g.files[0].path.split(/[\\/]/).pop() : g.code + '.bdf';
      showImportNote(groups.length > 1 ? `${S.importing} (${i + 1}/${groups.length})` : S.importing);
      try {
        const r = await prepareGroup(g);
        if (r.reason) {
          failed.push(`${fileLabel} (${S.reasons[r.reason]})`);
          continue;
        }
        r.record.addedAt = Date.now();
        // .lifove의 이름·언어(보낸 기기에서 보이던 것). 코드와 같거나 다른 역본 이름과 겹치는 이름은 쓰지 않는다(앱 VerName.onReceived).
        // 서버 역본은 mergeLocal이 서버 목록 이름을 쓰므로 여기 이름은 보이지 않는다(4절: 서버 역본은 서버 값)
        const pm = packMeta.get(codeKey(g.code));
        if (pm) {
          const taken = versionList.some((x) => codeKey(x.code) !== codeKey(g.code) && x.name === pm.name);
          if (pm.name && codeKey(pm.name) !== codeKey(g.code) && !taken) r.record.name = pm.name;
          if (pm.lang && LANG_RE.test(pm.lang)) r.record.lang = pm.lang; // 동기화로 받을 때처럼 보낸 쪽 언어 먼저
        }
        // 같은 역본을 다시 넣으면 ✎로 고친 이름은 그대로. 새 파일에 이름이 없으면 있던 이름도 지킨다
        const prev = localList.find((l) => codeKey(l.code) === codeKey(g.code));
        r.record.userName = prev?.userName || null;
        if (!r.record.name) r.record.name = prev?.name || null;
        // 언어: biblename 둘째 줄 → 코드 → 본문(langGuess). 모르면 ''(살펴봤지만 모름)
        if (!r.record.lang) r.record.lang = (await detectLang(r.record).catch(() => null)) || '';
        await putLocal(r.record);
        added.push(g.code);
      } catch (e) {
        console.warn('import failed', fileLabel, e);
        failed.push(`${fileLabel} (${S.reasons.storeFailed})`);
      }
    }
  } finally {
    importing = false;
    $('importProgress').hidden = true;
  }
  if (!added.length && !failed.length) {
    // 성경 파일이 없었거나 .lifove를 넣지 않기로 했다
    showImportNote(sawPack ? '' : S.importNone, !sawPack);
    return;
  }
  let changed = await reloadLocal();
  if (added.length) syncApi.changed(); // 서버에 없는 역본이면 동기화가 파일째 올린다(6b)
  // 읽을 역본이 없던 사람이면 넣은 역본으로 바로 본다
  if (!prefs.versions.length && added.length) {
    prefs.versions = [versionList.find((v) => v.code === added[0])].filter(Boolean);
    savePrefs();
    changed = true;
  }
  const names = added.map((c) => versionList.find((v) => v.code === c)?.name || c);
  const lines = [];
  if (names.length) lines.push(S.imported(names.join(', ')));
  if (failed.length) lines.push(S.importFailed(failed.join(', ')));
  drawLocalList();
  showImportNote(lines.join('\n'), !names.length);
  if (changed) render();
}

function fromInput(input) {
  const items = [...input.files].map((f) => ({ path: f.webkitRelativePath || f.name, file: f }));
  input.value = ''; // 같은 파일을 다시 골라도 change가 나게
  importItems(items);
}

$('importFilesBtn').addEventListener('click', () => $('importFiles').click());
$('importFolderBtn').addEventListener('click', () => $('importFolder').click());
$('importFiles').addEventListener('change', (e) => fromInput(e.target));
$('importFolder').addEventListener('change', (e) => fromInput(e.target));
$('importClose').addEventListener('click', () => $importBox.close());
$importBox.addEventListener('click', (e) => { if (e.target === $importBox) $importBox.close(); });

/** 끌어다 놓은 것에서 파일을 모은다. 폴더면 안으로 들어간다(앱이 내보낸 bible 폴더째 놓을 수 있게) */
async function filesFromDrop(dt) {
  // items는 drop 처리 중에만 쓸 수 있으므로 await 전에 entry를 꺼내 둔다
  const entries = [...dt.items].map((i) => i.webkitGetAsEntry?.()).filter(Boolean);
  if (!entries.length) return [...dt.files].map((f) => ({ path: f.name, file: f }));
  const out = [];
  const walk = async (entry, dir) => {
    const path = dir + entry.name;
    if (entry.isFile) {
      // 성경 파일(.lifove 포함)만 연다. 폴더에 mp3 같은 큰 파일이 많아도 건드리지 않게
      if (classifyName(path) || isLifoveName(path)) out.push({ path, file: await new Promise((ok, fail) => entry.file(ok, fail)) });
    } else if (entry.isDirectory) {
      const reader = entry.createReader();
      // readEntries는 한 번에 100개 정도씩만 준다. 빈 배열이 나올 때까지 부른다
      for (;;) {
        const batch = await new Promise((ok, fail) => reader.readEntries(ok, fail));
        if (!batch.length) break;
        for (const e of batch) await walk(e, path + '/');
      }
    }
  };
  for (const e of entries) await walk(e, '');
  return out;
}

const $drop = $('dropOverlay');
const hasFiles = (e) => [...(e.dataTransfer?.types || [])].includes('Files');
/** 열린 대화 상자(메뉴·창)가 있는가 */
const anyDialogOpen = () => !!document.querySelector('dialog[open]');
function setDropping(on) {
  // 열린 대화 상자(top layer) 위에는 덮개가 올라가지 않으므로 그때는 넣기 창 테두리로 보인다
  $drop.hidden = !on || anyDialogOpen();
  $importBox.classList.toggle('dropping', on && $importBox.open);
}
document.addEventListener('dragover', (e) => {
  if (!hasFiles(e)) return;
  e.preventDefault(); // 이것이 있어야 drop이 온다(없으면 브라우저가 파일을 열어 버린다)
  e.dataTransfer.dropEffect = 'copy';
  setDropping(true);
});
document.addEventListener('dragleave', (e) => {
  if (!e.relatedTarget) setDropping(false); // 창 밖으로 나갔다
});
document.addEventListener('drop', async (e) => {
  if (!hasFiles(e)) return;
  e.preventDefault();
  setDropping(false);
  // 넣기 창 말고 다른 창은 닫는다(넣은 결과를 넣기 창에 보인다)
  for (const d of document.querySelectorAll('dialog[open]')) if (d !== $importBox) d.close();
  importItems(await filesFromDrop(e.dataTransfer));
});

// ---- 검색 ----
// 앱 SearchView처럼 검색어 A·B와 범위로 찾는다. 규칙(검색어 검사, 찾기, 강조)은 search.js.
// 앱은 결과를 나눠 이어서 찾지만 웹은 범위 전체를 한 번에 찾고, 중지 버튼을 둔다.
// 결과는 창을 닫아도 남겨서, 절로 갔다가 다시 열면 이어서 볼 수 있다(앱에서 뒤로 가기와 같게)
const $search = $('searchBox'), $searchResults = $('searchResults');
const $searchStatus = $('searchStatus'), $searchStop = $('searchStop'), $searchMore = $('searchMore');
const PAGE = 300; // 결과를 한 번에 그리는 수. "the"처럼 수만 절이 걸리면 한꺼번에 그리기가 느리다
let searchRun = null; // 찾는 중이면 { stop: false }
let searchDone = null; // 마지막 결과 { results, words, shown }
// 같은 역본을 다시 찾을 때 압축을 또 풀지 않게, 마지막으로 찾은 역본의 텍스트를 둔다(역본 하나에 5MB 남짓)
let searchCache = { source: null, texts: new Map() };

function buildRangeOptions() {
  const opt = (value, text) => {
    const o = document.createElement('option');
    o.value = value;
    o.textContent = text;
    return o;
  };
  const group = (title, options) => {
    const g = document.createElement('optgroup');
    g.label = title;
    g.append(...options);
    return g;
  };
  const books = (from, to) => NAMES.slice(from, to).map((n, i) => opt('book:' + (from + i), n));
  $('searchRange').append(
    opt('all', S.rangeAll), opt('ot', S.ot), opt('nt', S.nt),
    group(S.themes, THEMES.map((t) => opt('theme:' + t.key, S.themeNames[t.key]))),
    group(S.ot, books(0, OT_COUNT)),
    group(S.nt, books(OT_COUNT, BOOK_COUNT)),
  );
}
buildRangeOptions();

// ---- 무엇을 찾을지: 성경·메모·주석(앱 8.0.11 search_bible·search_memo·search_commentary, 처음 켬·켬·끔) ----
// 메모는 지금 메모책에서 범위 안의 책만. 주석은 고른 주석 하나의 지금 책 한 권만(켜면 범위를 그 책으로 잠근다, 앱: 안전하게).
// 찾은 메모·주석 줄은 성경 결과 사이에 책·장·절 차례로 끼운다. 셋 가운데 하나는 늘 켜져 있다
const searchKinds = () => ({ bible: true, memo: true, cmt: false, ...(prefs.searchKinds || {}) });
let searchCmtCode = null; // 이 창에서 고른 주석(앱처럼 저장하지 않는다: 다음에 열면 다시 '지금 보는 주석')
let rangeBeforeLock = null; // 주석을 켜 범위를 잠그기 전의 범위
let searchCmtBook = 0; // 주석을 찾을 책(창을 열 때 지금 책)

/** 주석이 켜져 있고 받아 둔 주석이 있으면 찾을 주석 코드, 아니면 null */
const searchCmtOn = () => (searchKinds().cmt && cmt.hasInstalled() && searchCmtCode) || null;

/** 체크 상자와 주석 고르기·범위 잠금을 설정대로 */
function applySearchKinds() {
  const k = searchKinds();
  const hasCmt = cmt.hasInstalled();
  $('sKindBible').checked = k.bible;
  $('sKindMemo').checked = k.memo;
  $('sKindCmt').checked = k.cmt && hasCmt;
  $('sKindCmtRow').hidden = !hasCmt;
  const locked = !!searchCmtOn();
  $('searchCmt').hidden = !locked;
  const range = $('searchRange');
  if (locked) {
    if (rangeBeforeLock == null) rangeBeforeLock = range.value;
    range.value = 'book:' + searchCmtBook;
  } else if (rangeBeforeLock != null) {
    range.value = rangeBeforeLock;
    rangeBeforeLock = null;
  }
  range.disabled = locked;
}

function changeSearchKind(name, box) {
  const k = { ...searchKinds(), [name]: box.checked };
  // 마지막 하나를 끄면 다시 켠다(앱 keepOneOn). 주석이 없어 숨었으면 주석은 친구로 치지 않는다
  if (!k.bible && !k.memo && !(k.cmt && cmt.hasInstalled())) k[name] = box.checked = true;
  prefs.searchKinds = k;
  savePrefs();
  applySearchKinds();
}
$('sKindBible').addEventListener('change', (e) => changeSearchKind('bible', e.target));
$('sKindMemo').addEventListener('change', (e) => changeSearchKind('memo', e.target));
$('sKindCmt').addEventListener('change', (e) => changeSearchKind('cmt', e.target));
$('searchCmt').addEventListener('change', (e) => { searchCmtCode = e.target.value; });

/** 주석 고르기 목록을 채운다(설정 차례). 고른 것이 없거나 지워졌으면 '지금 보는 주석'(앱 currentCommentary) */
function fillSearchCmt() {
  const list = cmt.installedList();
  if (!list.some((v) => v.code === searchCmtCode)) {
    const parallel = prefs.parallelOff ? [] : prefs.versions.slice(1).map((v) => v.code);
    searchCmtCode = cmt.defaultCode(parallel);
  }
  $('searchCmt').replaceChildren(...list.map((v) => {
    const o = document.createElement('option');
    o.value = v.code;
    o.textContent = v.name;
    return o;
  }));
  if (searchCmtCode) $('searchCmt').value = searchCmtCode;
}

function openSearch() {
  // 검색할 역본은 지금 고른 역본 중에서(앱은 주 역본만). 하나면 상자를 숨긴다
  const sel = $('searchVer');
  const keep = sel.value;
  sel.replaceChildren(...prefs.versions.map((v) => {
    const o = document.createElement('option');
    o.value = v.url;
    o.textContent = v.name;
    return o;
  }));
  if (prefs.versions.some((v) => v.url === keep)) sel.value = keep;
  sel.hidden = prefs.versions.length < 2;
  // 앱 기본값처럼 처음에는 지금 읽는 책을 범위로. 한 번 찾은 뒤에는 그 범위를 그대로 둔다
  if (!searchDone && !searchRun) $('searchRange').value = 'book:' + pos.book;
  // 주석은 지금 책에서만 찾는다. 열 때마다 지금 책으로(잠겨 있으면 범위도 따라간다)
  if (!searchRun) {
    searchCmtBook = pos.book;
    fillSearchCmt();
    applySearchKinds();
  }
  $search.showModal();
  if (!searchDone) $('qA').focus();
}

function setSearchStatus(text, isError = false) {
  $searchStatus.textContent = text;
  $searchStatus.classList.toggle('error', isError);
}

async function runSearch() {
  if (searchRun) return;
  const q = normalizeQuery($('qA').value, $('qB').value);
  const rangeValue = $('searchRange').value;
  const problem = checkQuery(q, rangeValue);
  if (problem) {
    setSearchStatus(problem === 'required' ? S.keywordRequired : S.keywordTooShort, true);
    $('qA').focus();
    return;
  }
  const v = prefs.versions.find((x) => x.url === $('searchVer').value) || prefs.versions[0];
  const kinds = searchKinds();
  const cmtCode = searchCmtOn();
  const wantBible = kinds.bible || (!kinds.memo && !cmtCode); // 하나도 없으면 성경(주석을 지워 주석만 켜 있던 경우)
  if (!v && wantBible) return;
  const books = booksOfRange(rangeValue);
  const run = { stop: false };
  searchRun = run;
  searchDone = null;
  $searchResults.replaceChildren();
  $searchMore.hidden = true;
  $searchStop.hidden = false;
  $('searchGo').disabled = true;
  const results = [];
  let failed = null;
  let versemap = null;
  const extras = [];
  try {
    setSearchStatus(S.searching(''));
    // 메모·주석부터(빠르다). 성경을 끄면 이것만
    if (kinds.memo) extras.push(...await searchMemos(books, q));
    if (cmtCode && !run.stop) {
      setSearchStatus(S.searching(NAMES[searchCmtBook]));
      extras.push(...await cmt.searchBook(cmtCode, searchCmtBook, CHAPTERS[searchCmtBook], (t) => textMatches(t, q), v || null,
        () => run.stop));
    }
    if (!wantBible) throw SKIP_BIBLE;
    const source = await openVersion(v); // 처음이면 받는다(진행률은 읽기 화면 상태 줄에)
    versemap = source.info ? (await source.info()).versemap : null; // 결과에 그 역본의 원래 절 번호를 보인다
    if (searchCache.source !== source) searchCache = { source, texts: new Map() };
    const bookSet = new Set(books);
    let lastBook = -1, sinceYield = 0;
    for (const job of readJobs(source, books)) {
      if (run.stop) break;
      if (job.book !== lastBook) {
        lastBook = job.book;
        setSearchStatus(S.searching(NAMES[job.book]));
      }
      let text = searchCache.texts.get(job.key);
      if (text === undefined) {
        text = await job.read();
        searchCache.texts.set(job.key, text);
      } else if (++sinceYield % 100 === 0) {
        // 보관한 텍스트만 찾으면 기다릴 일이 없어 화면이 멈춘다. 가끔 쉬어 준다
        await new Promise((ok) => setTimeout(ok));
      }
      if (text) results.push(...searchText(text, bookSet, q));
    }
  } catch (e) {
    if (e !== SKIP_BIBLE) {
      console.warn('search failed', e);
      failed = e;
    }
  } finally {
    searchRun = null;
    $searchStop.hidden = true;
    $('searchGo').disabled = false;
  }
  sortResults(results);
  const all = mergeResults(results, extras);
  const cmtName = cmtCode ? shownName(prefs.verStyle, cmtCode, cmt.installedList().find((x) => x.code === cmtCode)?.name || cmtCode) : '';
  searchDone = { results: all, words: [q.a, q.b].filter(Boolean), shown: 0, versemap, cmtName };
  if (failed) setSearchStatus(S.searchFailed + ': ' + failed.message, true);
  else if (run.stop) setSearchStatus(S.searchCanceled(all.length));
  else if (!all.length) setSearchStatus(S.noResult);
  // 성경을 찾았으면 예전처럼 절 수(메모·주석은 목록에서 보인다), 메모·주석만이면 찾은 개수(앱 text_search_found_items)
  else setSearchStatus(wantBible ? S.found(results.length) : S.foundItems(all.length));
  showMoreResults();
}

const SKIP_BIBLE = Symbol('skip bible'); // 성경을 끈 검색: 성경 찾기만 건너뛴다

/**
 * 범위 안의 책에 든, 검색어가 맞는 메모({kind:'memo', book, chapter, verse, text}). 한 절 메모는 지금 메모책에서,
 * 여러 절 메모는 메모책과 상관없이 모두 제목과 글에서 찾고 줄은 첫 절에(앱 SearchView, range: true와 head=보이는 제목)
 */
async function searchMemos(books, q) {
  await (memoBooksReady || refreshMemoBooks());
  let rows = [], ranges = [];
  try {
    rows = await allMemos();
    ranges = await allRangeMemos();
  } catch (e) {
    console.warn('memos unavailable', e);
  }
  const inRange = new Set(books);
  const out = memoList(rows, 'book', memoBook).filter((m) => inRange.has(m.book) && textMatches(memoPlain(m.text), q))
    .map((m) => ({ kind: 'memo', book: m.book, chapter: m.chapter, verse: m.verse, text: m.text.trim(), font: memoFontCss(memoBook) }));
  for (const r of rangeList(ranges, 'book')) {
    if (!inRange.has(r.book_id)) continue;
    const title = rangeTitle(r);
    if (!textMatches(r.memo ? `${title}\n${memoPlain(r.memo)}` : title, q)) continue;
    // 직접 쓴 제목이면 범위가 안 보이므로 뒤에 (범위)
    const head = (r.title ?? '').trim() ? `${title} (${rangeLabel(r)})` : title;
    out.push({ kind: 'memo', range: r, book: r.book_id, chapter: r.chapter_no, verse: r.verse_no, head, text: (r.memo ?? '').trim(), font: memoFontCss(r.memo_book) });
  }
  return out;
}

/**
 * 메모 줄을 눌렀을 때: 그 자리로 가지 않고 창에 메모 전체(검색어 칠함), '그 절로 가기'(앱 showMemoHit. JC 2026-12-27:
 * 어차피 메모 내용을 보려고 누른다). 글은 골라서 기기의 복사·공유를 쓸 수 있게 둔다
 */
function showMemoHit(r, words) {
  const body = document.createElement('div');
  body.className = 'search-memo-text';
  body.style.fontFamily = r.font || '';
  if (r.range) {
    const head = document.createElement('div');
    markedText(head, r.head, words);
    body.append(head);
  }
  if (r.text) {
    const t = document.createElement('div');
    if (r.range) t.style.marginTop = '1em';
    memoInto(t, r.text, words, memoRefs());
    body.append(t);
  }
  il.openBox({
    title: `${NAMES[r.book]} ${r.range ? `${rangeLabel(r.range)} · ${S.rmListName}` : `${r.chapter}:${r.verse} · ${S.searchRowMemo}`}`,
    body,
    okText: S.cmtGoVerse,
    cancelText: S.close,
    onOk: () => {
      $search.close();
      jumpTo({ book: r.book, chapter: r.chapter }, r.verse);
    },
  });
}

/** 찾은 주석 줄의 자리 이름: "창세기 3:16", "창세기 3 장 개요", "창세기 책 해설" */
function cmtPlace(r) {
  if (r.intro === 'book') return NAMES[r.book] + ' ' + S.cmtBook;
  if (r.intro === 'chapter') return NAMES[r.book] + ' ' + r.chapter + ' ' + S.cmtChapter;
  return NAMES[r.book] + ' ' + r.chapter + ':' + r.verse;
}

/** 검색어를 칠한 글(span, HTML로 해석하지 않는다. 나의메모목록의 markedText를 쓴다) */
function markedSpan(text, words) {
  const body = document.createElement('span');
  markedText(body, text, words);
  return body;
}

/** 주석 줄을 눌렀을 때: 주석 글 전체(검색어 칠함)를 창에, '그 절로 가기'(앱도 팝업이 아니라 검색 화면의 창) */
function showCmtHit(r, words, name) {
  const body = document.createElement('div');
  body.className = 'search-cmt-text';
  for (const para of r.text.split('¶').map((x) => x.trim()).filter(Boolean)) {
    const p = document.createElement('p');
    p.append(markedSpan(para, words));
    body.append(p);
  }
  il.openBox({
    title: cmtPlace(r) + ' · ' + name,
    body,
    okText: S.cmtGoVerse,
    cancelText: S.close,
    onOk: () => {
      $search.close();
      jumpTo({ book: r.book, chapter: Math.max(1, r.chapter) }, Math.max(1, r.verse));
    },
  });
}

/** 결과를 PAGE개씩 더 그린다 */
function showMoreResults() {
  const d = searchDone;
  if (!d) return;
  const more = d.results.slice(d.shown, d.shown + PAGE);
  $searchResults.append(...more.map((r) => resultItem(r, d.words, d.versemap, d.cmtName)));
  d.shown += more.length;
  const left = d.results.length - d.shown;
  $searchMore.hidden = left <= 0;
  $searchMore.textContent = S.more(left);
}

function resultItem(r, words, versemap, cmtName) {
  if (r.kind) return extraItem(r, words, cmtName);
  const li = document.createElement('li');
  const btn = document.createElement('button');
  btn.type = 'button';
  const ref = document.createElement('span');
  ref.className = 'sref';
  // 원래 절 번호(장이 붙은 번호 12:18이면 그대로). 누르면 가는 곳은 KJV 절 그대로
  ref.textContent = NAMES[r.book] + ' ' + chapterVerse(r.chapter, r.verse, verseLabel(versemap, r.book, r.chapter, r.verse));
  const body = document.createElement('span');
  for (const part of highlightParts(r.text, words)) {
    if (part.hit) {
      const mark = document.createElement('mark');
      mark.textContent = part.text;
      body.append(mark);
    } else {
      body.append(part.text); // 글자로만 넣는다(HTML로 해석하지 않음)
    }
  }
  btn.append(ref, ' ', body);
  btn.addEventListener('click', () => {
    $search.close();
    jumpTo({ book: r.book, chapter: r.chapter }, r.verse);
  });
  li.append(btn);
  return li;
}

/**
 * 메모·주석 줄: 머리는 '창세기 1:1 · 메모'(굵게), 여러 절 메모면 '· 여러 절 메모', 주석이면 '· 주석 · 이름'(앱 SearchAdapter).
 * 글은 검색어 앞뒤만 …으로(메모 20자, 주석 60자. 여러 절 메모는 제목 · 글 앞뒤). 메모 전체는 눌러서 창으로
 */
function extraItem(r, words, cmtName) {
  const li = document.createElement('li');
  li.className = r.kind === 'memo' ? 'memo-row' : 'cmt-row';
  const btn = document.createElement('button');
  btn.type = 'button';
  const ref = document.createElement('span');
  ref.className = 'sref';
  const tag = document.createElement('span');
  tag.className = 'stag';
  if (r.kind === 'memo') {
    tag.textContent = r.range ? S.rmListName : S.searchRowMemo;
    ref.append(NAMES[r.book] + ' ' + r.chapter + ':' + r.verse + ' · ', tag);
  } else {
    tag.textContent = S.searchRowCmt;
    ref.append(cmtPlace(r) + ' · ', tag, ' · ' + cmtName);
  }
  let text;
  if (r.kind !== 'memo') text = snippet(r.text, words[0], 60);
  else if (r.range) text = r.head + (r.text ? ' · ' + memoSnippet(memoPlain(r.text), words[0]) : ''); // 검색어가 제목에만 있으면 글은 앞부분
  else text = memoSnippet(memoPlain(r.text), words[0]); // 표시(**)를 뺀 글
  const span = markedSpan(text, words);
  if (r.font) span.style.fontFamily = r.font; // 메모책 글꼴(머리 '창세기 1:1 · 메모'는 그대로)
  btn.append(ref, ' ', span);
  btn.addEventListener('click', () => {
    if (r.kind === 'cmt') showCmtHit(r, words, cmtName);
    else showMemoHit(r, words);
  });
  li.append(btn);
  return li;
}

$('searchBtn').addEventListener('click', () => {
  const m = quickMode();
  if (m) runQuick(m);
});
// 원문분해 모드(html.il-mode)를 켜고 끌 때 쓸 수 있는 기능이 달라진다(검색·메모·책갈피). interlinear.js가 클래스만 바꾸므로 지켜본다
let quickIl = root.classList.contains('il-mode');
new MutationObserver(() => {
  const il = root.classList.contains('il-mode');
  if (il !== quickIl) {
    quickIl = il;
    applyQuick();
  }
}).observe(root, { attributes: true, attributeFilter: ['class'] });
$('searchForm').addEventListener('submit', (e) => {
  e.preventDefault();
  runSearch();
});
$searchStop.addEventListener('click', () => { if (searchRun) searchRun.stop = true; });
$searchMore.addEventListener('click', showMoreResults);
$('searchClose').addEventListener('click', () => $search.close());
$search.addEventListener('click', (e) => { if (e.target === $search) $search.close(); });

// ---- 이동 버튼(화면 가운데 오른쪽)과 최근목록 ----
// 앱 VerseList의 navigationbar_layout. 장 ‹ ›는 이전/다음 장, 화면 ˄ ˅는 movingUP/movingDown,
// 최근목록 ↶ ↷는 moveToPrevHistory/moveToNextHistory와 같게 움직인다. 계산은 navBar.js
let hist = loadHistory(readJSON(HISTORY_KEY), isValidPosition);
let cameToLast = false; // 마지막 절이 보이는 데서 아래를 눌렀다. 한 번 더 누르면 다음 장(앱 mCameToLast)
const $sideNav = $('sideNav');

function readJSON(key) {
  try { return JSON.parse(localStorage.getItem(key)); } catch { return null; }
}

function saveHistory(h) {
  hist = h;
  try { localStorage.setItem(HISTORY_KEY, JSON.stringify(h)); } catch { /* 저장 못 해도 이번에는 된다 */ }
}

/** 본문이 보이는 세로 범위(책·장 바를 뺀 곳). 바는 위나 아래에 붙어 있다 */
function viewArea() {
  const r = document.querySelector('.bar').getBoundingClientRect();
  const area = prefs.barTop ? { top: r.bottom, bottom: innerHeight } : { top: 0, bottom: r.top };
  // 떠 있는 메모 입력판·동작 바·원문분해 판이 가리는 곳도 뺀다
  // 사전 칸은 판 안에 있지만 '본문 화면 맨 위'면 따로 위에 뜬다(판이 숨으면 같이 숨는다)
  const els = [$('memoPanel'), $('selBar'), $('ilDock')];
  if (!$('ilDock').hidden && $('ilDock').classList.contains('dict-top')) els.push($('ilDict'));
  for (const el of els) {
    if (el.hidden) continue;
    const b = el.getBoundingClientRect();
    if (b.top > area.top + 1) area.bottom = Math.min(area.bottom, b.top);
    else area.top = Math.max(area.top, b.bottom); // 바가 위쪽이면 동작 바는 바 아래에 붙는다
  }
  return area;
}

/** 원문분해 팝업의 절을 판 바로 위에 붙인다(앱 placeVerseAbove: 가려졌을 때만이 아니라 늘). 보이는 곳보다 긴 절은 처음을 맞춘다 */
function placeVerseAbove(verse) {
  const li = il.on ? null : $('v' + verse);
  if (!li) return;
  const area = viewArea();
  const r = li.getBoundingClientRect();
  window.scrollBy(0, Math.min(r.bottom - area.bottom, r.top - area.top));
}

/** 절을 보이는 곳 맨 위에 맞춘다 */
function scrollToTop(li) {
  window.scrollBy(0, li.getBoundingClientRect().top - viewArea().top);
}

/** 맨 위에 보이는 절(조금이라도 보이는 첫 절) */
function firstVisible(area = viewArea()) {
  return [...$verses.children].find((li) => li.getBoundingClientRect().bottom > area.top + 1) || null;
}

/** 지금 읽는 곳(맨 위 절). 최근목록에 남긴다 */
function here() {
  if (il.on) return { ...pos, verse: 1 }; // 최근목록은 본문 화면의 것(원문분해에서는 주소 뒤로 가기)
  const li = firstVisible();
  return { ...pos, verse: li ? Number(li.id.slice(1)) || 1 : 1 };
}

/** 책·장 고르기, 검색 결과처럼 다른 곳으로 갈 때. 최근목록에 새 칸을 만든다 */
function jumpTo(p, verse, top = false) {
  saveHistory(jumpHistory(hist, here(), { ...p, verse: verse || 1 }));
  if (verse) pendingVerse = { book: p.book, chapter: p.chapter, verse, flash: true, top };
  go(p);
}

function stepTo(dir) {
  const r = stepHistory(hist, here(), dir);
  if (!r) return;
  saveHistory(r.h);
  pendingVerse = { ...r.to, flash: false };
  go({ book: r.to.book, chapter: r.to.chapter });
}

/** 위 버튼(앱 movingUP). 맨 위거나 한 장 단위면 이전 장 */
function moveUp() {
  cameToLast = false;
  const unit = NAV_UNITS.includes(prefs.navUnit) ? prefs.navUnit : NAV_UNIT_DEFAULT;
  const area = viewArea();
  const first = $verses.firstElementChild;
  const atTop = !first || window.scrollY <= 0 || first.getBoundingClientRect().top >= area.top - 1;
  if (unit === 'chapter' || atTop) {
    goChapter('prev');
    return;
  }
  const fv = firstVisible(area);
  if (unit === 'verse') {
    // 맨 위 절이 걸쳐 있으면 그 절의 처음으로, 아니면 앞 절로
    if (fv.getBoundingClientRect().top < area.top - 1) scrollToTop(fv);
    else if (fv.previousElementSibling) scrollToTop(fv.previousElementSibling);
    return;
  }
  window.scrollBy(0, -(area.bottom - area.top));
  // 맨 위에 걸친 절이 잘려 보이면 다음 절이 맨 위에 오도록(앱과 같게)
  const nf = firstVisible();
  if (nf && nf.getBoundingClientRect().top < viewArea().top - 1 && nf.nextElementSibling && window.scrollY > 0) {
    scrollToTop(nf.nextElementSibling);
  }
}

/** 아래 버튼(앱 movingDown). 마지막 절이 보이는 데서 누르면 알리고, 한 번 더 누르면 다음 장 */
function moveDown() {
  const unit = NAV_UNITS.includes(prefs.navUnit) ? prefs.navUnit : NAV_UNIT_DEFAULT;
  if (cameToLast || unit === 'chapter') {
    cameToLast = false;
    $('toast').hidden = true; // 다음 장에서는 "한 번 더" 알림이 남지 않게
    goChapter('next');
    return;
  }
  const items = [...$verses.children];
  if (!items.length) {
    goChapter('next');
    return;
  }
  const area = viewArea();
  const lastShown = items[items.length - 1].getBoundingClientRect().top < area.bottom;
  if (unit === 'verse') {
    const next = firstVisible(area)?.nextElementSibling;
    if (next) scrollToTop(next);
  } else {
    // 보이는 마지막 절을 맨 위로. 그 절이 이미 맨 위면(아주 긴 절) 한 화면만큼
    const lv = items.filter((li) => li.getBoundingClientRect().top < area.bottom).pop();
    if (lv && lv.getBoundingClientRect().top > area.top + 1) scrollToTop(lv);
    else window.scrollBy(0, area.bottom - area.top);
  }
  if (lastShown && (il.on ? il.hasNext() : nextChapter(pos))) {
    cameToLast = true;
    showToast(S.downAgain);
  }
}

let toastTimer = 0;
function showToast(text) {
  const t = $('toast');
  t.textContent = text;
  t.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => { t.hidden = true; }, 2000);
}

/** 설정에 따라 버튼 쌍을 보이고, 갈 곳이 없는 버튼은 자리만 남기고 숨긴다 */
function updateSideNav() {
  const show = navButtons(prefs.navBar ?? NAV_DEFAULT);
  $sideNav.hidden = !show.screen && !show.chapter && !show.history;
  $sideNav.dataset.pos = navPosition(prefs.navPos);
  root.classList.toggle('nav-left', $sideNav.dataset.pos.startsWith('left')); // 넓은 대조 보기가 비울 쪽
  for (const b of $sideNav.children) b.classList.toggle('off', !show[b.dataset.group]);
  $('navPrevCh').classList.toggle('none', il.on ? !il.hasPrev() : !prevChapter(pos));
  $('navNextCh').classList.toggle('none', il.on ? !il.hasNext() : !nextChapter(pos));
  // 최근목록은 본문 화면 것. 갈 기록이 없는 쪽은 숨기지 않고 흐리게·못 누르게(앱 8.0.9와 같음, JC 2026-12-20:
  // 숨기면 장을 넘긴 뒤 버튼이 사라진 것처럼 보였다)
  for (const [id, can] of [['navBack', canBack(hist)], ['navForward', canForward(hist)]]) {
    const b = $(id);
    b.classList.toggle('none', il.on);
    b.classList.toggle('dim', !il.on && !can);
    b.disabled = !il.on && !can;
  }
}

label($('navPrevCh'), S.prev);
label($('navNextCh'), S.next);
label($('navUp'), S.navUp);
label($('navDown'), S.navDown);
label($('navBack'), S.navBack);
label($('navForward'), S.navForward);
$('navPrevCh').addEventListener('click', () => goChapter('prev'));
$('navNextCh').addEventListener('click', () => goChapter('next'));
$('navUp').addEventListener('click', moveUp);
$('navDown').addEventListener('click', moveDown);
$('navBack').addEventListener('click', () => stepTo(1));
$('navForward').addEventListener('click', () => stepTo(-1));

// 본문화면설정의 "이동과 터치"
$('groupNav').textContent = S.groupNav;
$('navBarLabel').textContent = S.navBar;
$('navBarHint').textContent = S.navBarHint;
$('navUnitLabel').textContent = S.navUnit;
$('navPosLabel').textContent = S.navPos;
const option = (value, text) => {
  const o = document.createElement('option');
  o.value = value;
  o.textContent = text;
  return o;
};
$('setNavBar').append(...NAV_OPTIONS.map((v) => option(v, S.navBarOptions[v])));
$('setNavUnit').append(...NAV_UNITS.map((u) => option(u, S.navUnits[u])));
$('setNavBar').addEventListener('change', (e) => {
  prefs.navBar = Number(e.target.value);
  savePrefs();
  updateSideNav();
});
$('setNavUnit').addEventListener('change', (e) => {
  prefs.navUnit = e.target.value;
  savePrefs();
});
// ---- 설정 > 주석·원문분해 설정(앱 7.8.7). 값은 prefs.popup(popupPrefs.js). 바꾸면 열린 팝업에 바로 반영한다(앱 a63add2는 다시 열었다) ----
$('popupBgLabel').textContent = S.popupBg;
$('dictPosLabel').textContent = S.dictPos;
$('popupHeightLabel').textContent = S.popupHeight;
$('setPopupFixedLabel').textContent = S.popupFixed;
$('setPopupFixedHint').textContent = S.popupFixedHint;
$('setPopupCrossLabel').textContent = S.popupCross;
$('setPopupCrossHint').textContent = S.popupCrossHint;
$('setPopupPlaceLabel').textContent = S.popupPlace;
$('setPopupPlaceHint').textContent = S.popupPlaceHint;
const BG_TEXT = { same: S.popupBgSame, slight: S.popupBgSlight, strong: S.popupBgStrong };
const DICT_TEXT = { top: S.dictPosTop, popup: S.dictPosPopup, bottom: S.dictPosBottom };
$('setPopupBg').append(...BG_VALUES.map((v) => option(v, BG_TEXT[v])));
$('setDictPos').append(...DICT_POSITIONS.map((v) => option(v, DICT_TEXT[v])));
$('setPopupHeight').append(...HEIGHTS.map((h) => option(h, h + '%')));
function setPopupPref(name, value) {
  prefs.popup = { ...prefs.popup, [name]: value };
  savePrefs();
  applyView(); // 바탕·큰 팝업의 반투명 ◀ ▶
  cmt.refit();
  il.refit();
}
$('setPopupBg').addEventListener('change', (e) => setPopupPref('bg', e.target.value));
$('setDictPos').addEventListener('change', (e) => setPopupPref('dict', e.target.value));
$('setPopupHeight').addEventListener('change', (e) => setPopupPref('height', Number(e.target.value)));
$('setPopupFixed').addEventListener('change', (e) => setPopupPref('fixed', e.target.checked));
// 장 넘기기는 다음에 열 때부터(열린 팝업의 ◀ ▶는 열 때 정했다)
$('setPopupCross').addEventListener('change', (e) => setPopupPref('cross', e.target.checked));
$('setPopupPlace').addEventListener('change', (e) => setPopupPref('place', e.target.checked));
// 앱 swipe_chapter_preference(기본 켬). 저장 값이 없으면 켬
$('setSwipeLabel').textContent = S.swipeChapter;
$('setSwipeHint').textContent = S.swipeChapterHint;
$('setSwipe').addEventListener('change', (e) => {
  prefs.swipeChapter = e.target.checked;
  savePrefs();
  $('setSwipeAnim').disabled = !e.target.checked;
});
$('setSwipeAnimLabel').textContent = S.swipeAnim;
$('setSwipeAnimHint').textContent = S.swipeAnimHint;
$('setSwipeAnim').addEventListener('change', (e) => {
  prefs.swipeAnim = e.target.checked;
  savePrefs();
});
// 음성(TTS) 설정. 앱 audio_button_preference(기본 켬), autoaudioreadcheck_preference(기본 끔).
// 브라우저에 음성 읽기가 없으면 묶음째 숨긴다
$('setTtsBtnLabel').textContent = S.ttsButton;
$('setTtsBtnHint').textContent = S.ttsButtonHint;
$('setTtsReadLabel').textContent = S.ttsReadCheck;
$('setTtsReadHint').textContent = S.ttsReadCheckHint;
$('setTtsVoiceLabel').textContent = S.ttsVoice;
$('setTtsInstallLabel').textContent = S.ttsInstall;
$('setTtsInstallHint').textContent = S.ttsInstallHint;
$('setTtsVoice').addEventListener('click', () => openVoiceBox());
$('setTtsInstall').addEventListener('click', () => openHelp('helpVoices'));
if (!synth) {
  setMenuRow('tts').hidden = true; // 하위 화면째(목록 줄) 숨긴다
  // 본문화면설정에 있는 음성 버튼 표시·오디오 자동 읽음 체크(읽음 기록 묶음은 이것뿐이라 제목도)
  for (const id of ['setTtsBtn', 'setTtsRead']) $(id).closest('label').hidden = true;
  $('groupReading').hidden = true;
}
$('setTtsBtn').addEventListener('change', (e) => {
  prefs.ttsButton = e.target.checked;
  savePrefs();
  if (!e.target.checked) ttsStop(); // 앱: 끄면 오디오 기능을 쓰지 않는다
  showTtsBtn();
});
$('setTtsRead').addEventListener('change', (e) => {
  prefs.ttsReadCheck = e.target.checked;
  savePrefs();
});
$('setNavPos').append(...NAV_POSITIONS.map((p) => option(p, S.navPositions[p])));
$('setNavPos').addEventListener('change', (e) => {
  prefs.navPos = e.target.value;
  savePrefs();
  updateSideNav();
});
updateSideNav();
// 설정 > 테마와 글자의 절 번호 위치·절 정렬(웹에만, verseLayout.js). 바꾸면 바로 보인다(css만 바뀐다)
$('numSideLabel').textContent = S.numSide;
$('verseAlignLabel').textContent = S.verseAlign;
$('setNumSide').append(...NUM_SIDES.map((v) => option(v, S.numSides[v])));
$('setVerseAlign').append(...VERSE_ALIGNS.map((v) => option(v, S.verseAligns[v])));
$('setNumSide').addEventListener('change', (e) => {
  prefs.numSide = e.target.value;
  savePrefs();
  applyView();
});
$('setVerseAlign').addEventListener('change', (e) => {
  prefs.verseAlign = e.target.value;
  savePrefs();
  applyView();
});
// 설정 > 테마와 글자의 본문 줄 간격·절 사이 간격, 설정 > 테마와 글자의 절 구분선(앱 8.0.9 따라가기). css 변수만 바뀐다
$('lineSpacingLabel').textContent = S.lineSpacing;
$('verseSpacingLabel').textContent = S.verseSpacing;
$('setDividerLabel').textContent = S.verseDivider;
$('setDividerHint').textContent = S.verseDividerHint;
$('setWordsLtrLabel').textContent = S.wordsLtr;
$('setWordsLtrHint').textContent = S.wordsLtrHint;
$('setWordsLtr').addEventListener('change', (e) => {
  prefs.wordsLtr = e.target.checked;
  savePrefs();
  render();
});
// 설정 > 테마와 글자 '앱 글꼴'(앱 app_font_preference, 2027-01-01 JC): 적용 안 함 · 화면 글씨에 · 모든 역본까지
$('appFontLabel').textContent = S.appFont;
$('appFontHint').textContent = S.appFontHint;
$('setAppFont').append(...APP_FONTS.map((v, i) => option(v, S.appFontOptions[i])));
$('setAppFont').addEventListener('change', (e) => {
  prefs.appFont = appFontMode(e.target.value);
  savePrefs();
  applyAppFont();
  applyQuick();
  render();
});
// 설정 > 테마와 글자 '발음 표시'(앱 ruby_size_preference): 끔·50~80%
const rubySizeName = (v) => (v ? v + '%' : S.rubyOff);
$('rubySizeLabel').textContent = S.rubySize;
$('rubySizeHint').textContent = S.rubySizeHint;
$('setRubySize').append(...RUBY_SIZES.map((v) => option(String(v), rubySizeName(v))));
$('setRubySize').addEventListener('change', (e) => {
  prefs.rubySize = Number(e.target.value);
  savePrefs();
  applyRubySize();
  applyQuick();
  render();
});
$('setLineSpacing').append(...LINE_SPACINGS.map((v, i) => option(String(v), S.lineSpacings[i])));
$('setVerseSpacing').append(...VERSE_SPACINGS.map((v, i) => option(String(v), S.verseSpacings[i])));
$('setLineSpacing').addEventListener('change', (e) => {
  prefs.lineSpacing = Number(e.target.value);
  savePrefs();
  applyView();
});
$('setVerseSpacing').addEventListener('change', (e) => {
  prefs.verseSpacing = Number(e.target.value);
  savePrefs();
  applyView();
});
$('setDivider').addEventListener('change', (e) => {
  prefs.verseDivider = e.target.checked;
  savePrefs();
  applyView();
});
$('setScrollHandleLabel').textContent = S.scrollHandle;
$('setScrollHandleHint').textContent = S.scrollHandleHint;
$('setScrollHandle').addEventListener('change', (e) => {
  prefs.scrollHandle = e.target.checked;
  savePrefs();
  checkScrollHandle();
});

// 스크롤 손잡이(2026-12-22 JC, 앱 8.0.10 ScrollHandle, js/scrollHandle.js). 설정 prefs.scrollHandle(없으면 켬),
// 자리 prefs.scrollHandleX·Y(창 크기 비율). 넘치는 상자가 본문 화면에 보일 때만 뜬다(JC가 고름)
const scrollHandle = createScrollHandle({
  label: S.scrollHandle,
  scrollBy: (dy) => window.scrollBy(0, dy),
  onMoved: (x, y) => {
    prefs.scrollHandleX = x;
    prefs.scrollHandleY = y;
    savePrefs();
  },
  onRemoved: () => {
    prefs.scrollHandle = false;
    savePrefs();
    showToast(S.scrollHandleRemoved);
  },
});
scrollHandle.setPos(prefs.scrollHandleX, prefs.scrollHandleY);
/** 상자 하나의 위아래 흐림 표시(CSS .fade-top·.fade-bottom이 mask로 흐린다) */
function markBoxFade(b) {
  const f = boxFades(b);
  b.classList.toggle('fade-top', f.top);
  b.classList.toggle('fade-bottom', f.bottom);
}
// 상자 안 스크롤은 창 scroll로 오지 않으므로 잡기 단계에서 받는다
$verses.addEventListener('scroll', (e) => {
  if (e.target.matches?.('.il-wbox, .cmt-box-text')) markBoxFade(e.target);
}, { capture: true, passive: true });
function checkScrollHandle() {
  for (const b of document.querySelectorAll('#verses .il-wbox, #verses .cmt-box-text')) markBoxFade(b);
  if (prefs.scrollHandle === false) {
    scrollHandle.hide();
    return;
  }
  const area = viewArea();
  let any = false;
  for (const b of document.querySelectorAll('#verses .il-wbox, #verses .cmt-box-text')) {
    const r = b.getBoundingClientRect();
    if (r.bottom < area.top || r.top > area.bottom) continue;
    if (boxNeedsHandle({ scrollHeight: b.scrollHeight, clientHeight: b.clientHeight, top: r.top, bottom: r.bottom }, area)) {
      any = true;
      break;
    }
  }
  scrollHandle.setWanted(any);
}
let handleQueued = false;
/** 스크롤·창 크기·본문이 바뀔 때마다 한 프레임에 한 번 다시 본다 */
function queueScrollHandle() {
  if (handleQueued) return;
  handleQueued = true;
  requestAnimationFrame(() => {
    handleQueued = false;
    checkScrollHandle();
  });
}
window.addEventListener('scroll', queueScrollHandle, { passive: true });
window.addEventListener('resize', queueScrollHandle);
new MutationObserver(queueScrollHandle).observe($('verses'), { childList: true, subtree: true });
// 함께 읽을 성경 이름(앱 본문화면설정의 같은 두 항목). 원문분해보기의 함께 읽을 성경 창 아래 줄에서도 바꾼다
$('parNamesLabel').textContent = S.parNames;
$('parNamesHint').textContent = S.parNamesHelp;
$('parNamesPosLabel').textContent = S.parNamesPos;
$('setParNames').append(...NAME_WHENS.map((v) => option(v, S.parNamesWhens[v])));
$('setParNamesPos').append(...NAME_WHERES.map((v) => option(v, S.parNamesWheres[v])));
function showNamesPref() {
  const p = namesPref(prefs.parNamesWhen, prefs.parNamesWhere);
  $('setParNames').value = p.when;
  $('setParNamesPos').value = p.where;
  $('setParNamesPos').disabled = !namesOn(p.when); // 안 함이면 위치는 흐리게(앱 창과 같다)
}
showNamesPref();
for (const id of ['setParNames', 'setParNamesPos']) {
  $(id).addEventListener('change', () => {
    prefs.parNamesWhen = $('setParNames').value;
    prefs.parNamesWhere = $('setParNamesPos').value;
    savePrefs();
    showNamesPref();
    render(); // 원문분해보기와 본문 화면 모두(본문 화면 이름 표 2026-12-19)
  });
}
// 아래쪽 이동 버튼이 책·장 바에 가리지 않게 바 높이를 --bar-h로 알린다(폭에 따라 한 줄/두 줄로 바뀐다)
new ResizeObserver(([e]) => {
  root.style.setProperty('--bar-h', `${Math.ceil(e.borderBoxSize?.[0]?.blockSize ?? e.target.offsetHeight)}px`);
}).observe(document.querySelector('.bar'));

// ---- 글자 크기(본문화면설정) ----
$('smaller').addEventListener('click', () => changeFont(-FONT_STEP));
$('larger').addEventListener('click', () => changeFont(FONT_STEP));

document.addEventListener('keydown', (e) => {
  if (anyDialogOpen() || e.altKey || e.ctrlKey || e.metaKey) return;
  if (e.key === 'Escape' && selected.size) {
    e.preventDefault(); // 원문분해 판(CloseWatcher)까지 한 번에 닫히지 않게
    clearSelection();
    return;
  }
  // 입력 칸·선택 상자에서는 화살표가 그 안에서 움직인다
  if (e.target instanceof HTMLInputElement || e.target instanceof HTMLSelectElement
    || e.target instanceof HTMLTextAreaElement) return;
  if (e.key === 'ArrowLeft') goChapter('prev');
  else if (e.key === 'ArrowRight') goChapter('next');
});

// ---- 원문분해보기 문구 ----
// (모드 본체 il은 위쪽 상태 선언 뒤에서 만든다. updateSideNav가 시작 전에 il.on을 보므로)
$('ilEmptyBtn').textContent = S.ilEmpty;
$('menuIl').textContent = S.ilMenu;
$('menuIlClose').textContent = S.ilBack;
$('menuIlLayers').textContent = S.ilLayers;
$('menuIlParallel').textContent = S.ilParallel;
$('menuIlDownload').textContent = S.ilDownload;
$('ilDlCancel').textContent = S.close;
$('selIl').textContent = S.ilButton; // 동작 바는 좁아 짧은 이름(2026-12-19 JC: '원문분해보기'가 너무 길다)
label($('selIl'), S.ilMenu);
label($('ilBoxClose'), S.close);
label($('ilDictClose'), S.close);
label($('ilPopupClose'), S.close);
$('ilPopupCmt').textContent = S.cmtButton;
label($('ilPopupCmt'), S.cmtMenu);

// ---- 시작 ----
async function start() {
  // 받은 역본과 (나중의) 사용자 데이터를 브라우저가 함부로 지우지 않게 요청한다
  navigator.storage?.persist?.().catch(() => {});
  applyFont();
  applyQuick();
  applyKeepOn(); // 화면 켜 두기(퀵 메뉴)를 켜 두었으면
  setStatus('');
  await loadVerOrder();
  await loadVersionList();
  il.refreshInstalled().catch((e) => console.warn('interlinear unavailable', e)); // 동작 바의 원문분해 단추를 보일지
  const o = parseIlHash(location.hash);
  if (o) { // 원문분해보기 주소로 열었다
    il.open(o.book, o.chapter);
    return;
  }
  if (location.hash !== formatHash(pos)) history.replaceState(null, '', formatHash(pos));
  render();
}

/**
 * 역본 순서·색을 읽는다(ver_setting). 앱 Util.getOrderedVerCodeAndTextColor처럼 대조 보기의 단 차례, 역본 고르기 목록,
 * 역본별 글자색에 쓴다. 바뀌었으면 true(다시 그려야 함). DB를 못 읽으면 예전 순서 그대로
 */
async function loadVerOrder() {
  let rows = [];
  try {
    rows = await allVerSettings();
  } catch (e) {
    console.warn('ver_setting unavailable', e);
  }
  const next = verOrderMap(rows);
  const key = (m) => JSON.stringify([...m]);
  const changed = key(next) !== key(verOrder);
  verOrder = next;
  return changed;
}

// ---- 설치·업데이트 ----
// 위쪽 알림 바에 지금 보이는 것: 'update'(새 버전) | 'blocked'(다른 탭이 DB를 잡고 있음) | 'backup'(오래 백업 안 함).
// 백업 알림은 가장 낮다: 다른 알림을 덮지 않고, 다른 알림이 오면 비킨다(새로 고침·탭 닫기가 먼저라서)
let updateBarKind = null;

function showUpdateBar(kind, text) {
  updateBarKind = kind;
  $('updateText').textContent = kind === 'blocked' ? S.dbBlocked : kind === 'backup' ? text : S.updateReady;
  $('updateBtn').textContent = kind === 'backup' ? S.reminderBackup : S.updateApply;
  $('updateBtn').hidden = kind === 'blocked'; // 막힘은 다른 탭을 닫으면 저절로 풀린다. 누를 것이 없다
  $('updateLater').textContent = S.reminderLater;
  $('updateLater').hidden = kind !== 'backup';
  $('updateBar').hidden = false;
}

function hideUpdateBar() {
  updateBarKind = null;
  $('updateBar').hidden = true;
}

const sw = registerServiceWorker(() => showUpdateBar('update'));
$('updateBtn').addEventListener('click', () => {
  if (updateBarKind === 'backup') openBackupBox('backup');
  else sw.applyUpdate();
});
$('updateLater').addEventListener('click', () => {
  saveBackupState({ snooze: Date.now() + SNOOZE_DAYS * DAY });
  hideUpdateBar();
});

/** 오래 백업하지 않았으면 위쪽에 알린다(backupReminder). 앱을 열 때 한 번, 화면을 그린 뒤 조금 있다가 */
async function checkBackupReminder() {
  if (updateBarKind) return;
  try {
    const due = backupReminder(await allUserData(), {
      lastBackup: backupState().at, snoozeUntil: backupState().snooze, lastSync: syncApi.lastSyncAt(),
    });
    if (due && !updateBarKind) showUpdateBar('backup', due.never ? S.reminderNever : S.reminderDays(due.days));
  } catch (e) {
    console.warn('backup reminder', e); // DB가 막힌 경우 등. 그 알림이 따로 뜬다
  }
}

// 개인 데이터 DB를 열다 생긴 일(userStore.onDbNotice). 새 버전 알림이 떠 있으면 그것을 덮지 않는다(새로 고치면 다 풀리므로)
onDbNotice((kind) => {
  if (kind === 'newer') showUpdateBar('update');
  else if (kind === 'blocked' && updateBarKind !== 'update') showUpdateBar('blocked');
  else if (kind === 'opened' && updateBarKind === 'blocked') {
    hideUpdateBar();
    loadHighlights(); // 기다리던 사이 그린 장은 메모·형광펜 없이 그려졌을 수 있다
    loadMemos();
    updateReadCheck();
  }
});

// ---- 월간 보유 보고(ownReport.js) ----
// 그 달(UTC) 처음 열 때 한 번. 탭·설치한 웹앱을 며칠씩 열어 두는 사람도 있어 다시 볼 때도 확인한다(이 달 보냈으면 아무것도 안 함)
const OWN_KEY = 'lifove.own';
let ownBusy = false;
async function maybeReportOwned() {
  if (ownBusy || navigator.onLine === false) return;
  let last;
  try {
    last = JSON.parse(localStorage.getItem(OWN_KEY))?.month ?? null;
  } catch {
    return; // localStorage를 못 쓰면 '보냈음'을 남길 수 없어 열 때마다 세어진다. 보내지 않는다
  }
  if (!needsReport(last, Date.now())) return;
  ownBusy = true;
  try {
    await started.catch(() => {}); // 보관본 옮기기(pruneLfa)가 끝난 뒤의 주소로
    const urls = await cachedUrls();
    const locals = await listLocal();
    const codes = ownedCodes(urls, locals.map((l) => l.code));
    // 역본마다 파일 안 이름(biblename 첫 줄). 못 읽은 역본은 이름 없이 보낸다(ownedNames가 하나씩 오류를 삼킨다)
    const names = await ownedNames({
      codes, cachedUrls: urls,
      localLfaCodes: locals.filter((l) => l.kind === 'lfa').map((l) => l.code),
      readCached: cachedBibleName,
      readLocal: async (code) => {
        const rec = await getLocal(code);
        return rec?.data instanceof ArrayBuffer ? bibleNameText(rec.data) : null;
      },
    }).catch(() => ({}));
    if (location.origin !== OWN_ORIGIN) {
      console.info('own report skipped (not the public site)', codes, names);
      return;
    }
    const month = await reportOwned({ codes, names, now: Date.now(), fetchFn: (u, i) => fetch(u, i) });
    if (month) localStorage.setItem(OWN_KEY, JSON.stringify({ month }));
  } catch (e) {
    console.warn('own report', e); // 오프라인·Worker 오류. 다음에 열 때 다시
  } finally {
    ownBusy = false;
  }
}

// ---- 데이터 업데이트 안내(앱 7.8.3 NewsPopup의 업데이트 부분) ----
// 일주일에 한 번 받아 둔 성경 역본(updatelist.txt MD5)과 원문분해 데이터(layerfilelist.txt MD5)를 확인해 결과를 저장하고,
// 지난번에 안내한 목록과 다르면 본문 화면에 창을 띄운다(updateNotice.js). 웹은 앱의 공지 팝업은 두지 않는다(JC 2026-12-11).
// 역본 업데이트 표시는 예전처럼 성경다운로드 창에도 늘 보인다(그 확인은 열 때마다 한다)
const UPDATE_NEWS_KEY = 'lifove.updateNews';
function updateNewsState() {
  try { return JSON.parse(localStorage.getItem(UPDATE_NEWS_KEY)) || {}; } catch { return {}; }
}
function saveUpdateNewsState(st) {
  try { localStorage.setItem(UPDATE_NEWS_KEY, JSON.stringify(st)); } catch { /* 없어도 된다(다음에 다시 확인) */ }
}
/** 안내한 것으로 표시한다(창을 어떻게 닫든, 받기 창을 직접 열어도) */
function markUpdateNewsShown() {
  const st = updateNewsState();
  if (st.pending?.sig && st.shown !== st.pending.sig) saveUpdateNewsState({ ...st, shown: st.pending.sig });
}

async function checkUpdateNews() {
  if (prefs.updateNotice === false) return; // 설정 '데이터 업데이트 안내'(앱 update_notice_preference, 기본 켬)
  const st = updateNewsState();
  const now = Date.now();
  if (isDue(now, st.checkedAt)) {
    // 목록을 못 받으면 확인하지 않은 것으로 친다(다음에 열 때 다시)
    if (!(await updateCheck)) return;
    if (holdLeft()) return; // 배포 직후라 쉬는 중: 확인한 것으로 치지 않는다(다음에 열 때 다시, 앱과 같다)
    let layers;
    try {
      layers = await il.updateIds();
    } catch (e) {
      console.warn('interlinear update check failed', e);
      return;
    }
    const bibles = versionList.filter((v) => !v.local && isCached(v, outdatedSet)).map((v) => v.code);
    saveUpdateNewsState({
      ...updateNewsState(), checkedAt: now,
      pending: { sig: signature(bibles, layers), bibles, layers: layers.length },
    });
  }
  showUpdateNews();
}

/** 저장해 둔 안내할 것이 있으면 창을 띄운다. 다른 창이 떠 있으면 그 창이 닫힌 뒤에(앱은 다음 화면 복귀 때) */
function showUpdateNews() {
  const st = updateNewsState();
  const p = st.pending;
  if (prefs.updateNotice === false || !p || !shouldNotify(p.sig, st.shown)) return;
  if (anyDialogOpen()) {
    // dialog의 close는 올라오지 않지만 document에서 잡기 단계로는 받는다
    document.addEventListener('close', () => setTimeout(showUpdateNews, 600), { capture: true, once: true });
    return;
  }
  const body = document.createElement('div');
  body.className = 'news-rows';
  const row = (text, open) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'news-row';
    const t = document.createElement('span'); // 밑줄은 글에만(앱과 같다)
    t.textContent = text;
    b.append(t, ' ›');
    b.addEventListener('click', () => {
      il.closeBox();
      open();
    });
    body.append(b);
  };
  if (p.bibles.length) row(S.newsBibleUpdates(p.bibles.length), () => openDownload(p.bibles)); // 업데이트할 역본을 체크해 둔다
  if (p.layers) row(S.newsLayerUpdates(p.layers), () => il.openDownload());
  il.openBox({ title: S.newsUpdateTitle, body });
  $('ilBox').addEventListener('close', markUpdateNewsShown, { once: true });
}

/**
 * 공지 창(releaseNotes.js): 처음 온 사람에게는 환영 안내(설치 권유·도움말·사용 허가), 전부터 쓰던 사람에게는
 * 새 판으로 바뀐 뒤 처음 열 때 이번 판 안내(RELEASE_ID가 바뀌었을 때) 한 번. 다른 창이 떠 있으면 닫힌 뒤에.
 * 데이터 업데이트 안내보다 먼저(그 창은 이 창이 닫힌 뒤에 뜬다)
 */
function showReleaseNotes() {
  let seen = null;
  try { seen = localStorage.getItem(RELEASE_SEEN_KEY); } catch { return; }
  const { show, save } = releaseNoteState(seen, hadDataBefore);
  if (!show) return;
  if (show === 'welcome') {
    try { localStorage.setItem(RELEASE_WELCOME_KEY, save); } catch { /* 없어도 된다(공지 탭에 업데이트 내용도 보일 뿐) */ }
  }
  if (anyDialogOpen()) {
    document.addEventListener('close', () => setTimeout(showReleaseNotes, 600), { capture: true, once: true });
    return;
  }
  const body = document.createElement('div');
  body.className = 'release-notes';
  // 우리가 쓴 고정 글(releaseNotes.js). 설치한 앱으로 열었으면 환영 안내에서 설치 권유를 뺀다
  body.innerHTML = show === 'welcome' ? welcomeHtml(lang, S, isStandalone(window)) : notesHtml(lang, S);
  // 앱처럼 '공지 전체 보기' → 도움말 공지 탭
  il.openBox({ title: S.noticeTitle, body, okText: S.fullNotice, onOk: () => openHelp('helpNotice') });
  // 창을 어떻게 닫든 본 것으로(창을 띄우기만 하고 닫지 않은 채 떠나면 다음에 다시)
  $('ilBox').addEventListener('close', () => {
    try { localStorage.setItem(RELEASE_SEEN_KEY, save); } catch { /* 없어도 된다 */ }
  }, { once: true });
}

const started = start();
// 본문을 다 그린 뒤 조금 기다렸다가(앱 600ms). 기다리지 않으면 첫 화면보다 먼저 뜬다
started.then(() => setTimeout(() => {
  showReleaseNotes();
  checkUpdateNews().catch((e) => console.warn('update news', e));
}, 600));
setTimeout(checkBackupReminder, 3000);
setTimeout(maybeReportOwned, 5000);
document.addEventListener('visibilitychange', () => {
  if (document.visibilityState === 'visible') maybeReportOwned();
});

// PC 크롬·엣지에 설치한 웹앱에서 .lifove 파일을 열면(manifest file_handlers) 여기로 온다. 안드로이드 크롬·사파리·파이어폭스는
// 이 API가 없어 '성경 파일 넣기'로 넣는다. 목록 확인 창은 그대로 뜬다(남이 만든 파일일 수 있어서 묻지 않고 넣지 않는다).
// 역본 목록을 읽은 뒤에 넣는다('이미 있어 바꿈' 표시와 넣은 뒤 목록 다시 만들기가 목록을 쓰므로)
if ('launchQueue' in window) {
  window.launchQueue.setConsumer(async (params) => {
    if (!params.files?.length) return;
    await started.catch(() => {});
    const items = [];
    for (const h of params.files) {
      try {
        const f = await h.getFile();
        items.push({ path: f.name, file: f });
      } catch (e) {
        console.warn('launch file unreadable', h.name, e);
      }
    }
    if (items.length) importItems(items);
  });
}
