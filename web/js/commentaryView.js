// 주석 팝업과 설정 > 주석(앱 7.8.5 CommentaryPopup). 규칙과 파일 읽기는 commentary.js, 여기서는 화면만.
// 받아 둔(또는 넣은) 역본 중 biblename 셋째 줄이 commentary인 것을 주석으로 보고, 본문에서 한 절을 골라 [주석 보기]를 누르면
// 원문분해 팝업과 같은 자리(#ilDock, 메모 입력판 바로 위)에 그 절의 주석을 보인다. 두 팝업은 한 번에 하나다(앱과 같다).
// 주석은 본문 역본 목록에도 그대로 남는다(앱 6d, JC 결정)

import {
  isNone, paragraphBounds, boldEnd, NONE, ordered, enabled, hasNew, key, isCommentary, CommentaryFile, places, placeContains, placeLabel,
  pickOpen, chapterIntroEntry, bookIntroEntry, chapterRefsEntry, parseRefs, locate, introText,
} from './commentary.js';
import { parse as parseHeadwords, apply as applyHeadwords } from './commentaryHeadwords.js';
import { BlobZip } from './zip.js';
import { popupPrefs, canCross } from './popupPrefs.js';
import { subsetOrder } from './verOrder.js';

const PREVIEW_MAX = 40; // 참조 미리 보기에 보일 절 수(앱과 같다. 장 전체·긴 범위를 다 펴지 않게)

