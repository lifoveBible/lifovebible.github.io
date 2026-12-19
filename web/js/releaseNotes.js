// 공지 창(2026-12-19 JC). 두 가지:
// - 처음 온 사람: 늘 같은 환영 안내(설치해서 독립 앱처럼 쓰기, ☰ → 도움말, 성경 사용 허가)
// - 전부터 쓰던 사람: 웹 앱이 새 판으로 바뀐 뒤 처음 열 때 이번 판에서 바뀐 것(한 번)
// 지난 판의 내역은 두지 않는다(앱 whats_new 같은 '새 기능' 탭은 만들지 않기로 함). 늘 이번 배포 내용만 적는다.
// 배포할 때 사용자에게 보이는 것이 바뀌었으면 RELEASE_ID를 그날 날짜로 바꾸고 NOTES를 새로 쓴다(8개 언어).
// 한동대 후원 글은 화면 언어가 한국어일 때만(JC: 외국 사용자에게는 애매하다).
// 메뉴·설정 이름은 strings.js의 문구(S)를 끼워 넣어 화면에 보이는 이름과 꼭 같게 한다.
// 글은 우리가 쓰는 고정 글이라 innerHTML로 넣는다. 끼워 넣는 S 문구만 esc로 감싼다.

/** 이번 판 안내의 번호. 바뀌면 전부터 쓰던 사람에게 한 번 띄운다. 같은 날 두 번 배포하면 '2026-12-19b'처럼 */
export const RELEASE_ID = '2026-12-19';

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
<p>웹 앱이 새 버전으로 바뀌었습니다. 이제부터 새 버전이 나오면 이 창으로 바뀐 내용을 알려 드립니다.</p>
<h3>메뉴와 설정</h3>
<ul>
<li>☰ 메뉴를 정리했습니다. ${b(S.addBookmark)} 바로 아래에 ${b(S.bookmarks)}가 있고, 자주 쓰지 않는 ${b(S.copyChapter)}·${b(S.sendChapter)}은 처음에는 숨겨 둡니다.</li>
<li>${b(S.settingsMenu + ' > ' + S.prefMenu)}에서 ☰ 메뉴 항목을 숨기거나 보이게 하고, 오른쪽 ≡를 끌어 순서를 바꿀 수 있습니다. 전에 메뉴 설정을 바꾼 적이 있으면 ${b(S.menuReset)} 단추를 누르면 새 순서가 됩니다.</li>
<li>'본문화면설정'이 ${b(S.settingsMenu)}이 되었습니다. 안드로이드 앱처럼 ${esc(S.viewerSettings)}·${esc(S.prefThemeText)}·${esc(S.groupCmt)}·${esc(S.prefMemo)}·${esc(S.groupHighlight)}·${esc(S.groupTts)}·${esc(S.prefList)}·${esc(S.prefMenu)}·${esc(S.backupMenu)}로 나뉘어 있습니다.</li>
<li>${b(S.theme)}: 안드로이드 앱과 같은 테마 7개를 고를 수 있습니다. 위아래 바와 창도 고른 배경에 맞춰 밝게 또는 어둡게 바뀝니다. ${b(S.prefMemo)}에서 ${b(S.memoColor)}도 고를 수 있습니다.</li>
</ul>
<h3>${esc(S.backupMenu)}</h3>
<ul>
<li>${b(S.settingsMenu + ' > ' + S.backupMenu)}에 ${esc(S.syncTitle)}·${esc(S.download)}·${esc(S.updateNotice)}·${esc(S.backupSaveTitle)}·${esc(S.restoreTitle)}·${esc(S.importTitle)}가 모여 있습니다. ☰ 메뉴의 ${b(S.download)}와 ${b(S.backupMenu)}는 처음에는 숨겨 두고, ${esc(S.prefMenu)}에서 다시 켤 수 있습니다.</li>
</ul>
<h3>${esc(S.download)}</h3>
<ul>
<li>안드로이드 앱처럼 ${b(S.dlTabBible)} · ${b(S.dlTabCommentary)} · ${b(S.ilSecInterlinear)} · ${b(S.ilSecOther)} 탭으로 나뉘었습니다. 원문·분해 항목도 같은 창에서 받습니다.</li>
<li>위쪽 칸에서 ${b(S.dlSearchHint)}를 할 수 있습니다. 'swahili'나 '스와힐리'처럼 언어 이름으로도 찾습니다. 옆 칸에서 ${b(S.dlStates.join(' / '))}을 고를 수 있습니다.</li>
<li>업데이트가 있으면 목록 위에 ${b(S.dlUpdates('n'))}가 종류별·언어별로 보입니다. 줄을 누르면 그것만 모아 보이고, ${b(S.dlUpdateAll)}로 한꺼번에 받습니다.</li>
<li>코드(예: mbs)로만 보이던 언어가 이름으로 보입니다(예: 사랑가니 마노보어). 현지 이름이 다르면 함께 보입니다(예: 스와힐리어 · Kiswahili).</li>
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
<p>The web app has been updated to a new version. From now on, this window tells you what changed whenever a new version comes out.</p>
<h3>Menu and settings</h3>
<ul>
<li>The ☰ menu has been tidied up. ${b(S.bookmarks)} now sits right below ${b(S.addBookmark)}, and ${b(S.copyChapter)} and ${b(S.sendChapter)}, which are rarely used, are hidden at first.</li>
<li>In ${b(S.settingsMenu + ' > ' + S.prefMenu)} you can hide or show ☰ menu items and drag ≡ on the right to reorder them. If you changed the menu before, tap ${b(S.menuReset)} to get the new order.</li>
<li>'Viewer Settings' is now ${b(S.settingsMenu)}. Like the Android app, it is split into ${esc(S.viewerSettings)}, ${esc(S.prefThemeText)}, ${esc(S.groupCmt)}, ${esc(S.prefMemo)}, ${esc(S.groupHighlight)}, ${esc(S.groupTts)}, ${esc(S.prefList)}, ${esc(S.prefMenu)} and ${esc(S.backupMenu)}.</li>
<li>${b(S.theme)}: choose from the same seven themes as the Android app. The top and bottom bars and the windows also turn light or dark to match the background you choose. You can also pick the ${b(S.memoColor)} in ${b(S.prefMemo)}.</li>
</ul>
<h3>${esc(S.backupMenu)}</h3>
<ul>
<li>${b(S.settingsMenu + ' > ' + S.backupMenu)} now gathers ${esc(S.syncTitle)}, ${esc(S.download)}, ${esc(S.updateNotice)}, ${esc(S.backupSaveTitle)}, ${esc(S.restoreTitle)} and ${esc(S.importTitle)}. ${b(S.download)} and ${b(S.backupMenu)} in the ☰ menu are hidden at first; you can turn them back on in ${esc(S.prefMenu)}.</li>
</ul>
<h3>${esc(S.download)}</h3>
<ul>
<li>Like the Android app, the window is split into ${b(S.dlTabBible)} · ${b(S.dlTabCommentary)} · ${b(S.ilSecInterlinear)} · ${b(S.ilSecOther)} tabs. Original-language and breakdown items are downloaded in the same window.</li>
<li>Use the box at the top to ${b(S.dlSearchHint.toLowerCase())}, including language names such as 'swahili'. The box next to it offers ${b(S.dlStates.join(' / '))}.</li>
<li>When updates are available, ${b(S.dlUpdates('n'))} appear above the list by type and language. Tap a line to see only those, or tap ${b(S.dlUpdateAll)} to get them all at once.</li>
<li>Languages that showed only a code (e.g. mbs) now show a name (e.g. Sarangani Manobo), with the native name too when it differs (e.g. Swahili · Kiswahili).</li>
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
<p>ウェブアプリが新しいバージョンになりました。これからは新しいバージョンが出ると、このウィンドウで変更点をお知らせします。</p>
<h3>メニューと設定</h3>
<ul>
<li>☰ メニューを整理しました。${b(S.addBookmark)}のすぐ下に${b(S.bookmarks)}があり、あまり使わない${b(S.copyChapter)}・${b(S.sendChapter)}は最初は隠してあります。</li>
<li>${b(S.settingsMenu + ' > ' + S.prefMenu)}で ☰ メニューの項目を隠したり表示したりでき、右の ≡ をドラッグして順番を変えられます。以前にメニューの設定を変えたことがあれば、${b(S.menuReset)}を押すと新しい順番になります。</li>
<li>「本文の設定」が${b(S.settingsMenu)}になりました。Androidアプリと同じく、${esc(S.viewerSettings)}・${esc(S.prefThemeText)}・${esc(S.groupCmt)}・${esc(S.prefMemo)}・${esc(S.groupHighlight)}・${esc(S.groupTts)}・${esc(S.prefList)}・${esc(S.prefMenu)}・${esc(S.backupMenu)}に分かれています。</li>
<li>${b(S.theme)}:Androidアプリと同じ7つのテーマから選べます。上下のバーやウィンドウも、選んだ背景に合わせて明るく、または暗くなります。${b(S.prefMemo)}で${b(S.memoColor)}も選べます。</li>
</ul>
<h3>${esc(S.backupMenu)}</h3>
<ul>
<li>${b(S.settingsMenu + ' > ' + S.backupMenu)}に${esc(S.syncTitle)}・${esc(S.download)}・${esc(S.updateNotice)}・${esc(S.backupSaveTitle)}・${esc(S.restoreTitle)}・${esc(S.importTitle)}がまとまっています。☰ メニューの${b(S.download)}と${b(S.backupMenu)}は最初は隠してあり、${esc(S.prefMenu)}で再び表示できます。</li>
</ul>
<h3>${esc(S.download)}</h3>
<ul>
<li>Androidアプリと同じく、${b(S.dlTabBible)} · ${b(S.dlTabCommentary)} · ${b(S.ilSecInterlinear)} · ${b(S.ilSecOther)} のタブに分かれました。原語・分解の項目も同じウィンドウで取得します。</li>
<li>上の欄で${b(S.dlSearchHint)}ができます。「swahili」のように言語名でも探せます。となりの欄では${b(S.dlStates.join(' / '))}を選べます。</li>
<li>更新があると、一覧の上に${b(S.dlUpdates('n'))}が種類別・言語別に表示されます。行を押すとそれだけをまとめて表示し、${b(S.dlUpdateAll)}で一度に取得します。</li>
<li>コード(例: mbs)だけで表示されていた言語が名前で表示されます(例: Sarangani Manobo)。現地の名前が違う場合はいっしょに表示します(例: スワヒリ語 · Kiswahili)。</li>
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
<p>網頁應用程式已更新為新版本。今後每當有新版本時，會以此視窗告訴您變更的內容。</p>
<h3>選單與設定</h3>
<ul>
<li>整理了 ☰ 選單。${b(S.addBookmark)}的正下方是${b(S.bookmarks)}，不常用的${b(S.copyChapter)}、${b(S.sendChapter)}一開始先隱藏。</li>
<li>在${b(S.settingsMenu + ' > ' + S.prefMenu)}中可以隱藏或顯示 ☰ 選單項目，並拖曳右側的 ≡ 調整順序。若您以前改過選單設定，按${b(S.menuReset)}即可套用新的順序。</li>
<li>「閱讀器設定」改為${b(S.settingsMenu)}。與 Android 應用程式一樣，分成${esc(S.viewerSettings)}、${esc(S.prefThemeText)}、${esc(S.groupCmt)}、${esc(S.prefMemo)}、${esc(S.groupHighlight)}、${esc(S.groupTts)}、${esc(S.prefList)}、${esc(S.prefMenu)}、${esc(S.backupMenu)}。</li>
<li>${b(S.theme)}：可以從與 Android 應用程式相同的 7 種主題中選擇。上下列與視窗也會配合所選的背景變亮或變暗。在${b(S.prefMemo)}中也能選擇${b(S.memoColor)}。</li>
</ul>
<h3>${esc(S.backupMenu)}</h3>
<ul>
<li>${b(S.settingsMenu + ' > ' + S.backupMenu)}集合了${esc(S.syncTitle)}、${esc(S.download)}、${esc(S.updateNotice)}、${esc(S.backupSaveTitle)}、${esc(S.restoreTitle)}、${esc(S.importTitle)}。☰ 選單中的${b(S.download)}與${b(S.backupMenu)}一開始先隱藏，可在${esc(S.prefMenu)}中重新開啟。</li>
</ul>
<h3>${esc(S.download)}</h3>
<ul>
<li>與 Android 應用程式一樣，分成${b(S.dlTabBible)} · ${b(S.dlTabCommentary)} · ${b(S.ilSecInterlinear)} · ${b(S.ilSecOther)}分頁。原文・分解項目也在同一個視窗下載。</li>
<li>可在上方的欄位${b(S.dlSearchHint)}，也能用「swahili」這樣的語言名稱搜尋。旁邊的欄位可選擇${b(S.dlStates.join(' / '))}。</li>
<li>有更新時，清單上方會依種類與語言顯示${b(S.dlUpdates('n'))}。按一行只顯示那些項目，按${b(S.dlUpdateAll)}可一次下載全部。</li>
<li>原本只顯示代碼（例：mbs）的語言，現在會顯示名稱（例：Sarangani Manobo）。當地名稱不同時會一併顯示（例：斯瓦希里文 · Kiswahili）。</li>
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
<p>网页应用程序已更新为新版本。今后每当有新版本时，会以此视窗告诉您变更的内容。</p>
<h3>选单与设定</h3>
<ul>
<li>整理了 ☰ 选单。${b(S.addBookmark)}的正下方是${b(S.bookmarks)}，不常用的${b(S.copyChapter)}、${b(S.sendChapter)}一开始先隐藏。</li>
<li>在${b(S.settingsMenu + ' > ' + S.prefMenu)}中可以隐藏或显示 ☰ 选单项目，并拖曳右侧的 ≡ 调整顺序。若您以前改过选单设定，按${b(S.menuReset)}即可套用新的顺序。</li>
<li>「阅读器设定」改为${b(S.settingsMenu)}。与 Android 应用程序一样，分成${esc(S.viewerSettings)}、${esc(S.prefThemeText)}、${esc(S.groupCmt)}、${esc(S.prefMemo)}、${esc(S.groupHighlight)}、${esc(S.groupTts)}、${esc(S.prefList)}、${esc(S.prefMenu)}、${esc(S.backupMenu)}。</li>
<li>${b(S.theme)}：可以从与 Android 应用程序相同的 7 种主题中选择。上下列与视窗也会配合所选的背景变亮或变暗。在${b(S.prefMemo)}中也能选择${b(S.memoColor)}。</li>
</ul>
<h3>${esc(S.backupMenu)}</h3>
<ul>
<li>${b(S.settingsMenu + ' > ' + S.backupMenu)}集合了${esc(S.syncTitle)}、${esc(S.download)}、${esc(S.updateNotice)}、${esc(S.backupSaveTitle)}、${esc(S.restoreTitle)}、${esc(S.importTitle)}。☰ 选单中的${b(S.download)}与${b(S.backupMenu)}一开始先隐藏，可在${esc(S.prefMenu)}中重新开启。</li>
</ul>
<h3>${esc(S.download)}</h3>
<ul>
<li>与 Android 应用程序一样，分成${b(S.dlTabBible)} · ${b(S.dlTabCommentary)} · ${b(S.ilSecInterlinear)} · ${b(S.ilSecOther)}分页。原文・分解项目也在同一个视窗下载。</li>
<li>可在上方的栏位${b(S.dlSearchHint)}，也能用「swahili」这样的语言名称搜索。旁边的栏位可选择${b(S.dlStates.join(' / '))}。</li>
<li>有更新时，清单上方会依种类与语言显示${b(S.dlUpdates('n'))}。按一行只显示那些项目，按${b(S.dlUpdateAll)}可一次下载全部。</li>
<li>原本只显示代码（例：mbs）的语言，现在会显示名称（例：Sarangani Manobo）。当地名称不同时会一并显示（例：斯瓦希里文 · Kiswahili）。</li>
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
<p>La aplicación web se ha actualizado a una nueva versión. A partir de ahora, cuando salga una nueva versión, esta ventana le contará qué ha cambiado.</p>
<h3>Menú y ajustes</h3>
<ul>
<li>Hemos ordenado el menú ☰. ${b(S.bookmarks)} está justo debajo de ${b(S.addBookmark)}, y ${b(S.copyChapter)} y ${b(S.sendChapter)}, que se usan poco, están ocultos al principio.</li>
<li>En ${b(S.settingsMenu + ' > ' + S.prefMenu)} puede ocultar o mostrar los elementos del menú ☰ y arrastrar ≡ a la derecha para cambiar el orden. Si ya había cambiado el menú, pulse ${b(S.menuReset)} para tener el nuevo orden.</li>
<li>Los antiguos ajustes del lector son ahora ${b(S.settingsMenu)}. Como en la aplicación Android, se dividen en ${esc(S.viewerSettings)}, ${esc(S.prefThemeText)}, ${esc(S.groupCmt)}, ${esc(S.prefMemo)}, ${esc(S.groupHighlight)}, ${esc(S.groupTts)}, ${esc(S.prefList)}, ${esc(S.prefMenu)} y ${esc(S.backupMenu)}.</li>
<li>${b(S.theme)}: elija entre los mismos siete temas que la aplicación Android. Las barras superior e inferior y las ventanas también se vuelven claras u oscuras según el fondo elegido. En ${b(S.prefMemo)} también puede elegir el ${b(S.memoColor.toLowerCase())}.</li>
</ul>
<h3>${esc(S.backupMenu)}</h3>
<ul>
<li>${b(S.settingsMenu + ' > ' + S.backupMenu)} reúne ${esc(S.syncTitle)}, ${esc(S.download)}, ${esc(S.updateNotice)}, ${esc(S.backupSaveTitle)}, ${esc(S.restoreTitle)} y ${esc(S.importTitle)}. ${b(S.download)} y ${b(S.backupMenu)} del menú ☰ están ocultos al principio; puede volver a mostrarlos en ${esc(S.prefMenu)}.</li>
</ul>
<h3>${esc(S.download)}</h3>
<ul>
<li>Como en la aplicación Android, la ventana se divide en las pestañas ${b(S.dlTabBible)} · ${b(S.dlTabCommentary)} · ${b(S.ilSecInterlinear)} · ${b(S.ilSecOther)}. Los textos originales y los elementos de análisis se descargan en la misma ventana.</li>
<li>Use la casilla de arriba para ${b(S.dlSearchHint.toLowerCase())}, también por nombre de idioma, como 'swahili'. La casilla de al lado ofrece ${b(S.dlStates.join(' / '))}.</li>
<li>Cuando hay actualizaciones, aparecen ${b(S.dlUpdates('n'))} encima de la lista, por tipo e idioma. Pulse una línea para ver solo esas, o pulse ${b(S.dlUpdateAll)} para descargarlas todas a la vez.</li>
<li>Los idiomas que solo mostraban un código (p. ej., mbs) ahora muestran un nombre (p. ej., Sarangani Manobo), junto con el nombre nativo cuando es distinto (p. ej., Suajili · Kiswahili).</li>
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
<p>O aplicativo web foi atualizado para uma nova versão. A partir de agora, quando sair uma nova versão, esta janela mostrará o que mudou.</p>
<h3>Menu e configurações</h3>
<ul>
<li>O menu ☰ foi reorganizado. ${b(S.bookmarks)} fica logo abaixo de ${b(S.addBookmark)}, e ${b(S.copyChapter)} e ${b(S.sendChapter)}, pouco usados, ficam ocultos no início.</li>
<li>Em ${b(S.settingsMenu + ' > ' + S.prefMenu)} você pode ocultar ou mostrar itens do menu ☰ e arrastar ≡ à direita para mudar a ordem. Se você já tinha mudado o menu, toque em ${b(S.menuReset)} para usar a nova ordem.</li>
<li>As antigas configurações do leitor agora são ${b(S.settingsMenu)}. Como no aplicativo Android, estão divididas em ${esc(S.viewerSettings)}, ${esc(S.prefThemeText)}, ${esc(S.groupCmt)}, ${esc(S.prefMemo)}, ${esc(S.groupHighlight)}, ${esc(S.groupTts)}, ${esc(S.prefList)}, ${esc(S.prefMenu)} e ${esc(S.backupMenu)}.</li>
<li>${b(S.theme)}: escolha entre os mesmos sete temas do aplicativo Android. As barras de cima e de baixo e as janelas também ficam claras ou escuras conforme o fundo escolhido. Em ${b(S.prefMemo)} você também pode escolher a ${b(S.memoColor.toLowerCase())}.</li>
</ul>
<h3>${esc(S.backupMenu)}</h3>
<ul>
<li>${b(S.settingsMenu + ' > ' + S.backupMenu)} reúne ${esc(S.syncTitle)}, ${esc(S.download)}, ${esc(S.updateNotice)}, ${esc(S.backupSaveTitle)}, ${esc(S.restoreTitle)} e ${esc(S.importTitle)}. ${b(S.download)} e ${b(S.backupMenu)} no menu ☰ ficam ocultos no início; você pode mostrá-los de novo em ${esc(S.prefMenu)}.</li>
</ul>
<h3>${esc(S.download)}</h3>
<ul>
<li>Como no aplicativo Android, a janela está dividida nas abas ${b(S.dlTabBible)} · ${b(S.dlTabCommentary)} · ${b(S.ilSecInterlinear)} · ${b(S.ilSecOther)}. Os textos originais e os itens de análise são baixados na mesma janela.</li>
<li>Use a caixa no alto para ${b(S.dlSearchHint.toLowerCase())}, inclusive pelo nome do idioma, como 'swahili'. A caixa ao lado oferece ${b(S.dlStates.join(' / '))}.</li>
<li>Quando há atualizações, ${b(S.dlUpdates('n'))} aparecem acima da lista, por tipo e idioma. Toque numa linha para ver só essas, ou toque em ${b(S.dlUpdateAll)} para baixar todas de uma vez.</li>
<li>Idiomas que mostravam só um código (ex.: mbs) agora mostram um nome (ex.: Sarangani Manobo), junto com o nome nativo quando é diferente (ex.: Suaíli · Kiswahili).</li>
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
<p>L’application web est passée à une nouvelle version. Désormais, à chaque nouvelle version, cette fenêtre vous indiquera ce qui a changé.</p>
<h3>Menu et réglages</h3>
<ul>
<li>Le menu ☰ a été réorganisé. ${b(S.bookmarks)} se trouve juste sous ${b(S.addBookmark)}, et ${b(S.copyChapter)} et ${b(S.sendChapter)}, peu utilisés, sont masqués au départ.</li>
<li>Dans ${b(S.settingsMenu + ' > ' + S.prefMenu)}, vous pouvez masquer ou afficher les éléments du menu ☰ et faire glisser ≡ à droite pour changer l’ordre. Si vous aviez déjà modifié le menu, appuyez sur ${b(S.menuReset)} pour obtenir le nouvel ordre.</li>
<li>Les anciens réglages de lecture s’appellent maintenant ${b(S.settingsMenu)}. Comme dans l’application Android, ils sont répartis en ${esc(S.viewerSettings)}, ${esc(S.prefThemeText)}, ${esc(S.groupCmt)}, ${esc(S.prefMemo)}, ${esc(S.groupHighlight)}, ${esc(S.groupTts)}, ${esc(S.prefList)}, ${esc(S.prefMenu)} et ${esc(S.backupMenu)}.</li>
<li>${b(S.theme)} : choisissez parmi les sept mêmes thèmes que l’application Android. Les barres du haut et du bas ainsi que les fenêtres deviennent aussi claires ou sombres selon le fond choisi. Dans ${b(S.prefMemo)}, vous pouvez aussi choisir la ${b(S.memoColor.toLowerCase())}.</li>
</ul>
<h3>${esc(S.backupMenu)}</h3>
<ul>
<li>${b(S.settingsMenu + ' > ' + S.backupMenu)} regroupe ${esc(S.syncTitle)}, ${esc(S.download)}, ${esc(S.updateNotice)}, ${esc(S.backupSaveTitle)}, ${esc(S.restoreTitle)} et ${esc(S.importTitle)}. ${b(S.download)} et ${b(S.backupMenu)} dans le menu ☰ sont masqués au départ ; vous pouvez les réafficher dans ${esc(S.prefMenu)}.</li>
</ul>
<h3>${esc(S.download)}</h3>
<ul>
<li>Comme dans l’application Android, la fenêtre est répartie en onglets ${b(S.dlTabBible)} · ${b(S.dlTabCommentary)} · ${b(S.ilSecInterlinear)} · ${b(S.ilSecOther)}. Les textes originaux et les éléments d’analyse se téléchargent dans la même fenêtre.</li>
<li>Utilisez la case du haut pour ${b(S.dlSearchHint.toLowerCase())}, y compris par nom de langue, comme « swahili ». La case d’à côté propose ${b(S.dlStates.join(' / '))}.</li>
<li>Quand des mises à jour sont disponibles, ${b(S.dlUpdates('n'))} s’affichent au-dessus de la liste, par type et par langue. Appuyez sur une ligne pour ne voir que celles-ci, ou sur ${b(S.dlUpdateAll)} pour tout télécharger d’un coup.</li>
<li>Les langues qui n’affichaient qu’un code (p. ex. mbs) affichent maintenant un nom (p. ex. Sarangani Manobo), avec le nom dans la langue elle-même quand il est différent (p. ex. Swahili · Kiswahili).</li>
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

/** 이번 판에서 바뀐 것 */
export function notesHtml(lang, S) {
  return textOf(lang).notes(S) + footer(lang);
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
