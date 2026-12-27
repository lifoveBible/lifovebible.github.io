// 공지 창(2026-12-19 JC). 두 가지:
// - 처음 온 사람: 늘 같은 환영 안내(설치해서 독립 앱처럼 쓰기, ☰ → 도움말, 성경 사용 허가)
// - 전부터 쓰던 사람: 웹 앱이 새 판으로 바뀐 뒤 처음 열 때 이번 판에서 바뀐 것(한 번)
// 지난 판의 내역은 두지 않는다(앱 whats_new 같은 '새 기능' 탭은 만들지 않기로 함). 늘 이번 배포 내용만 적는다.
// 배포할 때 사용자에게 보이는 것이 바뀌었으면 RELEASE_ID를 그날 날짜로 바꾸고 NOTES를 새로 쓴다(8개 언어).
// 한동대 후원 글은 화면 언어가 한국어일 때만(JC: 외국 사용자에게는 애매하다).
// 메뉴·설정 이름은 strings.js의 문구(S)를 끼워 넣어 화면에 보이는 이름과 꼭 같게 한다.
// 글은 우리가 쓰는 고정 글이라 innerHTML로 넣는다. 끼워 넣는 S 문구만 esc로 감싼다.

/** 이번 판 안내의 번호. 바뀌면 전부터 쓰던 사람에게 한 번 띄운다. 같은 날 두 번 배포하면 '2026-12-19b'처럼 */
export const RELEASE_ID = '2026-12-27';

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
<li>${b(S.rmMenu)}: 이어진 여러 절에 제목·날짜·시간을 단 메모 하나를 쓸 수 있습니다. 절을 둘 이상 고르면 책·장 바 옆에 나오는 ${b(S.rmMenu)}를 누르세요. 메모는 범위의 첫 절에 접힌 상자로 나오고, 누르면 펼쳐집니다. 메모 창에서 ${b(S.rmLink)}를 켜면 범위 안 절마다 써 둔 메모가 상자 안에 함께 나옵니다. 자세한 사용법은 ☰ → ${b(S.help)} → FAQ의 '여러 절 메모는 어떻게 쓰나요?'를 보세요.</li>
<li>${b(S.rmGather)}: 메모가 있는 절을 둘 이상 고르면 ${b(S.rmGather)}가 함께 나옵니다. 그 메모들을 복사하거나 연동해서 여러 절 메모 하나로 모으거나, 이미 있는 여러 절 메모에 이어 붙일 수 있습니다.</li>
<li>${b(S.myMemos)}의 제목을 눌러 ${b(S.rmListName)}를 고르면 여러 절 메모만 모아 볼 수 있습니다. 여러 절 메모는 어느 메모책을 고르든 늘 보입니다.</li>
<li>${b(S.search)}에서 ${b(S.searchKinds[1])}를 켜면 여러 절 메모도 찾습니다. 메모 결과는 찾은 낱말 둘레만 짧게 보이고, 누르면 그 자리로 가지 않고 창에 메모 전체가 뜹니다. 창에서 ${b(S.cmtGoVerse)}로 그 절에 갈 수 있고, 글을 골라 복사할 수 있습니다.</li>
<li>여러 절 메모는 구글 드라이브 동기화와 백업·복원에도 들어가, 안드로이드 앱(8.2.1 이상)과 서로 오갑니다.</li>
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
<li>${b(S.rmMenu)}: you can write one memo, with a title, date and time, for a run of consecutive verses. Select two or more verses and tap ${b(S.rmMenu)}, which appears next to the book and chapter bar. The memo appears as a folded box at the first verse of the range; tap it to open it. Turn on ${b(S.rmLink)} in the memo window to show, inside the box, the memos you wrote on each verse of the range. For details, see ☰ → ${b(S.help)} → FAQ: 'How do I use multi-verse memos?'</li>
<li>${b(S.rmGather)}: when you select two or more verses that have memos, ${b(S.rmGather)} appears too. Copy or link those memos into one multi-verse memo, or add them to an existing one.</li>
<li>Tap the title of ${b(S.myMemos)} and choose ${b(S.rmListName)} to see only multi-verse memos. Multi-verse memos always show whatever memo book you choose.</li>
<li>With ${b(S.searchKinds[1])} on in ${b(S.search)}, multi-verse memos are searched too. Memo results show only the text around the word you searched for. Tapping one no longer jumps to the verse; it opens the whole memo in a window, where ${b(S.cmtGoVerse)} takes you to the verse and you can select and copy the text.</li>
<li>Multi-verse memos are included in Google Drive sync and in backup and restore, so they go back and forth with the Android app (8.2.1 or later).</li>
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
<li>${b(S.rmMenu)}：続いた複数の節に、タイトル・日付・時刻をつけたメモを1つ書けます。節を2つ以上選ぶと書名・章のバーの横に出る ${b(S.rmMenu)} を押してください。メモは範囲の最初の節に折りたたんだ枠で出て、押すと開きます。メモのウィンドウで ${b(S.rmLink)} をオンにすると、範囲内の節ごとに書いたメモが枠の中に一緒に出ます。詳しい使い方は ☰ → ${b(S.help)} → FAQ の「複数節メモはどう使いますか？」をご覧ください。</li>
<li>${b(S.rmGather)}：メモのある節を2つ以上選ぶと ${b(S.rmGather)} も出ます。そのメモをコピーまたは連動して1つの複数節メモにまとめたり、既にある複数節メモに追加したりできます。</li>
<li>${b(S.myMemos)} のタイトルを押して ${b(S.rmListName)} を選ぶと、複数節メモだけを見られます。複数節メモはどのメモ帳を選んでも常に表示されます。</li>
<li>${b(S.search)} で ${b(S.searchKinds[1])} をオンにすると複数節メモも検索します。メモの結果は検索した語のまわりだけを短く表示し、押してもその節へは移動せず、メモ全体がウィンドウで開きます。ウィンドウの ${b(S.cmtGoVerse)} でその節へ行け、文字を選んでコピーできます。</li>
<li>複数節メモはGoogleドライブ同期とバックアップ・復元にも含まれ、Androidアプリ（8.2.1以上）と行き来します。</li>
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
<li>${b(S.rmMenu)}：可以為連續的幾節寫一則附有標題、日期與時間的備忘。選擇兩節以上後，按書卷・章列旁出現的${b(S.rmMenu)}。備忘會以收合的方框出現在範圍的第一節，按一下就展開。在備忘視窗中開啟${b(S.rmLink)}，範圍內每一節寫的備忘會一起出現在方框裡。詳細用法請看 ☰ → ${b(S.help)} → FAQ 的「多節備忘怎麼用？」。</li>
<li>${b(S.rmGather)}：選擇兩節以上有備忘的經節時，也會出現${b(S.rmGather)}。可以把那些備忘複製或連動彙整成一則多節備忘，或接續到已有的多節備忘。</li>
<li>按${b(S.myMemos)}的標題並選擇${b(S.rmListName)}，就能只看多節備忘。不論選擇哪本備忘冊，多節備忘都會一直顯示。</li>
<li>在${b(S.search)}中開啟${b(S.searchKinds[1])}，也會搜尋多節備忘。備忘結果只顯示搜尋字詞前後的一小段，按一下不再前往該經節，而是在視窗中顯示整則備忘。在視窗中按${b(S.cmtGoVerse)}可前往該節，也能選取文字複製。</li>
<li>多節備忘也包含在 Google 雲端硬碟同步與備份・還原中，可與 Android 應用程式（8.2.1 以上）互通。</li>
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
<li>${b(S.rmMenu)}：可以为连续的几节写一则附有标题、日期与时间的备忘。选择两节以上后，按书卷・章列旁出现的${b(S.rmMenu)}。备忘会以收合的方框出现在范围的第一节，按一下就展开。在备忘视窗中开启${b(S.rmLink)}，范围内每一节写的备忘会一起出现在方框里。详细用法请看 ☰ → ${b(S.help)} → FAQ 的「多节备忘怎么用？」。</li>
<li>${b(S.rmGather)}：选择两节以上有备忘的经节时，也会出现${b(S.rmGather)}。可以把那些备忘复制或连动汇整成一则多节备忘，或接续到已有的多节备忘。</li>
<li>按${b(S.myMemos)}的标题并选择${b(S.rmListName)}，就能只看多节备忘。不论选择哪本备忘册，多节备忘都会一直显示。</li>
<li>在${b(S.search)}中开启${b(S.searchKinds[1])}，也会搜寻多节备忘。备忘结果只显示搜寻字词前后的一小段，按一下不再前往该经节，而是在视窗中显示整则备忘。在视窗中按${b(S.cmtGoVerse)}可前往该节，也能选取文字复制。</li>
<li>多节备忘也包含在 Google 云端硬碟同步与备份・还原中，可与 Android 应用程式（8.2.1 以上）互通。</li>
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
<li>${b(S.rmMenu)}: puede escribir una sola nota, con título, fecha y hora, para una serie de versículos seguidos. Elija dos o más versículos y toque ${b(S.rmMenu)}, que aparece junto a la barra de libro y capítulo. La nota aparece como un recuadro cerrado en el primer versículo del rango; tóquelo para abrirlo. Active ${b(S.rmLink)} en la ventana de la nota para ver, dentro del recuadro, las notas que escribió en cada versículo del rango. Para más detalles, vea ☰ → ${b(S.help)} → FAQ: «¿Cómo uso las notas de varios versículos?».</li>
<li>${b(S.rmGather)}: al elegir dos o más versículos con notas, también aparece ${b(S.rmGather)}. Copie o vincule esas notas en una sola nota de varios versículos, o añádalas a una que ya existe.</li>
<li>Toque el título de ${b(S.myMemos)} y elija ${b(S.rmListName)} para ver solo las notas de varios versículos. Estas notas se muestran siempre, sea cual sea el cuaderno elegido.</li>
<li>Con ${b(S.searchKinds[1])} activado en ${b(S.search)}, también se buscan las notas de varios versículos. Los resultados de notas muestran solo el texto alrededor de la palabra buscada. Al tocar uno, ya no se va al versículo: la nota completa se abre en una ventana, donde ${b(S.cmtGoVerse)} lleva al versículo y se puede seleccionar y copiar el texto.</li>
<li>Las notas de varios versículos entran en la sincronización con Google Drive y en la copia de seguridad y restauración, así que van y vienen con la app Android (8.2.1 o posterior).</li>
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
<li>${b(S.rmMenu)}: você pode escrever uma única nota, com título, data e hora, para uma sequência de versículos seguidos. Escolha dois ou mais versículos e toque em ${b(S.rmMenu)}, que aparece ao lado da barra de livro e capítulo. A nota aparece como uma caixa fechada no primeiro versículo do intervalo; toque nela para abri-la. Ative ${b(S.rmLink)} na janela da nota para ver, dentro da caixa, as notas que você escreveu em cada versículo do intervalo. Para mais detalhes, veja ☰ → ${b(S.help)} → FAQ: "Como uso as notas de vários versículos?".</li>
<li>${b(S.rmGather)}: ao escolher dois ou mais versículos com notas, ${b(S.rmGather)} também aparece. Copie ou vincule essas notas numa só nota de vários versículos, ou acrescente-as a uma que já existe.</li>
<li>Toque no título de ${b(S.myMemos)} e escolha ${b(S.rmListName)} para ver só as notas de vários versículos. Elas aparecem sempre, qualquer que seja o caderno escolhido.</li>
<li>Com ${b(S.searchKinds[1])} ativado em ${b(S.search)}, as notas de vários versículos também são pesquisadas. Os resultados de notas mostram só o texto em volta da palavra procurada. Ao tocar num deles, o app não vai mais para o versículo: a nota inteira abre numa janela, onde ${b(S.cmtGoVerse)} leva ao versículo e dá para selecionar e copiar o texto.</li>
<li>As notas de vários versículos entram na sincronização com o Google Drive e no backup e restauração, e vão e vêm com o app Android (8.2.1 ou posterior).</li>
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
<li>${b(S.rmMenu)} : vous pouvez écrire une seule note, avec un titre, une date et une heure, pour une suite de versets qui se suivent. Choisissez au moins deux versets et touchez ${b(S.rmMenu)}, qui apparaît à côté de la barre du livre et du chapitre. La note apparaît comme un encadré replié au premier verset de la plage ; touchez-le pour l’ouvrir. Activez ${b(S.rmLink)} dans la fenêtre de la note pour voir, dans l’encadré, les notes que vous avez écrites sur chaque verset de la plage. Pour les détails, voyez ☰ → ${b(S.help)} → FAQ : « Comment utiliser les notes sur plusieurs versets ? ».</li>
<li>${b(S.rmGather)} : quand vous choisissez au moins deux versets qui ont des notes, ${b(S.rmGather)} apparaît aussi. Copiez ou liez ces notes dans une seule note sur plusieurs versets, ou ajoutez-les à une note qui existe déjà.</li>
<li>Touchez le titre de ${b(S.myMemos)} et choisissez ${b(S.rmListName)} pour ne voir que ces notes. Elles s’affichent toujours, quel que soit le carnet choisi.</li>
<li>Avec ${b(S.searchKinds[1])} activé dans ${b(S.search)}, les notes sur plusieurs versets sont aussi recherchées. Les résultats de notes ne montrent que le texte autour du mot cherché. En touchant un résultat, l’app ne va plus au verset : la note entière s’ouvre dans une fenêtre, où ${b(S.cmtGoVerse)} mène au verset et où vous pouvez sélectionner et copier le texte.</li>
<li>Les notes sur plusieurs versets sont comprises dans la synchronisation Google Drive et dans la sauvegarde et la restauration : elles passent de l’application Android (8.2.1 ou plus récente) au web et inversement.</li>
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
