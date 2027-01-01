// 원문 분해 보기(앱 InterlinearView·InterlinearPopup·DictPopup·InterlinearDownload에 해당).
//
// 본문 화면과 같은 페이지의 "모드"다: 책·장·절 바, 이동 버튼, 옆으로 밀기, 메모 입력판, 글자 크기·색을 그대로 쓰고
// #verses 안을 원문 단어 열로 바꿔 그린다. 앱처럼 별도 화면으로 만들지 않은 까닭: 바와 메모판이 한 벌이라 어긋날 일이 없고,
// 브라우저 뒤로 가기(주소 #o책:장)로 본문과 오갈 수 있다.
// 계산은 llaLayer·llaMap·llaCatalog(순수, 시험함), 보관은 llaStore, 이 파일은 화면(DOM)만 맡는다.
//
// app.js가 넘겨 주는 것(ctx)으로만 본문 화면과 닿는다. app.js 쪽 갈고리는 il.on을 보는 몇 곳뿐이다.

import {
  openLayer, openDict, combine, attachable, displayName, bookName, chooseDicts, dictCard, morphLines, numbers, FormatError,
  bookIn, pick as pickLang,
} from './llaLayer.js';
import { createPickList } from './pickList.js';
import { flowRtl } from './verseLayout.js';
import { footKinds, pickedInOrder, isLla, LLA } from './verOrder.js';
import { WHEN_SCREEN, WHERE_LINE, showName, nameLabel, namesSummary, screenMarks, openNamesDialog } from './parallelNames.js';
import { parseVerseMap, EMPTY_MAP, originals, findParallel, neededChapters, parallelChapter, refLabel } from './llaMap.js';
import {
  parseCatalog, LIST_URL, entryName, groups, commons, isOther, state, selectable, toDownload, sortMetas, layersFor, textMetas,
  deletionSet, parseOrder, applyOrder, mergeOrder, moveItem, NOT_INSTALLED, INSTALLED, UPDATE,
} from './llaCatalog.js';
import { listInstalled, getLlaBuffer, downloadLla, deleteLla, canStoreLla } from './llaStore.js';
import { batchTag } from './lfaStore.js';
import { readChapter } from './chapterLines.js';
import { matchesState, matchesQuery, sizeText, totalSizeText } from './dlFilter.js';
import { makeDlRow, makeDlList } from './dlRow.js';
import { holdLeftMs } from './updateNotice.js';
import { popupPrefs, canCross, findAcross } from './popupPrefs.js';

/** 설정 il.text 안에서 일반 역본(lfa)을 가리키는 접두사. 그 본문의 id도 이 값(앱 InterlinearView.BIBLE, 7.8.9) */
const BIBLE = 'lfa:';
/** 설정 il.parallel 안에서 원문분해 본문 층을 가리키는 접두사(역본 코드와 겹치지 않게, 앱 PARALLEL_LLA) */
const PARALLEL_LLA = 'lla:';

const IL_HASH = /^#o(\d{1,2}):(\d{1,3})$/;

/** 주소 #o책:장(책은 1부터, 원문 층의 번호)을 읽는다. 아니면 null */
export function parseIlHash(hash) {
  const m = IL_HASH.exec(hash || '');
  return m ? { book: Number(m[1]), chapter: Number(m[2]) } : null;
}

export const formatIlHash = (book, chapter) => `#o${book}:${chapter}`;

