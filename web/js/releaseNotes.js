// 공지 창(2026-12-19 JC). 두 가지:
// - 처음 온 사람: 늘 같은 환영 안내(설치해서 독립 앱처럼 쓰기, ☰ → 도움말, 성경 사용 허가)
// - 전부터 쓰던 사람: 웹 앱이 새 판으로 바뀐 뒤 처음 열 때 이번 판에서 바뀐 것(한 번)
// 지난 판의 내역은 두지 않는다(앱 whats_new 같은 '새 기능' 탭은 만들지 않기로 함). 늘 이번 배포 내용만 적는다.
// 배포할 때 사용자에게 보이는 것이 바뀌었으면 RELEASE_ID를 그날 날짜로 바꾸고 NOTES를 새로 쓴다(8개 언어).
// 한동대 후원 글은 화면 언어가 한국어일 때만(JC: 외국 사용자에게는 애매하다).
// 메뉴·설정 이름은 strings.js의 문구(S)를 끼워 넣어 화면에 보이는 이름과 꼭 같게 한다.
// 글은 우리가 쓰는 고정 글이라 innerHTML로 넣는다. 끼워 넣는 S 문구만 esc로 감싼다.

/** 이번 판 안내의 번호. 바뀌면 전부터 쓰던 사람에게 한 번 띄운다. 같은 날 두 번 배포하면 '2026-12-19b'처럼 */
export const RELEASE_ID = '2026-12-22';

const esc = (t) => String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const b = (t) => `<b>${esc(t)}</b>`;
const HANDONG = 'https://sarang.handong.edu';

/**
 * 언어마다: welcome(S, installed) 처음 온 사람 안내, notes(S) 이번 판에서 바뀐 것, permission 성경 사용 허가.
 * installed: 설치한 앱으로 열었나(그러면 설치 권유를 뺀다)
 */
