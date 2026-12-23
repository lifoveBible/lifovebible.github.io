// 공지 창(2026-12-19 JC). 두 가지:
// - 처음 온 사람: 늘 같은 환영 안내(설치해서 독립 앱처럼 쓰기, ☰ → 도움말, 성경 사용 허가)
// - 전부터 쓰던 사람: 웹 앱이 새 판으로 바뀐 뒤 처음 열 때 이번 판에서 바뀐 것(한 번)
// 지난 판의 내역은 두지 않는다(앱 whats_new 같은 '새 기능' 탭은 만들지 않기로 함). 늘 이번 배포 내용만 적는다.
// 배포할 때 사용자에게 보이는 것이 바뀌었으면 RELEASE_ID를 그날 날짜로 바꾸고 NOTES를 새로 쓴다(8개 언어).
// 한동대 후원 글은 화면 언어가 한국어일 때만(JC: 외국 사용자에게는 애매하다).
// 메뉴·설정 이름은 strings.js의 문구(S)를 끼워 넣어 화면에 보이는 이름과 꼭 같게 한다.
// 글은 우리가 쓰는 고정 글이라 innerHTML로 넣는다. 끼워 넣는 S 문구만 esc로 감싼다.

/** 이번 판 안내의 번호. 바뀌면 전부터 쓰던 사람에게 한 번 띄운다. 같은 날 두 번 배포하면 '2026-12-19b'처럼 */
export const RELEASE_ID = '2026-12-23';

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
<li>${b(S.rubySize)}: 和合本简体拼音, 口語訳(ふりがな), 개역한글국한문을 받아 두면 글자 위에 병음, 후리가나, 한자 독음이 나옵니다. 함께 읽을 성경과 여러 단 보기에서도 나옵니다. 크기는 ${b(S.settingsMenu)} &gt; ${b(S.prefThemeText)} &gt; ${b(S.rubySize)}에서 고르고(끔, 50~80%), ${b(S.quickMenu)}에 단추를 두면 바로 바꿀 수 있습니다.</li>
<li>${b(S.search)}: 검색 창에 ${b(S.searchKinds[0])}·${b(S.searchKinds[1])}·${b(S.searchKinds[2])} 체크를 두었습니다. 메모와 주석을 켜면 검색어가 든 메모와 주석이 성경 결과 사이에 장·절 차례로 들어갑니다. 주석은 고른 주석 하나에서 지금 보는 책만 찾습니다. 성경을 끄면 메모와 주석만 찾습니다.</li>
<li>데이터 받기 창에서 내 화면 언어와 브라우저에 설정한 다른 언어, 그리고 영어 성경이 먼저 나옵니다. 성경 탭의 병음·후리가나 성경에도 ⓘ 설명이 생겼습니다.</li>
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
<li>${b(S.rubySize)}: if you have downloaded 和合本简体拼音, 口語訳(ふりがな), 개역한글국한문, pinyin, furigana and hanja readings appear above the characters, also in parallel Bibles and in the multi-column view. Choose the size under ${b(S.settingsMenu)} &gt; ${b(S.prefThemeText)} &gt; ${b(S.rubySize)} (off, 50–80%), or put a button in the ${b(S.quickMenu)} to change it right away.</li>
<li>${b(S.search)}: the search window now has ${b(S.searchKinds[0])}, ${b(S.searchKinds[1])} and ${b(S.searchKinds[2])} checkboxes. With memos and commentary on, memos and commentary that contain the search words are placed among the Bible results in chapter and verse order. Commentary is searched in the one chosen commentary, in the book you are reading only. With the Bible off, only memos and commentary are searched.</li>
<li>The data download window now lists Bibles in your screen language, the other languages set in your browser and English first. Pinyin and furigana Bibles on the Bible tab now have an ⓘ description too.</li>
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
<li>${b(S.rubySize)}：和合本简体拼音, 口語訳(ふりがな), 개역한글국한문をダウンロードしていると、文字の上にピンイン、ふりがな、漢字の読みが表示されます。一緒に読む聖書や複数列表示でも表示されます。大きさは${b(S.settingsMenu)} &gt; ${b(S.prefThemeText)} &gt; ${b(S.rubySize)}で選び(オフ、50〜80%)、${b(S.quickMenu)}にボタンを置くとすぐに切り替えられます。</li>
<li>${b(S.search)}：検索画面に${b(S.searchKinds[0])}・${b(S.searchKinds[1])}・${b(S.searchKinds[2])}のチェックを置きました。メモと注解をオンにすると、検索語を含むメモと注解が聖書の結果の間に章・節の順に入ります。注解は選んだ注解一つの、今読んでいる書だけを検索します。聖書をオフにするとメモと注解だけを検索します。</li>
<li>データのダウンロード画面で、画面の言語とブラウザに設定した他の言語、そして英語の聖書が先に表示されます。聖書タブのピンイン・ふりがな聖書にもⓘの説明が付きました。</li>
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
<li>${b(S.rubySize)}：下載了和合本简体拼音, 口語訳(ふりがな), 개역한글국한문後，文字上方會顯示拼音、假名注音、漢字讀音。在一同閱讀的聖經和多欄檢視中也會顯示。大小可在${b(S.settingsMenu)} &gt; ${b(S.prefThemeText)} &gt; ${b(S.rubySize)}中選擇(關閉、50～80%)，把按鈕放在${b(S.quickMenu)}中即可立即切換。</li>
<li>${b(S.search)}：搜尋視窗中加入了${b(S.searchKinds[0])}・${b(S.searchKinds[1])}・${b(S.searchKinds[2])}勾選。開啟備忘和註釋後，含有搜尋字詞的備忘和註釋會依章節順序插入聖經結果之間。註釋只在所選的一部註釋中搜尋目前閱讀的書卷。關閉聖經則只搜尋備忘和註釋。</li>
<li>資料下載視窗會先列出畫面語言、瀏覽器中設定的其他語言以及英文的聖經。聖經分頁中的拼音・假名注音聖經也有ⓘ說明了。</li>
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
<li>${b(S.rubySize)}：下载了和合本简体拼音, 口語訳(ふりがな), 개역한글국한문后，文字上方会显示拼音、假名注音、汉字读音。在一同阅读的圣经和多栏检视中也会显示。大小可在${b(S.settingsMenu)} &gt; ${b(S.prefThemeText)} &gt; ${b(S.rubySize)}中选择(关闭、50～80%)，把按钮放在${b(S.quickMenu)}中即可立即切换。</li>
<li>${b(S.search)}：搜寻视窗中加入了${b(S.searchKinds[0])}・${b(S.searchKinds[1])}・${b(S.searchKinds[2])}勾选。开启备忘和注释后，含有搜寻字词的备忘和注释会依章节顺序插入圣经结果之间。注释只在所选的一部注释中搜寻目前阅读的书卷。关闭圣经则只搜寻备忘和注释。</li>
<li>资料下载视窗会先列出画面语言、浏览器中设定的其他语言以及英文的圣经。圣经分页中的拼音・假名注音圣经也有ⓘ说明了。</li>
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
<li>${b(S.rubySize)}: si descargó 和合本简体拼音, 口語訳(ふりがな), 개역한글국한문, aparecen sobre los caracteres el pinyin, los furigana y la lectura de los hanja, también en las Biblias paralelas y en la vista de varias columnas. Elija el tamaño en ${b(S.settingsMenu)} &gt; ${b(S.prefThemeText)} &gt; ${b(S.rubySize)} (desactivado, 50–80%) o ponga un botón en el ${b(S.quickMenu)} para cambiarlo al instante.</li>
<li>${b(S.search)}: la ventana de búsqueda tiene ahora las casillas ${b(S.searchKinds[0])}, ${b(S.searchKinds[1])} y ${b(S.searchKinds[2])}. Con notas y comentario activados, las notas y los comentarios que contienen las palabras buscadas se colocan entre los resultados de la Biblia por capítulo y versículo. El comentario se busca en el comentario elegido y solo en el libro que está leyendo. Con la Biblia desactivada, solo se buscan notas y comentario.</li>
<li>La ventana de descarga de datos muestra primero las Biblias en el idioma de la pantalla, en los demás idiomas configurados en el navegador y en inglés. Las Biblias con pinyin y furigana de la pestaña Biblia también tienen ahora una descripción ⓘ.</li>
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
<li>${b(S.rubySize)}: se você baixou 和合本简体拼音, 口語訳(ふりがな), 개역한글국한문, o pinyin, os furigana e a leitura dos hanja aparecem sobre os caracteres, também nas Bíblias paralelas e na visualização em várias colunas. Escolha o tamanho em ${b(S.settingsMenu)} &gt; ${b(S.prefThemeText)} &gt; ${b(S.rubySize)} (desativado, 50–80%) ou coloque um botão no ${b(S.quickMenu)} para mudar na hora.</li>
<li>${b(S.search)}: a janela de busca agora tem as caixas ${b(S.searchKinds[0])}, ${b(S.searchKinds[1])} e ${b(S.searchKinds[2])}. Com notas e comentário ativados, as notas e os comentários que contêm as palavras buscadas entram entre os resultados da Bíblia na ordem de capítulo e versículo. O comentário é buscado no comentário escolhido, apenas no livro que você está lendo. Com a Bíblia desativada, só notas e comentário são buscados.</li>
<li>A janela de download de dados mostra primeiro as Bíblias no idioma da tela, nos outros idiomas definidos no navegador e em inglês. As Bíblias com pinyin e furigana da aba Bíblia agora também têm uma descrição ⓘ.</li>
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
<li>${b(S.rubySize)} : si vous avez téléchargé 和合本简体拼音, 口語訳(ふりがな), 개역한글국한문, le pinyin, les furigana et la lecture des hanja s’affichent au-dessus des caractères, aussi dans les Bibles parallèles et la vue en plusieurs colonnes. Choisissez la taille dans ${b(S.settingsMenu)} &gt; ${b(S.prefThemeText)} &gt; ${b(S.rubySize)} (désactivé, 50–80 %) ou placez un bouton dans le ${b(S.quickMenu)} pour la changer aussitôt.</li>
<li>${b(S.search)} : la fenêtre de recherche a maintenant les cases ${b(S.searchKinds[0])}, ${b(S.searchKinds[1])} et ${b(S.searchKinds[2])}. Avec les notes et le commentaire activés, les notes et commentaires qui contiennent les mots cherchés s’insèrent parmi les résultats de la Bible dans l’ordre des chapitres et versets. Le commentaire est cherché dans le commentaire choisi, uniquement dans le livre que vous lisez. Si la Bible est désactivée, seuls les notes et le commentaire sont cherchés.</li>
<li>La fenêtre de téléchargement des données affiche d’abord les Bibles dans la langue de l’écran, dans les autres langues réglées dans le navigateur et en anglais. Les Bibles avec pinyin et furigana de l’onglet Bible ont aussi une description ⓘ.</li>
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