export function createInterlinear(ctx) {
  const { S, NAMES, prefs, savePrefs, $verses, $main, $ref, $chapterBtn, $verseBtn } = ctx;
  const $ = (id) => document.getElementById(id);
  const root = document.documentElement;
  const tag = ctx.lang; // 이름 고르기(BCP 47)

  const il = {
    on: false,
    text: null, // 열어 둔 본문 층(LlaLayer)
    layers: [], // 켜 둔 단어 층들(LlaLayer, 보이는 순서)
    available: [], // 얹을 수 있는 층의 meta들(순서 적용)
    book: 0, // 원문 층의 책 번호(1부터)
    chapter: 0,
    verses: [], // 지금 장(combine 결과)
    allChapters: [], // [책, 장] 차례(이웃 장 이동용)
    seq: 0,
    pendingVerse: 0,
  };
  let installed = new Map(); // id → {meta, md5, error}
  let metas = []; // 읽을 수 있는 층의 meta들(정렬)
  const layerCache = new Map(); // id → LlaLayer(받은 것이 바뀌면 비운다)
  let dictsCache = null; // 사전 층들(처음 단어를 누를 때 연다)
  const lfaCache = new Map(); // 병행 역본: url → LfaFile (세 개까지)
  let memoVerses = new Map(); // 원문 절 번호 → KJV 절 번호(메모가 붙는 곳). -1은 메모 못 씀
  let versions = []; // 받아 둔 일반 역본(설정의 역본 차례). 그릴 때마다 loadData가 한 번 새로 읽는다
  let candidates = []; // 병행 역본 보기 후보 [{key, name}](지금 본문과 함께 볼 수 있는 것만)

  // ---- 설정 (앱 SharedPreferences의 interlinear_*) ----
  const P = () => (prefs.il ||= {});
  const getText = () => P().text || '';
  const getOff = () => new Set(P().off || []);
  const getOrder = () => P().order || [];
  const getParallel = () => P().parallel || [];
  /** 그릴 병행: 퀵 메뉴로 숨겼으면 없음(고른 것은 그대로, 앱 PREF_PARALLEL_ON_ORIG와 같음, 2026-12-20 JC) */
  const shownParallel = () => (P().parallelOff ? [] : getParallel());
  const put = (k, v) => { P()[k] = v; savePrefs(); };

  // ---- 구약·신약 원문 (앱 원문 모드, 2026-12-19 JC) ----
  // 원문분해 모드는 66권을 원문으로 보는 곳이라 읽을 원문은 책에 따라 저절로 정한다. 쪽마다 마지막에 읽은 원문을 기억한다
  const sideKey = (b) => (b >= 1 && b <= 39 ? 'textOt' : b >= 40 && b <= 66 ? 'textNt' : 'textOther');
  const covers = (m, b) => !m.books.length || m.books.some((x) => x.n === b);
  // 분해 항목이 붙는 본문이 원문(앱 LlaFolder.isOriginal). 외경·DRC 같은 연구용 본문보다 먼저 고른다
  // (웹의 받은 meta에는 kind가 없어 이것으로 가른다)
  const hasLayers = (m) => layersFor(metas, m).length > 0;
  /**
   * 책 b를 읽을 본문의 meta: 저장한 원문 → 그 쪽에서 마지막에 읽은 원문 → 첫 원문. 없으면 null(받기 안내).
   * 66권은 원문만(DRC만 받아 두었으면 구약 원문을 받으라고 한다, 앱과 같음), 외경은 그 책이 있는 아무 본문
   */
  function textFor(b) {
    const texts = textMetas(metas).filter((m) => covers(m, b) && (b > 66 || hasLayers(m)));
    return [getText(), P()[sideKey(b)]].map((id) => texts.find((m) => m.id === id)).find(Boolean) || texts[0] || null;
  }
  /** 책 b가 있는 본문: 지금 본문 먼저 */
  const textOfBook = (b) => (il.text?.books().includes(b) ? il.text.meta : textFor(b));
  let waitBook = 0; // 받기 안내로 받기 창을 연 책. 창을 닫을 때 그 원문이 생겼으면 그 책으로 간다

  /** 그 책 쪽의 원문을 받으라는 안내와 받기 창(원문분해 탭)(앱 askOriginalDownload) */
  function askOriginal(b) {
    if (ctx.$picker.open) ctx.$picker.close();
    ctx.showToast(S.ilGetOriginal(b >= 40 && b <= 66 ? S.ilNtOriginal : S.ilOtOriginal));
    waitBook = b;
    openDownload();
  }

  /** 다른 본문에 있는 책 b로(last면 끝 장). 그 본문의 장 목록이 있어야 간다 */
  async function goBook(b, last) {
    const m = textFor(b);
    const layer = m && await getLayer(m.id).catch(() => null);
    const cs = layer?.chapters(b) || [];
    if (!cs.length) return false;
    put('text', m.id);
    return go(b, last ? cs[cs.length - 1] : cs[0]);
  }

  $('dlBox').addEventListener('close', async () => {
    const b = waitBook;
    waitBook = 0;
    if (!b || !il.on) return;
    await refreshInstalled();
    if (textFor(b)) goBook(b, false); // 안 받았으면 보던 곳 그대로
  });

  // ---- 받아 둔 층 ----
  async function refreshInstalled() {
    installed = await listInstalled();
    metas = sortMetas([...installed.values()].filter((x) => x.meta).map((x) => x.meta));
    layerCache.clear();
    dictsCache = null;
  }

  async function getLayer(id) {
    if (layerCache.has(id)) return layerCache.get(id);
    const buf = await getLlaBuffer(id);
    if (!buf) throw new FormatError(id + ': 파일이 없다');
    const layer = await openLayer(buf);
    layerCache.set(id, layer);
    return layer;
  }

  const verseMapOf = async (layer) => {
    if (!layer._map) layer._map = layer.hasVerseMap ? parseVerseMap(await layer.verseMapText()) : EMPTY_MAP;
    return layer._map;
  };

  /** 받아 둔 원문 본문 층이 하나라도 있나(본문 화면 동작 바의 원문분해 단추를 보일지) */
  const hasTexts = () => textMetas(metas).length > 0;

  /** 폴더를 훑어 원문과 켜 둔 층을 연다(앱 openData). 읽을 수 없는 층은 건너뛴다 */
  async function loadData() {
    il.text = null;
    il.layers = [];
    il.allChapters = [];
    il.available = [];
    versions = await ctx.installedVersions();
    const texts = textMetas(metas);
    if (!texts.length) return null;
    // 가려는 책이 있는 원문(textFor). 일반 역본을 본문으로 여는 '다른 역본 보기'는 뺐다(2026-12-19 JC: 66권을 원문으로 보는 곳).
    // 예전에 고른 일반 역본(lfa:)이 저장돼 있으면 textFor가 찾지 못해 원문으로 연다
    const t = (il.book && textFor(il.book)) || texts.find((m) => m.id === getText()) || texts.find(hasLayers) || texts[0];
    let error = null;
    try {
      il.text = await getLayer(t.id);
    } catch (e) {
      return t.id + ': ' + e.message;
    }
    il.available = applyOrder(layersFor(metas, t), getOrder());
    const off = getOff();
    for (const m of il.available) {
      if (off.has(m.id)) continue;
      try {
        il.layers.push(await getLayer(m.id));
      } catch (e) {
        error ||= m.id + ': ' + e.message; // 읽을 수 없는 층은 건너뛴다(없는 층과 같게 줄이 숨는다)
      }
    }
    finishOpen();
    return error;
  }

  /** 연 본문의 장 목록을 만들고, 지금 책·장이 없으면 처음 장으로 */
  function finishOpen() {
    for (const b of il.text.books()) for (const c of il.text.chapters(b)) il.allChapters.push([b, c]);
    if (!il.text.hasChapter(il.book, il.chapter) && il.allChapters.length) {
      // 처음이거나 다른 원문으로 바뀐 경우: 요한복음 3장이 있으면 시험 데이터라 거기서, 아니면 첫 장
      const john3 = il.text.hasChapter(43, 3);
      il.book = john3 ? 43 : il.allChapters[0][0];
      il.chapter = john3 ? 3 : il.allChapters[0][1];
    }
  }

  /** 병행·본문으로 쓸 역본 파일(세 개까지 기억) */
  async function lfaOf(v) {
    let lfa = lfaCache.get(v.url);
    if (!lfa) {
      lfa = await ctx.openVersion(v);
      if (lfaCache.size >= 3) lfaCache.delete(lfaCache.keys().next().value);
      lfaCache.set(v.url, lfa);
    }
    return lfa;
  }

  /** 한 장의 절들(빠진 절은 빈 글로 채움). 깨진 줄이 있어도 앞부분은 쓴다 */
  function rowsOf(text, book0, chapter) {
    try {
      return readChapter(text, book0, chapter, '');
    } catch (e) {
      return e.partial || [];
    }
  }

  /**
   * 지금 본문과 함께 볼 수 있는 병행 후보(앱 parallelCandidates, 7.8.9). 일반 역본은 66권 구조라 본문이 66권 안의 책을
   * 가질 때만, 다른 원문분해 본문(PARALLEL_LLA + id)은 지금 본문과 같은 책(USFM 책 코드가 같은 책)을 하나라도 가질 때만
   */
  async function parallelCandidates() {
    const out = [];
    if (!il.text) return out;
    const books = il.text.books();
    if (books.some((b) => b >= 1 && b <= 66)) {
      for (const v of versions) {
        if (BIBLE + v.code !== il.text.meta.id) out.push({ key: v.code, name: v.name }); // 지금 본문으로 연 역본은 빼고
      }
    }
    for (const m of textMetas(metas)) {
      if (m.id === il.text.meta.id) continue;
      if (books.some((b) => bookIn(il.text.meta, m, b) >= 0)) out.push({ key: PARALLEL_LLA + m.id, name: displayName(m, tag) });
    }
    return out;
  }

  /** 책 이름: 층이 주는 이름 → 66권이면 앱의 책 이름 → 번호 */
  function nameOfBook(n) {
    return (il.text && bookName(il.text.meta, n, tag)) || (n >= 1 && n <= NAMES.length ? NAMES[n - 1] : '#' + n);
  }

  // ---- 들어가고 나가기 ----
  /** 원문분해 모드로 들어간다. book·chapter(원문 층의 번호)가 없으면 마지막으로 보던 곳 */
  async function open(book, chapter, verse) {
    ctx.beforeEnter?.();
    if (!il.on) {
      await refreshInstalled();
      il.book = P().book || 0;
      il.chapter = P().chapter || 0;
    }
    il.on = true;
    root.classList.add('il-mode');
    if (book) {
      il.book = book;
      il.chapter = chapter || 1;
    }
    il.pendingVerse = verse || 0;
    return render(ctx.takeSlide?.());
  }

  /** 본문 화면으로 돌아간다(상태만. 그리는 것은 app.js가) */
  function close() {
    if (!il.on) return;
    il.on = false;
    root.classList.remove('il-mode');
    $chapterBtn.hidden = false;
    $verseBtn.hidden = false;
    $('ilEmpty').hidden = true;
    lfaCache.clear();
  }

  /** 앱 InterlinearPopup.find: KJV 절에 해당하는 원문이 있는 본문 층. 저장한 원문을 먼저 본다 */
  async function findText(book0, chapter, verse, appVerseCount) {
    let firstFound = null;
    for (const m of textMetas(metas)) {
      try {
        const layer = await getLayer(m.id);
        const refs = await originals(layer, await verseMapOf(layer), book0, chapter, verse, appVerseCount);
        if (!refs.length) continue;
        const hit = { layer, refs };
        if (m.id === getText()) return hit;
        firstFound ||= hit;
      } catch { /* 읽을 수 없는 층은 건너뛴다 */ }
    }
    return firstFound;
  }

  /**
   * 본문 화면 메뉴에서 연다: 지금 보는 책·장·절(KJV 체계)에 해당하는 원문 절에서 시작한다.
   * 그 책이 설치된 원문에 없거나 대응하는 절이 없으면 마지막으로 보던 곳
   */
  async function openFromReading(book0, chapter, verse, appVerseCount) {
    await refreshInstalled();
    const hit = await findText(book0, chapter, verse, appVerseCount);
    if (hit) {
      put('text', hit.layer.meta.id);
      const [c, v] = hit.refs[0];
      gotoHash(book0 + 1, c, v);
      return;
    }
    gotoHash(0, 0, 0);
  }

  function gotoHash(book, chapter, verse) {
    il.pendingVerse = verse;
    // 주소를 바꾸면 hashchange에서 open이 불린다(뒤로 가기가 본문으로 돌아가게)
    location.hash = book ? formatIlHash(book, chapter) : formatIlHash(P().book || 43, P().chapter || 1);
  }

  // ---- 그리기 ----
  function el(tagName, cls, text) {
    const e = document.createElement(tagName);
    if (cls) e.className = cls;
    if (text != null) e.textContent = text;
    return e;
  }

  /** 원문 절에 붙은 메모의 KJV 절 번호. 대응표가 있으면 표의 첫 KJV 절, 없으면 같은 번호. KJV 장이 다르거나 표제(0)면 -1 */
  async function memoVerseOf(originalVerse) {
    if (il.book < 1 || il.book > 66) return -1;
    if (il.text?.hasVerseMap) {
      const k = (await verseMapOf(il.text)).kjvFor(il.book, il.chapter, originalVerse);
      if (!k.length || k[0][0] !== il.chapter || k[0][1] < 1) return -1;
      return k[0][1];
    }
    return originalVerse;
  }

  /** 단어 열 하나(절 하나) */
  function flowOf(verse, rtl, rowShown, lang) {
    const flow = el('div', 'il-flow');
    if (rtl) flow.dir = 'rtl';
    if (lang) flow.lang = lang;
    const num = el('span', 'il-num', verse.number);
    num.title = S.memoVerse; // 번호를 누르면 메모(앱은 절 길게 누르기)
    // 단어는 번호 옆 별도 칸에 담는다. 번호와 단어가 한 flex-wrap 줄이면 긴 절이 넘칠 때 둘째 줄이 번호 밑에서 시작했다
    const words = el('div', 'il-words');
    flow.append(num, words);
    verse.words.forEach((w, i) => {
      const cell = el('span', 'il-w');
      cell.dataset.i = i;
      cell.append(el('span', 'il-t', w.text));
      w.values.forEach((v, k) => {
        if (rowShown[k]) cell.append(el('span', 'il-s', v ?? '​'));
      });
      words.append(cell);
    });
    return flow;
  }

  const rowsShown = (verse, n) => Array.from({ length: n }, (_, k) => verse.words.some((w) => w.values[k] != null));
  const langAttr = (meta) => ({ grc: 'grc', hbo: 'he' }[meta.lang] || meta.lang);

  /** 병행 역본 본문: 원문 절 번호 → [{text, label, lang, dir}] (일반 역본은 설정의 역본 순서, 그 뒤에 원문분해 본문) */
  async function buildParallel(verses) {
    const out = new Map();
    if (!il.text || !verses.length) return out;
    await buildLfaParallel(verses, out);
    // 병행으로 고른 다른 원문분해 본문(외경 영어 등, 앱 7.8.9): 같은 책(USFM 코드)의 같은 장·절 번호 문장을 잇는다.
    // 일반 역본(66권)에 없는 책도 병행으로 보이게
    for (const key of shownParallel()) {
      if (!key.startsWith(PARALLEL_LLA)) continue;
      const m = textMetas(metas).find((x) => PARALLEL_LLA + x.id === key);
      if (!m || m.id === il.text.meta.id) continue;
      const other = bookIn(il.text.meta, m, il.book);
      if (other < 0) continue;
      try {
        const layer = await getLayer(m.id);
        for (const v of (await layer.readChapter(other, il.chapter)) || []) {
          const text = v.values.join(' ');
          if (!text) continue;
          if (!out.has(v.number)) out.set(v.number, []);
          out.get(v.number).push({ key, text, label: '', lang: langAttr(m), dir: m.dir });
        }
      } catch (e) {
        console.warn('parallel text unavailable', m.id, e); // 읽을 수 없는 본문은 건너뛴다
      }
    }
    return out;
  }

  /** 고른 일반 역본(66권)의 이 장 본문을 원문 절 번호별로 out에 넣는다 */
  async function buildLfaParallel(verses, out) {
    const chosen = shownParallel();
    if (!chosen.length || il.book < 1 || il.book > 66) return; // 일반 역본은 66권뿐이다
    const list = versions.filter((v) => chosen.includes(v.code) && BIBLE + v.code !== il.text.meta.id);
    if (!list.length) return;
    const map = await verseMapOf(il.text);
    const needed = neededChapters(map, il.book, il.chapter, verses.map((v) => v.number));
    const perVersion = [];
    for (const v of list) {
      const chapters = new Map();
      const raw = new Map(); // 장 → 절 → 다듬지 않은 글(읽기 표의 CRC는 이 글로 잰다)
      const rubies = new Map(); // 장 → 읽기 표(글자 위 읽기, 없으면 없음)
      try {
        const lfa = await lfaOf(v);
        for (const c of needed) {
          const text = await lfa.chapterText(il.book - 1, c);
          if (text == null) continue;
          const rows = rowsOf(text, il.book - 1, c);
          chapters.set(c, parallelChapter(rows));
          const table = await ctx.rubyTableOf(lfa, { book: il.book - 1, chapter: c }, v.code);
          if (table) {
            rubies.set(c, table);
            raw.set(c, new Map(rows.map((r) => [r.verse, r.text])));
          }
        }
      } catch (e) {
        console.warn('parallel version unavailable', v.code, e); // 읽지 못하면 조용히 원문만
      }
      perVersion.push({ v, chapters, raw, rubies });
    }
    for (const verse of verses) {
      const parts = [];
      for (const { v, chapters, raw, rubies } of perVersion) {
        const m = findParallel(map, il.book, il.chapter, verse.number, chapters);
        if (m.isEmpty) continue;
        // 역본 이름은 적지 않는다. 번호가 원문과 다른 절만 그 역본의 원래 장절을 앞에 붙인다
        const part = { key: v.code, text: m.text, label: m.sameNumber ? '' : `[${m.refLabel}] `, lang: v.lang };
        // 글자 위 읽기는 역본 한 절에 맞을 때만(여러 절을 이은 줄은 읽기 없이)
        if (m.refs.length === 1) {
          const [c, vn] = m.refs[0];
          const row = rubies.get(c)?.get(vn);
          if (row) {
            part.text = raw.get(c).get(vn);
            part.ruby = row;
          }
        }
        parts.push(part);
      }
      if (parts.length) out.set(verse.number, parts);
    }
  }

  /** 지금 장을 그린다(app.js의 render가 il.on이면 부른다) */
  async function render(slide) {
    const seq = ++il.seq;
    ctx.clearSelection();
    root.classList.add('il-mode');
    $main.classList.remove('wide');
    $verses.className = 'il';
    $verses.removeAttribute('lang');
    ctx.stopTts?.();
    ctx.setStatus('');
    let error = null;
    try {
      error = await loadData();
    } catch (e) {
      error = e.message;
    }
    if (seq !== il.seq) return;

    const has = !!il.text;
    $('ilEmpty').hidden = has;
    $chapterBtn.hidden = !has;
    $verseBtn.hidden = !has;
    if (!has) {
      $verses.replaceChildren();
      $ref.textContent = S.ilMenu;
      ctx.fitRef();
      document.title = S.ilMenu + ' - Lifove Bible';
      if (error) ctx.setStatus(error, true);
      ctx.afterRender(null);
      return;
    }

    let verses = [];
    try {
      verses = (await combine(il.text, il.layers, il.book, il.chapter)) || [];
    } catch (e) {
      error = e.message;
    }
    const parallel = await buildParallel(verses).catch((e) => { console.warn('parallel failed', e); return new Map(); });
    candidates = await parallelCandidates().catch(() => []);
    memoVerses = new Map();
    for (const v of verses) memoVerses.set(v.number, await memoVerseOf(v.number).catch(() => v.number));
    if (seq !== il.seq) return;
    il.verses = verses;

    // 설정 '원문 단어 왼쪽부터'(verseLayout.flowRtl)면 히브리어도 왼쪽부터: 번호·병행 줄 정렬도 왼쪽부터 읽는 본문처럼
    const rtl = flowRtl(il.text.meta.dir === 'rtl', ctx.wordsLtr());
    const lang = langAttr(il.text.meta);
    // 줄마다 역본 이름 표(앱 ParallelNames, 2026-12-19 JC): 이 장에 글이 있는 함께 읽을 성경 수와 역본마다 처음 글이 있는 절
    const names = ctx.namesPref();
    const firstOf = new Map();
    for (const verse of verses) {
      for (const p of parallel.get(verse.number) || []) if (!firstOf.has(p.key)) firstOf.set(p.key, verse.number);
    }
    const plainCount = firstOf.size;
    const own = names.where === WHERE_LINE;
    const nameOfKey = new Map(candidates.map((c) => [c.key, c.name]));
    const mainKey = LLA + il.text.meta.id;
    /** 이름 표(글 앞이면 뒤에 틈, 한 줄이면 뒤에 줄바꿈). 색은 그 역본 색, 없으면 글자색 */
    const nameBox = (key, full, color) => {
      const box = el('span', own ? 'il-namebox own' : 'il-namebox');
      const tag = el('span', 'il-name', nameLabel(full, ctx.shortNameOf(key), !own));
      if (color) tag.style.color = color;
      box.append(tag);
      if (own) box.append(el('br'));
      return box;
    };
    const items = verses.map((verse, vi) => {
      const li = el('li', rtl ? 'il-verse il-rtl' : 'il-verse');
      li.id = 'v' + verse.number;
      li.dataset.mv = memoVerses.get(verse.number);
      const flow = flowOf(verse, rtl, rowsShown(verse, il.layers.length), lang);
      // 원문 줄(읽을 성경)에도 붙인다: 단어 칸의 첫 자리(오른쪽 읽기면 오른쪽 끝)
      if (showName(names.when, vi === 0, plainCount)) {
        flow.querySelector('.il-words').prepend(nameBox(mainKey, displayName(il.text.meta, tag), ctx.lineLook(mainKey).color));
      }
      li.append(flow);
      const par = parallel.get(verse.number);
      if (par) {
        const box = el('div', rtl ? 'il-par il-par-rtl' : 'il-par');
        for (const p of par) {
          const line = el('div', 'il-par-line');
          if (p.lang) line.lang = p.lang;
          if (p.dir && p.dir !== (rtl ? 'rtl' : 'ltr')) line.dir = p.dir; // 원문과 쓰는 방향이 다른 병행 본문
          if (showName(names.when, firstOf.get(p.key) === verse.number, plainCount)) {
            line.append(nameBox(p.key, nameOfKey.get(p.key) || p.key, ctx.lineLook(p.key).color));
          }
          if (p.label) line.append(el('b', null, p.label));
          // 역본별 색·글자 모양(함께 읽을 성경 창의 색 점, 앱 통합 보기와 같게)
          const look = ctx.lineLook(p.key);
          const span = el('span', null, p.ruby ? null : p.text);
          if (p.ruby) ctx.fillRuby(span, p.text, p.ruby);
          if (look.color) line.style.color = look.color;
          if (look.style.bold) span.style.fontWeight = 'bold';
          if (look.style.italic) span.style.fontStyle = 'italic';
          if (look.style.size !== 100) span.style.fontSize = look.style.size + '%';
          if (look.font) span.style.fontFamily = look.font;
          line.append(span);
          box.append(line);
        }
        li.append(box);
      }
      return li;
    });
    $verses.replaceChildren(...items);
    $verses.classList.toggle('names-screen', names.when === WHEN_SCREEN);
    markScreenNames();

    $ref.textContent = nameOfBook(il.book);
    $chapterBtn.textContent = il.chapter; // 본문 화면처럼 숫자만
    ctx.fitRef();
    document.title = `${S.ref(nameOfBook(il.book), il.chapter)} - ${S.ilMenu} - Lifove Bible`;
    put('book', il.book);
    put('chapter', il.chapter);
    P()[sideKey(il.book)] = il.text.meta.id; // 그 쪽(구약·신약)에서 마지막에 읽은 원문
    put('text', il.text.meta.id);
    ctx.setStatus(error || (verses.length ? '' : S.noChapter), !!error);
    ctx.afterRender(slide);
    showPending();
  }

  /**
   * '화면마다 한 번'(앱 computeScreenNames): 이름 둘 절(li.named)을 장을 그릴 때 화면 높이로 한 번 정한다.
   * 이름 없는 절의 이름 표는 CSS가 감춘다. 창 크기가 바뀌면 다시 정한다
   */
  function markScreenNames() {
    if (!$verses.classList.contains('names-screen')) return;
    const lis = [...$verses.children];
    for (const li of lis) li.classList.remove('named');
    if (!lis.some((li) => li.querySelector('.il-namebox'))) return;
    const area = ctx.viewArea();
    screenMarks(lis.length, (i, named) => {
      if (named) lis[i].classList.add('named');
      const r = lis[i].getBoundingClientRect();
      return { top: r.top, bottom: r.bottom };
    }, area.bottom - area.top);
  }
  let marksTimer = 0;
  /** 줄 높이가 바뀐 뒤(창 크기, 글자 크기) 이름 둘 절을 다시 정한다. 바뀌는 동안은 기다린다 */
  const queueNames = () => {
    if (!il.on) return;
    clearTimeout(marksTimer);
    marksTimer = setTimeout(markScreenNames, 200);
  };
  window.addEventListener('resize', queueNames);

  function showPending() {
    const v = il.pendingVerse;
    il.pendingVerse = 0;
    const li = v > 1 ? $('v' + Math.min(v, il.verses.length)) : null;
    if (li) ctx.scrollToTop(li);
    else window.scrollTo(0, 0);
    ctx.updateVerseBtn();
  }

  // ---- 이동 ----
  const indexOfChapter = () => il.allChapters.findIndex(([b, c]) => b === il.book && c === il.chapter);
  const hasNextIn = () => {
    const i = indexOfChapter();
    return i >= 0 && i < il.allChapters.length - 1;
  };
  // 원문의 처음·끝에서도 66권 안이면 이웃 책으로 넘어간다(말라기 끝 → 마태복음 1장, 앱 원문 모드와 같음)
  const crossBook = (dir) => indexOfChapter() >= 0 && il.book >= 1 && il.book <= 66
    && (dir === 'next' ? il.book < 66 : il.book > 1);
  const hasPrev = () => indexOfChapter() > 0 || crossBook('prev');
  const hasNext = () => hasNextIn() || crossBook('next');

  /** 이웃 장으로(주소를 바꾸면 hashchange에서 그린다). 없으면 false */
  function goChapter(dir) {
    const i = indexOfChapter() + (dir === 'next' ? 1 : -1);
    if (i < 0 || i >= il.allChapters.length) {
      if (!crossBook(dir)) return false;
      const nb = il.book + (dir === 'next' ? 1 : -1);
      if (!textFor(nb)) {
        askOriginal(nb); // 그 쪽 원문이 없으면 받기 안내(받고 창을 닫으면 그 책으로)
        return false;
      }
      ctx.setSlide(dir);
      goBook(nb, dir !== 'next');
      return true;
    }
    ctx.setSlide(dir);
    return go(...il.allChapters[i]);
  }

  function go(book, chapter) {
    const hash = formatIlHash(book, chapter);
    if (location.hash === hash) return open(book, chapter);
    location.hash = hash;
    return true;
  }

  /** 메모가 가리키는 책(0부터)·장 */
  const memoPos = () => ({ book: il.book - 1, chapter: il.chapter });
  /** 메모 연속 입력(다음 절)이 쓸 이웃 장 {book(0부터), chapter}. 없으면 null */
  const nextPos = () => (hasNextIn() ? { book: il.allChapters[indexOfChapter() + 1][0] - 1, chapter: il.allChapters[indexOfChapter() + 1][1] } : null);
  /** 메모 번호(KJV 절)가 놓인 줄 */
  const rowOfMemo = (kjvVerse) => $verses.querySelector(`[data-mv="${kjvVerse}"]`);
  /** 이 장에서 메모를 쓸 수 있는 마지막 KJV 절 번호(연속 입력의 끝) */
  const lastMemoVerse = () => Math.max(0, ...[...memoVerses.values()]);

  // ---- 책·장·절 고르기 (앱 pickBook·pickChapter·pickVerse) ----
  const gridOf = (cls) => el('div', 'grid ' + cls);

  /**
   * 66권 모두(2026-12-19 JC, 앱 원문 모드와 같음): 신약 원문을 볼 때 구약도 고를 수 있다. 지금 원문에 없는 책은 그 책이 있는
   * 원문으로 바꾸고, 기기에 없으면(흐리게 보임) 받기 안내. 외경처럼 66권 밖의 책은 받아 둔 본문에 있을 때만 '기타'로
   */
  function showBooks() {
    ctx.$pickerTitle.textContent = S.pickBook;
    ctx.$pickerBack.hidden = true;
    const extra = new Set();
    for (const m of textMetas(metas)) for (const x of m.books) if (x.n > 66) extra.add(x.n);
    const section = (title, books) => {
      const grid = gridOf('books');
      for (const b of books) {
        const m = textOfBook(b);
        const btn = el('button', b === il.book ? 'current' : '', (m && bookName(m, b, tag)) || nameOfBook(b));
        if (!m) btn.classList.add('absent');
        btn.addEventListener('click', () => pickBook(b));
        grid.append(btn);
      }
      return books.length ? [el('h3', null, title), grid] : [];
    };
    const range = (from, to) => Array.from({ length: to - from + 1 }, (_, i) => from + i);
    ctx.$pickerBody.replaceChildren(...section(S.ot, range(1, 39)), ...section(S.nt, range(40, 66)),
      ...section(S.ilSecOther, [...extra].sort((a, b) => a - b)));
    ctx.fitLongBookNames(ctx.$pickerBody.querySelectorAll('.grid.books button'));
    ctx.$pickerBody.scrollTop = 0;
    ctx.$pickerBody.querySelector('.current')?.scrollIntoView({ block: 'center' });
  }

  /** 책을 누름: 그 책이 있는 원문의 장으로. 원문이 없으면 받기 안내 */
  async function pickBook(b) {
    const m = textOfBook(b);
    const layer = m && (m.id === il.text?.meta.id ? il.text : await getLayer(m.id).catch(() => null));
    if (!layer || !layer.chapters(b).length) {
      askOriginal(b);
      return;
    }
    const cs = layer.chapters(b);
    if (cs.length === 1) pickChapter(b, cs[0], m.id);
    else showChapters(b, layer);
  }

  /** layer: 장 목록을 가진 본문(다른 원문의 책을 고른 경우 그 원문). 장을 고르면 그 원문으로 연다 */
  function showChapters(book, layer = il.text) {
    ctx.$pickerTitle.textContent = bookName(layer.meta, book, tag) || nameOfBook(book);
    ctx.$pickerBack.hidden = false;
    const grid = gridOf('chapters');
    for (const c of layer.chapters(book)) {
      const btn = el('button', book === il.book && c === il.chapter ? 'current' : '', c);
      btn.addEventListener('click', () => pickChapter(book, c, layer.meta.id));
      grid.append(btn);
    }
    ctx.$pickerBody.replaceChildren(grid);
    ctx.$pickerBody.scrollTop = 0;
  }

  function pickChapter(book, chapter, textId) {
    ctx.$picker.close();
    if (textId) put('text', textId);
    go(book, chapter);
  }

  function showVerses() {
    ctx.$pickerTitle.textContent = S.pickVerse;
    ctx.$pickerBack.hidden = true;
    const now = ctx.firstVisible();
    const grid = gridOf('chapters');
    for (const li of $verses.children) {
      const btn = el('button', li === now ? 'current' : '', li.id.slice(1));
      btn.addEventListener('click', () => {
        ctx.$picker.close();
        if (li === $verses.firstElementChild) window.scrollTo(0, 0);
        else ctx.scrollToTop(li);
        ctx.updateVerseBtn();
      });
      grid.append(btn);
    }
    ctx.$pickerBody.replaceChildren(grid);
    ctx.$pickerBody.scrollTop = 0;
    ctx.$pickerBody.querySelector('.current')?.scrollIntoView({ block: 'center' });
  }

  // ---- 단어·절 누르기 ----
  let pressTimer = 0;
  let pressed = false;
  const pressStart = { x: 0, y: 0 };

  const verseOfTarget = (target) => {
    const li = target.closest('#verses > li');
    return li ? il.verses.find((v) => 'v' + v.number === li.id) : null;
  };

  /** 메모를 연다. KJV 절 번호가 다르면 알리고 열지 않는다(앱 memoVerseOf가 -1) */
  function openMemoFor(verse) {
    const kjv = memoVerses.get(verse.number);
    if (!(kjv >= 1)) {
      ctx.showToast(S.ilNoMemo);
      return;
    }
    ctx.openMemo(kjv);
  }

  /** #verses 위 클릭(본문 화면의 클릭 처리 대신 불린다): 단어 → 사전, 번호·메모 → 메모 */
  function onClick(e) {
    if (pressed) { // 길게 눌러 이미 메모를 열었다
      pressed = false;
      return;
    }
    const verse = verseOfTarget(e.target);
    if (!verse) return;
    const w = e.target.closest('.il-w');
    if (w) {
      showDictFor(il.layers, verse.words[Number(w.dataset.i)]);
      return;
    }
    if (e.target.closest('.il-num, .memo')) openMemoFor(verse);
    else if (ctx.memoMode()) openMemoFor(verse); // 메모 모드: 절을 누르면 바로 입력판
  }

  // 절을 길게 누르면 그 절의 메모(앱 WordFlowView의 길게 누르기). 터치·마우스 모두, 움직이면 취소
  $verses.addEventListener('pointerdown', (e) => {
    if (!il.on || e.pointerType === 'mouse' && e.button !== 0) return;
    if (e.target.closest('.rm-box')) return; // 여러 절 메모 상자는 상자 일만(app.js onRangeBoxClick)
    const verse = verseOfTarget(e.target);
    if (!verse) return;
    pressed = false;
    pressStart.x = e.clientX;
    pressStart.y = e.clientY;
    clearTimeout(pressTimer);
    pressTimer = setTimeout(() => {
      pressed = true;
      navigator.vibrate?.(15);
      openMemoFor(verse);
    }, 550);
  });
  const cancelPress = () => clearTimeout(pressTimer);
  $verses.addEventListener('pointermove', (e) => {
    if (Math.abs(e.clientX - pressStart.x) > 10 || Math.abs(e.clientY - pressStart.y) > 10) cancelPress();
  });
  $verses.addEventListener('pointerup', cancelPress);
  $verses.addEventListener('pointercancel', cancelPress);
  $verses.addEventListener('contextmenu', (e) => { if (il.on) e.preventDefault(); }); // 길게 누르기가 브라우저 메뉴로 가지 않게

  // ---- 사전 창 (앱 DictPopup) ----
  async function openDicts() {
    if (dictsCache) return dictsCache;
    const all = [];
    for (const m of metas) {
      if (m.type !== 'dict') continue;
      try {
        all.push(await openDict(await getLlaBuffer(m.id)));
      } catch { /* 읽을 수 없는 사전은 없는 것으로 친다 */ }
    }
    dictsCache = chooseDicts(all, tag);
    return dictsCache;
  }

  /** 켜 둔 스트롱 분해 항목에서 단어의 번호를 읽어 창을 연다. 스트롱·문법 풀이가 모두 없는 단어는 안 뜬다 */
  async function showDictFor(layers, word) {
    let nums = [], morph = null, strongsFound = false;
    layers.forEach((l, k) => {
      if (!strongsFound && l.meta.type === 'strongs') {
        nums = numbers(word.values[k]);
        strongsFound = true;
      } else if (morph == null && l.meta.type === 'morph') morph = word.values[k];
    });
    const dicts = await openDicts();
    const grammar = morph == null ? [] : morphLines(morph, dicts);
    if (!nums.length && !grammar.length) return;
    $('ilDictTitle').textContent = word.text;
    renderDict(nums, grammar, dicts);
    $dict.hidden = false;
    watchClose('dict', closeDict);
    updateDock(true);
    $('ilDictBody').scrollTop = 0;
  }

  /** 번호가 여럿이면 모두 이어 보여 주고, 어근 번호를 누르면 그 항목으로 바뀐다 */
  function renderDict(nums, grammar, dicts) {
    const body = $('ilDictBody');
    const parts = [];
    for (const n of nums) {
      const c = dictCard(n, dicts);
      const box = el('div', 'il-card');
      const head = el('div', 'il-card-head');
      head.append(el('b', null, n + (c.lemma ? '  ' + c.lemma : '') + (c.translit ? `  (${c.translit})` : '')));
      box.append(head);
      if (!c.found) box.append(el('div', 'il-card-line', S.ilNoDict));
      else {
        if (c.def) box.append(el('div', 'il-card-line', c.def));
        if (c.kjv) box.append(el('div', 'il-card-line', 'KJV: ' + c.kjv));
        if (c.roots.length) {
          const line = el('div', 'il-card-line', '→ ');
          for (const r of c.roots) {
            const b = el('button', 'link', r);
            b.type = 'button';
            b.addEventListener('click', () => renderDict([r], grammar, dicts));
            line.append(b, ' ');
          }
          box.append(line);
        }
      }
      parts.push(box);
    }
    // 문법 풀이: 조각마다 한 줄(접두사 → 어간 순). 언어는 앱 언어에 맞는 사전을 쓴다
    for (const g of grammar) parts.push(el('div', 'il-card-line il-grammar', g));
    body.replaceChildren(...parts);
  }

  // ---- 아래 고정 판: 사전 칸과 본문 절 팝업 (앱 InterlinearPopup '아래에 고정', DictPopup) ----
  const $dock = $('ilDock'), $dict = $('ilDict'), $pop = $('ilPopup'), $memoPanel = $('memoPanel');
  const TYPING_LINES = 1; // 메모를 쓰는 중이면 한 줄(앱 KEYBOARD_VERSE_LINES)
  let popSeq = 0; // 화살표를 빨리 눌러도 마지막 것만 그린다
  let popVerse = 0; // 팝업에 열린 본문 절(0이면 닫힘)
  let comeBack = null; // 팝업에서 전체 화면으로 갈 때 {hash: 떠난 본문 주소, args: showPopup 인자}
  const watchers = { dict: null, pop: null };

  /**
   * 안드로이드 뒤로 가기·Esc로 사전 칸부터 닫는다(앱 onBack). 창(dialog)이 아니라서 브라우저가 대신 해 주지 않는다.
   * CloseWatcher가 없는 브라우저는 아래 keydown의 Esc만 된다
   */
  function watchClose(key, onClose) {
    if (watchers[key] || !('CloseWatcher' in window)) return;
    try {
      const w = new CloseWatcher();
      w.onclose = () => { watchers[key] = null; onClose(); };
      watchers[key] = w;
    } catch { /* 만들 수 없으면 Esc 키만 */ }
  }
  function unwatch(key) {
    const w = watchers[key];
    watchers[key] = null;
    w?.destroy();
  }

  const memoOpen = () => !$memoPanel.hidden;
  const typingMemo = () => memoOpen() && document.activeElement === $('memoText');

  /** 판을 보이거나 숨기고, 겹치기(cover)와 원문 칸 높이를 다시 정한다. reveal이면 팝업의 절을 판 바로 위에 다시 붙인다 */
  function updateDock(reveal) {
    $dock.hidden = [...$dock.children].every((c) => c.hidden); // 주석 팝업(commentaryView)도 같은 판에 있다
    // 사전 위치(앱 7.8.7, 팝업이 열려 있을 때만. 원문분해 보기의 사전 칸은 늘 아래): 맨 위면 따로 위에, 맨 아래(기본)면 늘 팝업 아래쪽에
    // 겹치고, 팝업 바로 위면 쌓되 메모 입력판이 열려 있으면 겹친다(앱 16eba14 overlayDict, 예전 웹은 늘 '팝업 바로 위')
    const pos = $pop.hidden ? 'popup' : popupPrefs(prefs).dict;
    $dock.classList.toggle('dict-top', pos === 'top');
    $dock.classList.toggle('cover', !$dict.hidden && !$pop.hidden && pos !== 'top' && (pos === 'bottom' || memoOpen()));
    fitPopup();
    fitDict();
    if (reveal && popVerse) revealPopupVerse();
  }

  function closeDict() {
    unwatch('dict');
    if ($dict.hidden) return;
    $dict.hidden = true;
    updateDock(true); // 사전 칸이 닫혀 판이 낮아지면 절을 다시 판 위에
  }

  function closePopup() {
    unwatch('pop');
    popSeq++;
    popVerse = 0;
    $pop.hidden = true;
    $('ilPopupBody').replaceChildren();
    closeDict(); // 팝업 단어에서 연 사전도 같이(앱 Panel.close)
    updateDock(false);
  }

  /** 다른 장으로 가거나 본문↔원문분해 보기를 오가면(주소가 바뀜) 판을 닫는다(앱 7.8.3: 이전 절의 원문이 남아 있었다) */
  window.addEventListener('hashchange', () => {
    closePopup();
    closeDict();
  });
  if (!('CloseWatcher' in window)) {
    document.addEventListener('keydown', (e) => {
      if (e.key !== 'Escape' || e.defaultPrevented || document.querySelector('dialog[open]')) return;
      if (e.target instanceof HTMLTextAreaElement || e.target instanceof HTMLInputElement) return;
      if (!$dict.hidden) closeDict();
      else if (!$pop.hidden) closePopup();
    });
  }
  // 메모 입력판이 열리고 닫히거나 입력 칸에 들어가고 나오면(키보드) 겹치기와 원문 칸 줄 수가 바뀐다
  new ResizeObserver(() => updateDock(false)).observe($memoPanel);
  $('memoText').addEventListener('focus', () => updateDock(false));
  $('memoText').addEventListener('blur', () => updateDock(false));
  window.addEventListener('resize', () => updateDock(false));

  /** 원문 칸 첫 n줄의 높이(위 여백부터 n번째 단어 줄의 아래까지). 단어 칸의 위치로 줄을 센다 */
  function popupLinesHeight(body, n) {
    const top = body.getBoundingClientRect().top - body.scrollTop;
    const tops = [];
    let bottom = 0;
    for (const w of body.querySelectorAll('.il-w')) {
      const r = w.getBoundingClientRect();
      const t = Math.round(r.top);
      if (!tops.includes(t)) {
        if (tops.length === n) break;
        tops.push(t);
      }
      bottom = Math.max(bottom, r.bottom);
    }
    return bottom ? Math.ceil(bottom - top) + 8 : body.scrollHeight;
  }

  /**
   * 원문 칸 높이: 메모 입력판·제목 줄과 합쳐 본문 화면의 설정 최대 높이(주석 팝업과 같은 설정, 앱 7.8.7)까지. 높이 고정이면 늘 그 높이,
   * 아니면 내용만큼. 메모를 쓰는 중이면(키보드) 단어 한 줄까지. 그래도 한 줄은 보인다.
   * 예전에는 단어 줄 두 줄까지·화면 절반까지였다(앱도 같았다)
   */
  function fitPopup() {
    if ($pop.hidden) return;
    const pp = popupPrefs(prefs);
    const body = $('ilPopupBody');
    body.style.maxHeight = body.style.height = '';
    const memoH = memoOpen() ? $memoPanel.offsetHeight : 0;
    const room = ctx.screenRoom() * pp.height / 100 - memoH - $pop.querySelector('.dock-head').offsetHeight;
    const one = popupLinesHeight(body, 1);
    if (typingMemo()) {
      body.style.maxHeight = Math.max(one, Math.min(popupLinesHeight(body, TYPING_LINES), room)) + 'px';
      return;
    }
    const cap = Math.max(one, room) + 'px';
    if (pp.fixed) body.style.height = cap;
    else body.style.maxHeight = cap;
  }

  /**
   * 겹쳐 있으면(메모 입력 중) 사전 칸이 팝업보다 높지 않게 한다(앱 dictCap). 안 그러면 원문 한 줄짜리 팝업이
   * 다 가려져 사라진 것처럼 보였다. 뜻풀이 한 줄은 늘 보인다. 겹치지 않으면 CSS의 다섯 줄
   */
  function fitDict() {
    const body = $('ilDictBody');
    if (!$dock.classList.contains('cover')) {
      body.style.maxHeight = '';
      return;
    }
    const line = parseFloat(getComputedStyle(body).lineHeight) || 24;
    const room = $pop.offsetHeight - $dict.querySelector('.dock-head').offsetHeight - 1;
    body.style.maxHeight = Math.max(line + 6, room) + 'px';
  }

  /** 팝업의 절을 판 바로 위에 붙인다(앱 placeVerseAbove). 판 높이가 본문 아래 여백(--dock-h)에 들어간 뒤라 두 번 기다린다 */
  function revealPopupVerse() {
    const v = popVerse;
    requestAnimationFrame(() => requestAnimationFrame(() => {
      if (v && v === popVerse) ctx.placeVerseAbove?.(v);
    }));
  }

  /** 같은 장에서 verse 앞(-1)·뒤(1)로 이 원문에 대응 절이 있는 가장 가까운 절. 없으면 0(앱 neighbor. 원문에 없는 절은 건너뛴다) */
  async function neighborVerse(layer, book0, chapter, verse, dir, appVerseCount) {
    const map = await verseMapOf(layer);
    for (let v = verse + dir; v >= 1 && v <= appVerseCount; v += dir) {
      try {
        if ((await originals(layer, map, book0, chapter, v, appVerseCount)).length) return v;
      } catch {
        return 0;
      }
    }
    return 0;
  }

  // ---- 본문 화면에서 여는 팝업 (앱 InterlinearPopup.show) ----
  /**
   * textId를 주면 그 원문으로(◀ ▶로 옮길 때 같은 원문을 쓴다), 없으면 저장한 원문부터 찾는다.
   * backCode: 주석 팝업의 '원문' 탭에서 왔을 때 보던 주석 코드. [주석] 단추가 그 주석으로 돌아가고 ◀ ▶도 그대로 넘긴다(앱 7.8.6).
   * moved: ◀ ▶로 옮겨 여는 것. 그 절을 판 바로 위로 움직일지는 설정 '옮긴 절을 팝업 바로 위에'를 따른다(앱 7.8.7)
   */
  async function showPopup(book0, chapter, verse, appVerseCount, textId, backCode, moved = false) {
    const seq = ++popSeq;
    if (!metas.length) await refreshInstalled();
    let hit = null;
    if (textId) {
      try {
        const layer = await getLayer(textId);
        const refs = await originals(layer, await verseMapOf(layer), book0, chapter, verse, appVerseCount);
        if (refs.length) hit = { layer, refs };
      } catch { /* 아래에서 다시 찾는다 */ }
    }
    hit ||= await findText(book0, chapter, verse, appVerseCount);
    if (seq !== popSeq) return;
    if (!hit) {
      ctx.showToast(S.ilNoVerse);
      return;
    }
    const { layer, refs } = hit;
    const t = layer.meta;
    // 원문·끈 분해 항목은 원문 분해 화면의 설정을 그대로 따른다
    const off = getOff();
    const layers = [];
    for (const m of applyOrder(layersFor(metas, t), getOrder())) {
      if (off.has(m.id)) continue;
      try { layers.push(await getLayer(m.id)); } catch { /* 건너뛴다 */ }
    }
    const rtl = flowRtl(t.dir === 'rtl', ctx.wordsLtr());
    const column = [];
    for (const r of refs) {
      const cv = await combine(layer, layers, book0 + 1, r[0]);
      if (!cv || r[1] > cv.length) continue;
      // 원문 번호가 KJV 번호와 다르거나 여러 절이면 어느 절인지 작게 적는다
      if (refs.length > 1 || r[0] !== chapter || r[1] !== verse) column.push(el('div', 'il-ref', `${r[0]}:${r[1]}`));
      const flow = flowOf(cv[r[1] - 1], rtl, rowsShown(cv[r[1] - 1], layers.length), langAttr(t));
      flow.classList.add('il-popup-flow');
      flow.addEventListener('click', (e) => {
        const w = e.target.closest('.il-w');
        if (w) showDictFor(layers, cv[r[1] - 1].words[Number(w.dataset.i)]);
      });
      column.push(flow);
    }
    const prev = await neighborVerse(layer, book0, chapter, verse, -1, appVerseCount);
    const next = await neighborVerse(layer, book0, chapter, verse, 1, appVerseCount);
    if (seq !== popSeq) return;
    closeDict(); // 다른 절의 단어 사전이 남지 않게(앱은 팝업을 다시 열어 사전 칸이 닫힌다)
    ctx.closeCommentary?.(); // 같은 자리의 주석 팝업(두 팝업은 한 번에 하나)
    $('ilPopupRef').textContent = `${NAMES[book0]} ${chapter}:${verse} ·`;
    const $name = $('ilPopupName');
    $name.textContent = displayName(t, tag);
    $name.title = S.ilFullscreen;
    const [fc, fv] = refs[0];
    $name.onclick = () => {
      // 전체 화면에서 뒤로 와 이 본문으로 돌아오면 떠나기 전 그대로 팝업을 다시 띄운다(앱 7.8.7 JC 2026-12-12: 예전에는
      // 주석 → 원문 → 전체 화면 → 뒤로 오면 팝업 없는 본문만 남았다). 웹은 주소가 바뀌면 판을 닫으므로 기억했다 다시 연다
      comeBack = { hash: location.hash, args: [book0, chapter, verse, appVerseCount, t.id, backCode] };
      closePopup();
      put('text', t.id);
      il.pendingVerse = fv;
      location.hash = formatIlHash(book0 + 1, fc);
    };
    // 이전·다음 절(앱 7.8.5): 같은 장 안에서 이 원문에 대응 절이 있는 절로. 같은 원문으로 다시 연다.
    // 장 끝이면 설정 '장 끝에서 이전·다음 장으로'(앱 7.8.7)가 켜져 있을 때 원문이 있는 이전·다음 장으로, 아니면 흐리게
    for (const [id, fid, to, step] of [['ilPopupPrev', 'ilFloatPrev', prev, -1], ['ilPopupNext', 'ilFloatNext', next, 1]]) {
      const b = $(id);
      const cross = !to && canCross(prefs, book0, chapter, step);
      b.disabled = !to && !cross;
      b.setAttribute('aria-label', to ? `${chapter}:${to}` : '');
      b.onclick = to ? () => showPopup(book0, chapter, to, appVerseCount, t.id, backCode, true)
        : cross ? () => crossChapter(layer, book0, chapter, step, backCode) : null;
      // 반투명 ◀ ▶(최대 높이 70% 이상일 때 CSS가 보임)는 위 화살표와 같다
      const f = $(fid);
      f.disabled = b.disabled;
      f.onclick = () => b.click();
    }
    // 주석 단추(앱 7.8.5): 같은 자리의 주석 팝업으로 바꿔 끼운다(주석 팝업이 이 팝업을 닫는다). 켠 주석이 있을 때만
    const $cmt = $('ilPopupCmt');
    $cmt.hidden = !ctx.commentaryAvailable?.();
    $cmt.onclick = () => ctx.showCommentary?.(book0, chapter, verse, backCode);
    $('ilPopupBody').replaceChildren(...column);
    $('ilPopupBody').scrollTop = 0;
    popVerse = verse;
    $pop.hidden = false;
    watchClose('pop', closePopup);
    updateDock(!(moved && !popupPrefs(prefs).place)); // 처음 열 때는 늘 그 절을 판 위에 붙인다
  }

  // ---- 본문 화면의 원문분해 상자(앱 통합 보기 WordCol·WordBox, 2026-12-19 JC: 웹도 함께 읽을 성경에 원문을) ----

  /** 본문 화면 함께 읽을 성경 창에 넣을 받아 둔 원문분해 본문 [{key: 'lla:<id>', name}] */
  const readingTexts = () => textMetas(metas).map((m) => ({ key: LLA + m.id, name: displayName(m, tag), lang: langAttr(m) }));

  /** 고른 목록에 있는 원문분해 본문들의 각주(`* 원문분해` 등, pickParallel과 같다) */
  const footFor = (keys) => footKinds(keys.filter(isLla).map((k) => textMetas(metas).find((m) => LLA + m.id === k)).filter(Boolean),
    (names) => pickLang(names, tag), S.ilSecOther);

  /** 원문의 켠 분해 항목(원문분해보기·팝업과 같은 설정. 앱 wordCol: 그 본문을 볼 성경으로 볼 때와 같은 항목) */
  async function openLayersOf(meta) {
    const off = getOff();
    const layers = [];
    for (const m of applyOrder(layersFor(metas, meta), getOrder())) {
      if (off.has(m.id)) continue;
      try { layers.push(await getLayer(m.id)); } catch { /* 읽을 수 없는 층은 건너뛴다 */ }
    }
    return layers;
  }

  /**
   * 본문 화면에서 고른 원문(keys 'lla:<id>', 고른 차례)을 절마다 상자로: Map<본문 절 번호, Element[]>.
   * 절은 원문의 KJV 대응표로 찾고(팝업과 같은 originals), 여러 원문 절이 한 절에 걸치면 낱말을 이어 한 상자에,
   * 번호가 다르면 상자 앞에 원문 장절(3:19). 분해 항목이 없는 본문(외경 번역 등)은 글 줄로(앱과 같다).
   * 낱말을 누르면 사전, 빈자리를 누르면 절(고르기·메모)로 넘어간다
   * @param book0 0부터, appVerseCount 본문 장의 절 수(대응표가 없는 옛 원문용)
   */
  async function readingBoxes(book0, chapter, verseNumbers, appVerseCount, keys) {
    const out = new Map();
    if (!keys.length) return out;
    if (!metas.length) await refreshInstalled();
    for (const key of keys) {
      const meta = textMetas(metas).find((m) => LLA + m.id === key);
      if (!meta) continue;
      let layer, map;
      try {
        layer = await getLayer(meta.id);
        map = await verseMapOf(layer);
      } catch (e) {
        console.warn('reading box unavailable', key, e);
        continue;
      }
      const layers = await openLayersOf(meta);
      const rtl = flowRtl(meta.dir === 'rtl', ctx.wordsLtr());
      const look = ctx.lineLook(key);
      const chapters = new Map(); // 원문 장 → 분해한 절들(장마다 한 번)
      for (const v of verseNumbers) {
        const refs = await originals(layer, map, book0, chapter, v, appVerseCount).catch(() => []);
        const words = [];
        for (const r of refs) {
          if (!chapters.has(r[0])) chapters.set(r[0], await combine(layer, layers, book0 + 1, r[0]).catch(() => null));
          const ov = chapters.get(r[0])?.[r[1] - 1];
          if (ov) words.push(...ov.words);
        }
        if (!words.length) continue;
        const verse = { number: v, words };
        const box = el('div', 'il-wbox');
        box.dataset.key = key;
        box.style.maxHeight = look.style.box + 'vh'; // 색 점 창의 '상자 최대 높이'(화면 높이의 %, 앱 boxFraction)
        if (look.color) box.style.color = look.color;
        if (look.style.bold) box.style.fontWeight = 'bold';
        if (look.style.italic) box.style.fontStyle = 'italic';
        if (look.style.size !== 100) box.style.fontSize = look.style.size + '%';
        if (look.font) box.style.fontFamily = look.font;
        const label = refs.length === 1 && refs[0][0] === chapter && refs[0][1] === v ? '' : refLabel(refs);
        if (!layers.length) {
          const line = el('div', 'il-wtext', words.map((w) => w.text).join(' '));
          if (rtl) line.dir = 'rtl';
          line.lang = langAttr(meta);
          if (label) line.prepend(el('span', 'il-ref', label + ' '));
          box.append(line);
        } else {
          const flow = flowOf(verse, rtl, rowsShown(verse, layers.length), langAttr(meta));
          const num = flow.querySelector('.il-num');
          if (label) {
            num.textContent = label;
            num.removeAttribute('title');
          } else num.remove();
          flow.addEventListener('click', (e) => {
            const w = e.target.closest('.il-w');
            if (!w) return; // 빈자리: 절 누르기로
            e.stopPropagation();
            showDictFor(layers, words[Number(w.dataset.i)]);
          });
          box.append(flow);
        }
        if (!out.has(v)) out.set(v, []);
        out.get(v).push(box);
      }
    }
    return out;
  }

  /**
   * 장 끝 ◀ ▶(앱 7.8.7 InterlinearPopup.crossChapter): 이 원문에 대응 절이 있는 이전·다음 장으로 본문을 옮기고 그 절의 팝업을
   * 다시 연다. 같은 쪽 성경(구약·신약)까지만 찾는다. 본문 장의 절 수를 미리 알 수 없어 원문 장의 절 수 + 5절까지 훑는다
   */
  async function crossChapter(layer, book0, chapter, step, backCode) {
    const seq = ++popSeq;
    let to = null;
    try {
      const map = await verseMapOf(layer);
      to = await findAcross(book0, chapter, step, async (b, c) => {
        const vs = await layer.readChapter(b + 1, c);
        if (!vs?.length) return 0; // 이 원문에 없는 장
        const limit = vs.length + 5;
        for (let v = step > 0 ? 1 : limit; v >= 1 && v <= limit; v += step) {
          if ((await originals(layer, map, b, c, v, vs.length)).length) return v;
        }
        return 0;
      }, true);
    } catch { /* 못 읽으면 없는 것으로 */ }
    if (seq !== popSeq) return;
    if (!to) {
      ctx.showToast(S.ilNoMoreChapter);
      return;
    }
    ctx.moveTo(to.book0, to.chapter, to.verse,
      (count) => showPopup(to.book0, to.chapter, to.verse, count, layer.meta.id, backCode, true));
  }

  /** 본문 화면을 다 그린 뒤(app.js render 끝): 전체 화면에서 떠난 본문으로 돌아왔으면 그 팝업을 다시 연다 */
  function reopenAfterReturn() {
    const c = comeBack;
    comeBack = null;
    if (c && location.hash === c.hash) showPopup(...c.args);
  }

  /** 주석 팝업의 '원문' 탭을 보일지: 이 절에 쓸 원문이 받아 둔 것 중에 있는지(앱 InterlinearPopup.find) */
  async function hasOriginal(book0, chapter, verse, appVerseCount) {
    try {
      if (!metas.length) await refreshInstalled();
      return !!(await findText(book0, chapter, verse, appVerseCount));
    } catch {
      return false;
    }
  }

  // ---- 대화상자 ----
  // onDismiss: ✕·창 밖·Esc로 닫을 때(함께 읽을 성경 창은 그때 고른 것을 적용, 앱과 같다). onCancel: 취소 단추
  let boxDismiss = null, boxCancel = null;
  function openBox({ title, body, links, okText, onOk, cancelText, onDismiss, onCancel }) {
    boxDismiss = onDismiss || null;
    boxCancel = onCancel || null;
    $('ilBoxTitle').textContent = title;
    $('ilBoxBody').replaceChildren(body);
    $('ilBoxLinks').replaceChildren(...(links || [])); // 목록을 스크롤해도 보이는 아래 줄의 링크(JC 2026-12-20)
    $('ilBoxOk').textContent = okText || S.ok;
    $('ilBoxOk').hidden = !onOk;
    $('ilBoxCancel').textContent = cancelText || (onOk ? S.cancel : S.close);
    $('ilBoxOk').onclick = () => {
      boxDismiss = boxCancel = null;
      $('ilBox').close();
      onOk?.();
    };
    $('ilBox').showModal();
  }

  /** 층 고르기: 이 원문에 얹을 수 있는 층만 나열한다. 켜고 끄고 ▲▼로 순서를 바꾼다(끌기보다 확실하고 접근성에 낫다) */
  function pickLayers() {
    let work = [...il.available];
    const off = getOff();
    const list = el('div', 'il-list');
    const draw = () => {
      list.replaceChildren(...work.map((m, i) => {
        const row = el('div', 'il-row');
        const label = el('label', 'il-grow');
        const box = el('input');
        box.type = 'checkbox';
        box.checked = !off.has(m.id);
        box.addEventListener('change', () => (box.checked ? off.delete(m.id) : off.add(m.id)));
        label.append(box, ' ', displayName(m, tag));
        const mk = (arrow, delta, text) => {
          const b = el('button', 'icon', arrow);
          b.type = 'button';
          ctx.label(b, text);
          b.disabled = i + delta < 0 || i + delta >= work.length;
          b.addEventListener('click', () => {
            work = moveItem(work, i, delta);
            draw();
          });
          return b;
        };
        row.append(label, mk('▲', -1, S.ilMoveUp), mk('▼', 1, S.ilMoveDown));
        return row;
      }));
    };
    draw();
    // 같은 책이 있는 원문이 여럿이면(SBLGNT·StatResGNT) 위에서 읽을 원문을 고른다(앱 원문 모드의 '이 원문으로 읽기',
    // 2026-12-19: 다른 역본 보기 메뉴를 빼서 원문을 바꿀 곳이 여기뿐). 고르면 바로 그 원문으로 다시 그린다(층 목록이 원문마다 다르다)
    const texts = textMetas(metas).filter((m) => covers(m, il.book) && hasLayers(m));
    const body = el('div');
    if (texts.length > 1) {
      const pick = el('div', 'il-list');
      for (const m of texts) {
        const label = el('label', 'il-row');
        const radio = el('input');
        radio.type = 'radio';
        radio.name = 'ilText';
        radio.checked = m.id === il.text?.meta.id;
        radio.addEventListener('change', () => {
          $('ilBox').close();
          put('text', m.id);
          il.pendingVerse = Number(ctx.firstVisible()?.id.slice(1)) || 0; // 보던 절에서
          render();
        });
        label.append(radio, ' ', displayName(m, tag));
        pick.append(label);
      }
      body.append(el('h3', null, il.book >= 40 && il.book <= 66 ? S.ilNtOriginal : S.ilOtOriginal), pick, el('h3', null, S.ilLayers));
    }
    body.append(list);
    openBox({
      title: S.ilLayers,
      body,
      onOk: () => {
        // 이 원문에 얹을 수 없는 다른 판의 층 기록은 그대로 두고, 이 목록의 것만 바꾼다
        const ids = work.map((m) => m.id);
        const keepOff = (P().off || []).filter((id) => !ids.includes(id));
        P().off = [...keepOff, ...ids.filter((id) => off.has(id))];
        P().order = mergeOrder(getOrder(), ids);
        savePrefs();
        render();
      },
    });
  }

  /**
   * 병행 역본 고르기: 지금 본문과 함께 볼 수 있는 것(parallelCandidates) 가운데 여럿을 고른다. 목록은 본문 화면의
   * '함께 읽을 성경·주석 선택'과 같은 pickList(앱 pickParallel과 같게, 2026-12-19 JC): 역본과 원문분해 본문은 역본 순서
   * (ver_setting) 한 목록, 주석은 그 아래 설정 > 주석 차례. ≡로 옮기면 그 순서에 저장한다
   */
  async function pickParallel() {
    const cands = await parallelCandidates();
    const cmtCodes = ctx.commentaryCodes();
    const nameOf = new Map(cands.map((c) => [c.key, c.name]));
    const vers = ctx.orderKeys(cands.filter((c) => !cmtCodes.includes(c.key)).map((c) => c.key));
    const coms = cmtCodes.filter((k) => nameOf.has(k));
    const items = [
      ...vers.map((key) => ({ key, name: nameOf.get(key) })),
      ...coms.map((key) => ({ key, name: nameOf.get(key), comment: true })),
    ];
    const cur = getParallel();
    if (!items.length) {
      openBox({ title: S.ilParallel, body: el('p', 'hint', S.noVersions) });
      return;
    }
    const checked = new Set(cur.filter((k) => nameOf.has(k)));
    const before = new Set(checked);
    let moved = false;
    const metaOf = (k) => textMetas(metas).find((m) => LLA + m.id === k);
    const pl = createPickList({
      items, checked, mainName: displayName(il.text.meta, tag), S, label: ctx.label, scroller: $('ilBoxBody'),
      foot: footKinds(vers.filter(isLla).map(metaOf), (names) => pickLang(names, tag), S.ilSecOther),
      colorOf: ctx.colorOf,
      lookOf: ctx.nameLook,
      onDot: async (it) => { if (await ctx.pickColor(it)) moved = true; },
      onVersionOrder: (keys) => {
        moved = true;
        ctx.saveVersionOrder(keys);
      },
      onCommentOrder: (keys) => {
        moved = true;
        ctx.saveCommentOrder(keys);
      },
    });
    // 목록 차례대로 저장한다. 지금 목록에 없는 선택(다른 원문에서 고른 것, 예: 외경을 보는 동안의 한국어 역본)은
    // 그대로 남긴다(앱 7.8.9: 예전에는 지워서 다른 원문으로 돌아가면 병행이 사라졌다)
    const apply = (on) => {
      if (on.size) P().parallelOff = false; // 숨겨 둔 채로 골랐으면 보인다(골랐는데 안 보이면 고장으로 보인다, 앱과 같음)
      put('parallel', pickedInOrder(cur, pl.keys(), on));
      il.pendingVerse = Number(ctx.firstVisible()?.id.slice(1)) || 0; // 줄 높이가 바뀌어도 보던 절에 머문다
      render();
    };
    const same = () => checked.size === before.size && [...checked].every((k) => before.has(k));
    // 목록 아래 '성경 이름 표시: …' 줄(앱 namesLink): 누르면 언제·어디에 보일지 고르는 창. 바꾸면 닫을 때 다시 그린다
    const namesLink = el('button', 'link pick-names', namesSummary(S, ctx.namesPref()));
    namesLink.type = 'button';
    namesLink.addEventListener('click', async () => {
      const p = await openNamesDialog(S, ctx.namesPref());
      if (!p) return;
      ctx.setNamesPref(p);
      namesLink.textContent = namesSummary(S, p);
      moved = true;
    });
    const body = el('div');
    body.append(pl.el);
    openBox({
      title: S.ilParallel,
      body,
      links: [namesLink],
      onOk: () => apply(checked),
      onDismiss: () => { if (!same() || moved) apply(checked); },
      // 취소해도 순서를 바꿨으면 고른 것을 새 차례로(앱: 순서를 바꿨으면 닫을 때 다시 그린다)
      onCancel: () => { if (moved) apply(before); },
    });
    pl.refresh(); // 창이 열린 뒤에야 스크롤이 생기는지 안다(고른 이름 줄)
  }

  // ---- 받기 화면 (앱 InterlinearDownload) ----
  // tab: 받기 창의 어느 탭인가('il' 원문분해, 'other' 기타(연구용)). 받기 창은 app.js가 띄운다(성경·주석과 한 창)
  const dl = { all: [], selected: new Set(), busy: false, cancelled: false, tab: 'il' };
  let listHoldUntil = 0; // 마지막으로 받은 목록 기준, 서버 배포 뒤 업데이트를 쉬는 끝 시각(앱 sListHoldMs, 7.8.9)
  const listHoldLeft = () => Math.max(0, listHoldUntil - Date.now());
  /** 목록 응답의 헤더로 쉬는 시간을 정한다 */
  const noteHold = (res) => {
    const hold = holdLeftMs(res.headers.get('Last-Modified'), res.headers.get('Date'));
    listHoldUntil = hold ? Date.now() + hold : 0;
  };

  /**
   * 데이터 업데이트 안내(앱 7.8.3 LlaCatalog.updateIds): 받아 둔 파일 중 서버 목록의 MD5와 다른 것의 id.
   * 받아 둔 것이 없으면 목록을 받지 않는다. 목록을 못 받으면 예외(확인하지 못한 것으로 친다)
   */
  async function updateIds() {
    await refreshInstalled();
    if (!installed.size) return [];
    const res = await fetch(LIST_URL, { cache: 'no-cache' });
    if (!res.ok) throw new Error('HTTP ' + res.status);
    noteHold(res);
    if (listHoldLeft()) throw new Error('deploy hold'); // 배포 직후: 확인하지 못한 것으로 친다(다음에 열 때 다시)
    const have = installedMd5();
    return parseCatalog(await res.text()).filter((e) => state(e, have) === UPDATE).map((e) => e.id);
  }

  /** 원문분해 보기의 받기(메뉴·빈 화면 단추·업데이트 안내): 받기 창을 원문분해 탭으로 연다(app.js openDownload) */
  function openDownload() {
    ctx.openDownloadTab('il');
  }

  /**
   * 받기 창의 원문분해·기타 탭을 보일 때(app.js가 부른다). fresh면 서버 목록을 새로 읽는다(창을 열고 처음 이 탭들을 볼 때).
   * 전에는 이 판이 따로 띄우던 창(#ilDl)이었다
   */
  async function showDownload(tab, fresh) {
    dl.tab = tab;
    if (!fresh) {
      if (dl.all.length) drawDownload();
      return;
    }
    ctx.onOpenDownload?.(); // 받기 창을 직접 열어도 업데이트 안내를 본 것으로(앱과 같다)
    $('ilDlNote').hidden = true;
    $('ilDlList').replaceChildren();
    $('ilDlStatus').textContent = S.ilLoading;
    dl.selected = new Set();
    if (!(await canStoreLla())) {
      $('ilDlStatus').textContent = '';
      $('ilDlNote').textContent = S.ilStorage;
      $('ilDlNote').hidden = false;
      return;
    }
    try {
      const res = await fetch(LIST_URL, { cache: 'no-cache' });
      if (!res.ok) throw new Error('HTTP ' + res.status);
      noteHold(res);
      dl.all = parseCatalog(await res.text());
    } catch (e) {
      $('ilDlStatus').textContent = '';
      $('ilDlNote').textContent = S.ilListFailed(e.message);
      $('ilDlNote').hidden = false;
      dl.all = []; // 지난번 목록의 업데이트를 띠에 세지 않게
      ctx.onDownloadDrawn?.();
      return;
    }
    await refreshInstalled();
    $('ilDlStatus').textContent = '';
    drawDownload();
    // 배포 뒤 쉬느라 숨긴 업데이트는 따로 알리지 않는다(2026-12-19 JC: '몇 분 뒤' 안내가 헷갈림. 앱 8.0.8과 같음)
  }

  /**
   * 받아 둔 파일의 MD5. 배포 뒤 쉬는 중이면 업데이트가 있는 것을 서버 판과 같은 것으로 쳐서 '받음'으로 보인다
   * (앱 InterlinearDownload.held: 파일은 아직 캐시의 옛 판일 수 있다)
   */
  const installedMd5 = () => {
    const have = new Map([...installed].map(([id, x]) => [id, x.md5]));
    if (listHoldLeft()) for (const e of dl.all) if (state(e, have) === UPDATE) have.set(e.id, e.md5);
    return have;
  };

  /** 받기 창 상태 고르기에 쓰는 항목 상태 */
  const stateName = (e, have) => {
    const st = state(e, have);
    return st === INSTALLED ? 'installed' : st === UPDATE ? 'update' : 'new';
  };

  function drawDownload() {
    const have = installedMd5();
    // 받기 창의 찾기·상태 고르기(app.js가 정한다). 원문분해 항목은 언어로 찾지 않는다(앱도 성경·주석 탭만)
    const f = ctx.dlFilter?.() || { query: '', state: 'all' };
    const del = ctx.dlDelete?.();
    const selecting = !!del?.active();
    const pass = (e) => matchesState(f.state, stateName(e, have));
    const hit = (e, name) => matchesQuery(f.query, { name, code: e.id });
    const parts = [];
    let rows = [];
    const flush = () => { if (rows.length) parts.push(makeDlList(rows)); rows = []; };
    // 줄은 앱 RowAdapter처럼: 원문은 굵게, 그 원문에 얹는 층과 공통 사전은 들여쓰기(2026-12-24 JC, 원문마다 제목 줄을 두던 것 대신).
    // 아래 작은 줄은 '크기 · 받음/업데이트 있음'(기타(연구용) 탭은 언어 고르기가 없어 언어를 앞에, 앱과 같다)
    const row = (e, name, indent) => {
      const st = state(e, have);
      const ok = selectable(e, have, [...dl.selected]);
      const key = 'l:' + e.id;
      const deletable = st !== NOT_INSTALLED && !dl.busy;
      const sub = [dl.tab === 'other' ? ctx.dlLangName?.(e.lang) : '', e.size > 0 ? sizeText(e.size) : '',
        st === INSTALLED ? S.ilInstalled : st === UPDATE ? S.ilUpdate : !ok ? S.ilNeedText : ''].filter(Boolean).join(' \u00B7 ');
      rows.push(makeDlRow({
        name,
        sub,
        subStrong: st === UPDATE,
        checked: dl.selected.has(e.id) || st === INSTALLED,
        installed: st === INSTALLED,
        enabled: selecting ? deletable : !dl.busy && st !== INSTALLED && ok,
        selecting,
        deletable,
        marked: !!del?.has(key),
        bold: e.type === 'text',
        indent,
        info: ctx.infoButton?.(name, e.id), // 데이터 설명 ⓘ(설명이 있을 때만)
        onClick: selecting ? () => del.toggle(key, e.size) : () => toggle(e, !dl.selected.has(e.id)),
        onLongPress: deletable && del ? () => del.press(key, e.size) : null,
      }));
    };
    const group = (g) => {
      const name = g.text ? entryName(g.text, tag) : g.baseId;
      // 원문 이름이 찾는 글에 맞으면 그 원문에 얹는 층도 모두 보인다(예: 'SBLGNT'로 찾으면 그 뜻·문법 층까지)
      const groupHit = g.text ? hit(g.text, name) : hit({ id: g.baseId }, name);
      if (g.text && pass(g.text) && groupHit) row(g.text, name, false);
      for (const l of g.layers) {
        const ln = entryName(l, tag);
        if (pass(l) && (groupHit || hit(l, ln))) row(l, ln, !!g.text);
      }
    };
    // 앱 8.0.0 데이터 관리의 탭처럼 원문분해와 기타(연구용)를 나눈다. 외경·DRC가 원문 사이에 같은 모양으로 섞여
    // 연구용임이 전해지지 않았다. 2026-12-15에는 한 창에 큰 제목 둘이었고, 2026-12-19 JC 요청으로 앱처럼 탭(받기 창과 한 창)
    const all = groups(dl.all);
    if (dl.tab === 'other') {
      all.filter((g) => isOther(g.text)).forEach(group);
    } else {
      all.filter((g) => !isOther(g.text)).forEach(group);
      const cs = commons(dl.all).filter((d) => pass(d) && hit(d, entryName(d, tag)));
      if (cs.length) {
        flush();
        parts.push(el('h3', 'il-dl-head', S.ilCommons));
        for (const d of cs) row(d, entryName(d, tag), true);
      }
    }
    flush();
    if (!parts.length) parts.push(el('p', 'empty', S.dlEmpty)); // 앱 text_dl_empty
    $('ilDlList').replaceChildren(...parts);
    // '받기 N개 (크기)'(앱 refreshButton): 필요한 사전까지 센다
    const todo = toDownload(dl.all, [...dl.selected], have);
    $('ilDlGo').textContent = todo.length ? S.dlGet(todo.length, totalSizeText(todo.map((e) => e.size))) : S.dlGetNone;
    $('ilDlGo').disabled = dl.busy || todo.length === 0;
    ctx.onDownloadDrawn?.(); // 업데이트 띠를 다시 센다
  }

  /** 받기 창 업데이트 띠에 셀 것: 업데이트가 있는 원문분해 항목의 탭(배포 뒤 쉬는 중이면 없음) */
  function downloadUpdates() {
    const have = installedMd5();
    const out = [];
    for (const g of groups(dl.all)) {
      const tab = g.text && isOther(g.text) ? 'other' : 'il';
      for (const e of [g.text, ...g.layers]) if (e && state(e, have) === UPDATE) out.push({ tab });
    }
    for (const d of commons(dl.all)) if (state(d, have) === UPDATE) out.push({ tab: 'il' });
    return out;
  }

  /** 업데이트 띠의 '모두 업데이트': 업데이트가 있는 원문분해 항목을 모두 받는다 */
  async function updateAllDownloads() {
    if (dl.busy) return;
    const have = installedMd5();
    let any = false;
    for (const e of dl.all) if (state(e, have) === UPDATE) { dl.selected.add(e.id); any = true; }
    if (any) await startDownload();
  }

  function toggle(e, checked) {
    const have = installedMd5();
    if (!checked) {
      dl.selected.delete(e.id);
      if (e.type === 'text') { // 원문을 풀었을 때, 원문이 기기에 없어서 더는 고를 수 없게 된 층도 푼다
        for (const id of [...dl.selected]) {
          const x = dl.all.find((a) => a.id === id);
          if (x && !selectable(x, have, [...dl.selected])) dl.selected.delete(id);
        }
      }
    } else {
      dl.selected.add(e.id);
      // 사전이 필요한 층이면 사전도 같이 고른다(풀 수 있다)
      for (const need of e.needs) {
        const d = dl.all.find((a) => a.id === need);
        if (d && state(d, have) !== INSTALLED) dl.selected.add(need);
      }
    }
    drawDownload();
  }

  /**
   * 받기 창 지우기 선택 모드에서 고른 것들을 지운다(묻기는 app.js가 한 번에). 원문이면 그 원문에 얹힌 층도 같이(deletionSet)
   * @param {string[]} ids
   */
  async function deleteDownloads(ids) {
    const set = new Set();
    for (const id of ids) for (const x of deletionSet(metas, id)) set.add(x);
    if (!set.size) return;
    await deleteLla([...set]);
    await refreshInstalled();
    for (const id of set) dl.selected.delete(id);
    drawDownload();
    ctx.onInstalledChanged?.();
  }

  async function startDownload() {
    if (dl.busy) return;
    const todo = toDownload(dl.all, [...dl.selected], installedMd5());
    if (!todo.length) return;
    dl.busy = true;
    drawDownload();
    let done = 0, error = null;
    // 받기 한 번 = 집계 받기 시도 하나(2026-12-27). 첫 파일에만 표시. 실패하면 거기서 멈추므로 다시 붙일 일이 없다
    const batch = batchTag(0, todo.length, todo.filter((e) => installed.has(e.id)).length);
    for (let i = 0; !error && i < todo.length; i++) {
      $('ilDlStatus').textContent = S.ilDownloading(i + 1, todo.length);
      try {
        await downloadLla(todo[i], (got, total) => {
          $('ilDlStatus').textContent = S.ilDownloading(i + 1, todo.length) + ` · ${Math.floor((got / total) * 100)}%`;
        }, { update: installed.has(todo[i].id), batch: i === 0 ? batch : '' }); // 받아 둔 층을 다시 받으면 업데이트(집계 web-update)
        done++;
      } catch (e) {
        error = entryName(todo[i], tag) + ': ' + e.message;
      }
    }
    dl.busy = false;
    await refreshInstalled();
    for (const e of dl.all) if (state(e, installedMd5()) === INSTALLED) dl.selected.delete(e.id);
    $('ilDlStatus').textContent = error ? S.ilFailed(error) : S.ilDone(done);
    drawDownload();
    ctx.onInstalledChanged?.();
    if (il.on) render(); // 받은 것이 바로 보인다
  }

  $('ilDlGo').addEventListener('click', startDownload);
  $('ilDlCancel').addEventListener('click', () => $('dlBox').close());
  const dismissBox = () => {
    const d = boxDismiss;
    boxDismiss = boxCancel = null;
    $('ilBox').close();
    d?.();
  };
  $('ilBoxCancel').addEventListener('click', () => {
    const c = boxCancel;
    boxDismiss = boxCancel = null;
    $('ilBox').close();
    c?.();
  });
  $('ilBoxClose').addEventListener('click', dismissBox);
  $('ilBox').addEventListener('cancel', (e) => {
    if (!boxDismiss) return;
    e.preventDefault();
    dismissBox();
  });
  $('ilDictClose').addEventListener('click', closeDict);
  $('ilPopupClose').addEventListener('click', closePopup);
  $('ilBox').addEventListener('click', (e) => { if (e.target === $('ilBox')) dismissBox(); });
  $('ilEmptyBtn').addEventListener('click', openDownload);

  return {
    il,
    get on() { return il.on; },
    // refit: 설정 > 주석·원문분해 설정을 바꿨을 때 열린 판(높이·사전 위치)을 다시 정한다
    refit: () => updateDock(false),
    // 글자 크기를 바꾼 뒤: '화면마다 한 번' 이름 둘 절을 다시 정한다
    queueNames,
    open, close, render, openFromReading, showPopup, closePopup, reopenAfterReturn, hasOriginal, updateIds, downloadUpdates, updateAllDownloads, deleteDownloads, downloadBusy: () => dl.busy, openBox, closeBox: () => $('ilBox').close(), openDownload, showDownload, pickLayers, pickParallel,
    goChapter, hasPrev, hasNext, memoPos, nextPos, rowOfMemo, lastMemoVerse, onClick,
    showBooks, showChapters, showVerses,
    refreshInstalled, hasTexts,
    /** 받아 둔 원문분해 본문의 ver_setting 키들('lla:<id>'). 역본 순서를 저장할 때 전체 차례에 넣는다 */
    textKeys: () => textMetas(metas).map((m) => LLA + m.id),
    readingTexts, footFor, readingBoxes,
    /** 메뉴를 열 때: 고를 것이 없으면 항목을 감춘다 */
    menuState: () => ({
      parallel: candidates.length > 0, // 병행으로 볼 것이 없으면(외경 원문인데 다른 외경 본문이 없는 등) 감춘다
      // 분해 항목이 없어도 고를 원문이 여럿이면 보인다(그 창에서 원문을 고른다)
      layers: il.available.length > 0 || textMetas(metas).filter((m) => covers(m, il.book) && hasLayers(m)).length > 1,
    }),
  };
}
