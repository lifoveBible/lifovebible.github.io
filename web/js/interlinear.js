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
} from './llaLayer.js';
import { parseVerseMap, EMPTY_MAP, originals, findParallel, neededChapters, parallelChapter } from './llaMap.js';
import {
  parseCatalog, LIST_URL, entryName, groups, commons, state, selectable, toDownload, sortMetas, layersFor, textMetas,
  deletionSet, parseOrder, applyOrder, mergeOrder, moveItem, INSTALLED, UPDATE,
} from './llaCatalog.js';
import { listInstalled, getLlaBuffer, downloadLla, deleteLla, canStoreLla } from './llaStore.js';
import { readChapter } from './chapterLines.js';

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

  // ---- 설정 (앱 SharedPreferences의 interlinear_*) ----
  const P = () => (prefs.il ||= {});
  const getText = () => P().text || '';
  const getOff = () => new Set(P().off || []);
  const getOrder = () => P().order || [];
  const getParallel = () => P().parallel || [];
  const put = (k, v) => { P()[k] = v; savePrefs(); };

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
    const texts = textMetas(metas);
    if (!texts.length) return null;
    // 저장한 원문을 먼저 쓰되, 가려는 책이 그 원문에 없고 다른 원문에 있으면 그쪽으로(구약 주소로 열었는데 신약 원문만 저장돼 있을 때)
    const hasBook = (m) => !il.book || !m.books.length || m.books.some((b) => b.n === il.book);
    const t = [texts.find((m) => m.id === getText()), ...texts].find((m) => m && hasBook(m)) || texts[0];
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
    for (const b of il.text.books()) for (const c of il.text.chapters(b)) il.allChapters.push([b, c]);
    if (!il.text.hasChapter(il.book, il.chapter) && il.allChapters.length) {
      // 처음이거나 다른 원문으로 바뀐 경우: 요한복음 3장이 있으면 시험 데이터라 거기서, 아니면 첫 장
      const john3 = il.text.hasChapter(43, 3);
      il.book = john3 ? 43 : il.allChapters[0][0];
      il.chapter = john3 ? 3 : il.allChapters[0][1];
    }
    return error;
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

  /** 병행 역본 본문: 원문 절 번호 → [{text, label, lang}] (설정의 역본 순서) */
  async function buildParallel(verses) {
    const out = new Map();
    const chosen = getParallel();
    if (!chosen.length || !il.text || !verses.length || il.book < 1 || il.book > 66) return out;
    const list = (await ctx.installedVersions()).filter((v) => chosen.includes(v.code));
    if (!list.length) return out;
    const map = await verseMapOf(il.text);
    const needed = neededChapters(map, il.book, il.chapter, verses.map((v) => v.number));
    const perVersion = [];
    for (const v of list) {
      const chapters = new Map();
      try {
        let lfa = lfaCache.get(v.url);
        if (!lfa) {
          lfa = await ctx.openVersion(v);
          if (lfaCache.size >= 3) lfaCache.delete(lfaCache.keys().next().value);
          lfaCache.set(v.url, lfa);
        }
        for (const c of needed) {
          const text = await lfa.chapterText(il.book - 1, c);
          if (text == null) continue;
          let rows;
          try {
            rows = readChapter(text, il.book - 1, c, '');
          } catch (e) {
            rows = e.partial || []; // 깨진 줄이 있어도 앞부분은 쓴다
          }
          chapters.set(c, parallelChapter(rows));
        }
      } catch (e) {
        console.warn('parallel version unavailable', v.code, e); // 읽지 못하면 조용히 원문만
      }
      perVersion.push({ v, chapters });
    }
    for (const verse of verses) {
      const parts = [];
      for (const { v, chapters } of perVersion) {
        const m = findParallel(map, il.book, il.chapter, verse.number, chapters);
        if (m.isEmpty) continue;
        // 역본 이름은 적지 않는다. 번호가 원문과 다른 절만 그 역본의 원래 장절을 앞에 붙인다
        parts.push({ text: m.text, label: m.sameNumber ? '' : `[${m.refLabel}] `, lang: v.lang });
      }
      if (parts.length) out.set(verse.number, parts);
    }
    return out;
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
    memoVerses = new Map();
    for (const v of verses) memoVerses.set(v.number, await memoVerseOf(v.number).catch(() => v.number));
    if (seq !== il.seq) return;
    il.verses = verses;

    const rtl = il.text.meta.dir === 'rtl';
    const lang = langAttr(il.text.meta);
    const items = verses.map((verse) => {
      const li = el('li', rtl ? 'il-verse il-rtl' : 'il-verse');
      li.id = 'v' + verse.number;
      li.dataset.mv = memoVerses.get(verse.number);
      li.append(flowOf(verse, rtl, rowsShown(verse, il.layers.length), lang));
      const par = parallel.get(verse.number);
      if (par) {
        const box = el('div', rtl ? 'il-par il-par-rtl' : 'il-par');
        for (const p of par) {
          const line = el('div', 'il-par-line');
          if (p.lang) line.lang = p.lang;
          if (p.label) line.append(el('b', null, p.label));
          line.append(p.text);
          box.append(line);
        }
        li.append(box);
      }
      return li;
    });
    $verses.replaceChildren(...items);

    $ref.textContent = nameOfBook(il.book);
    $chapterBtn.textContent = il.chapter; // 본문 화면처럼 숫자만
    ctx.fitRef();
    document.title = `${S.ref(nameOfBook(il.book), il.chapter)} - ${S.ilMenu} - Lifove Bible`;
    put('book', il.book);
    put('chapter', il.chapter);
    ctx.setStatus(error || (verses.length ? '' : S.noChapter), !!error);
    ctx.afterRender(slide);
    showPending();
  }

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
  const hasPrev = () => indexOfChapter() > 0;
  const hasNext = () => {
    const i = indexOfChapter();
    return i >= 0 && i < il.allChapters.length - 1;
  };

  /** 이웃 장으로(주소를 바꾸면 hashchange에서 그린다). 없으면 false */
  function goChapter(dir) {
    const i = indexOfChapter() + (dir === 'next' ? 1 : -1);
    if (i < 0 || i >= il.allChapters.length) return false;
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
  const nextPos = () => (hasNext() ? { book: il.allChapters[indexOfChapter() + 1][0] - 1, chapter: il.allChapters[indexOfChapter() + 1][1] } : null);
  /** 메모 번호(KJV 절)가 놓인 줄 */
  const rowOfMemo = (kjvVerse) => $verses.querySelector(`[data-mv="${kjvVerse}"]`);
  /** 이 장에서 메모를 쓸 수 있는 마지막 KJV 절 번호(연속 입력의 끝) */
  const lastMemoVerse = () => Math.max(0, ...[...memoVerses.values()]);

  // ---- 책·장·절 고르기 (앱 pickBook·pickChapter·pickVerse) ----
  const gridOf = (cls) => el('div', 'grid ' + cls);

  function showBooks() {
    ctx.$pickerTitle.textContent = S.pickBook;
    ctx.$pickerBack.hidden = true;
    const grid = gridOf('books');
    for (const b of il.text.books()) {
      const btn = el('button', b === il.book ? 'current' : '', nameOfBook(b));
      btn.addEventListener('click', () => {
        if (il.text.chapters(b).length === 1) pickChapter(b, il.text.chapters(b)[0]);
        else showChapters(b);
      });
      grid.append(btn);
    }
    ctx.$pickerBody.replaceChildren(grid);
    ctx.fitLongBookNames(grid.querySelectorAll('button'));
    ctx.$pickerBody.scrollTop = 0;
    ctx.$pickerBody.querySelector('.current')?.scrollIntoView({ block: 'center' });
  }

  function showChapters(book) {
    ctx.$pickerTitle.textContent = nameOfBook(book);
    ctx.$pickerBack.hidden = false;
    const grid = gridOf('chapters');
    for (const c of il.text.chapters(book)) {
      const btn = el('button', book === il.book && c === il.chapter ? 'current' : '', c);
      btn.addEventListener('click', () => pickChapter(book, c));
      grid.append(btn);
    }
    ctx.$pickerBody.replaceChildren(grid);
    ctx.$pickerBody.scrollTop = 0;
  }

  function pickChapter(book, chapter) {
    ctx.$picker.close();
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
  const POPUP_LINES = 2; // 원문 칸은 단어 줄 두 줄까지(앱 VERSE_LINES)
  const TYPING_LINES = 1; // 메모를 쓰는 중이면 한 줄(앱 KEYBOARD_VERSE_LINES)
  const PANEL_MAX = 0.5; // 판은 메모 입력판과 합쳐 화면의 절반까지(앱 PANEL_MAX)
  let popSeq = 0; // 화살표를 빨리 눌러도 마지막 것만 그린다
  let popVerse = 0; // 팝업에 열린 본문 절(0이면 닫힘)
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
    $dock.classList.toggle('cover', !$dict.hidden && !$pop.hidden && memoOpen());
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
   * 원문 칸은 내용만큼, 단어 줄 두 줄까지(메모를 쓰는 중이면 한 줄) 늘고 넘치면 스크롤.
   * 메모 입력판·제목 줄과 합쳐 화면 절반을 넘으면 그만큼 줄인다(한 줄까지). 앱처럼 화면 비율이 아니라 줄 수로 정한다
   * (앱은 비율로 했다가 폰·글자 크기마다 보이는 양이 달라 줄 수로 바꿨다)
   */
  function fitPopup() {
    if ($pop.hidden) return;
    const body = $('ilPopupBody');
    body.style.maxHeight = '';
    const want = popupLinesHeight(body, typingMemo() ? TYPING_LINES : POPUP_LINES);
    const memoH = memoOpen() ? $memoPanel.offsetHeight : 0;
    const room = innerHeight * PANEL_MAX - memoH - $pop.querySelector('.dock-head').offsetHeight;
    body.style.maxHeight = Math.max(popupLinesHeight(body, 1), Math.min(want, room)) + 'px';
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
   * backCode: 주석 팝업의 '원문' 탭에서 왔을 때 보던 주석 코드. [주석] 단추가 그 주석으로 돌아가고 ◀ ▶도 그대로 넘긴다(앱 7.8.6)
   */
  async function showPopup(book0, chapter, verse, appVerseCount, textId, backCode) {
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
    const rtl = t.dir === 'rtl';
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
      closePopup();
      put('text', t.id);
      il.pendingVerse = fv;
      location.hash = formatIlHash(book0 + 1, fc);
    };
    // 이전·다음 절(앱 7.8.5): 같은 장 안에서 이 원문에 대응 절이 있는 절로만, 장 끝이면 흐리게. 같은 원문으로 다시 연다
    for (const [id, to] of [['ilPopupPrev', prev], ['ilPopupNext', next]]) {
      const b = $(id);
      b.disabled = !to;
      b.setAttribute('aria-label', to ? `${chapter}:${to}` : '');
      b.onclick = to ? () => showPopup(book0, chapter, to, appVerseCount, t.id, backCode) : null;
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
    updateDock(true);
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
  function openBox({ title, body, okText, onOk, cancelText }) {
    $('ilBoxTitle').textContent = title;
    $('ilBoxBody').replaceChildren(body);
    $('ilBoxOk').textContent = okText || S.ok;
    $('ilBoxOk').hidden = !onOk;
    $('ilBoxCancel').textContent = cancelText || (onOk ? S.cancel : S.close);
    $('ilBoxOk').onclick = () => {
      $('ilBox').close();
      onOk?.();
    };
    $('ilBox').showModal();
  }

  /** 원문 고르기: 판본이 바뀌면 그 판의 층만 보이고, 책·장은 있으면 그대로 둔다 */
  function pickText() {
    const texts = textMetas(metas);
    const list = el('div', 'il-list');
    for (const m of texts) {
      const label = el('label', 'il-row');
      const radio = el('input');
      radio.type = 'radio';
      radio.name = 'ilText';
      radio.checked = m.id === il.text?.meta.id;
      radio.addEventListener('change', () => {
        $('ilBox').close();
        put('text', m.id);
        // 지금 보는 책이 고른 원문에 없으면 그 원문의 첫 책으로 옮긴다. 안 옮기면 loadData의 hasBook이
        // 고른 원문을 건너뛰고 구약 원문으로 되돌려, 신약 원문을 고를 수 없었다
        if (m.books.length && !m.books.some((b) => b.n === il.book)) {
          il.book = m.books[0].n;
          il.chapter = 1;
        }
        render();
      });
      label.append(radio, ' ', displayName(m, tag));
      list.append(label);
    }
    openBox({ title: S.ilText, body: list });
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
    openBox({
      title: S.ilLayers,
      body: list,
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

  /** 병행 역본 고르기: 받아 둔 역본 가운데 여럿을 고른다(설정의 역본 순서대로 보인다) */
  async function pickParallel() {
    const versions = await ctx.installedVersions();
    const on = new Set(getParallel());
    const list = el('div', 'il-list');
    for (const v of versions) {
      const label = el('label', 'il-row');
      const box = el('input');
      box.type = 'checkbox';
      box.checked = on.has(v.code);
      box.addEventListener('change', () => (box.checked ? on.add(v.code) : on.delete(v.code)));
      label.append(box, ' ', v.name);
      list.append(label);
    }
    if (!versions.length) list.append(el('p', 'hint', S.noVersions));
    openBox({
      title: S.ilParallel,
      body: list,
      onOk: () => {
        // 목록(받아 둔 역본) 차례대로 저장한다. 목록에 없는 코드의 기록은 지운다
        put('parallel', versions.map((v) => v.code).filter((c) => on.has(c)));
        il.pendingVerse = Number(ctx.firstVisible()?.id.slice(1)) || 0; // 줄 높이가 바뀌어도 보던 절에 머문다
        render();
      },
    });
  }

  // ---- 받기 화면 (앱 InterlinearDownload) ----
  const dl = { all: [], selected: new Set(), busy: false, cancelled: false };

  /**
   * 데이터 업데이트 안내(앱 7.8.3 LlaCatalog.updateIds): 받아 둔 파일 중 서버 목록의 MD5와 다른 것의 id.
   * 받아 둔 것이 없으면 목록을 받지 않는다. 목록을 못 받으면 예외(확인하지 못한 것으로 친다)
   */
  async function updateIds() {
    await refreshInstalled();
    if (!installed.size) return [];
    const res = await fetch(LIST_URL, { cache: 'no-cache' });
    if (!res.ok) throw new Error('HTTP ' + res.status);
    const have = installedMd5();
    return parseCatalog(await res.text()).filter((e) => state(e, have) === UPDATE).map((e) => e.id);
  }

  async function openDownload() {
    ctx.onOpenDownload?.(); // 받기 창을 직접 열어도 업데이트 안내를 본 것으로(앱과 같다)
    const box = $('ilDl');
    $('ilDlNote').hidden = true;
    $('ilDlList').replaceChildren();
    $('ilDlStatus').textContent = S.ilLoading;
    if (!box.open) box.showModal();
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
      dl.all = parseCatalog(await res.text());
    } catch (e) {
      $('ilDlStatus').textContent = '';
      $('ilDlNote').textContent = S.ilListFailed(e.message);
      $('ilDlNote').hidden = false;
      return;
    }
    await refreshInstalled();
    $('ilDlStatus').textContent = '';
    drawDownload();
  }

  const installedMd5 = () => new Map([...installed].map(([id, x]) => [id, x.md5]));
  const size = (bytes) => (bytes < 1024 ? bytes + ' B' : bytes < 1048576 ? Math.round(bytes / 1024) + ' KB' : (bytes / 1048576).toFixed(1) + ' MB');

  function drawDownload() {
    const have = installedMd5();
    const parts = [];
    const header = (text) => el('h3', 'il-dl-head', text);
    const row = (e, name, isLayer) => {
      const st = state(e, have);
      const line = el('div', 'il-row');
      const label = el('label', 'il-grow');
      const box = el('input');
      box.type = 'checkbox';
      box.checked = dl.selected.has(e.id) || st === INSTALLED;
      box.disabled = dl.busy || st === INSTALLED || !selectable(e, have, [...dl.selected]);
      box.addEventListener('change', () => toggle(e, box.checked));
      const sub = el('span', 'il-sub-note',
        [size(e.size), st === INSTALLED ? S.ilInstalled : st === UPDATE ? S.ilUpdate
          : !selectable(e, have, [...dl.selected]) ? S.ilNeedText : ''].filter(Boolean).join(' · '));
      label.append(box, ' ', name, el('br'), sub);
      line.append(label);
      if (st === INSTALLED || st === UPDATE) {
        const del = el('button', null, S.delete);
        del.type = 'button';
        del.disabled = dl.busy;
        del.addEventListener('click', () => askDelete(e));
        line.append(del);
      }
      if (isLayer) line.classList.add('il-layer');
      return line;
    };
    for (const g of groups(dl.all)) {
      const name = g.text ? entryName(g.text, tag) : g.baseId;
      parts.push(header(name));
      if (g.text) parts.push(row(g.text, name, false));
      for (const l of g.layers) parts.push(row(l, entryName(l, tag), true));
    }
    const cs = commons(dl.all);
    if (cs.length) {
      parts.push(header(S.ilCommons));
      for (const d of cs) parts.push(row(d, entryName(d, tag), false));
    }
    $('ilDlList').replaceChildren(...parts);
    const n = toDownload(dl.all, [...dl.selected], have).length;
    $('ilDlGo').textContent = S.ilGet(n);
    $('ilDlGo').disabled = dl.busy || n === 0;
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

  /** 설치된 항목 삭제: 원문이면 그 원문에 얹힌 층도 같이 지워진다 */
  async function askDelete(e) {
    const set = deletionSet(metas, e.id);
    if (!set.length) return;
    let msg = S.ilDeleteConfirm(entryName(e, tag));
    if (set.length > 1) msg += '\n' + S.ilDeleteWith(set.length - 1);
    if (!confirm(msg)) return;
    await deleteLla(set);
    await refreshInstalled();
    dl.selected.delete(e.id);
    drawDownload();
    ctx.showToast(S.ilDeleted);
    ctx.onInstalledChanged?.();
  }

  async function startDownload() {
    if (dl.busy) return;
    const todo = toDownload(dl.all, [...dl.selected], installedMd5());
    if (!todo.length) return;
    dl.busy = true;
    drawDownload();
    let done = 0, error = null;
    for (let i = 0; !error && i < todo.length; i++) {
      $('ilDlStatus').textContent = S.ilDownloading(i + 1, todo.length);
      try {
        await downloadLla(todo[i], (got, total) => {
          $('ilDlStatus').textContent = S.ilDownloading(i + 1, todo.length) + ` · ${Math.floor((got / total) * 100)}%`;
        }, { update: installed.has(todo[i].id) }); // 받아 둔 층을 다시 받으면 업데이트(집계 web-update)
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
  $('ilDlCancel').addEventListener('click', () => $('ilDl').close());
  $('ilDlClose').addEventListener('click', () => $('ilDl').close());
  $('ilBoxCancel').addEventListener('click', () => $('ilBox').close());
  $('ilBoxClose').addEventListener('click', () => $('ilBox').close());
  $('ilDictClose').addEventListener('click', closeDict);
  $('ilPopupClose').addEventListener('click', closePopup);
  $('ilBox').addEventListener('click', (e) => { if (e.target === $('ilBox')) $('ilBox').close(); });
  $('ilEmptyBtn').addEventListener('click', openDownload);

  return {
    il,
    get on() { return il.on; },
    open, close, render, openFromReading, showPopup, closePopup, hasOriginal, updateIds, openBox, closeBox: () => $('ilBox').close(), openDownload, pickText, pickLayers, pickParallel,
    goChapter, hasPrev, hasNext, memoPos, nextPos, rowOfMemo, lastMemoVerse, onClick,
    showBooks, showChapters, showVerses,
    refreshInstalled, hasTexts,
    /** 메뉴를 열 때: 고를 것이 없으면 항목을 감춘다 */
    menuState: () => ({
      text: textMetas(metas).length > 1,
      layers: il.available.length > 0,
      parallel: true,
    }),
  };
}
