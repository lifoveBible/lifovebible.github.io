// 도움말용 아주 작은 Markdown → HTML 변환(앱 HelpMarkdown과 같은 규칙). 서버 FAQ(help/<언어>/faq.md)를 그린다.
//
// 지원: # ## ### 제목, - * 목록(앞 공백 2칸 이상이면 한 단계 들여씀), 1. 번호 목록, --- 가로줄, **굵게**,
//       [글자](주소)와 그냥 쓴 https://주소 링크, <!-- 주석 --> 숨김, 빈 줄로 문단, 문단 안 줄바꿈은 <br>
// 접는 항목: foldLevel 단계 제목(FAQ는 ###)은 <details>가 되고 다음 같은(또는 더 큰) 제목까지가 그 안에 든다.
// 웹 도움말은 절 제목이 h3라 제목 단계를 하나씩 내린다(## → h3). 링크는 새 창으로.

const HEADING = /^(#{1,3})\s+(.*)$/;
const BULLET = /^(\s*)[-*]\s+(.*)$/;
const NUMBER = /^\s*\d+\.\s+(.*)$/;
const RULE = /^\s*-{3,}\s*$/;
const LINK = /\[([^\]]+)\]\((https?:\/\/[^)\s]+|mailto:[^)\s]+)\)/g;
const BARE_URL = /(?<!["(>=])(https?:\/\/[^\s<]+[^\s<.,;:!?)])/g;
const BOLD = /\*\*(.+?)\*\*/g;

function inline(s) {
  s = s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  s = s.replace(LINK, '<a href="$2" target="_blank" rel="noopener">$1</a>');
  s = s.replace(BARE_URL, '<a href="$1" target="_blank" rel="noopener">$1</a>');
  return s.replace(BOLD, '<b>$1</b>');
}

/**
 * @param {string} md
 * @param {{foldLevel?: number}} [o] 0이면 접지 않는다
 * @returns {string} HTML 조각
 */
export function markdownToHtml(md, { foldLevel = 0 } = {}) {
  md = md.replace(/\r/g, '').replace(/<!--[\s\S]*?-->/g, '');
  let out = '';
  let para = '';
  let list = null; // 열려 있는 목록 태그(ul/ol)
  let inFold = false;
  const flush = () => { if (para) { out += `<p>${para}</p>`; para = ''; } };
  const closeList = () => { if (list) { out += `</${list}>`; list = null; } };
  const openList = (want) => { if (list === want) return; closeList(); out += `<${want}>`; list = want; };

  for (const line of md.split('\n')) {
    let m;
    if (!line.trim()) {
      flush(); closeList();
    } else if (RULE.test(line)) {
      flush(); closeList(); out += '<hr>';
    } else if ((m = HEADING.exec(line))) {
      flush(); closeList();
      const level = m[1].length;
      const title = inline(m[2]);
      if (inFold && foldLevel > 0 && level <= foldLevel) { out += '</div></details>'; inFold = false; }
      if (foldLevel > 0 && level === foldLevel) {
        out += `<details><summary>${title}</summary><div class="fold">`;
        inFold = true;
      } else {
        const h = Math.min(level + 1, 4);
        out += `<h${h}>${title}</h${h}>`;
      }
    } else if ((m = BULLET.exec(line))) {
      flush(); openList('ul');
      out += (m[1].length >= 2 ? '<li class="sub">' : '<li>') + inline(m[2]) + '</li>';
    } else if ((m = NUMBER.exec(line))) {
      flush(); openList('ol');
      out += `<li>${inline(m[1])}</li>`;
    } else {
      closeList();
      if (para) para += '<br>';
      para += inline(line.trim());
    }
  }
  flush(); closeList();
  if (inFold) out += '</div></details>';
  return out;
}

/** 주석과 빈칸을 빼면 아무것도 없는지(앱 RemoteHelp: 빈 파일이면 없는 것으로) */
export function isBlankMarkdown(md) {
  return !md.replace(/<!--[\s\S]*?-->/g, '').trim();
}

/**
 * 웹 화면 언어 → 서버 도움말 폴더를 찾는 차례. 서버 폴더 zh는 간체, zh-TW는 번체(앱 RemoteHelp: zh-TW → zh → en)
 * @param {string} lang 웹 화면 언어(ko, en, ja, zh(번체), zh-CN(간체), es, pt, fr)
 */
export function helpFolders(lang) {
  const first = lang === 'zh' ? ['zh-TW', 'zh-HK'] : lang === 'zh-CN' ? ['zh'] : [lang];
  return first.includes('en') ? first : [...first, 'en'];
}
