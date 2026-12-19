// 공지 창(2026-12-19 JC). 두 가지:
// - 처음 온 사람: 늘 같은 환영 안내(설치해서 독립 앱처럼 쓰기, ☰ → 도움말, 성경 사용 허가)
// - 전부터 쓰던 사람: 웹 앱이 새 판으로 바뀐 뒤 처음 열 때 이번 판에서 바뀐 것(한 번)
// 지난 판의 내역은 두지 않는다(앱 whats_new 같은 '새 기능' 탭은 만들지 않기로 함). 늘 이번 배포 내용만 적는다.
// 배포할 때 사용자에게 보이는 것이 바뀌었으면 RELEASE_ID를 그날 날짜로 바꾸고 NOTES를 새로 쓴다(8개 언어).
// 한동대 후원 글은 화면 언어가 한국어일 때만(JC: 외국 사용자에게는 애매하다).
// 메뉴·설정 이름은 strings.js의 문구(S)를 끼워 넣어 화면에 보이는 이름과 꼭 같게 한다.
// 글은 우리가 쓰는 고정 글이라 innerHTML로 넣는다. 끼워 넣는 S 문구만 esc로 감싼다.

/** 이번 판 안내의 번호. 바뀌면 전부터 쓰던 사람에게 한 번 띄운다. 같은 날 두 번 배포하면 '2026-12-19b'처럼 */
export const RELEASE_ID = '2026-12-19c';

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
<li>${b(S.quickMenu)}가 생겼습니다. 책·장·절 바의 🔍 단추 자리에 둘 기능을 ${b(S.settingsMenu + ' > ' + S.prefMenu + ' > ' + S.quickMenu)}에서 고를 수 있습니다. ${[S.search, S.textSize, S.quickMemo, S.quickTheme, S.addBookmark, S.settingsMenu].join(', ')} 가운데 하나를 고르거나, ${b('모두 펼치기')}를 고르면 단추를 누를 때 이 기능들이 한 줄로 펼쳐집니다. ${b(S.textSize)}를 누르면 세로 밀대가 나와 글자 크기를 바로 바꿀 수 있습니다.</li>
<li>${b(S.settingsMenu + ' > ' + S.prefMenu)}에 ${b(S.menuReverse)}가 생겼습니다. 켜면 ☰ 메뉴가 거꾸로 나와 맨 앞 항목이 ☰ 단추 바로 위에 옵니다.</li>
<li>${b(S.download)}의 원문분해 탭에서 히브리어 구약 원문이 맨 위에 나옵니다.</li>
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
<p>The web app has been updated.</p>
<ul>
<li>There is a new ${b(S.quickMenu)}. In ${b(S.settingsMenu + ' > ' + S.prefMenu + ' > ' + S.quickMenu)} you can choose what goes in the place of the 🔍 button on the book/chapter bar: ${[S.search, S.textSize, S.quickMemo, S.quickTheme, S.addBookmark, S.settingsMenu].join(', ')}. Or choose ${b('All')}, and tapping the button spreads all of them out in a row. With ${b(S.textSize)}, tapping the button shows a vertical slider for changing the text size right away.</li>
<li>${b(S.settingsMenu + ' > ' + S.prefMenu)} now has ${b(S.menuReverse)}. When it is on, the ☰ menu opens upside down so that its first item sits right above the ☰ button.</li>
<li>In the Interlinear tab of ${b(S.download)}, the Hebrew Old Testament original now comes first.</li>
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
<li>${b(S.quickMenu)}ができました。書・章バーの🔍ボタンの場所に置く機能を${b(S.settingsMenu + ' > ' + S.prefMenu + ' > ' + S.quickMenu)}で選べます。${[S.search, S.textSize, S.quickMemo, S.quickTheme, S.addBookmark, S.settingsMenu].join('、')}から一つを選ぶか、${b('すべて')}を選ぶと、ボタンを押したときにこれらの機能が一列に並びます。${b(S.textSize)}を押すと縦のスライダーが出て、文字の大きさをすぐに変えられます。</li>
<li>${b(S.settingsMenu + ' > ' + S.prefMenu)}に${b(S.menuReverse)}ができました。オンにすると☰メニューが逆さまに出て、先頭の項目が☰ボタンのすぐ上に来ます。</li>
<li>${b(S.download)}の原文分解タブで、ヘブライ語旧約の原文が一番上に出ます。</li>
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
<li>新增了${b(S.quickMenu)}。可在${b(S.settingsMenu + ' > ' + S.prefMenu + ' > ' + S.quickMenu)}選擇要放在書卷/章列🔍按鈕位置的功能。可從${[S.search, S.textSize, S.quickMemo, S.quickTheme, S.addBookmark, S.settingsMenu].join('、')}中選一個，或選${b('全部')}，按下按鈕時這些功能會排成一列展開。選${b(S.textSize)}時，按下按鈕會出現直立滑桿，可立即調整文字大小。</li>
<li>${b(S.settingsMenu + ' > ' + S.prefMenu)}新增了${b(S.menuReverse)}。開啟後，☰ 選單會倒過來顯示，第一個項目就在 ☰ 按鈕正上方。</li>
<li>${b(S.download)}的原文分解分頁中，希伯來文舊約原文會排在最上面。</li>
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
<li>新增了${b(S.quickMenu)}。可在${b(S.settingsMenu + ' > ' + S.prefMenu + ' > ' + S.quickMenu)}选择要放在书卷/章列🔍按钮位置的功能。可从${[S.search, S.textSize, S.quickMemo, S.quickTheme, S.addBookmark, S.settingsMenu].join('、')}中选一个，或选${b('全部')}，按下按钮时这些功能会排成一列展开。选${b(S.textSize)}时，按下按钮会出现直立滑杆，可立即调整文字大小。</li>
<li>${b(S.settingsMenu + ' > ' + S.prefMenu)}新增了${b(S.menuReverse)}。开启后，☰ 菜单会倒过来显示，第一个项目就在 ☰ 按钮正上方。</li>
<li>${b(S.download)}的原文分解分页中，希伯来文旧约原文会排在最上面。</li>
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
<p>La aplicación web se ha actualizado.</p>
<ul>
<li>Hay un nuevo ${b(S.quickMenu)}. En ${b(S.settingsMenu + ' > ' + S.prefMenu + ' > ' + S.quickMenu)} puede elegir qué va en el lugar del botón 🔍 de la barra de libro/capítulo: ${[S.search, S.textSize, S.quickMemo, S.quickTheme, S.addBookmark, S.settingsMenu].join(', ')}. O elija ${b('Todo')} y, al tocar el botón, todas esas opciones se despliegan en una fila. Con ${b(S.textSize)}, el botón muestra un deslizador vertical para cambiar el tamaño del texto al instante.</li>
<li>${b(S.settingsMenu + ' > ' + S.prefMenu)} tiene ahora ${b(S.menuReverse)}. Si lo activa, el menú ☰ se abre al revés y su primera opción queda justo encima del botón ☰.</li>
<li>En la pestaña interlineal de ${b(S.download)}, el original hebreo del Antiguo Testamento aparece primero.</li>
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
<p>O aplicativo web foi atualizado.</p>
<ul>
<li>Há um novo ${b(S.quickMenu)}. Em ${b(S.settingsMenu + ' > ' + S.prefMenu + ' > ' + S.quickMenu)} você pode escolher o que fica no lugar do botão 🔍 da barra de livro/capítulo: ${[S.search, S.textSize, S.quickMemo, S.quickTheme, S.addBookmark, S.settingsMenu].join(', ')}. Ou escolha ${b('Tudo')} e, ao tocar no botão, todas essas opções se abrem em uma linha. Com ${b(S.textSize)}, o botão mostra um controle deslizante vertical para mudar o tamanho do texto na hora.</li>
<li>${b(S.settingsMenu + ' > ' + S.prefMenu)} agora tem ${b(S.menuReverse)}. Ativado, o menu ☰ abre de cabeça para baixo e o primeiro item fica logo acima do botão ☰.</li>
<li>Na aba interlinear de ${b(S.download)}, o original hebraico do Antigo Testamento aparece primeiro.</li>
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
<p>L’application web a été mise à jour.</p>
<ul>
<li>Il y a un nouveau ${b(S.quickMenu)}. Dans ${b(S.settingsMenu + ' > ' + S.prefMenu + ' > ' + S.quickMenu)}, vous pouvez choisir ce qui remplace le bouton 🔍 de la barre livre/chapitre : ${[S.search, S.textSize, S.quickMemo, S.quickTheme, S.addBookmark, S.settingsMenu].join(', ')}. Ou choisissez ${b('Tout')}, et en touchant le bouton, toutes ces fonctions s’affichent sur une ligne. Avec ${b(S.textSize)}, le bouton affiche un curseur vertical pour changer tout de suite la taille du texte.</li>
<li>${b(S.settingsMenu + ' > ' + S.prefMenu)} propose maintenant ${b(S.menuReverse)}. Activé, le menu ☰ s’ouvre à l’envers et son premier élément se trouve juste au-dessus du bouton ☰.</li>
<li>Dans l’onglet interlinéaire de ${b(S.download)}, l’original hébreu de l’Ancien Testament apparaît en premier.</li>
</ul>`,
    permission: `
<h3>Autorisation de la Société biblique de Corée</h3>
<p>Nous avons payé des droits d’auteur à la Société biblique de Corée et obtenu l’autorisation d’utiliser la Nouvelle version révisée coréenne (개역개정) et la Nouvelle version standard coréenne (새번역). Vous pouvez les télécharger et les utiliser gratuitement dans l’application Android et l’application web Lifove Bible.</p>`,
  },
};

/** 한동대 후원 글: 화면 언어가 한국어일 때만(서버 공지 ko.md와 같은 글) */
const DONATION_KO = `
<p>저작권료는 사비로 지불하였지만, Lifove Bible은 사용자의 후원을 받지 않습니다. 혹시 후원하고 싶은 마음이 드신다면, "하나님의 방법으로 하나님의 인재를 양성하는 하나님의 대학"인 한동대학교를 후원해 주십시오. <a href="${HANDONG}" target="_blank" rel="noopener">한동대학교 후원 홈페이지</a></p>`;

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
