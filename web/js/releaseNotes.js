// 공지 창(2026-12-19 JC). 두 가지:
// - 처음 온 사람: 늘 같은 환영 안내(설치해서 독립 앱처럼 쓰기, ☰ → 도움말, 성경 사용 허가)
// - 전부터 쓰던 사람: 웹 앱이 새 판으로 바뀐 뒤 처음 열 때 이번 판에서 바뀐 것(한 번)
// 지난 판의 내역은 두지 않는다(앱 whats_new 같은 '새 기능' 탭은 만들지 않기로 함). 늘 이번 배포 내용만 적는다.
// 배포할 때 사용자에게 보이는 것이 바뀌었으면 RELEASE_ID를 그날 날짜로 바꾸고 NOTES를 새로 쓴다(8개 언어).
// 한동대 후원 글은 화면 언어가 한국어일 때만(JC: 외국 사용자에게는 애매하다).
// 메뉴·설정 이름은 strings.js의 문구(S)를 끼워 넣어 화면에 보이는 이름과 꼭 같게 한다.
// 글은 우리가 쓰는 고정 글이라 innerHTML로 넣는다. 끼워 넣는 S 문구만 esc로 감싼다.

/** 이번 판 안내의 번호. 바뀌면 전부터 쓰던 사람에게 한 번 띄운다. 같은 날 두 번 배포하면 '2026-12-19b'처럼 */
export const RELEASE_ID = '2026-12-28';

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
<li>성경마다 ${b(S.fontLabel)}을 따로 정할 수 있습니다. ${b(S.pickVersions)} 창에서 성경 이름 옆 색 점을 눌러 여는 ${b(S.colorTitle)} 창의 ${b(S.fontLabel)}에서 고르세요. 그 성경 언어의 대표 글꼴(한국어는 명조·고딕·손글씨 16가지)이 먼저 나오고, 가지고 있는 글꼴 파일(.ttf, .otf)도 불러올 수 있습니다. 구글 글꼴은 인터넷에 연결되어 있을 때 받아서 보입니다.</li>
<li>메모책마다 글꼴을 정할 수 있습니다. 메모책 고치기 창의 ${b(S.fontLabel)}에서 고르면 절 아래 메모, 메모 입력판, ${b(S.myMemos)}, 검색 결과의 메모가 그 글꼴로 보입니다. 여러 절 메모는 연동할 메모책의 글꼴을 따릅니다.</li>
<li>${b(S.myMemos)}에서 메모를 누르면 바로 그 절로 가지 않고 창에 메모 전체가 뜹니다. 창의 ${b(S.cmtGoVerse)}로 그 절에 갈 수 있고, 줄 오른쪽 ✏ 단추로 그 자리에서 고칠 수 있습니다.</li>
<li>여러 절을 골라 복사하거나 보낼 때, 책 이름과 장은 첫 절에만 붙고 다음 절부터는 절 번호만 붙습니다.</li>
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
<li>You can now set a font for each Bible. In the ${b(S.pickVersions)} window, tap the color dot next to a Bible's name to open ${b(S.colorTitle)}, and choose under ${b(S.fontLabel)}. Representative fonts for that Bible's language come first (19 serif, sans-serif and handwriting fonts for English), and you can also load your own font file (.ttf, .otf). Google fonts are downloaded and shown when you are online.</li>
<li>You can also set a font for each memo book. Choose it under ${b(S.fontLabel)} in the memo book edit window, and memos under verses, the memo input panel, ${b(S.myMemos)} and memos in search results use it. Multi-verse memos follow the font of their linked memo book.</li>
<li>Tapping a memo in ${b(S.myMemos)} no longer jumps to the verse; it opens the whole memo in a window. Use ${b(S.cmtGoVerse)} there to go to the verse, or the ✏ button at the right of the row to edit the memo right there.</li>
<li>When you select several verses and copy or share them, the book name and chapter appear only on the first verse; the following verses show just their verse numbers.</li>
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
<li>聖書ごとに${b(S.fontLabel)}を設定できるようになりました。${b(S.pickVersions)}ウィンドウで聖書名の横の色の点をタップして開く${b(S.colorTitle)}ウィンドウの${b(S.fontLabel)}で選んでください。その聖書の言語の代表的なフォント（日本語は明朝・ゴシック・手書きの12種類）が先に表示され、手持ちのフォントファイル（.ttf, .otf）も読み込めます。Googleフォントはインターネットに接続しているときにダウンロードして表示されます。</li>
<li>メモ帳ごとにもフォントを設定できます。メモ帳の編集ウィンドウの${b(S.fontLabel)}で選ぶと、節の下のメモ、メモ入力パネル、${b(S.myMemos)}、検索結果のメモがそのフォントになります。複数節メモは連動するメモ帳のフォントに従います。</li>
<li>${b(S.myMemos)}でメモをタップしても、すぐその節へは移動せず、メモ全体がウィンドウで開きます。ウィンドウの${b(S.cmtGoVerse)}でその節へ行け、行の右の✏ボタンでその場で編集できます。</li>
<li>複数の節を選んでコピー・送信するとき、書名と章は最初の節にだけ付き、次の節からは節番号だけになります。</li>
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
<li>現在可以為每本聖經分別設定${b(S.fontLabel)}。在${b(S.pickVersions)}視窗中按聖經名稱旁的顏色點，開啟${b(S.colorTitle)}視窗，在${b(S.fontLabel)}中選擇。會先列出該聖經語言的代表字型（中文有明體、黑體、手寫共 6 種），也可以載入自己的字型檔（.ttf, .otf）。Google 字型會在連上網路時下載並顯示。</li>
<li>也可以為每本備忘冊設定字型。在編輯備忘冊視窗的${b(S.fontLabel)}中選擇後，經節下的備忘、備忘輸入面板、${b(S.myMemos)}及搜尋結果的備忘都會使用該字型。多節備忘依照所連動備忘冊的字型。</li>
<li>在${b(S.myMemos)}中按備忘時，不再直接前往該經節，而是在視窗中顯示整則備忘。在視窗中按${b(S.cmtGoVerse)}可前往該節，按該列右側的 ✏ 按鈕可就地修改。</li>
<li>選取多節複製或分享時，書名與章只附在第一節，之後的節只附節號。</li>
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
<p>网页应用程式已更新为新版本。</p>
<ul>
<li>现在可以为每本圣经分别设定${b(S.fontLabel)}。在${b(S.pickVersions)}视窗中按圣经名称旁的颜色点，开启${b(S.colorTitle)}视窗，在${b(S.fontLabel)}中选择。会先列出该圣经语言的代表字型（中文有明体、黑体、手写共 6 种），也可以载入自己的字型档（.ttf, .otf）。Google 字型会在连上网路时下载并显示。</li>
<li>也可以为每本备忘册设定字型。在编辑备忘册视窗的${b(S.fontLabel)}中选择后，经节下的备忘、备忘输入面板、${b(S.myMemos)}及搜寻结果的备忘都会使用该字型。多节备忘依照所连动备忘册的字型。</li>
<li>在${b(S.myMemos)}中按备忘时，不再直接前往该经节，而是在视窗中显示整则备忘。在视窗中按${b(S.cmtGoVerse)}可前往该节，按该列右侧的 ✏ 按钮可就地修改。</li>
<li>选取多节复制或分享时，书名与章只附在第一节，之后的节只附节号。</li>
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
<li>Ahora puede elegir una fuente para cada Biblia. En la ventana ${b(S.pickVersions)}, toque el punto de color junto al nombre de la Biblia para abrir ${b(S.colorTitle)} y elija en ${b(S.fontLabel)}. Primero aparecen las fuentes principales del idioma de esa Biblia (19 con serifa, sin serifa y manuscritas para el español), y también puede cargar su propio archivo de fuente (.ttf, .otf). Las fuentes de Google se descargan y se muestran cuando hay conexión a Internet.</li>
<li>También puede elegir una fuente para cada cuaderno de notas. Elíjala en ${b(S.fontLabel)} en la ventana de edición del cuaderno, y las notas bajo los versículos, el panel de notas, ${b(S.myMemos)} y las notas en los resultados de búsqueda la usan. Las notas de varios versículos siguen la fuente del cuaderno vinculado.</li>
<li>Al tocar una nota en ${b(S.myMemos)}, ya no va directamente al versículo: la nota completa se abre en una ventana. Use ${b(S.cmtGoVerse)} allí para ir al versículo, o el botón ✏ a la derecha de la fila para editarla ahí mismo.</li>
<li>Al seleccionar varios versículos y copiarlos o compartirlos, el nombre del libro y el capítulo aparecen solo en el primer versículo; los siguientes muestran solo el número de versículo.</li>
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
<li>Agora você pode escolher uma fonte para cada Bíblia. Na janela ${b(S.pickVersions)}, toque no ponto colorido ao lado do nome da Bíblia para abrir ${b(S.colorTitle)} e escolha em ${b(S.fontLabel)}. Primeiro aparecem as fontes principais do idioma dessa Bíblia (19 serifadas, sem serifa e manuscritas para o português), e você também pode carregar seu próprio arquivo de fonte (.ttf, .otf). As fontes do Google são baixadas e exibidas quando há conexão com a internet.</li>
<li>Também pode escolher uma fonte para cada caderno de notas. Escolha em ${b(S.fontLabel)} na janela de edição do caderno, e as notas abaixo dos versículos, o painel de notas, ${b(S.myMemos)} e as notas nos resultados da pesquisa passam a usá-la. As notas de vários versículos seguem a fonte do caderno vinculado.</li>
<li>Ao tocar numa nota em ${b(S.myMemos)}, você não vai mais direto para o versículo: a nota inteira abre numa janela. Use ${b(S.cmtGoVerse)} ali para ir ao versículo, ou o botão ✏ à direita da linha para editá-la ali mesmo.</li>
<li>Ao selecionar vários versículos e copiá-los ou compartilhá-los, o nome do livro e o capítulo aparecem só no primeiro versículo; os seguintes mostram apenas o número do versículo.</li>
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
<li>Vous pouvez maintenant choisir une police pour chaque Bible. Dans la fenêtre ${b(S.pickVersions)}, touchez le point de couleur à côté du nom de la Bible pour ouvrir ${b(S.colorTitle)}, puis choisissez dans ${b(S.fontLabel)}. Les polices représentatives de la langue de cette Bible apparaissent en premier (19 avec et sans empattement et manuscrites pour le français), et vous pouvez aussi charger votre propre fichier de police (.ttf, .otf). Les polices Google sont téléchargées et affichées quand vous êtes connecté à Internet.</li>
<li>Vous pouvez aussi choisir une police pour chaque carnet de notes. Choisissez-la dans ${b(S.fontLabel)} de la fenêtre de modification du carnet : les notes sous les versets, le panneau de saisie, ${b(S.myMemos)} et les notes des résultats de recherche l’utilisent. Les notes sur plusieurs versets suivent la police du carnet lié.</li>
<li>En touchant une note dans ${b(S.myMemos)}, vous n’allez plus directement au verset : la note entière s’ouvre dans une fenêtre. Utilisez ${b(S.cmtGoVerse)} pour aller au verset, ou le bouton ✏ à droite de la ligne pour la modifier sur place.</li>
<li>Quand vous sélectionnez plusieurs versets pour les copier ou les partager, le nom du livre et le chapitre n’apparaissent qu’au premier verset ; les suivants n’ont que leur numéro.</li>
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
