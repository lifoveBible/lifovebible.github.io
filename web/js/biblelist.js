// 서버의 biblelist.txt 해석. 앱의 Util.getDownloadableList와 같은 규칙을 따른다.
//
// - 첫 줄은 보여 줄 역본 수. 그 뒤 줄이 더 있어도 그 수만큼만 읽는다
//   (서버 파일 끝에 일부러 숨겨 둔 역본이 있다: 빈 줄 뒤의 korktv, swefolk)
// - 한 줄은 "코드,URL,이름,언어". 이름이 없으면 코드를 이름으로 쓴다
// - 다섯째 칸은 종류(앱 BibleList.Entry.kind, 소문자). 주석이면 'commentary'. 칸이 없거나 비면 성경이라 kind를 두지 않는다
//   (받기 창의 성경·주석 탭을 나누려고 2026-12-19부터 읽는다)
// - 여섯째 칸은 파일 크기(바이트). 받기 창 줄과 '받기 N개 (크기)'에 쓴다(2026-12-24, 앱 DataDownload). 없거나 0이면 size를 두지 않는다
// - 앱은 형식이 깨진 줄(빈 줄 등)에서 예외로 읽기를 멈춘다. 여기서도 거기서 멈춘다
// - 서버 파일은 CRLF 줄바꿈이다

/**
 * @param {string} text biblelist.txt 내용
 * @returns {{code: string, url: string, name: string, lang: string, kind?: string, size?: number}[]}
 */
export function parseBibleList(text) {
  const lines = text.replace(/^﻿/, '').split(/\r?\n/);
  const count = Number.parseInt(lines[0], 10);
  if (!Number.isFinite(count)) throw new Error('biblelist: first line is not a number');

  const out = [];
  for (let i = 1; i < lines.length && out.length < count; i++) {
    const cols = lines[i].split(',');
    if (cols.length < 2 || !cols[0].trim() || !cols[1].trim()) break;
    const code = cols[0].trim();
    const entry = {
      code,
      url: cols[1].trim(),
      name: cols.length >= 3 && cols[2].trim() ? cols[2].trim() : code,
      lang: cols.length >= 4 ? cols[3].trim() : '',
    };
    const kind = cols.length >= 5 ? cols[4].trim().toLowerCase() : '';
    if (kind) entry.kind = kind;
    const size = cols.length >= 6 ? Number.parseInt(cols[5], 10) : 0;
    if (size > 0) entry.size = size;
    out.push(entry);
  }
  return out;
}