export function createCommentary(ctx) {
  const { S, NAMES, prefs, savePrefs } = ctx;
  const $ = (id) => document.getElementById(id);
  const $dock = $('ilDock'), $pop = $('cmtPopup'), $body = $('cmtBody'), $memoPanel = $('memoPanel');

  // ---- 설치된 주석 ----
  // 주석인지는 파일 안 biblename을 읽어야 안다. 보관본은 Blob에서 그 항목만 잘라 읽고(zip.BlobZip), 결과는 주소·크기로 기억한다
  // (업데이트로 바뀌면 크기가 달라 다시 본다). 넣은 파일은 IndexedDB에서 통째로 꺼내야 해서 이번 실행 동안 주소로 기억한다
  const files = new Map(); // 기억 키 → Promise<CommentaryFile|null>
  let installed = []; // 주석인 역본({code, name, url, lang, local}), 이름 차례
  let on = []; // 팝업에 쓸 것(설정 차례)

  async function fileOf(v) {
    let memo, blob;
    if (v.local) {
      memo = v.url;
      if (!files.has(memo)) {
        files.set(memo, ctx.getLocal(v.code).then((rec) => (rec?.kind === 'lfa' ? openFile(new Blob([rec.data])) : null)).catch(() => null));
      }
      return files.get(memo);
    }
    blob = await ctx.cachedBlob(v.url).catch(() => null);
    if (!blob) return null; // 받지 않은 역본(보관을 못 하는 주소 포함)
    memo = v.url + ':' + blob.size;
    if (!files.has(memo)) files.set(memo, openFile(blob));
    return files.get(memo);
  }

  async function openFile(blob) {
    try {
      const zip = await BlobZip.open(blob);
      return isCommentary(await zip.text('biblename')) ? new CommentaryFile(zip) : null;
    } catch {
      return null; // 읽지 못하는 파일은 주석이 아니라고 본다
    }
  }

  /** 넣은 파일을 바꾸거나 지웠을 때(주소가 같아도 내용이 바뀐다) */
  function forget() {
    for (const k of [...files.keys()]) if (k.startsWith('local:')) files.delete(k);
  }

  // ---- 설정(앱 commentary_popup_enabled·_order·_seen). 기기마다라 동기화하지 않는다(앱도 아님) ----
  const P = () => (prefs.cmt ||= {});

  /** 켠 주석(설정 차례). 새로 받아 켠 것이 있으면 저장해 둔다(그래야 나중에 끄면 꺼진 채로 남는다) */
  function computeOn() {
    const all = ordered(installed.map((v) => v.code), P().order || []);
    const saved = P().on ?? null, seen = P().seen ?? null;
    const codes = enabled(all, saved, seen);
    if (saved != null && (seen == null || hasNew(all, saved, seen))) {
      // 켠 것은 지워진 주석 기록까지 남긴다(다시 받으면 예전대로 켜지게)
      saveOn([...new Set([...saved, ...codes.map(key)])], all);
    }
    return codes.map((c) => installed.find((v) => v.code === c));
  }

  function saveOn(onKeys, all) {
    P().on = onKeys;
    P().seen = [...new Set([...(P().seen || []), ...all.map(key)])];
    savePrefs();
  }

  let refreshSeq = 0;
  let refreshing = null; // 훑는 중이면 그 약속(본문 상자가 첫 화면에서 목록을 기다린다)
  /** 받아 둔 역본을 훑어 주석을 찾는다. 받기·지우기·넣기 뒤에 부른다 */
  function refresh() {
    const p = scan();
    refreshing = p;
    p.finally(() => { if (refreshing === p) refreshing = null; }).catch(() => {});
    return p;
  }

  async function scan() {
    const seq = ++refreshSeq;
    const found = [];
    for (const v of await ctx.versions()) {
      if (await fileOf(v)) found.push(v);
    }
    if (seq !== refreshSeq) return;
    found.sort((a, b) => a.name.localeCompare(b.name));
    installed = found;
    on = computeOn();
    ctx.onChange?.();
  }

  const fileFor = async (code) => {
    const v = installed.find((x) => x.code === code);
    return v ? fileOf(v) : null;
  };
  const hasNote = async (code, book0, chapter, verse) => {
    try {
      return !!(await (await fileFor(code))?.hasNote(book0, chapter, verse));
    } catch {
      return false;
    }
  };

  // ---- 팝업 ----
  let popSeq = 0;
  let shown = null; // 열린 팝업 {book0, chapter, verse, code, versionsKey, moved}(읽는 역본이 바뀌면 다시 연다)
  let popVerse = 0;
  let watcher = null;

  function el(tagName, cls, text) {
    const e = document.createElement(tagName);
    if (cls) e.className = cls;
    if (text != null) e.textContent = text;
    return e;
  }

  /**
   * 문단(" ¶ ")을 반 줄 간격의 단락으로, 제목 문단·표제어는 굵게(boldEnd).
   * refs(raw 기준 [start, end) 자리)의 성경 참조는 눌러 그 절을 미리 본다(앱과 같다. 표제어 안의 참조도 굵은 채로 링크)
   */
  function formatted(raw, refs = []) {
    return paragraphBounds(raw).map(([s, e]) => {
      const para = raw.slice(s, e);
      const p = el('p');
      const bold = boldEnd(para);
      // 문단 안의 링크(문단을 걸치는 것은 버린다. 앱도 같다)
      const links = refs.filter((r) => r.start >= s && r.end <= e).map((r) => ({ ...r, start: r.start - s, end: r.end - s }));
      // 자르는 곳: 굵게 끝, 링크 처음과 끝
      const cuts = [...new Set([0, para.length, bold, ...links.flatMap((r) => [r.start, r.end])])]
        .filter((x) => x >= 0 && x <= para.length).sort((a, b) => a - b);
      let link = null, linkEl = null;
      for (let i = 0; i + 1 < cuts.length; i++) {
        const [a, b] = [cuts[i], cuts[i + 1]];
        if (a === b) continue;
        const piece = a < bold ? el('b', null, para.slice(a, b)) : document.createTextNode(para.slice(a, b));
        const r = links.find((x) => x.start <= a && b <= x.end) || null;
        if (!r) {
          p.append(piece);
          link = null;
          continue;
        }
        if (r !== link) {
          link = r;
          linkEl = el('a', 'cmt-ref');
          linkEl.href = '#';
          linkEl.addEventListener('click', (ev) => {
            ev.preventDefault();
            preview(r.target);
          });
          p.append(linkEl);
        }
        linkEl.append(piece);
      }
      return p;
    });
  }

  /**
   * 팝업을 연다. book0은 0부터, chapter·verse는 1부터. code를 주지 않으면 pickOpen이 고른다: prefer(원문 탭에서 돌아올 때
   * 보던 주석, 앱 7.8.6)가 켜져 있고 이 절에 주석이 있으면 그것, 아니면 설정 차례에서 이 절 주석이 있는 첫 주석
   * (모두 없으면 맨 위 주석을 열어 '주석 없음'과 장 개요·책 서문 탭).
   * moved: ◀ ▶나 범위 링크로 옮겨 여는 것. 그 절을 팝업 바로 위로 움직일지는 설정 '옮긴 절을 팝업 바로 위에'를 따른다(앱 7.8.7)
   */
  async function show(book0, chapter, verse, code, prefer, moved = false, openTab = 0) {
    const seq = ++popSeq;
    const codes = on.map((v) => v.code);
    if (!codes.length) return;
    // 순서: 원문 탭에서 돌아올 때 보던 주석 → 마지막에 고른 주석(앱 7.8.6) → 설정 차례의 첫 주석
    if (!code) code = await pickOpen(codes, [prefer, P().last], (c) => hasNote(c, book0, chapter, verse));
    const f = await fileFor(code);
    if (!f) return;
    let t;
    try {
      t = await f.load(book0, chapter, verse, headwordsFor(book0, chapter, verse));
    } catch (e) {
      ctx.showToast(e.message);
      return;
    }
    // 고르기 목록에는 이 절 주석이 있는 것만(지금 보는 것은 없어도 남긴다. 어느 것을 보는지 보이게)
    const withNote = [];
    for (const c of codes) if (c === code || await hasNote(c, book0, chapter, verse)) withNote.push(c);
    // 원문 탭(앱 JC 2026-12-11): 이 절에 쓸 원문이 받아 둔 것 중에 있으면 탭 줄 끝에
    const original = !!(await ctx.hasOriginal?.(book0, chapter, verse));
    if (seq !== popSeq) return;

    ctx.closeInterlinear(); // 같은 자리의 원문분해 팝업·사전 칸
    shown = { book0, chapter, verse, code, versionsKey: versionsKey(), moved };
    const v = installed.find((x) => x.code === code);
    // 여러 절을 묶은 주석이면 범위로 "1:3-6"(앱 7.8.5). 탭 줄이 없을 수도 있어 제목과 절 탭 모두에
    const verseSpan = `${chapter}:${verse}${t.last > verse ? `-${t.last}` : ''}`;
    $('cmtRef').textContent = `${NAMES[book0]} ${verseSpan} ·`;
    const $name = $('cmtName');
    $name.textContent = v.name;
    // 여럿이면 밑줄을 긋고 눌러 바꾼다(원문분해 팝업의 원어 이름처럼 누를 수 있는 표시)
    $name.disabled = withNote.length < 2;
    $name.onclick = withNote.length < 2 ? null : () => choose(code, withNote, book0, chapter, verse);

    // 탭 줄: 절 · 장 개요 · 책 서문(개요나 서문이 있을 때만), 오른쪽 끝에 이전·다음 주석(같은 장에서 자기 주석이 있는 절로만)
    const contents = [null, t.chapter, t.book];
    const labels = [verseSpan, S.cmtChapter, S.cmtBook];
    const tabs = $('cmtTabs');
    tabs.replaceChildren();
    const tabButtons = [];
    const select = (i) => {
      tabButtons.forEach((b) => b && b.setAttribute('aria-selected', String(b.dataset.i === String(i))));
      $body.replaceChildren(...bodyOf(i, t, code, book0, chapter, verse));
      $body.scrollTop = 0;
    };
    if (t.chapter || t.book) {
      for (let i = 0; i < 3; i++) {
        if (i > 0 && !contents[i]) continue;
        const b = el('button', 'cmt-tab', labels[i]);
        b.type = 'button';
        b.dataset.i = i;
        b.setAttribute('role', 'tab');
        b.addEventListener('click', () => select(i));
        tabs.append(b);
        tabButtons.push(b);
      }
    }
    tabs.append(el('span', 'spacer'));
    if (original) {
      // 원문 단추: 누르면 같은 자리의 원문분해 팝업으로 바뀐다(그 팝업이 이 팝업을 닫는다). 원문분해는 단어 칸·사전 칸이 있어
      // 이 글 칸 안에 넣지 않고 팝업째 바꿔 끼운다. 돌아오는 길은 원문분해 팝업 제목 줄의 [주석] 단추.
      // 처음에는 탭 끝에 흐린 글자로 두었으나 주석의 한 부분처럼 보여서 ◀ 바로 왼쪽으로 옮겼다(앱 7.8.7, JC 2026-12-12.
      // 원문분해 팝업의 [주석] 단추와 같은 자리·모양)
      const b = el('button', 'cmt-orig', S.cmtOriginal);
      b.type = 'button';
      b.addEventListener('click', () => ctx.showOriginal(book0, chapter, verse, code)); // 보던 주석을 넘겨 돌아올 때 그것으로 연다(앱 7.8.6)
      tabs.append(b);
    }
    const arrows = [];
    for (const [arrow, to, step] of [['◀', t.prev, -1], ['▶', t.next, 1]]) {
      const b = el('button', 'icon', arrow);
      b.type = 'button';
      if (to) {
        b.setAttribute('aria-label', `${chapter}:${to}`);
        b.addEventListener('click', () => show(book0, chapter, to, code, undefined, true));
      } else if (canCross(prefs, book0, chapter, step)) {
        // 장 끝: 설정 '장 끝에서 이전·다음 장으로'가 켜져 있으면 주석이 있는 이전·다음 장으로(앱 7.8.7)
        b.addEventListener('click', () => crossChapter(code, book0, chapter, step));
      } else {
        b.disabled = true; // 갈 절이 없으면 흐리게 두고 누르지 않는다(자리가 바뀌지 않게 숨기지는 않음)
      }
      tabs.append(b);
      arrows.push(b);
    }
    mirrorArrows(arrows);
    $body.lang = v.lang || '';
    // 주석마다 정한 글꼴·굵게·기울임(앱 CommentaryPopup과 같게, 2027-01-01 JC: 웹 주석 창은 따르지 않았다). 장 개요·책 해설 탭도 이 칸
    const look = ctx.verLook(code);
    $body.style.fontFamily = look.font || '';
    $body.style.fontWeight = look.style.bold ? 'bold' : '';
    $body.style.fontStyle = look.style.italic ? 'italic' : '';
    select(openTab > 0 && contents[openTab] ? openTab : 0); // 본문 화면 주석 상자의 장 개요·책 해설 단추로 열면 그 탭

    popVerse = verse;
    $pop.hidden = false;
    watchClose();
    update(true);
  }

  /** 탭의 내용. 절 탭에서 범위의 나머지 절이면 "(See vv. 1-6)"을 눌러 주석이 있는 절로 간다 */
  function bodyOf(tab, t, code, book0, chapter, verse) {
    if (tab === 1) return formatted(t.chapter, t.chapterRefs);
    if (tab === 2) return formatted(t.book, t.bookRefs);
    if (t.target === NONE || isNone(t.verse)) return [el('p', 'cmt-none', S.cmtNone)];
    if (t.target !== verse) {
      const b = el('button', 'cmt-range', t.verse.trim());
      b.type = 'button';
      b.addEventListener('click', () => show(book0, chapter, t.target, code, undefined, true));
      return [b];
    }
    return formatted(t.verse, t.verseRefs);
  }

  /**
   * 성경 참조를 눌렀을 때: 가리키는 절들의 본문을 지금 읽는 역본(고른 역본 중 주석이 아닌 것)으로 작은 창에 보이고,
   * '그 절로 가기'로 첫 곳으로 간다(앱 JC 2026-12-11: 바로 옮기지 않고 먼저 미리 보기).
   * 앱은 새 창에 열어 돌아오면 주석 팝업이 남아 있지만, 웹은 새 창이 없어 본문이 그 장으로 가고(최근목록에 남아 ← 로 돌아옴)
   * 다른 장이면 팝업은 닫힌다(장을 바꾸면 닫는 규칙 그대로)
   */
  /** 읽는 역본(고른 역본 중 주석이 아닌 것, 고른 차례). 참조 미리 보기와 표제어(.lfq)가 쓴다 */
  function readingVersions() {
    const isCmt = new Set(installed.map((v) => key(v.code)));
    return ctx.readingVersions().filter((v) => !isCmt.has(key(v.code)));
  }

  const versionsKey = () => readingVersions().map((v) => v.code).join(',');

  /**
   * 절 줄의 표제어를 읽는 역본의 문구로 바꾸는 함수(.lfq, 앱 7.8.9 CommentaryPopup.headwords). 역본 본문은 필요할 때만
   * 장 단위로 한 번씩 읽는다. 표에서 문구를 따온 절은 주석과 같은 장이다
   */
  function headwordsFor(book0, chapter, verse) {
    return async (verseText, lfq) => {
      const rows = parseHeadwords(lfq).get(verse);
      if (!rows) return verseText;
      const versions = readingVersions();
      const cache = new Map(); // 코드 → 그 장의 절들
      return applyHeadwords(verseText, rows, versions.map((v) => v.code), async (code, v) => {
        if (!cache.has(code)) {
          const ver = versions.find((x) => x.code === code);
          cache.set(code, ctx.chapterRows(ver, { book: book0, chapter }).catch((e) => e.partial || null));
        }
        const r = (await cache.get(code))?.[v - 1];
        return r && r.verse === v && !r.missing ? r.text : null;
      });
    };
  }

  /**
   * 검색 화면 '주석'이 처음 고를 주석(앱 SearchView.currentCommentary): 함께 읽을 것에 주석이 있으면(숨기지 않았을 때) 그 첫째,
   * 아니면 주석 창에서 마지막에 고른 것, 아니면 켠 주석의 첫째, 아니면 받아 둔 첫째. 없으면 null
   */
  function defaultCode(parallelCodes = []) {
    const have = (c) => installed.find((v) => c && key(v.code) === key(c))?.code || null;
    for (const c of parallelCodes) if (have(c)) return have(c);
    return have(P().last) || on[0]?.code || ordered(installed.map((v) => v.code), P().order || [])[0] || null;
  }

  /**
   * 검색 화면 '주석'(앱 8.0.11 CommentarySearch): code 주석의 book0 책 한 권에서 찾는다. 책 해설 → (장 개요 → 절) 차례.
   * 66권이 아니라 한 책인 것은 주석이 장마다 파일이라 다 열면 느리고 결과도 너무 많아서(앱과 같다).
   * 절 주석의 표제어는 검색할 성경(version)의 문구로 바꾼 뒤에 찾고 보인다(팝업과 같은 .lfq 바꾸기, 앱 JC 2026-12-22).
   * match(text)가 참인 곳만 {kind:'cmt', code, book, chapter, verse, intro, text}로. 책 해설은 chapter 0·verse 0(intro 'book'),
   * 장 개요는 verse 0(intro 'chapter'). stopped()가 참이면 남은 장을 읽지 않는다
   */
  async function searchBook(code, book0, chapterCount, match, version, stopped = () => false) {
    const f = await fileFor(code);
    const out = [];
    if (!f) return out;
    const read = (n) => (n ? f.zip.text(n).catch(() => null) : Promise.resolve(null));
    const hit = (chapter, verse, intro, text) => out.push({ kind: 'cmt', code, book: book0, chapter, verse, intro, text });
    let bookDone = false;
    for (let ch = 1; ch <= chapterCount; ch++) {
      if (stopped()) break;
      const lfb = f.lfbName(book0, ch);
      if (!lfb) continue;
      if (!bookDone) { // 책 해설은 그 책의 아무 장 이름에서 만든다(앱 bookIntroEntry)
        bookDone = true;
        const b = introText(await read(bookIntroEntry(lfb)));
        if (b && match(b)) hit(0, 0, 'book', b);
      }
      const c = introText(await read(chapterIntroEntry(lfb)));
      if (c && match(c)) hit(ch, 0, 'chapter', c);
      const texts = await f.verses(book0, ch);
      const lfq = version ? await read(lfb.replace(/\.lfb$/i, '.lfq')) : null;
      const table = lfq != null ? parseHeadwords(lfq) : null;
      let rowsOfVersion = null; // 검색할 성경의 그 장(표제어를 바꿀 절이 있을 때만 한 번 읽는다)
      for (let v = 1; v < texts.length; v++) {
        let t = texts[v];
        if (isNone(t)) continue;
        const hw = table?.get(v);
        if (hw) {
          t = await applyHeadwords(t, hw, [version.code], async (_code, n) => {
            rowsOfVersion ||= ctx.chapterRows(version, { book: book0, chapter: ch }).catch((e) => e.partial || null);
            const r = (await rowsOfVersion)?.[n - 1];
            return r && r.verse === n && !r.missing ? r.text : null;
          }).catch(() => t);
        }
        if (match(t)) hit(ch, v, null, t);
      }
    }
    return out;
  }

  /**
   * 팝업이 열린 채 역본을 바꾸면 같은 주석·절로 다시 열어 표제어를 새 역본의 문구로 보인다
   * (앱 7.8.9 refreshVersions: 전에는 팝업을 닫았다 다시 열어야 했다)
   */
  function refreshVersions() {
    if (!shown || $pop.hidden || shown.versionsKey === versionsKey()) return;
    show(shown.book0, shown.chapter, shown.verse, shown.code, undefined, shown.moved);
  }

  /** 장 끝 ◀ ▶: 이 주석이 있는 이전·다음 장으로 본문을 옮기고 그 절의 팝업을 다시 연다(앱 crossChapter) */
  async function crossChapter(code, book0, chapter, step) {
    const seq = ++popSeq;
    let to = null;
    try {
      to = await (await fileFor(code))?.across(book0, chapter, step);
    } catch { /* 못 읽으면 없는 것으로 */ }
    if (seq !== popSeq) return;
    if (!to) {
      ctx.showToast(S.cmtNoMoreChapter);
      return;
    }
    ctx.moveTo(to.book0, to.chapter, to.verse, () => show(to.book0, to.chapter, to.verse, code, undefined, true));
  }

  /** 반투명 ◀ ▶(최대 높이 70% 이상일 때 CSS가 보임)를 위 화살표에 맞춘다: 누르면 그것을 누른 것과 같고, 꺼져 있으면 흐리게 */
  function mirrorArrows(arrows) {
    ['cmtFloatPrev', 'cmtFloatNext'].forEach((id, i) => {
      const f = $(id);
      f.disabled = arrows[i].disabled;
      f.setAttribute('aria-label', arrows[i].getAttribute('aria-label') || arrows[i].textContent);
      f.onclick = () => arrows[i].click();
    });
  }

  async function preview(target) {
    const list = places(target);
    if (!list.length) return;
    const versions = readingVersions();
    const body = el('div', 'cmt-preview');
    const title = list.map((p) => placeLabel(p, NAMES[p.book - 1] || '#' + p.book)).join(', ');
    let count = 0, cut = false;
    for (const p of list) {
      if (list.length > 1) body.append(el('h3', null, placeLabel(p, NAMES[p.book - 1] || '#' + p.book)));
      for (const v of versions) {
        if (versions.length > 1) body.append(el('h4', null, v.name));
        const block = el('div');
        if (v.lang) block.lang = v.lang;
        block.style.fontFamily = ctx.verLook(v.code).font || ''; // 역본마다 정한 글꼴(2027-01-01 JC: 기본 글꼴로만 나왔다)
        for (let c = p.chapter; c <= p.chapterEnd && !cut; c++) {
          let rows;
          try {
            rows = (await ctx.chapterRows(v, { book: p.book - 1, chapter: c })) || [];
          } catch (e) {
            rows = e.partial || [];
          }
          for (const r of rows) {
            if (r.missing || !r.text || !placeContains(p, c, r.verse)) continue;
            if (count >= PREVIEW_MAX) {
              cut = true;
              break;
            }
            const line = el('p');
            line.append(el('b', null, p.chapterEnd !== p.chapter ? `${c}:${r.verse}` : String(r.verse)), ' ', r.text);
            block.append(line);
            count++;
          }
        }
        body.append(block);
      }
    }
    if (cut) body.append(el('p', null, '…'));
    if (!count) body.append(el('p', null, S.missingVerse));
    const first = list[0];
    ctx.openBox({
      title,
      body,
      okText: S.cmtGoVerse,
      cancelText: S.close, // 고르는 창이 아니라 보는 창이라 '취소'가 아니라 '닫기'
      onOk: () => ctx.jumpTo({ book: first.book - 1, chapter: first.chapter }, Math.max(1, first.verse)),
    });
  }

  /** 제목의 주석 이름을 눌렀을 때: 이 절 주석이 있는 것 중에서 골라 같은 절로 다시 연다. 고른 것은 기억해 다음에 열 때도 먼저 보인다(앱 7.8.6, 예전엔 이번에만) */
  function choose(code, shown, book0, chapter, verse) {
    const list = el('div', 'il-list');
    for (const c of shown) {
      const label = el('label', 'il-row');
      const radio = el('input');
      radio.type = 'radio';
      radio.name = 'cmtChoose';
      radio.checked = c === code;
      radio.addEventListener('change', () => {
        ctx.closeBox();
        P().last = c;
        savePrefs();
        show(book0, chapter, verse, c);
      });
      label.append(radio, ' ', installed.find((v) => v.code === c)?.name || c);
      list.append(label);
    }
    ctx.openBox({ title: S.cmtPref, body: list });
  }

  /**
   * 본문 칸 높이: 메모 입력판·제목과 합쳐 본문 화면의 설정 최대 높이(40·50·70·100%, 앱 7.8.7)까지. 높이 고정이면 늘 그 높이,
   * 아니면 내용만큼. 그래도 두 줄은 보인다. 예전에는 내용만큼 화면 절반까지였다
   */
  function fit() {
    if ($pop.hidden) return;
    const pp = popupPrefs(prefs);
    const memoH = $memoPanel.hidden ? 0 : $memoPanel.offsetHeight;
    const head = $pop.querySelector('.dock-head').offsetHeight + $('cmtTabs').offsetHeight;
    const line = parseFloat(getComputedStyle($body).lineHeight) || 24;
    const cap = Math.max(line * 2 + 8, ctx.screenRoom() * pp.height / 100 - memoH - head) + 'px';
    $body.style.maxHeight = pp.fixed ? '' : cap;
    $body.style.height = pp.fixed ? cap : '';
  }

  function update(reveal) {
    $dock.hidden = [...$dock.children].every((c) => c.hidden);
    fit();
    // ◀ ▶·링크로 옮긴 절은 설정 '옮긴 절을 팝업 바로 위에'를 따른다(처음 열 때는 늘 붙임, 앱 7.8.7)
    if (shown?.moved && !popupPrefs(prefs).place) reveal = false;
    if (reveal && popVerse) {
      const v = popVerse;
      // 판 높이가 본문 아래 여백(--dock-h)에 들어간 뒤에 절을 판 바로 위로
      requestAnimationFrame(() => requestAnimationFrame(() => {
        if (v === popVerse) ctx.placeVerseAbove?.(v);
      }));
    }
  }

  /** 뒤로 가기·Esc로 닫기(원문분해 판과 같다). CloseWatcher가 없는 브라우저는 Esc 키만 */
  function watchClose() {
    if (watcher || !('CloseWatcher' in window)) return;
    try {
      watcher = new CloseWatcher();
      watcher.onclose = () => {
        watcher = null;
        close();
      };
    } catch { /* Esc 키만 */ }
  }

  function close() {
    const w = watcher;
    watcher = null;
    w?.destroy();
    popSeq++;
    shown = null;
    if ($pop.hidden) return;
    popVerse = 0;
    $pop.hidden = true;
    $body.replaceChildren();
    update(false);
  }

  // 다른 장으로 가거나 원문분해 보기로 가면 닫는다(앱 7.8.3과 같다)
  window.addEventListener('hashchange', close);
  if (!('CloseWatcher' in window)) {
    document.addEventListener('keydown', (e) => {
      if (e.key !== 'Escape' || e.defaultPrevented || $pop.hidden || document.querySelector('dialog[open]')) return;
      if (e.target instanceof HTMLTextAreaElement || e.target instanceof HTMLInputElement) return;
      close();
    });
  }
  new ResizeObserver(() => fit()).observe($memoPanel);
  window.addEventListener('resize', fit);
  $('cmtClose').addEventListener('click', close);

  // ---- 설정 > 주석: 켜기·끄기와 차례(▲▼) ----
  function openSettings() {
    if (!installed.length) return;
    let work = ordered(installed.map((v) => v.code), P().order || []);
    const onNow = new Set(on.map((v) => v.code));
    const list = el('div', 'il-list');
    const draw = () => {
      list.replaceChildren(...work.map((c, i) => {
        const row = el('div', 'il-row');
        const label = el('label', 'il-grow');
        const box = el('input');
        box.type = 'checkbox';
        box.checked = onNow.has(c);
        box.addEventListener('change', () => (box.checked ? onNow.add(c) : onNow.delete(c)));
        label.append(box, ' ', installed.find((v) => v.code === c)?.name || c);
        const mk = (arrow, delta, text) => {
          const b = el('button', 'icon', arrow);
          b.type = 'button';
          ctx.label(b, text);
          b.disabled = i + delta < 0 || i + delta >= work.length;
          b.addEventListener('click', () => {
            const next = [...work];
            [next[i], next[i + delta]] = [next[i + delta], next[i]];
            work = next;
            draw();
          });
          return b;
        };
        row.append(label, mk('▲', -1, S.ilMoveUp), mk('▼', 1, S.ilMoveDown));
        return row;
      }));
    };
    draw();
    ctx.openBox({
      title: S.cmtPrefDialog,
      body: list,
      onOk: () => {
        // 지금 없는 주석의 차례·켬 기록은 남긴다(다시 받으면 예전대로)
        const keys = work.map(key);
        P().order = [...keys, ...(P().order || []).filter((k) => !keys.includes(k))];
        const keepOn = (P().on || []).filter((k) => !keys.includes(k));
        saveOn([...keepOn, ...work.filter((c) => onNow.has(c)).map(key)], work);
        on = computeOn();
        ctx.onChange?.();
      },
    });
  }

  // ---- 본문 화면의 주석 상자(앱 통합 보기 CommentCol·CommentBoxView, 2026-12-19 JC: 웹도 앱처럼 상자로) ----

  /**
   * 함께 읽을 성경으로 고른 주석(codes, 고른 차례)을 절 아래 상자로: Map<절 번호, Element[]>.
   * 주석 글이 있는 절에만 상자(주석 없음 '-'은 뺀다, 앱 CommentaryText.isNone). 장마다 그 주석 상자가 처음 나오는 절(머리 절)의
   * 상자에는 머리 줄: 주석 이름과, 장 개요가 있으면 [장 개요], 1장이고 책 해설이 있으면 [책 해설](누르면 주석 팝업의 그 탭).
   * 장 개요·책 해설만 있고 첫 절에 주석이 없으면 첫 절에 머리 줄만 있는 상자. 이름은 '함께 읽을 성경 이름'의 언제(when)를 따른다:
   * 머리 절은 늘, 모든 절에면 모든 상자, 화면마다 한 번이면 app.js가 그린 뒤 정한다(.show-name). 글은 팝업과 같이(문단, 굵은 표제어,
   * 누르면 미리 보는 성경 참조). look(code) → {color, style}: 역본 색과 글자 모양(상자 최대 높이 style.box)
   */
  async function readingBoxes(book0, chapter, verseNumbers, codes, look, when) {
    const out = new Map();
    const add = (v, box) => {
      if (!out.has(v)) out.set(v, []);
      out.get(v).push(box);
    };
    // 처음 열 때는 주석 목록을 훑기 전에 본문을 그려 상자가 빠졌다(2026-12-19). 모르는 주석이 있으면 훑기를 기다린다
    if (refreshing && codes.some((c) => !installed.some((x) => x.code === c))) await refreshing.catch(() => {});
    for (const code of codes) {
      const v = installed.find((x) => x.code === code);
      const f = v && await fileFor(code).catch(() => null);
      if (!f) continue;
      let texts, lfb, rows = new Map(), hasChapter = false, hasBook = false, lfq = null;
      try {
        texts = await f.verses(book0, chapter);
        lfb = f.lfbName(book0, chapter);
        const read = (n) => (n ? f.zip.text(n).catch(() => null) : null);
        const [cLfi, bLfi, cLfr, q] = await Promise.all([
          read(lfb && chapterIntroEntry(lfb)), read(lfb && bookIntroEntry(lfb)), read(lfb && chapterRefsEntry(lfb)),
          read(lfb && lfb.replace(/\.lfb$/i, '.lfq')),
        ]);
        rows = parseRefs(cLfr);
        hasChapter = !!introText(cLfi);
        hasBook = chapter === 1 && !!introText(bLfi);
        lfq = q;
      } catch (e) {
        console.warn('commentary box unavailable', code, e);
        continue;
      }
      const lk = look(code);
      let head = true; // 아직 머리 줄을 두지 않았다
      for (let i = 0; i < verseNumbers.length; i++) {
        const n = verseNumbers[i];
        let text = texts?.[n] ?? null;
        const note = !isNone(text);
        const intro = head && i === 0 && (hasChapter || hasBook);
        if (!note && !intro) continue;
        if (note && lfq != null) text = await headwordsFor(book0, chapter, n)(text, lfq).catch(() => text);
        const box = el('div', 'cmt-box');
        box.dataset.code = code;
        if (lk.color) box.style.setProperty('--cmt-color', lk.color); // 머리 줄 이름·단추도 주석 색(앱 styleTag)
        const hd = el('div', 'cmt-box-head');
        const name = el('span', 'cmt-box-name', v.name);
        hd.append(name, el('span', 'spacer'));
        if (head) {
          box.classList.add('first', 'show-name');
          for (const [ok, label, tab] of [[hasChapter, S.cmtChapter, 1], [hasBook, S.cmtBook, 2]]) {
            if (!ok) continue;
            const b = el('button', 'cmt-box-intro', label);
            b.type = 'button';
            b.addEventListener('click', (e) => {
              e.stopPropagation();
              show(book0, chapter, n, code, undefined, false, tab);
            });
            hd.append(b);
          }
        }
        if (when === '2') box.classList.add('show-name');
        if (!hd.querySelector('button')) hd.classList.add('only-name');
        box.append(hd);
        if (note) {
          const body = el('div', 'cmt-box-text');
          body.lang = v.lang || '';
          body.style.maxHeight = lk.style.box + 'vh'; // 색 점 창의 '상자 최대 높이'(화면 높이의 %), 넘치면 안에서 스크롤
          if (lk.color) body.style.color = lk.color;
          if (lk.style.bold) body.style.fontWeight = 'bold';
          if (lk.style.italic) body.style.fontStyle = 'italic';
          if (lk.style.size !== 100) body.style.fontSize = lk.style.size + '%';
          if (lk.font) body.style.fontFamily = lk.font;
          body.append(...formatted(text, locate(text, rows.get(String(n)))));
          // 참조 링크를 누르면 미리 보기만(절 고르기로 넘기지 않는다)
          body.addEventListener('click', (e) => { if (e.target.closest('a')) e.stopPropagation(); });
          box.append(body);
        }
        head = false;
        add(n, box);
      }
    }
    return out;
  }

  /** 설정 > 주석의 요약: 켠 주석 이름들(팝업 차례대로 한 줄에 하나), 없으면 '선택한 주석 없음' */
  const summary = () => (on.length ? on.map((v) => v.name).join('\n') : S.cmtPrefNone);

  return {
    refresh, forget, show, close, openSettings, summary, refreshVersions, readingBoxes,
    /** 성경 참조 미리 보기(메모에 적은 참조도 씀, memoRefs.js) */
    preview,
    /** 설정 > 주석·원문분해 설정을 바꿨을 때 열린 팝업 높이를 다시 정한다(앱 refreshColors: 다시 열었다) */
    refit: () => fit(),
    /** 본문 동작 바에 [주석 보기]를 보일지: 켠 주석이 하나라도 있으면 */
    available: () => on.length > 0,
    /** 설정에 '주석' 줄을 보일지: 주석이 하나라도 설치돼 있으면 */
    hasInstalled: () => installed.length > 0,
    /** 받아 둔 주석 코드 모두(켜지 않은 것도), 주석 설정 차례. 역본 고르는 목록에서 주석을 이 차례로 아래에 둔다 */
    orderedCodes: () => ordered(installed.map((v) => v.code), P().order || []),
    /**
     * '함께 읽을 성경·주석 선택'에서 주석 줄을 끌어 옮겼을 때(앱 saveCommentaryOrder): 목록에 있던 주석의 자리만 새 차례로
     * 채워 설정 > 주석의 차례에 저장한다. 목록에 없는 주석(지운 것 등)의 기록은 제자리
     */
    saveOrder(shown) {
      const full = subsetOrder(ordered(installed.map((v) => v.code), P().order || []), shown);
      const keys = full.map(key);
      P().order = [...keys, ...(P().order || []).filter((k) => !keys.includes(k))];
      savePrefs();
      on = computeOn();
    },
    /** 받아 둔 역본 code가 주석인가 */
    isCommentary: (code) => installed.some((v) => v.code === code),
    /** 받아 둔 주석({code, name}), 설정 차례. 검색 화면의 주석 고르기 */
    installedList: () => ordered(installed.map((v) => v.code), P().order || []).map((c) => installed.find((v) => v.code === c)),
    defaultCode,
    searchBook,
  };
}