const TEXT = {
  ko: {
    welcome: (S, installed) => `
<p>Lifove Bible 웹 앱에 오신 것을 환영합니다.</p>
${installed ? '' : `<p>이 웹 앱은 휴대폰·태블릿·PC에 ${b('설치')}해서 쓸 수 있습니다. 설치하면 브라우저 주소창 없이 독립된 앱처럼 열리고, 받아 둔 성경은 인터넷 없이도 읽을 수 있습니다. 아이폰·아이패드는 브라우저와 설치한 앱의 저장 공간이 따로이니 먼저 설치한 뒤 쓰기 시작하세요. 설치 방법은 ☰ → ${b(S.help)} → ${b('설치')}에 있습니다.</p>`}
<p>자세한 사용법은 화면의 ☰ 메뉴 버튼을 누르고 ${b(S.help)}을 보세요.</p>`,
    notes: (S) => `
<p>웹 앱이 새 버전으로 바뀌었습니다.</p>
<ul>
<li>${b(S.scrollHandle)}: 주석·원문분해 상자가 화면에 있으면 작은 원이 나오고, 원을 끌면 상자 안이 아니라 화면 전체가 스크롤됩니다. 꾹 눌러 자리를 옮기고, 아래 휴지통에 놓으면 꺼집니다. ${b(S.quickMenu)}와 설정에서 켜고 끌 수 있습니다.</li>
<li>${b(S.wordsLtr)}: 켜면 히브리어처럼 오른쪽부터 쓰는 원문분해 단어도 첫 단어를 왼쪽에 두고 오른쪽으로 이어 놓습니다. 처음 값은 기기(브라우저) 언어에 따라 정해집니다.</li>
<li>데이터 받기 창의 주석·원문분해 항목 오른쪽 끝 ⓘ를 누르면 그 자료의 짧은 설명이 나옵니다.</li>
</ul>`,
    permission: `
<h3>성서공회 새번역과 개역개정 성경 사용 허가를 받았습니다.</h3>
<p>대한성서공회에 저작권료를 지불하고 개역개정, 새번역 성경의 사용 허가를 받았습니다. Lifove Bible 안드로이드 앱과 웹앱을 통해 무료로 내려받아 사용하실 수 있습니다.</p>`,
  },
  en: {
    welcome: (S, installed) => `
<p>Welcome to the Lifove Bible web app.</p>
${installed ? '' : `<p>You can ${b('install')} this web app on your phone, tablet or PC. Once installed, it opens like a standalone app without the browser's address bar, and the Bibles you have downloaded can be read without the Internet. On iPhone and iPad, the browser and the installed app keep separate storage, so please install it first and then start using it. How to install is under ☰ → ${b(S.help)} → ${b('Install')}.</p>`}
<p>For details on how to use it, tap the ☰ menu button and open ${b(S.help)}.</p>`,
    notes: (S) => `
<p>The web app has been updated to a new version.</p>
<ul>
<li>${b(S.scrollHandle)}: when commentary or interlinear boxes are on screen, a small circle appears. Drag it to scroll the whole screen instead of the box. Long-press to move it, or drop it on the trash at the bottom to turn it off. You can turn it on and off in the ${b(S.quickMenu)} and in Settings.</li>
<li>${b(S.wordsLtr)}: when on, right-to-left interlinear words such as Hebrew are laid out with the first word on the left. The default follows your device (browser) language.</li>
<li>In the data download window, tap the ⓘ at the right end of a commentary or interlinear item to see a short description of it.</li>
</ul>`,
    permission: `
<h3>Permission from the Korean Bible Society</h3>
<p>We paid copyright fees to the Korean Bible Society and received permission to use the New Korean Revised Version (개역개정) and the New Korean Standard Version (새번역). You can download and use them for free in the Lifove Bible Android app and web app.</p>`,
  },
  ja: {
    welcome: (S, installed) => `
<p>Lifove Bible ウェブアプリへようこそ。</p>
${installed ? '' : `<p>このウェブアプリはスマートフォン・タブレット・PCに${b('インストール')}して使えます。インストールすると、ブラウザのアドレスバーなしで独立したアプリのように開き、ダウンロードした聖書はインターネットなしでも読めます。iPhone・iPadではブラウザとインストールしたアプリの保存領域が別なので、先にインストールしてから使い始めてください。インストールの方法は ☰ → ${b(S.help)} → ${b('インストール')} にあります。</p>`}
<p>詳しい使い方は、画面の ☰ メニューボタンを押して${b(S.help)}をご覧ください。</p>`,
    notes: (S) => `
<p>ウェブアプリが新しいバージョンになりました。</p>
<ul>
<li>${b(S.scrollHandle)}：注解・原語分解の枠が画面にあると小さな円が表示され、円をドラッグすると枠の中ではなく画面全体がスクロールします。長押しで移動でき、下のごみ箱に置くとオフになります。${b(S.quickMenu)}と設定でオン・オフできます。</li>
<li>${b(S.wordsLtr)}：オンにすると、ヘブライ語のように右から書く原語分解の単語も最初の単語を左に置き、右へ並べます。初期値は端末(ブラウザ)の言語に合わせて決まります。</li>
<li>データのダウンロード画面で、注解・原語分解の項目の右端の ⓘ を押すと、その資料の短い説明が表示されます。</li>
</ul>`,
    permission: `
<h3>韓国聖書公会の使用許可</h3>
<p>韓国聖書公会に著作権料を支払い、改訳改正版(개역개정)と新翻訳(새번역)の使用許可を受けました。Lifove Bible のAndroidアプリとウェブアプリで無料でダウンロードしてお使いいただけます。</p>`,
  },
  zh: {
    welcome: (S, installed) => `
<p>歡迎使用 Lifove Bible 網頁應用程式。</p>
${installed ? '' : `<p>這個網頁應用程式可以${b('安裝')}在手機、平板或電腦上使用。安裝後，它會像獨立的應用程式一樣開啟，沒有瀏覽器的網址列，已下載的聖經沒有網路也能閱讀。在 iPhone、iPad 上，瀏覽器與安裝後的應用程式各有自己的儲存空間，請先安裝後再開始使用。安裝方法請見 ☰ → ${b(S.help)} → ${b('安裝')}。</p>`}
<p>詳細的使用方法，請按畫面上的 ☰ 選單按鈕並查看${b(S.help)}。</p>`,
    notes: (S) => `
<p>網頁應用程式已更新為新版本。</p>
<ul>
<li>${b(S.scrollHandle)}：畫面上有註釋或原文分解框時會出現一個小圓圈，拖動它可捲動整個畫面，而不是框內。長按可移動位置，放到下方的垃圾桶即可關閉。可在${b(S.quickMenu)}和設定中開啟或關閉。</li>
<li>${b(S.wordsLtr)}：開啟後，希伯來文等由右至左書寫的原文分解單字，也會把第一個單字放在左邊，向右排列。預設值依裝置（瀏覽器）語言而定。</li>
<li>在資料下載視窗中，點按註釋或原文分解項目右端的 ⓘ，即可看到該資料的簡短說明。</li>
</ul>`,
    permission: `
<h3>韓國聖經公會的使用許可</h3>
<p>我們已向韓國聖經公會支付著作權費，取得改譯改正版（개역개정）與新譯本（새번역）的使用許可。您可以在 Lifove Bible 的 Android 應用程式與網頁應用程式中免費下載使用。</p>`,
  },
  'zh-CN': {
    welcome: (S, installed) => `
<p>欢迎使用 Lifove Bible 网页应用程序。</p>
${installed ? '' : `<p>这个网页应用程序可以${b('安装')}在手机、平板或电脑上使用。安装后，它会像独立的应用程序一样打开，没有浏览器的网址列，已下载的圣经没有网络也能阅读。在 iPhone、iPad 上，浏览器与安装后的应用程序各有自己的储存空间，请先安装后再开始使用。安装方法请见 ☰ → ${b(S.help)} → ${b('安装')}。</p>`}
<p>详细的使用方法，请按画面上的 ☰ 选单按钮并查看${b(S.help)}。</p>`,
    notes: (S) => `
<p>网页应用程序已更新为新版本。</p>
<ul>
<li>${b(S.scrollHandle)}：画面上有注释或原文分解框时会出现一个小圆圈，拖动它可滚动整个画面，而不是框内。长按可移动位置，放到下方的垃圾桶即可关闭。可在${b(S.quickMenu)}和设定中开启或关闭。</li>
<li>${b(S.wordsLtr)}：开启后，希伯来文等由右至左书写的原文分解单词，也会把第一个单词放在左边，向右排列。预设值依装置（浏览器）语言而定。</li>
<li>在资料下载视窗中，点按注释或原文分解项目右端的 ⓘ，即可看到该资料的简短说明。</li>
</ul>`,
    permission: `
<h3>韩国圣经公会的使用许可</h3>
<p>我们已向韩国圣经公会支付著作权费，取得改译改正版（개역개정）与新译本（새번역）的使用许可。您可以在 Lifove Bible 的 Android 应用程序与网页应用程序中免费下载使用。</p>`,
  },
  es: {
    welcome: (S, installed) => `
<p>Bienvenido a la aplicación web de Lifove Bible.</p>
${installed ? '' : `<p>Puede ${b('instalar')} esta aplicación web en su teléfono, tableta o PC. Una vez instalada, se abre como una aplicación independiente, sin la barra de direcciones del navegador, y las Biblias descargadas se pueden leer sin Internet. En iPhone y iPad, el navegador y la aplicación instalada guardan los datos por separado, así que instálela primero y luego empiece a usarla. Cómo instalarla está en ☰ → ${b(S.help)} → ${b('Instalar')}.</p>`}
<p>Para ver cómo usarla en detalle, pulse el botón de menú ☰ y abra ${b(S.help)}.</p>`,
    notes: (S) => `
<p>La aplicación web se ha actualizado a una nueva versión.</p>
<ul>
<li>${b(S.scrollHandle)}: cuando hay cuadros de comentario o interlineales en la pantalla, aparece un pequeño círculo; arrástrelo para desplazar toda la pantalla en lugar del cuadro. Manténgalo pulsado para moverlo, o suéltelo en la papelera de abajo para desactivarlo. Se activa y desactiva en el ${b(S.quickMenu)} y en Ajustes.</li>
<li>${b(S.wordsLtr)}: si está activada, las palabras interlineales que se escriben de derecha a izquierda, como el hebreo, se colocan con la primera palabra a la izquierda. El valor inicial sigue el idioma del dispositivo (navegador).</li>
<li>En la ventana de descarga de datos, toque la ⓘ al final de un elemento de comentario o interlineal para ver una breve descripción.</li>
</ul>`,
    permission: `
<h3>Permiso de la Sociedad Bíblica de Corea</h3>
<p>Pagamos derechos de autor a la Sociedad Bíblica de Corea y recibimos permiso para usar la Nueva Versión Revisada Coreana (개역개정) y la Nueva Versión Estándar Coreana (새번역). Puede descargarlas y usarlas gratis en la aplicación Android y la aplicación web de Lifove Bible.</p>`,
  },
  pt: {
    welcome: (S, installed) => `
<p>Bem-vindo ao aplicativo web do Lifove Bible.</p>
${installed ? '' : `<p>Você pode ${b('instalar')} este aplicativo web no celular, tablet ou PC. Depois de instalado, ele abre como um aplicativo independente, sem a barra de endereço do navegador, e as Bíblias baixadas podem ser lidas sem Internet. No iPhone e no iPad, o navegador e o aplicativo instalado guardam os dados separadamente; por isso, instale primeiro e depois comece a usar. Como instalar está em ☰ → ${b(S.help)} → ${b('Instalar')}.</p>`}
<p>Para saber como usar em detalhes, toque no botão de menu ☰ e abra ${b(S.help)}.</p>`,
    notes: (S) => `
<p>O aplicativo web foi atualizado para uma nova versão.</p>
<ul>
<li>${b(S.scrollHandle)}: quando há caixas de comentário ou interlineares na tela, aparece um pequeno círculo; arraste-o para rolar a tela inteira em vez da caixa. Toque e segure para movê-lo ou solte-o na lixeira embaixo para desativá-lo. Ela pode ser ligada e desligada no ${b(S.quickMenu)} e nas Configurações.</li>
<li>${b(S.wordsLtr)}: quando ativada, as palavras interlineares escritas da direita para a esquerda, como o hebraico, são dispostas com a primeira palavra à esquerda. O padrão segue o idioma do dispositivo (navegador).</li>
<li>Na janela de download de dados, toque no ⓘ no fim de um item de comentário ou interlinear para ver uma breve descrição dele.</li>
</ul>`,
    permission: `
<h3>Permissão da Sociedade Bíblica da Coreia</h3>
<p>Pagamos direitos autorais à Sociedade Bíblica da Coreia e recebemos permissão para usar a Nova Versão Revisada Coreana (개역개정) e a Nova Versão Padrão Coreana (새번역). Você pode baixá-las e usá-las gratuitamente no aplicativo Android e no aplicativo web do Lifove Bible.</p>`,
  },
  fr: {
    welcome: (S, installed) => `
<p>Bienvenue dans l’application web Lifove Bible.</p>
${installed ? '' : `<p>Vous pouvez ${b('installer')} cette application web sur votre téléphone, votre tablette ou votre PC. Une fois installée, elle s’ouvre comme une application indépendante, sans la barre d’adresse du navigateur, et les Bibles téléchargées se lisent sans Internet. Sur iPhone et iPad, le navigateur et l’application installée gardent leurs données séparément : installez-la d’abord, puis commencez à l’utiliser. La façon de l’installer se trouve dans ☰ → ${b(S.help)} → ${b('Installer')}.</p>`}
<p>Pour savoir en détail comment l’utiliser, appuyez sur le bouton de menu ☰ et ouvrez ${b(S.help)}.</p>`,
    notes: (S) => `
<p>L’application web a été mise à jour vers une nouvelle version.</p>
<ul>
<li>${b(S.scrollHandle)} : quand des cadres de commentaire ou d’interlinéaire sont à l’écran, un petit cercle apparaît ; faites-le glisser pour faire défiler tout l’écran au lieu du cadre. Appuyez longuement pour le déplacer, ou déposez-le sur la corbeille en bas pour le désactiver. Elle s’active et se désactive dans le ${b(S.quickMenu)} et les Réglages.</li>
<li>${b(S.wordsLtr)} : activée, elle place les mots interlinéaires écrits de droite à gauche, comme l’hébreu, avec le premier mot à gauche. La valeur par défaut suit la langue de l’appareil (navigateur).</li>
<li>Dans la fenêtre de téléchargement des données, touchez le ⓘ au bout d’un élément de commentaire ou d’interlinéaire pour en voir une courte description.</li>
</ul>`,
    permission: `
<h3>Autorisation de la Société biblique de Corée</h3>
<p>Nous avons payé des droits d’auteur à la Société biblique de Corée et obtenu l’autorisation d’utiliser la Nouvelle version révisée coréenne (개역개정) et la Nouvelle version standard coréenne (새번역). Vous pouvez les télécharger et les utiliser gratuitement dans l’application Android et l’application web Lifove Bible.</p>`,
  },
};

/** 한동대 후원 글: 화면 언어가 한국어일 때만(서버 공지 ko.md와 같은 글) */
const DONATION_KO = `
<p>저작권료를 지불하였지만, Lifove Bible은 사용자의 후원을 받지 않습니다. 혹시 후원하고 싶은 마음이 드신다면, "하나님의 방법으로 하나님의 인재를 양성하는 하나님의 대학"인 한동대학교를 후원해 주십시오. <a href="${HANDONG}" target="_blank" rel="noopener">한동대학교 후원 홈페이지</a></p>`;

/** 화면 언어의 글. 없으면 언어 부분(pt-BR → pt), 그래도 없으면 영어 */
const textOf = (lang) => TEXT[lang] ?? TEXT[(lang || '').split('-')[0]] ?? TEXT.en;
const isKorean = (lang) => (lang || '').split('-')[0] === 'ko';

/** 아래에 늘 붙는 글: 가는 줄, 성경 사용 허가, (한국어면) 한동대 후원 */
const footer = (lang) => '<hr>' + textOf(lang).permission + (isKorean(lang) ? DONATION_KO : '');

/** 처음 온 사람의 환영 안내. installed: 설치한 앱으로 열었으면 설치 권유를 뺀다 */
export function welcomeHtml(lang, S, installed) {
  return textOf(lang).welcome(S, installed) + footer(lang);
}

/** 이번 판에서 바뀐 것. 사용 허가·후원 글은 붙이지 않는다(JC 2026-12-19b: 업데이트 때마다 같은 글이 반복된다).
 *  처음 온 사람의 환영 안내와 도움말 공지 탭에는 그대로 있다 */
export function notesHtml(lang, S) {
  return textOf(lang).notes(S);
}

/**
 * 도움말 공지 탭(JC 2026-12-19): 이번 판 안내 다음에 환영 안내, 그 아래 사용 허가(·후원). 새 사용자(이번 판에서 처음 온 사람)는
 * 업데이트 내용 없이 환영 안내만. 업데이트를 먼저 두는 것은 전부터 쓰던 사람이 새로 바뀐 것을 먼저 보게
 */
export function noticeTabHtml(lang, S, isNew, installed) {
  const t = textOf(lang);
  return (isNew ? '' : t.notes(S) + '<hr>') + t.welcome(S, installed) + footer(lang);
}

/** 이번 판에서 처음 온 사람인가: 환영 안내를 본 판의 번호(welcomeId)가 지금 판이면 */
export const isNewUser = (welcomeId, id = RELEASE_ID) => welcomeId === id;

/**
 * 띄울 창과 저장할 값. seen: 지난번에 본 안내 번호(없으면 null), hadData: 이번에 열기 전부터 이 브라우저에 쓰던 흔적이 있었나.
 * 처음 온 사람(흔적도 번호도 없음)에게는 환영 안내. 안내가 생기기 전부터 쓰던 사람은 번호가 없어도 이번 판 안내
 * @returns {{show: 'welcome'|'notes'|null, save: string|null}} save: 저장할 번호(바꿀 것이 없으면 null)
 */
export function releaseNoteState(seen, hadData, id = RELEASE_ID) {
  if (seen === id) return { show: null, save: null };
  if (!seen && !hadData) return { show: 'welcome', save: id };
  return { show: 'notes', save: id };
}
