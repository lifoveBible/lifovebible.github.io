// .lfa(역본 zip) 다루기. 안에 장마다 "<접두어><책번호 두 자리>_<장>.lfb" 파일이 있다.
//
// 접두어는 역본 코드와 같다고 보면 안 된다. 서버 파일을 훑어보니
//   korhkjv → korHKJV.lfa 안에 korHKJV01_1.lfb, engkjv → ENGKJV01_1.lfb
// 처럼 대소문자가 다르다. 그래서 이름 끝의 "<책>_<장>.lfb"만 보고 찾는다.
// 그 밖의 항목(biblename: 역본 이름 한 줄, LICENSE.txt)은 장 파일이 아니므로 건너뛴다.

import { listZip, readEntry } from './zip.js';
import { bookKeyOf } from './chapterLines.js';
import { parseBooks, parseVersemap } from './lfaInfo.js';
import { parseLfy } from './rubyText.js';

const CHAPTER_ENTRY = /(\d\d)_(\d+)\.lfb$/i;
const RUBY_ENTRY = /(\d\d)_(\d+)\.lfy$/i; // 글자 위 읽기 표(앱 sync-format 6j)

/**
 * zip 목록에서 장 파일 찾기표를 만든다.
 * @param {{name: string}[]} entries listZip 결과
 * @returns {Map<string, object>} "01_1" → 항목
 */
export function indexChapters(entries) {
  const map = new Map();
  for (const e of entries) {
    const m = CHAPTER_ENTRY.exec(e.name);
    if (m) map.set(m[1] + '_' + Number(m[2]), e);
  }
  return map;
}

/** 열어 둔 .lfa 하나 */
export class LfaFile {
  /** @param {ArrayBuffer} buf */
  constructor(buf) {
    this.buf = buf;
    this.entries = listZip(buf);
    this.chapters = indexChapters(this.entries);
    this.rubyChapters = new Map(); // "01_1" → .lfy 항목
    for (const e of this.entries) {
      const m = RUBY_ENTRY.exec(e.name);
      if (m) this.rubyChapters.set(m[1] + '_' + Number(m[2]), e);
    }
    this.rubyTables = new Map(); // "01_1" → Promise<읽기 표>(한 장 한 번만 푼다)
  }

  /**
   * 이 파일의 읽기 표가 읽기를 다는 역본 코드(`ruby` 첫 줄). 없으면 ''. 지금 서버의 읽기 표는 모두 그 역본 파일 자신에 있다
   * (chnpinyin·jpnjctkana·kchhrv, 2026-12-23). 앱처럼 다른 파일의 표를 찾아 쓰지는 않는다(서버에 그런 파일이 없다)
   */
  rubyBase() {
    if (this.rubyBasePromise === undefined) {
      const e = this.entries.find((x) => x.name === 'ruby');
      this.rubyBasePromise = !e ? Promise.resolve('') : readEntry(this.buf, e)
        .then((b) => new TextDecoder('utf-8').decode(b).replace(/^\uFEFF/, '').split('\n')[0].trim())
        .catch(() => '');
    }
    return this.rubyBasePromise;
  }

  /**
   * 읽기 표가 이 파일 자신의 본문에 다는 것인가(`ruby` 첫 줄 = 장 항목 이름의 코드). 역본 코드 대신 항목 이름으로 보아
   * 직접 넣은 파일(코드가 다를 수 있다)도 된다
   */
  async ownRuby() {
    const base = (await this.rubyBase()).toLowerCase();
    const first = this.chapters.values().next().value;
    return !!base && !!first && first.name.toLowerCase().replace(CHAPTER_ENTRY, '').split('/').pop() === base;
  }

  /** 한 장의 읽기 표(절 → 줄, rubyText.parseLfy). 없으면 빈 표 */
  rubyChapter(bookIndex, chapter) {
    const key = bookKeyOf(bookIndex) + '_' + chapter;
    let p = this.rubyTables.get(key);
    if (!p) {
      const e = this.rubyChapters.get(key);
      p = !e ? Promise.resolve(new Map()) : readEntry(this.buf, e)
        .then((b) => parseLfy(new TextDecoder('utf-8').decode(b)))
        .catch(() => new Map());
      this.rubyTables.set(key, p);
    }
    return p;
  }

  /** 그 장이 파일에 있는가 */
  has(bookIndex, chapter) {
    return this.chapters.has(bookKeyOf(bookIndex) + '_' + chapter);
  }

  /**
   * 장 파일 내용(UTF-8 텍스트). 없으면 null.
   * 서버 파일은 모두 UTF-8이다(2026-11 훑어봄). 예전 .bdf의 MS949는 수동 넣기 단계에서 다룬다.
   */
  async chapterText(bookIndex, chapter) {
    const e = this.chapters.get(bookKeyOf(bookIndex) + '_' + chapter);
    if (!e) return null;
    return new TextDecoder('utf-8').decode(await readEntry(this.buf, e));
  }

  /**
   * 덧붙은 항목 books(가진 책·역본의 책 이름)와 versemap(원래 절 번호). 앱 sync-format 6e·6g.
   * 처음 한 번만 읽고, 다 읽은 뒤에는 this.infoNow로 바로 쓸 수 있다(그리기 중에 기다리지 않게). 못 읽으면 둘 다 null
   * @returns {Promise<{books: Map|null, versemap: Map|null}>}
   */
  info() {
    if (!this.infoPromise) {
      const text = async (name) => {
        const e = this.entries.find((x) => x.name === name);
        return e ? new TextDecoder('utf-8').decode(await readEntry(this.buf, e)) : null;
      };
      this.infoPromise = Promise.all([text('books'), text('versemap')])
        .then(([b, v]) => ({ books: parseBooks(b), versemap: parseVersemap(v) }))
        .catch(() => ({ books: null, versemap: null }))
        .then((r) => (this.infoNow = r));
    }
    return this.infoPromise;
  }
}
