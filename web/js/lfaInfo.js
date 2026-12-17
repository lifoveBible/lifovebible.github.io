// lfa 안의 덧붙은 항목 읽기(앱 docs/sync-format.md 6e·6g, 2026-12-17). DOM 없음.
//
// - `books`: 그 역본이 가진 책과 역본의 책 이름. 줄마다 `번호(1~66)\tUSFM 코드\t이름\t긴 이름\t약어`.
//   항목이 없으면 66권 모두 가진 역본(null). 앱 BibleBooks와 같은 규칙
// - `versemap`: 본문은 KJV 번호로 맞춰 담고, 번호가 다른 절의 원래 번호만 적는다. 줄마다 `BB_C\t절=번호 절=번호 …`.
//   역본 하나만 볼 때 절 번호 자리에만 보이고, 저장·이동·메모·형광펜은 KJV 번호 그대로. 앱 VerseLabels와 같은 규칙

/**
 * books 항목 글을 읽는다.
 * @param {string|null} text
 * @returns {Map<number, {name: string, long: string, abbr: string}>|null} 책 번호(0부터) → 이름. 읽을 줄이 없으면 null
 */
export function parseBooks(text) {
  if (!text) return null;
  const out = new Map();
  for (const line of text.split('\n')) {
    const c = line.replace(/\r$/, '').split('\t');
    if (c.length < 3) continue;
    const n = Number(c[0].trim());
    if (!Number.isInteger(n) || n < 1 || n > 66) continue;
    out.set(n - 1, { name: c[2].trim(), long: (c[3] || '').trim(), abbr: (c[4] || '').trim() });
  }
  // 읽을 줄이 하나도 없으면 깨진 항목으로 보고 66권 모두로(책이 모두 흐려지면 그 역본을 못 쓴다. 앱과 같음)
  return out.size ? out : null;
}

/**
 * versemap 항목 글을 읽는다.
 * @param {string|null} text
 * @returns {Map<string, Map<number, string>>|null} "책(0부터)_장" → {KJV 절 → 보이는 번호}. 없으면 null
 */
export function parseVersemap(text) {
  if (!text) return null;
  const out = new Map();
  for (const raw of text.split('\n')) {
    const line = raw.replace(/\r$/, '');
    const tab = line.indexOf('\t');
    if (tab < 4) continue;
    const [b, c] = line.slice(0, tab).split('_').map(Number);
    if (!Number.isInteger(b) || !Number.isInteger(c)) continue;
    const m = new Map();
    for (const cell of line.slice(tab + 1).trim().split(' ')) {
      const eq = cell.indexOf('=');
      if (eq < 1 || eq === cell.length - 1) continue;
      const v = Number(cell.slice(0, eq));
      if (Number.isInteger(v)) m.set(v, cell.slice(eq + 1)); // 모르는 칸은 건너뛴다(그 절은 KJV 번호)
    }
    if (m.size) out.set((b - 1) + '_' + c, m);
  }
  return out.size ? out : null;
}

/** KJV (책 0부터, 장, 절)의 보이는 번호. 같은 번호이거나 versemap이 없으면 null */
export function verseLabel(map, book, chapter, verse) {
  return map?.get(book + '_' + chapter)?.get(verse) ?? null;
}

/** 보이는 번호(없으면 KJV 절 번호) */
export function displayVerse(map, book, chapter, verse) {
  return verseLabel(map, book, chapter, verse) ?? String(verse);
}

/** 장:절 글자. 원래 번호에 장이 붙어 있으면(`12:18`) 그대로, 아니면 장을 앞에 붙인다(앱 VerseLabels.chapterVerse) */
export function chapterVerse(chapter, verse, label) {
  if (label == null) return chapter + ':' + verse;
  return label.includes(':') ? label : chapter + ':' + label;
}

/**
 * 66권 이름표에 역본의 책 이름을 덮은 새 배열. books가 없으면 base 그대로.
 * @param {string[]} base
 * @param {Map<number, {name: string}>|null} books
 */
export function namesWithBooks(base, books) {
  if (!books) return base;
  return base.map((n, i) => books.get(i)?.name || n);
}
