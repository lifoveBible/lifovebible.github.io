// MD5 (RFC 1321). 받아 둔 역본 파일(.lfa)을 서버 updatelist.txt의 MD5와 비교하려고 쓴다(앱 UpdateList.md5Of와 같은 비교).
// 브라우저 crypto.subtle에는 MD5가 없다. 원문분해 층(llaStore)은 받을 때 서버 MD5를 적어 두는 방식이지만,
// 역본은 이 기능 전에 받아 둔 파일이 이미 많아서 파일 자체를 계산한다(처음 한 번, 그 뒤엔 적어 둔 값).
// 보안용이 아니라 같은 파일인지 보는 데만 쓴다.

const S = [7, 12, 17, 22, 5, 9, 14, 20, 4, 11, 16, 23, 6, 10, 15, 21];
const K = new Int32Array(64);
for (let i = 0; i < 64; i++) K[i] = Math.floor(Math.abs(Math.sin(i + 1)) * 2 ** 32) | 0;

/**
 * @param {ArrayBuffer|Uint8Array} data
 * @returns {string} 소문자 16진수 32자
 */
export function md5(data) {
  const bytes = data instanceof Uint8Array ? data : new Uint8Array(data);
  const n = bytes.length;
  // 덧붙이기: 0x80, 0들, 끝 8바이트에 비트 길이(little endian)
  const total = (((n + 8) >>> 6) + 1) << 6;
  const tail = new Uint8Array(total - (n & ~63));
  tail.set(bytes.subarray(n & ~63));
  tail[n & 63] = 0x80;
  const bits = n * 8;
  const tv = new DataView(tail.buffer);
  tv.setUint32(tail.length - 8, bits >>> 0, true);
  tv.setUint32(tail.length - 4, Math.floor(bits / 2 ** 32), true);

  let a0 = 0x67452301, b0 = 0xefcdab89 | 0, c0 = 0x98badcfe | 0, d0 = 0x10325476;
  const M = new Int32Array(16);
  const full = n & ~63;
  const bv = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);

  const block = (view, off) => {
    for (let j = 0; j < 16; j++) M[j] = view.getInt32(off + j * 4, true);
    let a = a0, b = b0, c = c0, d = d0;
    for (let i = 0; i < 64; i++) {
      let f, g;
      if (i < 16) { f = (b & c) | (~b & d); g = i; }
      else if (i < 32) { f = (d & b) | (~d & c); g = (5 * i + 1) & 15; }
      else if (i < 48) { f = b ^ c ^ d; g = (3 * i + 5) & 15; }
      else { f = c ^ (b | ~d); g = (7 * i) & 15; }
      const s = S[((i >> 4) << 2) | (i & 3)];
      const x = (a + f + K[i] + M[g]) | 0;
      a = d; d = c; c = b;
      b = (b + ((x << s) | (x >>> (32 - s)))) | 0;
    }
    a0 = (a0 + a) | 0; b0 = (b0 + b) | 0; c0 = (c0 + c) | 0; d0 = (d0 + d) | 0;
  };

  for (let off = 0; off < full; off += 64) block(bv, off);
  for (let off = 0; off < tail.length; off += 64) block(tv, off);

  let hex = '';
  for (const w of [a0, b0, c0, d0]) {
    for (let k = 0; k < 4; k++) hex += ((w >>> (k * 8)) & 0xff).toString(16).padStart(2, '0');
  }
  return hex;
}
