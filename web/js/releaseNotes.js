// 공지 창(2026-12-19 JC). 두 가지:
// - 처음 온 사람: 늘 같은 환영 안내(설치해서 독립 앱처럼 쓰기, ☰ → 도움말, 성경 사용 허가)
// - 전부터 쓰던 사람: 웹 앱이 새 판으로 바뀐 뒤 처음 열 때 이번 판에서 바뀐 것(한 번)
// 지난 판의 내역은 두지 않는다(앱 whats_new 같은 '새 기능' 탭은 만들지 않기로 함). 늘 이번 배포 내용만 적는다.
// 배포할 때 사용자에게 보이는 것이 바뀌었으면 RELEASE_ID를 그날 날짜로 바꾸고 NOTES를 새로 쓴다(8개 언어).
// 한동대 후원 글은 화면 언어가 한국어일 때만(JC: 외국 사용자에게는 애매하다).
// 메뉴·설정 이름은 strings.js의 문구(S)를 끼워 넣어 화면에 보이는 이름과 꼭 같게 한다.
// 글은 우리가 쓰는 고정 글이라 innerHTML로 넣는다. 끼워 넣는 S 문구만 esc로 감싼다.

/** 이번 판 안내의 번호. 바뀌면 전부터 쓰던 사람에게 한 번 띄운다. 같은 날 두 번 배포하면 '2026-12-19b'처럼 */
export const RELEASE_ID = '2026-12-20';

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
<li>${b(S.swipeAnim)}: 스마트폰·태블릿에서 본문을 손가락으로 옆으로 밀면 장이 손가락을 따라 움직이고, 손을 떼면 다음 장이나 이전 장으로 넘어갑니다. 휴대폰에 설치한 웹 앱에서 쓰기 좋습니다. PC에서는 마우스로 밀 수 없으니 키보드의 ← → 키로 장을 넘기세요. ${b(S.settingsMenu + ' > ' + S.viewerSettings + ' > ' + S.swipeAnim)}에서 끌 수 있습니다.</li>
<li>대부분의 설정을 ${b(S.quickMenu)}에 담았습니다. ${[S.nightMode, S.themeNext, S.lineSpacing, S.verseSpacing, S.quickFullscreen, S.keepOn].map(b).join(', ')} 등을 설정 화면에 들어가지 않고 바에서 바로 바꿀 수 있습니다. 책갈피·형광펜·메모 목록과 읽기표도 바로 열 수 있습니다. 단추를 꾹 누르면 이름이 보입니다.</li>
<li>${b(S.settingsMenu + ' > ' + S.prefMenu + ' > ' + S.quickMenu)} 화면을 정리했습니다. 쓰는 기능은 위쪽 ${b(S.quickInUse)}에 모이고, 그 안에서 순서를 바꿉니다. 나머지는 여섯 묶음에 접혀 있습니다. 묶음에서 체크한 기능은 ${b(S.quickGather)}를 누르면 사용 중으로 올라갑니다.</li>
<li>${b(S.settingsMenu + ' > ' + S.prefThemeText)}에 ${[S.lineSpacing, S.verseSpacing, S.verseDivider].map(b).join(', ')}이 생겼습니다.</li>
<li>바의 ↶ ↷ 단추는 이동할 곳이 없으면 사라지지 않고 흐리게 보입니다.</li>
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
<li>${b(S.swipeAnim)}: on a phone or tablet, when you swipe the text sideways with your finger, the chapter moves with your finger, and when you let go the next or previous chapter comes in. It works best in the web app installed on your phone. On a PC you cannot swipe with the mouse, so use the ← → keys on the keyboard to change chapters. You can turn it off in ${b(S.settingsMenu + ' > ' + S.viewerSettings + ' > ' + S.swipeAnim)}.</li>
<li>Most settings are now in the ${b(S.quickMenu)}. You can change ${[S.nightMode, S.themeNext, S.lineSpacing, S.verseSpacing, S.quickFullscreen, S.keepOn].map(b).join(', ')} and more right from the bar without opening the settings. The bookmark, highlight and memo lists and the reading table can be opened from it too. Press and hold a button to see its name.</li>
<li>The ${b(S.settingsMenu + ' > ' + S.prefMenu + ' > ' + S.quickMenu)} screen has been tidied up. The features you use gather in ${b(S.quickInUse)} at the top, where you can change their order. The rest are folded into six groups. Items you check in a group move up to In use when you tap ${b(S.quickGather)}.</li>
<li>${b(S.settingsMenu + ' > ' + S.prefThemeText)} now has ${[S.lineSpacing, S.verseSpacing, S.verseDivider].map(b).join(', ')}.</li>
<li>The ↶ ↷ buttons on the bar no longer disappear when there is nowhere to go; they are shown dimmed.</li>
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
<li>${b(S.swipeAnim)}：スマートフォン・タブレットで本文を指で横にスワイプすると、章が指に合わせて動き、指を離すと次の章や前の章に移ります。スマートフォンにインストールしたウェブアプリでの利用がおすすめです。PCではマウスでスワイプできないので、キーボードの ← → キーで章を移動してください。${b(S.settingsMenu + ' > ' + S.viewerSettings + ' > ' + S.swipeAnim)}でオフにできます。</li>
<li>ほとんどの設定を${b(S.quickMenu)}に入れました。${[S.nightMode, S.themeNext, S.lineSpacing, S.verseSpacing, S.quickFullscreen, S.keepOn].map(b).join('、')}などを、設定画面を開かずにバーからすぐ変えられます。しおり・蛍光ペン・メモの一覧と読書表もすぐ開けます。ボタンを長押しすると名前が表示されます。</li>
<li>${b(S.settingsMenu + ' > ' + S.prefMenu + ' > ' + S.quickMenu)}の画面を整理しました。使う機能は上の${b(S.quickInUse)}に集まり、その中で順番を変えられます。残りは六つのグループにたたまれています。グループでチェックした機能は${b(S.quickGather)}を押すと使用中に移ります。</li>
<li>${b(S.settingsMenu + ' > ' + S.prefThemeText)}に${[S.lineSpacing, S.verseSpacing, S.verseDivider].map(b).join('、')}ができました。</li>
<li>バーの ↶ ↷ ボタンは、移動先がないときも消えずに薄く表示されます。</li>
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
<li>${b(S.swipeAnim)}：在手機或平板上用手指左右滑動經文時，章會跟著手指移動，放開後就換到下一章或上一章。在手機上安裝的網頁應用程式中使用效果最好。電腦上無法用滑鼠滑動，請用鍵盤的 ← → 鍵換章。可在${b(S.settingsMenu + ' > ' + S.viewerSettings + ' > ' + S.swipeAnim)}關閉。</li>
<li>大部分的設定都放進了${b(S.quickMenu)}。${[S.nightMode, S.themeNext, S.lineSpacing, S.verseSpacing, S.quickFullscreen, S.keepOn].map(b).join('、')}等，不必進入設定畫面，就能在列上直接更改。書籤、螢光筆、備忘列表和讀經表也能直接開啟。長按按鈕可看到名稱。</li>
<li>整理了${b(S.settingsMenu + ' > ' + S.prefMenu + ' > ' + S.quickMenu)}畫面。使用的功能集中在上方的${b(S.quickInUse)}，可在其中調整順序。其餘的收在六個分組裡。在分組中勾選的功能，按${b(S.quickGather)}後會移到使用中。</li>
<li>${b(S.settingsMenu + ' > ' + S.prefThemeText)}新增了${[S.lineSpacing, S.verseSpacing, S.verseDivider].map(b).join('、')}。</li>
<li>列上的 ↶ ↷ 按鈕在沒有可去之處時不再消失，而是變淡顯示。</li>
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
<li>${b(S.swipeAnim)}：在手机或平板上用手指左右滑动经文时，章会跟着手指移动，放开后就换到下一章或上一章。在手机上安装的网页应用程序中使用效果最好。电脑上无法用鼠标滑动，请用键盘的 ← → 键换章。可在${b(S.settingsMenu + ' > ' + S.viewerSettings + ' > ' + S.swipeAnim)}关闭。</li>
<li>大部分的设定都放进了${b(S.quickMenu)}。${[S.nightMode, S.themeNext, S.lineSpacing, S.verseSpacing, S.quickFullscreen, S.keepOn].map(b).join('、')}等，不必进入设定画面，就能在列上直接更改。书签、荧光笔、备忘列表和读经表也能直接开启。长按按钮可看到名称。</li>
<li>整理了${b(S.settingsMenu + ' > ' + S.prefMenu + ' > ' + S.quickMenu)}画面。使用的功能集中在上方的${b(S.quickInUse)}，可在其中调整顺序。其余的收在六个分组里。在分组中勾选的功能，按${b(S.quickGather)}后会移到使用中。</li>
<li>${b(S.settingsMenu + ' > ' + S.prefThemeText)}新增了${[S.lineSpacing, S.verseSpacing, S.verseDivider].map(b).join('、')}。</li>
<li>列上的 ↶ ↷ 按钮在没有可去之处时不再消失，而是变淡显示。</li>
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
<li>${b(S.swipeAnim)}: en un teléfono o tableta, al deslizar el texto hacia un lado con el dedo, el capítulo se mueve con el dedo y, al soltar, entra el capítulo siguiente o el anterior. Funciona mejor en la aplicación web instalada en el teléfono. En un PC no se puede deslizar con el ratón; use las teclas ← → del teclado para cambiar de capítulo. Puede desactivarlo en ${b(S.settingsMenu + ' > ' + S.viewerSettings + ' > ' + S.swipeAnim)}.</li>
<li>La mayoría de los ajustes están ahora en el ${b(S.quickMenu)}. Puede cambiar ${[S.nightMode, S.themeNext, S.lineSpacing, S.verseSpacing, S.quickFullscreen, S.keepOn].map(b).join(', ')} y más directamente desde la barra, sin abrir los ajustes. También puede abrir desde ahí las listas de marcadores, resaltados y notas, y la tabla de lectura. Mantenga pulsado un botón para ver su nombre.</li>
<li>Se ha ordenado la pantalla ${b(S.settingsMenu + ' > ' + S.prefMenu + ' > ' + S.quickMenu)}. Las funciones que usa se reúnen arriba en ${b(S.quickInUse)}, donde puede cambiar su orden. Las demás quedan plegadas en seis grupos. Lo que marque en un grupo sube a En uso al pulsar ${b(S.quickGather)}.</li>
<li>${b(S.settingsMenu + ' > ' + S.prefThemeText)} ahora tiene ${[S.lineSpacing, S.verseSpacing, S.verseDivider].map(b).join(', ')}.</li>
<li>Los botones ↶ ↷ de la barra ya no desaparecen cuando no hay adónde ir; se muestran atenuados.</li>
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
<li>${b(S.swipeAnim)}: no celular ou tablet, ao deslizar o texto para o lado com o dedo, o capítulo acompanha o dedo e, ao soltar, entra o capítulo seguinte ou o anterior. Funciona melhor no aplicativo web instalado no celular. No PC não é possível deslizar com o mouse; use as teclas ← → do teclado para mudar de capítulo. Você pode desativá-la em ${b(S.settingsMenu + ' > ' + S.viewerSettings + ' > ' + S.swipeAnim)}.</li>
<li>A maioria das configurações agora está no ${b(S.quickMenu)}. Você pode mudar ${[S.nightMode, S.themeNext, S.lineSpacing, S.verseSpacing, S.quickFullscreen, S.keepOn].map(b).join(', ')} e mais direto na barra, sem abrir as configurações. As listas de marcadores, destaques e notas e a tabela de leitura também podem ser abertas por ali. Toque e segure um botão para ver o nome dele.</li>
<li>A tela ${b(S.settingsMenu + ' > ' + S.prefMenu + ' > ' + S.quickMenu)} foi organizada. As funções que você usa ficam reunidas em ${b(S.quickInUse)}, no alto, onde você pode mudar a ordem. As outras ficam recolhidas em seis grupos. O que você marcar em um grupo sobe para Em uso ao tocar em ${b(S.quickGather)}.</li>
<li>${b(S.settingsMenu + ' > ' + S.prefThemeText)} agora tem ${[S.lineSpacing, S.verseSpacing, S.verseDivider].map(b).join(', ')}.</li>
<li>Os botões ↶ ↷ da barra não somem mais quando não há para onde ir; eles aparecem esmaecidos.</li>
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
<li>${b(S.swipeAnim)} : sur un téléphone ou une tablette, quand vous faites glisser le texte sur le côté avec le doigt, le chapitre suit votre doigt et, quand vous relâchez, le chapitre suivant ou précédent arrive. Cela fonctionne le mieux dans l’application web installée sur le téléphone. Sur un PC, on ne peut pas faire glisser avec la souris ; utilisez les touches ← → du clavier pour changer de chapitre. Vous pouvez la désactiver dans ${b(S.settingsMenu + ' > ' + S.viewerSettings + ' > ' + S.swipeAnim)}.</li>
<li>La plupart des réglages sont maintenant dans le ${b(S.quickMenu)}. Vous pouvez changer ${[S.nightMode, S.themeNext, S.lineSpacing, S.verseSpacing, S.quickFullscreen, S.keepOn].map(b).join(', ')} et d’autres directement depuis la barre, sans ouvrir les réglages. Les listes de signets, de surlignages et de notes ainsi que le tableau de lecture s’ouvrent aussi depuis là. Appuyez longuement sur un bouton pour voir son nom.</li>
<li>L’écran ${b(S.settingsMenu + ' > ' + S.prefMenu + ' > ' + S.quickMenu)} a été réorganisé. Les fonctions que vous utilisez sont réunies en haut dans ${b(S.quickInUse)}, où vous pouvez changer leur ordre. Les autres sont repliées en six groupes. Ce que vous cochez dans un groupe monte dans Utilisés quand vous touchez ${b(S.quickGather)}.</li>
<li>${b(S.settingsMenu + ' > ' + S.prefThemeText)} propose maintenant ${[S.lineSpacing, S.verseSpacing, S.verseDivider].map(b).join(', ')}.</li>
<li>Les boutons ↶ ↷ de la barre ne disparaissent plus quand il n’y a nulle part où aller ; ils sont affichés en grisé.</li>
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
