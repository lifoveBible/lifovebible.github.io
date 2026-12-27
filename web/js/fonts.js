// 역본·메모책 글꼴을 화면에 쓰기(2026-12-27 JC, 앱 VerFont와 같은 기능). 구글 글꼴은 구글 글꼴 서비스의 CSS를 <link>로 붙이면
// 브라우저가 화면에 나오는 글자 조각만 받는다(한글 글꼴도 수십~수백 KB). 오프라인이면 기기 글꼴로 보인다.
// 불러온 글꼴 파일은 Cache Storage(USER_CACHE)에 두고 FontFace로 올린다. 글꼴 설정은 이 기기에만(앱도 동기화하지 않음)
import { isGoogle, isFile, GOOGLE, FILE, googleCssUrl, safeFileName } from './fontCatalog.js';

const USER_CACHE = 'lifove-user-fonts';
const USER_PATH = 'user-fonts/'; // 캐시 열쇠(주소 꼴이어야 해서 앱 범위 안의 가짜 경로)
const linked = new Set(); // 붙인 CSS 주소
const userLoaded = new Map(); // 파일 이름 → Promise(FontFace 올림)

/** 불러온 파일 글꼴의 CSS 이름(파일 이름을 그대로 쓰면 다른 글꼴 이름과 겹칠 수 있어 앞에 붙인다) */
const userFamily = (file) => 'LifoveFont ' + file.replace(/\.[^.]+$/, '');

function link(url) {
  if (linked.has(url)) return;
  linked.add(url);
  const l = document.createElement('link');
  l.rel = 'stylesheet';
  l.href = url;
  document.head.append(l);
}

const cacheKey = (file) => new URL(USER_PATH + encodeURIComponent(file), location.href).href;

function loadUser(file) {
  if (!userLoaded.has(file)) {
    userLoaded.set(file, (async () => {
      const res = await (await caches.open(USER_CACHE)).match(cacheKey(file));
      if (!res) throw new Error('no font');
      const face = new FontFace(userFamily(file), await res.arrayBuffer());
      await face.load();
      document.fonts.add(face);
    })().catch((e) => { userLoaded.delete(file); console.warn('font', file, e); }));
  }
  return userLoaded.get(file);
}

/**
 * 저장 값 → CSS font-family 값(기본이면 ''). 글꼴은 그때 붙이거나 올린다(다 받기 전에는 기본 글꼴로 보이다가 바뀐다)
 * @param {string} id 'gf:<이름>' | 'file:<파일 이름>' | ''
 */
export function fontCss(id) {
  if (isGoogle(id)) {
    const name = id.slice(GOOGLE.length);
    link(googleCssUrl(name));
    return `"${name.replace(/"/g, '')}", var(--base-font)`;
  }
  if (isFile(id)) {
    const file = id.slice(FILE.length);
    loadUser(file);
    return `"${userFamily(file).replace(/"/g, '')}", var(--base-font)`;
  }
  return '';
}

/** 목록에서 글꼴 이름을 그 글꼴로 보이려고: 그 이름 글자만 받는 작은 CSS */
export function previewCss(name, text) {
  link(googleCssUrl(name, text));
  return `"${name.replace(/"/g, '')}", var(--base-font)`;
}

/** 불러온 글꼴들의 저장 값(이름 차례) */
export async function userFonts() {
  try {
    const keys = await (await caches.open(USER_CACHE)).keys();
    return keys.map((r) => decodeURIComponent(new URL(r.url).pathname.split('/').pop()))
      .sort().map((f) => FILE + f);
  } catch { return []; }
}

/** 글꼴 파일을 넣는다. 글꼴로 읽히면 저장 값, 아니면 null */
export async function addUserFont(file) {
  if (!file || file.size > 64 * 1024 * 1024) return null;
  let name = safeFileName(file.name);
  if (!/\.(ttf|otf|ttc|woff2?)$/i.test(name)) name += '.ttf';
  const buf = await file.arrayBuffer();
  try {
    const face = new FontFace('LifoveFontCheck', buf);
    await face.load(); // 글꼴이 아니면 여기서 실패
  } catch { return null; }
  await (await caches.open(USER_CACHE)).put(cacheKey(name), new Response(buf, { headers: { 'Content-Type': 'font/ttf' } }));
  userLoaded.delete(name);
  return FILE + name;
}

export async function deleteUserFont(id) {
  if (!isFile(id)) return;
  const file = id.slice(FILE.length);
  userLoaded.delete(file);
  await (await caches.open(USER_CACHE)).delete(cacheKey(file));
}
