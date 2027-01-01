// 화면 문구. 앱과 같은 7개 언어(ko, en, ja, zh 번체, zh-CN 간체, es, pt)와 웹에만 있는 fr(앱에 없어 en에서 번역).
// 언어마다 키가 모두 같아야 한다(tests/strings.test.js가 확인).
// 앱 strings.xml에 있는 문구는 그대로 썼다(주석에 앱 이름). 나머지는 웹에서 새로 만든 문구.

const STRINGS = {
  ko: {
    listLoading: '목록 받는 중…',
    ilMenu: '원문분해보기', // menu_interlinear
    ilButton: '원문분해', // 절 동작 바 단추(좁아 짧게)
    ilText: '다른 역본 보기', // menu_interlinear_text
    ilLayers: '분해 항목 선택', // menu_interlinear_layers
    ilMoveUp: '위로', // interlinear_move_up
    ilMoveDown: '아래로', // interlinear_move_down
    ilParallel: '함께 읽을 성경·주석 선택', // menu_interlinear_parallel
    ilEmpty: '원문 분해 데이터가 없습니다. 여기를 눌러 받으세요.', // text_interlinear_empty
    ilNoMemo: '이 절은 본문 화면과 절 번호가 달라 여기서는 메모를 쓸 수 없습니다.', // text_interlinear_no_memo
    ilNoDict: '사전이 없습니다. “원문·분해 항목 받기”에서 받으세요.', // text_interlinear_no_dict
    ilFullscreen: '전체 화면', // text_interlinear_fullscreen
    cmtMenu: '주석 보기', // menu_commentary
    cmtButton: '주석', // text_interlinear_commentary_button(동작 바는 자리가 좁아 짧은 것)
    cmtNone: '이 절에는 주석이 없습니다.', // text_commentary_none
    cmtChapter: '장 개요', // text_commentary_chapter_intro
    cmtBook: '책 해설', // text_commentary_book_intro
    cmtPref: '주석', // text_pref_commentary
    cmtPrefNone: '선택한 주석 없음', // text_pref_commentary_none
    cmtPrefDialog: '팝업에 보일 주석 (위에 있는 것부터)', // text_pref_commentary_dialog
    groupCmt: '주석·원문분해 팝업 설정', // text_title_pref_commentary
    popupBg: '주석·원문분해·사전 팝업 배경', // text_pref_popup_bg
    popupBgSame: '본문과 같게', // text_popup_bg_same
    popupBgSlight: '살짝 다르게', // text_popup_bg_slight
    popupBgStrong: '뚜렷하게', // text_popup_bg_strong
    dictPos: '원문분해 사전 위치', // text_pref_dict_position
    dictPosTop: '본문 화면 맨 위', // text_dict_pos_top
    dictPosPopup: '팝업 바로 위', // text_dict_pos_popup
    dictPosBottom: '본문 화면 맨 아래', // text_dict_pos_bottom
    popupHeight: '팝업 최대 높이', // text_pref_commentary_height
    popupFixed: '팝업 높이 고정', // text_pref_commentary_fixed
    popupFixedHint: '켜면 주석 길이와 상관없이 늘 고른 높이로 엽니다. 끄면 내용만큼만(고른 높이까지) 커집니다.', // text_pref_commentary_fixed_summary
    popupCross: '장 끝에서 이전·다음 장으로', // text_pref_commentary_cross
    popupCrossHint: '◀ ▶를 눌러 이 장에 더 볼 주석이 없으면, 주석이 있는 이전·다음 장으로 본문을 옮깁니다.', // text_pref_commentary_cross_summary
    popupPlace: '옮긴 절을 팝업 바로 위에 보이기', // text_pref_commentary_place
    popupPlaceHint: '◀ ▶나 링크로 다른 절로 옮길 때, 그 절이 팝업 바로 위에 오도록 본문을 움직입니다.', // text_pref_commentary_place_summary
    cmtNoMoreChapter: '다른 장에는 주석이 더 없습니다.', // text_commentary_no_more_chapter
    ilNoMoreChapter: '다른 장에는 원문이 더 없습니다.', // text_interlinear_no_more_chapter
    cmtGoVerse: '그 절로 가기', // text_commentary_go_verse
    cmtOriginal: '원문', // text_commentary_original_tab
    ilDownload: '원문·분해 항목 받기', // text_interlinear_download
    ilCommons: '공통 (사전)', // text_interlinear_commons
    ilSecInterlinear: '원문분해', // text_dl_tab_interlinear(받기 창의 묶음 제목, 앱은 데이터 관리 탭)
    ilSecOther: '기타(연구용)', // text_dl_tab_other(외경·번호가 다른 본문 등 연구용 본문)
    dlTabBible: '성경', // text_dl_tab_bible
    dlTabCommentary: '주석', // text_dl_tab_commentary
    dlEmpty: '해당하는 데이터가 없습니다', // text_dl_empty
    dlSearchHint: '이름이나 코드로 찾기', // text_dl_search_hint
    dlStates: ['전체', '받은 것', '업데이트 있음', '안 받은 것'], // text_dl_state_all·installed·update·new
    dlUpdates: (n) => `업데이트 ${n}개`, // text_dl_updates
    dlUpdateAll: '모두 업데이트', // text_dl_update_all
    dlAllLangs: '모든 언어', // text_dl_all_languages
    dlLangOther: '기타', // text_dl_lang_other
    dlGet: (n, s) => `받기 ${n}개 (${s})`, // text_dl_get
    dlGetNone: '받을 것을 고르세요', // text_dl_get_none
    dlLongPress: '받은 항목을 꾹 누르면(PC는 오른쪽 클릭) 여러 개를 골라 지울 수 있습니다', // text_dl_long_press_delete
    dlDeleteN: (n, s) => `지우기 ${n}개 (${s})`, // text_dl_delete_n
    dlDeleteNone: '지울 항목을 고르세요', // text_dl_delete_none
    dlDeleteMany: (n) => `${n}개를 이 기기에서 지울까요?`, // text_dl_delete_many_confirm
    dlDeletedN: (n) => `${n}개를 지웠습니다`, // text_dl_deleted_n
    ilGet: (n) => `받기 (${n})`, // text_interlinear_get
    ilOtOriginal: '구약 원문', // text_interlinear_ot_original
    ilNtOriginal: '신약 원문', // text_interlinear_nt_original
    ilGetOriginal: (s) => `${s} 데이터를 받으세요.`, // text_original_get
    ilInstalled: '설치됨', // text_interlinear_installed
    ilDeleteConfirm: (name) => `기기에서 “${name}”을(를) 삭제할까요?`, // text_interlinear_delete_confirm
    ilDeleteWith: (n) => `이 원문에 얹은 분해 항목 ${n}개도 함께 삭제됩니다.`, // text_interlinear_delete_with
    ilDeleted: '삭제했습니다', // text_interlinear_deleted
    ilUpdate: '업데이트 있음', // text_interlinear_update
    dlUpdate: '업데이트 있음', // 성경다운로드의 받아 둔 역본 업데이트(원문분해 ilUpdate와 같은 문구)
    ilNeedText: '원문을 함께 받아야 합니다', // text_interlinear_need_text
    ilListFailed: (msg) => `목록을 받지 못했습니다: ${msg}`, // text_interlinear_list_failed
    ilDone: (n) => `${n}개를 받았습니다`, // text_interlinear_done
    ilFailed: (msg) => `받지 못했습니다: ${msg}`, // text_interlinear_failed
    ilLoading: '목록을 불러오는 중…', // text_interlinear_loading
    ilDownloading: (i, n) => `받는 중 ${i}/${n}`, // text_interlinear_downloading
    ilBack: '본문으로 돌아가기',
    ilNoVerse: '이 절의 원문 분해 데이터가 없습니다',
    ilStorage: '이 주소에서는 파일을 보관할 수 없어 받을 수 없습니다(https 주소에서만 됩니다).',
    listFailed: '역본 목록을 받지 못했습니다',
    downloading: '다운로드 중...', // text_downloading
    missingVerse: '(없음)', // text_not_exist_verses
    ot: '구약', // text_ot
    nt: '신약', // text_nt
    textSize: '본문 글자 크기', // text_pref_textsize_preferences
    smaller: '작게',
    larger: '크게',
    prev: '이전 장',
    next: '다음 장',
    pickBook: '책 고르기',
    pickChapter: '장 고르기',
    pickVerse: '절 고르기',
    versePos: (now, last) => `${last}절 중 ${now}절`, // 절 단추를 읽어 줄 때
    readCheck: '이 장을 읽음으로 표시',
    checkedAsRead: '읽음으로 표시합니다.', // text_checked_as_read_in_chapter_list
    uncheckedRead: '읽음표시를 해제합니다.', // text_release_as_unread_in_chapter_list
    checkedAllTrans: '선택된 모든 역본을 읽음으로 표시합니다.', // text_checked_all_trans
    uncheckedAllTrans: '선택된 모든 역본의 읽음표시를 해제합니다.', // text_ubchecked_all_trans
    readCheckFailed: '읽음 표시를 저장하지 못했습니다',
    readStats: '성경읽기통계', // menu_read_check_table
    statsTotal: '전체', // text_total
    statsValue: (read, total, pct) => `${read} / ${total}장 · ${pct}%`, // 앱 StatAdapter
    statsReset: '읽기통계초기화', // menu_init_read_check
    statsResetConfirm: (name) => `${name}의 읽음 표시를 모두 지울까요?`,
    statsResetDone: '읽기통계를 초기화 하였습니다.', // text_initiated_reading_statistics
    backToBooks: '책 목록',
    close: '닫기',
    version: '역본',
    pickVersions: '함께 읽을 성경·주석 선택', // menu_interlinear_parallel(앱 통합 보기와 같은 이름, 2026-12-19 JC)
    pickOneVersion: '읽을 성경 선택', // menu_interlinear_text(앱 통합 보기와 같은 이름, 2026-12-19 JC)
    mainBibleIs: (name) => `읽을 성경: ${name}`, // text_main_bible_is(함께 읽을 성경 창 맨 위 고정 줄)
    parallelClearAll: '모두 해제', // text_parallel_clear_all
    colorTitle: '역본 본문 글자 색상', // color_dialog_ver_text_color(함께 읽을 성경 창의 색 점)
    colorDefault: '초기화', // alert_dialog_basic
    colorSaveAsk: '바뀐 색과 글자 모양을 저장할까요?', // text_color_save_changes
    colorDiscard: '저장 안 함', // memo_discard_changes
    styleShortName: '짧은 이름', // text_style_short_name
    styleShortHelp: '이 성경 줄 앞에 보일 이름입니다. 비우면 원래 이름을 씁니다.', // text_style_short_name_help(웹 화면 이름이 없는 '통합 보기에서'는 뺌)
    styleBold: '굵게', // text_style_bold
    styleItalic: '기울임', // text_style_italic
    styleSize: (n) => `크기 ${n}%`, // text_style_size
    styleBox: (n) => `상자 최대 높이 ${n}%`, // text_style_box_height
    fontDefault: '기본 (기기 글꼴)', // text_style_font_default(웹은 기기)
    fontLabel: '글꼴', // text_style_font
    fontTitle: '글꼴 고르기', // text_font_title
    fontImport: '파일에서 불러오기 (.ttf, .otf)', // text_font_import
    fontImportFailed: '글꼴 파일이 아니거나 읽을 수 없습니다.', // text_font_import_failed
    fontDeleteConfirm: (name) => `${name} 글꼴 파일을 이 기기에서 지울까요? 이 글꼴을 쓰던 성경은 기본 글꼴로 보입니다.`, // text_font_delete_confirm
    fontKindSerif: '명조·바탕', // text_font_kind_serif
    fontKindSans: '고딕', // text_font_kind_sans
    fontKindHand: '손글씨', // text_font_kind_hand
    fontGroupLatin: '라틴 문자 (영어·유럽 언어 등)', // text_font_group_latin
    fontGroupCyrillic: '키릴 문자 (러시아어 등)', // text_font_group_cyrillic
    fontOther: '다른 언어 글꼴', // text_font_other_languages
    fontShowOther: '다른 언어 글꼴 보기', // text_font_show_other_languages
    parNames: '함께 읽을 성경 이름', // text_pref_parallel_names(앱 parallel_names_preference)
    parNamesPos: '이름 위치', // text_pref_parallel_names_pos
    parNamesHelp: '본문 화면과 원문분해보기에서 읽을 성경과 함께 읽을 성경 줄마다 어느 역본인지 이름을 보여 줍니다. 함께 읽을 성경이 있을 때만 보입니다.', // text_pref_parallel_names_summary('통합 보기' 자리를 본문 화면과 원문분해보기로, 2026-12-21 역본명 보이기를 대신함)
    parNamesLink: (v) => `성경 이름 표시: ${v}`, // text_parallel_names_link
    parNamesWhens: { 0: '표시 안 함', 1: '장 첫 절에만', 3: '화면마다 한 번', 2: '모든 절에' }, // entries_parallel_names(값 0·1·3·2)
    parNamesWheres: { inline: '글 앞에', line: '절 위 한 줄로' }, // entries_parallel_names_pos
    barBottom: '책·장·절 바를 아래에 표시', // text_pref_header_bottom
    viewerSettings: '본문화면설정', // text_title_pref_1
    groupScreen: '화면 구성', // pref_group_screen
    settingsMenu: '설정', // menu_settings
    prefThemeText: '테마와 글자', // text_title_pref_theme_text
    prefMemo: '메모 설정', // text_title_pref_memo
    prefList: '목록 관리', // text_title_pref_2
    groupReading: '읽음 기록', // pref_group_reading
    back: '뒤로', // 설정 하위 화면의 ← (앱은 시스템 뒤로)
    prefMenu: '메뉴 설정', // text_title_pref_5
    menuMain: '메인 메뉴', // text_pref_menu_main
    menuAlwaysShown: '(항상 보임)', // text_menu_always_shown
    menuReset: '기본값으로', // text_menu_reset
    menuMainHint: '☰ 메뉴에서 보일 항목을 고르고, 오른쪽 =를 끌어 차례를 정합니다. (항상 보임) 항목은 숨길 수 없습니다.', // text_pref_menu_main_summary를 웹에 맞춤(통합 보기·숨길 수 없는 항목 이름 대신)
    menuReverse: '바가 아래일 때 메인 메뉴 뒤집기', // 앱 text_pref_menu_reverse
    menuReverseHint: '책·장·절 바를 아래에 두었을 때 ☰ 메뉴를 거꾸로 보여 맨 앞 항목이 바 바로 위에 옵니다.', // 앱 text_pref_menu_reverse_summary
    menuIcons: '아이콘으로 보기', // 앱 text_pref_menu_icons
    quickMenu: '퀵 메뉴', // 웹에만(2026-12-19 JC)
    quickMenuHint: '책·장·절 바에 둘 기능을 고릅니다. 하나만 고르면 그 단추가 바에 바로 나오고, 둘 이상이면 ⚡\uFE0E 단추를 눌렀을 때 고른 것이 한 줄로 펼쳐집니다. 사용 중 목록에서 오른쪽 손잡이(=)를 끌면 순서가 바뀝니다. 아래 묶음에서 체크한 것은 ‘체크한 것 모으기’를 누르면 사용 중 끝으로 올라갑니다. 하나도 고르지 않으면 단추를 숨깁니다.',
    quickSettings: '퀵 메뉴 설정',
    quickDrag: '순서 바꾸기',
    quickHelp: "퀵 메뉴 설명",
    dataInfo: "데이터 설명",
    // 퀵 메뉴 설정 줄마다 ? 설명(2026-12-20 JC, 앱 quick_menu_descriptions와 같은 뜻, 웹 기능에 맞춤)
    quickAbout: {
      search: "성경 검색을 엽니다.",
      text: "본문으로 읽을 성경을 고르는 창을 엽니다.",
      parallel: "함께 읽을 성경·주석을 고르는 창을 엽니다.",
      parallel_on: "고른 함께 읽을 성경·주석·원문분해를 고른 채로 숨기거나 다시 보입니다. 눈 아이콘이면 숨겨져 있고, 빗금 눈이면 보이는 중입니다.",
      original: "지금 장을 원문분해보기로 엽니다.",
      font: "글자 크기 밀대를 엽니다. 끌거나 +/−를 눌러 바꿉니다.",
      memo: "메모 모드를 켜고 끕니다. 켜져 있는 동안 절을 누르면 바로 메모를 씁니다. 빗금 아이콘이면 켜져 있는 것입니다.",
      bookmark: "지금 절을 책갈피에 더합니다. 이 절에 책갈피가 있으면 색칠된 아이콘이고, 누르면 책갈피를 지웁니다.",
      layers: "원문분해 본문에 보일 분해 항목을 고르는 창을 엽니다. 원문분해 데이터가 있을 때만 보입니다.",
      line_gap: "본문 줄 간격을 좁게 → 보통 → 조금넓게 → 넓게 → 아주넓게 차례로 바꿉니다.",
      verse_gap: "절 사이 간격을 없음부터 아주넓게까지 차례로 바꿉니다.",
      memo_mark: "메모를 숨겼을 때 메모가 있는 절의 번호 옆에 연필을 보입니다. 빗금 아이콘이면 켜져 있는 것입니다.",
      night: "밤 색(짙은 바탕, 흐린 글자, 낮춘 메모·형광펜 색)으로 바꾸고 단추도 그 색을 따릅니다. 끄면 켜기 전 색으로 돌아갑니다. 켜져 있는 동안 바의 퀵 메뉴 단추는 달 모양입니다. 빗금 아이콘이면 켜져 있는 것입니다.",
      theme_next: "테마를 차례로 바꿉니다. 아이콘은 다음 테마의 바탕색과 글자색입니다.",
      bookmarks: "책갈피 목록을 엽니다.",
      highlights: "형광펜을 칠한 절 목록을 엽니다.",
      memos: "메모 목록을 엽니다.",
      read_table: "성경 읽기 통계를 엽니다.",
      download: "다운로드 창을 마지막으로 보던 탭으로 엽니다. 성경·주석·원문분해·연구용 데이터를 받고, 업데이트하고, 지울 수 있습니다.",
      fullscreen: "브라우저를 전체 화면으로 바꿔 주소창과 시스템 바를 숨깁니다. 다시 누르거나 뒤로 가기로 나옵니다. 빗금 아이콘이면 켜져 있는 것입니다.",
      keep_on: "읽는 동안 화면이 꺼지지 않게 합니다. 빗금 아이콘이면 켜져 있는 것입니다.",
      nav: "이동 버튼(한 화면·장·최근목록 이동)을 어떻게 보일지 차례로 바꿉니다.",
      swipe: "본문을 옆으로 밀어 이전 장·다음 장으로 넘깁니다. 빗금 아이콘이면 켜져 있는 것입니다.",
      swipe_anim: "옆으로 밀어 장을 넘길 때 장이 손가락을 따라 움직이는 애니메이션을 켜고 끕니다. 빗금 아이콘이면 켜져 있는 것입니다.",
      audio_read: "오디오 성경이나 음성 읽기가 장 끝까지 읽으면 읽음 체크를 저절로 합니다. 빗금 아이콘이면 켜져 있는 것입니다.",
      divider: "절과 절 사이에 가는 선을 긋습니다. 빗금 아이콘이면 켜져 있는 것입니다.",
      words_ltr: "히브리어처럼 오른쪽부터 쓰는 원문 단어를 왼쪽부터 놓기를 켜고 끕니다. 빗금 아이콘이면 켜져 있는 것입니다. 처음 값은 기기(브라우저) 언어가 왼쪽부터 쓰는 언어면 켜짐입니다.",
      scroll_handle: "주석·원문분해 상자가 있을 때 화면 전체를 스크롤하는 원(스크롤 손잡이)을 켜고 끕니다. 빗금 아이콘이면 켜져 있는 것입니다.",
      ruby: '발음(병음·후리가나) 크기를 끔 → 50% → 60% → 70% → 80% → 끔 차례로 바꿉니다. 和合本简体拼音이나 口語訳(ふりがな)를 받아 두었을 때 나옵니다.',
      app_font: '앱 글꼴을 돌려 가며 바꿉니다: 적용 안 함 → 화면 글씨에(메뉴·목록·창 글씨를 읽을 성경 글꼴로) → 모든 역본까지(함께 읽을 성경·원문분해·주석 본문도). 설정 테마와 글자의 앱 글꼴과 같습니다.',
      bar_bottom: "책·장·절 바를 화면 아래나 위로 옮깁니다. 화살표는 옮겨 갈 쪽입니다.",
      verse_after_book: "책 버튼으로 책과 장을 고른 뒤 절 선택 창도 이어서 열지 정합니다. 빗금 아이콘이면 켜져 있는 것입니다.",
      one_column: "여러 역본을 볼 때 1단(아래로)과 여러 단(나란히) 사이에서 바꿉니다. 2단 아이콘이면 지금 1단이고, 누르면 여러 단이 됩니다.",
      par_names: "함께 읽을 성경 이름을 언제 보일지(표시 안 함, 장 첫 절에만, 화면마다 한 번, 모든 절에) 다음 값으로 바꾸고, 바뀐 값을 알려 줍니다.",
      par_names_pos: "함께 읽을 성경 이름을 글 앞에 둘지 절 위 한 줄로 둘지 바꾸고, 바뀐 값을 알려 줍니다.",
      settings: "설정을 엽니다.",
      quick: "이 퀵 메뉴 설정을 엽니다. 바에서 바로 퀵 메뉴를 바꿀 수 있습니다.",
    },
    quickMemo: '메모 모드 켜고 끄기', // 웹에만(퀵 메뉴)
    quickOnOff: (n, on) => `${n}: ${on ? '켬' : '끔'}`, // 앱 text_quick_on/off(퀵 메뉴 설정 단추 안내)
    nightMode: "야간모드", // 앱 퀵 메뉴 이름(quick_menu_entries)
    themeNext: "테마 차례로 바꾸기",
    keepOn: "화면 꺼지지 않게",
    quickKeepOpen: '버튼을 누른 뒤에도 퀵 메뉴 열어 두기', // text_quick_keep_open
    quickInUse: '사용 중', // text_quick_in_use
    quickGroups: ['성경·원문', '글자·화면 색', '메모', '읽기 도우미', '화면·조작', '목록·화면 열기'], // text_quick_group_*
    quickRemoveUnchecked: '해제한 것 빼기', // text_quick_remove_unchecked
    quickGather: '체크한 것 모으기', // text_quick_checked_first
    quickFullscreen: "전체화면보기",
    bookmarkRemoved: (ref) => `${ref} 책갈피를 지웠습니다.`, // text_bookmark_removed
    keepOnFailed: "이 브라우저에서는 화면을 켜 둘 수 없습니다.", // 웹에만(Screen Wake Lock이 안 될 때)
    parallelToggle: '함께 읽을 성경 보기/숨기기', // 앱 menu_parallel_toggle(퀵 메뉴)
    quickNone: '없음(단추 숨김)', // 아무것도 고르지 않았을 때 메뉴 설정 줄 아래
    menuDragItem: (name) => `${name} 옮기기 (끌거나 ↑ ↓ 키)`, // 메뉴 설정 손잡이 =의 이름(화면 읽기용)
    oneColumnHint: '끄면 화면 폭에 맞춰 2단 이상으로 나란히 봅니다. 넓은 화면에서는 여러 역본이 한 줄에 섭니다.',
    versionBookNames: '역본의 책 이름',
    versionBookNamesHint: '보고 있는 성경 파일에 책 이름이 들어 있으면 그 이름으로 봅니다. 여러 역본을 볼 때는 첫 역본을 따릅니다.',
    fontColor: '글자색', // text_pref_fontcolor
    bgColor: '배경색', // text_pref_bgcolor
    theme: '테마', // text_pref_theme
    themeCustom: '사용자 지정', // text_theme_custom
    themeExtra: '메모·형광펜 색도 함께 바꾸기', // text_theme_apply_extra
    readerThemes: { black: '검정', darkgray: '짙은 회색', navy: '남색 밤', white: '흰색', sepia: '세피아', lightgray: '연한 회색', green: '눈 보호 녹색' }, // text_theme_<key>(앱 ReaderTheme)
    memoColor: '메모 색', // text_pref_memocolor
    colorSample: '태초에 하나님이 천지를 창조하시니라',
    colorReset: '기본 색으로',
    groupHighlight: '형광펜 설정', // text_title_pref_highlight
    hlStyle: '형광펜 모양', // text_pref_underline_preferences
    hlStyleHint: '형광펜을 칠한 절이 어떻게 보일지 고릅니다. 여러 개를 함께 고를 수 있습니다.', // text_pref_underline_preferences_summary
    hlStyles: ['배경 칠하기(형광펜)', '밑줄', '글자색', '굵게'], // entries_highlight_style(highlightStyle.STYLES 차례)
    hlColor: '형광펜 색', // text_pref_highlightcolor
    hlTextColor: '밑줄·글자 색', // text_pref_underlinecolor
    hlNeedOne: '형광펜 모양을 하나 이상 골라 주세요.', // text_highlight_style_need_one
    groupNav: '이동과 터치', // pref_group_navigation
    navBar: '이동 버튼 표시', // text_pref_navigation_bar_preference
    navBarHint: '본문 위에 이동 버튼을 보입니다.',
    navPos: '이동 버튼 위치', // 웹에만 있는 설정
    navPositions: {
      'right-middle': '오른쪽 가운데',
      'right-bottom': '오른쪽 아래',
      'left-middle': '왼쪽 가운데',
      'left-bottom': '왼쪽 아래',
    },
    lineSpacing: '본문 줄 간격', // text_pref_linespacing_preferences(앱 entries_line_spacing)
    lineSpacings: ['좁게', '보통', '조금넓게', '넓게', '아주넓게'],
    verseSpacing: '절 사이 간격', // text_pref_versespacing_preferences
    verseSpacings: ['없음(줄 간격과 같게)', '좁게', '보통', '조금넓게', '넓게', '아주넓게'],
    verseDivider: '절 구분선 사용', // text_pref_versedivider
    verseDividerHint: '본문화면에 절 구분선을 출력합니다.',
    wordsLtr: '원문 단어 왼쪽부터',
    wordsLtrHint: '히브리어처럼 오른쪽부터 쓰는 원문분해 단어도 첫 단어를 왼쪽에 두고 오른쪽으로 놓습니다(낱말 안의 글자는 그대로). 처음 값은 기기(브라우저) 언어를 따릅니다. 절 번호 위치·절 정렬이 자동이면 이 설정을 따릅니다.',
    rubySize: '발음 표시', // 앱 text_pref_ruby(설정 '발음 표시' 크기)
    rubySizeHint: '和合本简体拼音이나 口語訳(ふりがな)를 받아 두면 和合本(간체) 글자 위에 병음, 口語訳 글자 위에 후리가나를 보입니다. 크기는 본문 글자 대비로 고르고, 끔이면 보이지 않습니다.', // 앱 text_pref_ruby_summary
    rubyOff: '끔', // 앱 text_ruby_off
    appFont: '앱 글꼴', // 앱 text_pref_app_font(2027-01-01 JC)
    appFontHint: '읽을 성경에 정한 글꼴(색 점 창의 글꼴)을 메뉴·목록·창 글씨에 씁니다. ‘모든 역본까지’면 함께 읽을 성경·원문분해·주석 본문도 같은 글꼴입니다. 읽을 성경에 글꼴을 정하지 않았으면 기본 글꼴 그대로입니다.',
    appFontOptions: ['적용 안 함', '화면 글씨에', '모든 역본까지'], // off · ui · all
    appFontNone: (n) => `읽을 성경(${n})에 정한 글꼴이 없습니다. 그 역본의 색 점을 눌러 글꼴을 고르세요.`,
    scrollHandle: "스크롤 손잡이", // text_scroll_handle
    scrollHandleHint: "주석·원문분해 상자가 화면에 있으면 작은 원이 나옵니다. 원을 끌면 상자 안이 아니라 화면 전체가 스크롤됩니다. 꾹 눌러 옮길 수 있고, 아래 휴지통에 놓으면 꺼집니다.", // text_scroll_handle_summary
    scrollHandleRemoved: "스크롤 손잡이를 껐습니다. 퀵 메뉴나 설정에서 다시 켤 수 있습니다.", // text_scroll_handle_removed
    numSide: '절 번호 위치', // 웹에만 있는 설정(테마와 글자)
    numSides: { auto: '자동(오른쪽부터 읽는 역본은 오른쪽)', left: '왼쪽', right: '오른쪽' },
    verseAlign: '절 정렬',
    verseAligns: {
      auto: '자동(오른쪽부터 읽는 역본은 오른쪽 정렬)', left: '왼쪽 정렬', right: '오른쪽 정렬',
      center: '가운데 정렬',
    },
    navBarOptions: { // entries_navigation_bar (값은 앱 entryvalues_navigation_bar)
      1: '네비게이션바 숨기기',
      2: '한 화면 이동 버튼',
      3: '장 이동 버튼',
      5: '최근목록 이동 버튼',
      4: '화면 + 장 이동 버튼',
      6: '화면 + 최근목록 이동 버튼',
      7: '장 + 최근목록 이동 버튼',
      8: '화면 + 장 + 최근목록 이동 버튼',
    },
    navUnit: '위·아래 버튼으로 이동', // 앱은 "볼륨키로 이동"(text_pref_volumekey_preference)을 따른다
    navUnits: { verse: '한 절 이동', page: '한 화면(여러절) 이동', chapter: '한 장 이동' }, // entries_volumekey
    swipeChapter: '옆으로 밀어 장 넘기기', // text_pref_swipe_chapter
    swipeChapterHint: '본문을 왼쪽이나 오른쪽으로 밀면 다음 장이나 이전 장으로 넘어갑니다. 스크롤하다가 장이 넘어가는 일이 잦으면 끄세요.',
    swipeAnim: '장 넘김 애니메이션', // text_pref_swipe_anim(앱 8.0.9). 웹은 옆 장을 미리 그리지 않아 '손을 떼면 들어옵니다'
    swipeAnimHint: '옆으로 밀어 장을 넘길 때 지금 장이 손가락을 따라 밀려나고, 손을 떼면 옆 장이 들어옵니다. 빠르게 튕기면 조금만 밀어도 넘어갑니다. 느린 기기에서 끊기면 끄세요.',
    verseAfterBook: '책을 고른 뒤 절까지 선택', // text_pref_verse_after_book
    verseAfterBookHint: '책 버튼으로 책과 장을 고른 뒤 절 선택창도 이어서 엽니다', // text_pref_verse_after_book_summary
    newsUpdateTitle: '데이터 업데이트', // text_news_update_title
    noticeTitle: '공지', // help_notice(새 판 안내 창 제목)
    fullNotice: '공지 전체 보기', // text_news_full_notice(공지 창 → 도움말 공지 탭)
    newsBibleUpdates: (n) => `성경·주석 업데이트 ${n}개`, // text_news_bible_updates
    newsLayerUpdates: (n) => `원문분해 데이터 업데이트 ${n}개`, // text_news_layer_updates
    updateNotice: '데이터 업데이트 안내', // text_pref_update_notice
    updateNoticeHint: '앱을 열 때 일주일에 한 번 확인해서 업데이트할 성경·원문분해 데이터가 있으면 본문 화면에서 알려 줍니다', // text_pref_update_notice_summary
    ttsPlay: '현재 장 TTS 듣기', // text_launch_tts_player
    ttsPlayVerse: '고른 절부터 TTS 듣기', // text_launch_tts_player_for_a_verse (앱은 '꾹 누른 절'. 웹은 눌러서 고른 절이라 바꿈)
    ttsSpeed: (rate) => `읽기 속도 ${rate}`, // 읽는 동안 ▶ 단추(속도)를 읽어 줄 때
    ttsPause: '잠시 멈춤',
    ttsResume: '이어 듣기',
    ttsStop: '그만 듣기',
    ttsNoVoice: '이 언어의 목소리가 없습니다. 음성 데이터를 설치해 주세요.', // text_tts_no_voice
    ttsFailed: '이 장의 음성을 만들지 못했습니다.', // text_tts_failed
    groupTts: '음성(TTS) 설정', // text_title_pref_tts
    ttsButton: '오디오 버튼 표시', // text_pref_audio_button
    ttsButtonHint: '본문 화면에 오디오 버튼(▶)을 표시합니다. 끄면 오디오 기능을 사용하지 않습니다.', // text_pref_audio_button_summary (앱은 '본문 화면 위쪽에'. 웹은 바가 아래가 기본이라 뺐다)
    ttsReadCheck: '오디오 성경 자동 읽음 체크', // text_pref_autoaudioreadcheck_preference
    ttsReadCheckHint: '오디오 낭독이 끝난 후 다음 장으로 넘어갈 때, 자동으로 읽음 체크 실행합니다.', // text_pref_autoaudioreadcheck_preference_summary
    ttsVoice: '목소리', // text_pref_tts_voice
    ttsVoiceSummary: (lang, voice) => `현재 성경 언어: ${lang} / ${voice}`, // text_pref_tts_voice_summary
    ttsVoiceDefault: '폰 기본', // text_tts_voice_default
    ttsVoiceNetwork: '인터넷 필요', // text_tts_voice_network
    ttsVoiceItem: (n) => `목소리 ${n}`, // text_tts_voice_item
    ttsInstall: '음성 데이터 설치/관리', // text_pref_tts_install
    ttsInstallHint: '기기에 목소리를 더하는 방법을 봅니다.',
    ttsNoLanguage: '이 언어의 음성 데이터가 폰에 없습니다. 음성 데이터를 설치하시겠습니까?', // text_tts_no_language
    ttsOpenSettings: '음성 설치', // text_tts_open_settings
    navUp: '위로',
    navDown: '아래로',
    navBack: '최근목록 뒤로',
    navForward: '최근목록 앞으로',
    downAgain: '아래 버튼을 한 번 더 누르시면, 다음장으로 이동합니다.', // text_vol_down_next_chapter
    pickOneHint: '받은 역본과 직접 넣은 역본 중 하나를 골라 봅니다.',
    mainBibleOnly: '이 성경만 보기', // text_main_bible_only
    readTogether: '함께 읽기', // text_parallel_read_together
    pickVersionsHint: '받은 역본과 직접 넣은 역본입니다. 여러 역본을 고르면 고른 순서대로 나란히 봅니다.',
    oneColumn: '역본대조를 1단으로 보기', // text_pref_multilayout_preference
    ok: '확인', // alert_dialog_ok
    cancel: '취소', // alert_dialog_cancel
    delete: '삭제', // menu_delete
    downloaded: '받음',
    deleteConfirm: (name) => `받아 둔 "${name}"을(를) 지울까요? 다시 읽으려면 성경·주석 다운로드에서 다시 받아야 합니다.`,
    menu: '메뉴',
    help: '도움말', // menu_help
    helpFailed: '도움말을 불러오지 못했습니다',
    download: '성경·주석 다운로드', // menu_download
    downloadHint: '받을 역본을 고르고 다운로드를 누르세요. 받은 역본은 인터넷 없이도 읽을 수 있고, 역본대조보기에서 고를 수 있습니다.',
    downloadAll: (i, n) => `다운로드 중... (${i}/${n})`,
    downloadDone: '다운로드를 완료하였습니다.',
    downloadFailed: (names) => `받지 못했습니다: ${names}. 인터넷이 연결되어 있는지 확인 후, 다시 시도해 주세요.`, // txt_check_internet 앞부분
    noCache: '이 주소에서는 역본을 받아 둘 수 없어 읽을 때마다 받습니다.',
    moreVersions: '다른 역본 받기 (성경·주석 다운로드) ›',
    noVersions: '받은 성경이 없습니다. 성경·주석 다운로드에서 읽을 역본을 받으세요.',
    importTitle: '성경 파일 넣기 및 관리',
    noLocal: '직접 넣은 역본이 없습니다.',
    listOld: '역본 목록을 새로 받지 못해 전에 받은 목록을 보입니다',
    updateReady: '새 버전이 있습니다',
    updateApply: '새로 고침',
    dbBlocked: '다른 탭이나 앱 창에 열린 Lifove Bible을 닫아 주세요. 그래야 메모·형광펜을 쓸 수 있습니다.',
    noChapter: '이 역본에는 이 장이 없습니다',
    loadFailed: '본문을 불러오지 못했습니다',
    ref: (book, chapter) => `${book} ${chapter}장`,
    importFiles: '파일 넣기',
    importFolder: '폴더 넣기',
    importHint: '가지고 있는 성경 파일(.lfa, .bdf)을 넣거나 화면 아무 데나 끌어다 놓을 수 있습니다. 앱에서 내보낸 다운로드/LifoveBible/bible 폴더를 그대로 넣어도 됩니다. 다른 기기의 Lifove Bible 앱에서 보낸 역본 파일(.lifove)도 넣을 수 있습니다.',
    importing: '넣는 중...',
    imported: (names) => `넣었습니다: ${names}`,
    importFailed: (items) => `넣지 못했습니다: ${items}`,
    importNone: '성경 파일(.lfa, .bdf, .lifove)을 찾지 못했습니다',
    reasons: {
      notZip: '열 수 없는 파일',
      noChapters: '장 파일이 없음',
      badText: '본문 형식이 다름',
      storeFailed: '저장 실패',
      notLifove: '역본 파일(.lifove)이 아님',
      newerLifove: '더 새 판으로 만든 파일. 페이지를 새로 고쳐 주세요',
      badLifove: '파일이 깨졌거나 내용이 올바르지 않음',
    },
    localGroup: '직접 넣은 역본',
    localBadge: '직접 넣음',
    deleteLocalConfirm: (names) => `직접 넣은 "${[].concat(names).join('", "')}"을(를) 지울까요? 다시 보려면 파일을 다시 넣어야 합니다.`,
    localRename: (name) => `${name} 이름 바꾸기`,
    localRenamePrompt: (name, code) => `역본 이름을 입력하세요(${code}). 비워 두면 원래 이름(${name})으로 보입니다.`,
    localMissing: '직접 넣은 파일이 없어졌습니다. 파일을 다시 넣어 주세요',
    dropHere: '여기에 놓으면 성경 파일(.lfa, .bdf, .lifove)을 넣습니다',
    lifoveConfirm: (list) => `다음 역본을 추가할까요?\n\n${list}`, // ver_import_confirm_list
    lifoveReplace: '(이미 있어 바꿈)', // ver_import_replace_mark
    search: '검색', // label_search
    keywordA: '검색어A', // txt_hint_search
    keywordB: '검색어B', // txt_hint_search2
    searchRange: '검색 범위',
    searchVersion: '검색할 역본',
    themes: '주제별',
    rangeAll: '전체', // text_total
    themeNames: { // text_moses ~ text_rev
      moses: '모세오경(창,출,레,민,신)',
      hist: '역사서(여호수아-에스더)',
      poet: '시가서(욥,시,잠,전,아)',
      majProphet: '대선지서(사,렘,애,겔,단)',
      mnrProphet: '소선지서(호세아-말라기)',
      gospel: '복음서(마,막,눅,요)',
      ntHist: '신약역사서(행)',
      paulLetter: '바울서신전체(로마서-빌레몬서)',
      genLetter: '-일반서신(롬,고전/후,갈,살전/후)',
      prisonLetter: '-옥중서신(엡,빌,골,몬)',
      pastorLetter: '-목회서신(딤전/후,딛)',
      comLetter: '공동서신(히,약,벧전/후,요한123,유)',
      rev: '예언서(계)',
    },
    keywordRequired: '검색어A를 입력하세요.', // text_search_keyword_required
    keywordTooShort: '검색어A에 두 글자 이상 입력하세요.', // text_search_keyword_too_short
    searching: (book) => `검색중입니다. ${book}`, // text_searching
    noResult: '검색 결과가 없습니다.', // text_no_search_result
    found: (n) => `총 ${n}개 절을 찾았습니다.`, // text_total_count + text_found_verses
    searchKinds: ['성경', '메모', '주석'], // text_search_bible_check·memo_check·commentary_check (성경·메모·주석 찾기 체크)
    searchRowMemo: '메모', // text_search_row_memo
    searchRowCmt: '주석', // text_search_row_commentary
    foundItems: (n) => `${n}개를 찾았습니다.`, // text_search_found_items
    searchCanceled: (n) => `검색이 취소 되었습니다. ${n}개 절을 찾았습니다.`, // text_search_canceled
    searchFailed: '검색하지 못했습니다',
    stop: '중지',
    more: (n) => `더 보기 (${n}개 남음)`,
    verseRef: (book, chapter, verse) => `${book} ${chapter}:${verse}`,
    selCount: (n) => `${n}절 선택`,
    copy: '복사',
    share: '공유',
    copyVerses: '선택한 절 복사', // menu_copy_verse
    shareVerses: '선택한 절 전송', // menu_verse_send
    clearSelection: '선택 해제', // menu_check_clear
    copied: '클립보드에 선택한 절을 복사했습니다.', // text_copied_selected_verses
    copyFailed: '복사하지 못했습니다',
    shareFailed: '공유하지 못했습니다',
    highlight: '형광펜',
    highlightOff: '지우기',
    highlightVerses: '선택한 절 형광펜 칠하기', // menu_verse_underline
    removeHighlight: '선택한 절 형광펜 지우기', // menu_verse_underline_remove
    highlightFailed: '형광펜을 저장하지 못했습니다',
    myHighlights: '나의형광펜목록', // menu_underline_list
    orderRecent: '최근 만든 순 정렬', // menu_timely_order
    orderEdited: '최근 고친 순 정렬', // menu_edited_order
    orderBook: '책장절순 정렬', // menu_book_order
    hlEmpty: '형광펜을 칠한 구절이 없습니다.\n본문에서 절을 눌러 고른 뒤 [형광펜]을 누르면 칠할 수 있습니다.', // text_underline_empty를 웹에 맞게
    hlSend: '형광펜 보내기', // menu_underline_send
    hlCopiedAll: '형광펜 목록을 클립보드에 복사했습니다.',
    deleteAll: '전체삭제', // menu_delete_all
    hlDeleteAllConfirm: '정말로 형광펜을 모두 지우시겠습니까?', // text_ask_to_delete_all_my_underlines(위젯 문구는 뺌)
    hlDeletedAll: '모든 형광펜을 지웠습니다.', // text_deleted_all_my_underline
    hlDelete: (ref) => `${ref} 형광펜 지우기`,
    hlDeleteConfirm: (ref) => `${ref}의 형광펜을 지울까요?`,
    hlLoadFailed: '형광펜을 읽지 못했습니다',
    noSuchVersion: (name) => `${name} 역본을 찾을 수 없습니다. 성경·주석 다운로드나 성경 파일 넣기 및 관리로 다시 넣어 주세요.`,
    addBookmark: '책갈피 추가', // menu_add_bookmark
    copyChapter: '장 전체 복사', // menu_copy_chapter
    sendChapter: '장 전체 전송', // menu_chapter_send
    copiedChapter: '클립보드에 장 전체를 복사했습니다.', // text_copied_this_chapter
    reportVerseError: '본문 오류 신고', // menu_report_verse_error
    verseErrorSubject: '[본문 오류] Lifove Bible', // text_verse_error_subject
    verseErrorGuide: '아래 절에서 어느 부분이 틀렸는지, 어떻게 고쳐야 하는지 자세히 적어 주세요. 가능하면 근거(인쇄본 성경과 쪽수 등)도 함께 적어 주세요.', // text_verse_error_guide
    reportMailHint: '메일 앱이 열리지 않으면 bible@lifove.net 으로 보내 주세요.', // text_no_mail_app를 고침(웹은 메일 앱이 열렸는지 알 수 없다)
    bookmarks: '책갈피', // menu_bookmark
    bookmarkAdded: (ref) => `${ref} 책갈피를 성공적으로 저장했습니다!`, // text_bookmark_added에 위치를 붙임
    bookmarkFailed: '책갈피를 저장하지 못했습니다',
    bmEmpty: '저장된 책갈피가 없습니다.\n읽던 곳에서 ☰ → [책갈피 추가]를 누르면 맨 위에 보이는 절을 저장합니다.', // text_no_bookmark를 웹에 맞게
    bmDelete: (ref) => `${ref} 책갈피 지우기`,
    bmDeleteConfirm: (ref) => `${ref} 책갈피를 지울까요?`,
    bmLoadFailed: '책갈피를 읽지 못했습니다',
    memo: '메모',
    memoVerse: '선택한 절 메모', // menu_memo(꾹 누른 절 메모)를 웹에 맞게
    memoOpen: (ref) => `${ref} 메모 보기`,
    rmMenu: '여러 절 메모', // menu_range_memo
    rmToRange: '여러 절 메모로', // range_memo_to_range
    rmChooserTitle: (ref) => `${ref} 메모`, // range_memo_chooser_title
    rmThisVerse: '이 절 메모', // range_memo_this_verse
    rmAddVerse: '＋ 이 절 메모 쓰기', // range_memo_add_verse
    rmAddRange: '＋ 여러 절 메모 쓰기', // range_memo_add_range
    rmRange: '범위', // range_memo_range
    rmTitleHint: '제목(비우면 날짜와 범위로)', // range_memo_title_hint
    rmTitleAuto: (t) => `제목: ${t}`, // range_memo_title_auto
    rmNoTime: '시간 없음', // range_memo_no_time
    rmMemoHint: '메모', // range_memo_memo_hint
    memoStyleBold: '굵게', // memo_style_bold
    memoStyleItalic: '기울임', // memo_style_italic
    rmLink: '범위 안 절 메모 함께 보기', // range_memo_link
    rmLinkedDivider: '── 절 메모 ──', // range_memo_linked_divider
    rmLinkBook: (name) => `연동할 메모책: ${name} ▾`, // range_memo_link_book
    rmListName: '여러 절 메모', // range_memo_list_name
    rmDeleteAllConfirm: '여러 절 메모를 모두 지울까요?', // range_memo_delete_all_confirm
    rmGapConfirm: (range) => `고른 절이 떨어져 있습니다. ${range} 범위로 쓸까요?`, // range_memo_gap_confirm
    rmGapOk: '범위로 쓰기', // range_memo_gap_ok
    rmGather: '메모 모으기', // menu_gather_memo
    rmGatherTitle: (n) => `절 메모 ${n}개 모으기`, // range_memo_gather_title
    rmGatherHint: '모을 방식을 고르세요', // range_memo_gather_hint
    rmGatherCopy: '복사해서 모으기\n원래 메모와 따로 고칩니다', // range_memo_gather_copy
    rmGatherLink: '연동해서 모으기\n원래 메모를 고치면 함께 바뀝니다', // range_memo_gather_link
    rmGatherAppend: (title) => `“${title}”에 복사해서 이어 붙이기`, // range_memo_gather_append
    rmVerseLabel: (v) => `[${v}절]`, // range_memo_verse_label
    rmVerseLabelCh: (c, v) => `[${c}:${v}]`, // range_memo_verse_label_chapter
    rmDeleteOriginals: '원래 절 메모를 지울까요?', // range_memo_delete_originals
    rmKeepOriginals: '그대로 두기', // range_memo_keep_originals
    rmBadRange: '범위를 확인해 주세요.', // range_memo_bad_range
    rmDeleteConfirm: '이 여러 절 메모를 지울까요?', // range_memo_delete_confirm
    rmPickFirst: '여러 절 메모를 쓸 절을 둘 이상 먼저 고르세요.', // range_memo_pick_first
    rmGatherPickFirst: '메모가 있는 절을 둘 이상 먼저 고르세요.', // range_memo_gather_pick_first
    rmDate: (y, m, d, w) => `${y}.${String(m).padStart(2, '0')}.${String(d).padStart(2, '0')}(${w})`, // range_memo_date_format
    rmDateShort: (m, d, w) => `${m}.${d}(${w})`, // 창 제목 줄, 올해 날짜(앱 RangeMemo.yearlessFormat)
    rmWeekdays: ['주일', '월', '화', '수', '목', '금', '토'], // range_memo_weekdays
    rmPeriods: ['새벽', '오전', '오후', '저녁'], // range_memo_periods
    save: '저장', // alert_dialog_save
    del: '삭제', // alert_dialog_del
    memoSaveChanges: '바뀐 메모를 저장할까요?', // memo_save_changes
    memoDiscard: '저장 안 함', // memo_discard_changes
    memoDeleteConfirm: '이 메모를 삭제할까요?', // memo_delete_confirm
    memoShow: '메모 보이기', // menu_memo_show
    memoHide: '메모 숨기기', // menu_memo_hide
    memoModeOn: '메모 모드 켜기',
    memoModeOff: '메모 모드 끄기',
    memoModeOnToast: '메모 모드를 켰습니다. 절을 누르면 바로 메모를 쓸 수 있습니다.',
    memoModeOffToast: '메모 모드를 껐습니다.',
    memoFailed: '메모를 저장하지 못했습니다',
    memoLoadFailed: '메모를 읽지 못했습니다',
    myMemos: '나의메모목록', // menu_memo_list
    myMemoList: '나의메모목록', // text_my_memo_list
    mlEmpty: '메모가 없습니다.\n본문에서 절을 눌러 고른 뒤 [메모]를 누르면 메모를 남길 수 있습니다.', // text_memo_empty를 웹에 맞게
    mlSearchHint: '메모 검색', // text_memo_search_hint
    mlSearchNone: '찾는 메모가 없습니다.', // text_memo_search_none
    mlSearchClear: '검색어 지우기', // text_memo_search_clear
    mlSend: '메모보내기(백업)', // menu_memo_backup
    mlCopiedAll: '메모 목록을 클립보드에 복사했습니다.',
    mlDeleteAllConfirm: '정말로 전체 메모를 삭제 하시겠습니까?', // text_ask_to_delete_all_my_memos
    mlDeletedAll: '모든 메모를 삭제 하였습니다.', // text_deleted_all_my_memo
    mlDelete: (ref) => `${ref} 메모 지우기`,
    mlEdit: (ref) => `${ref} 메모 고치기`,
    mlDeleteConfirm: (ref) => `${ref}의 메모를 지울까요?`,
    memoBooks: '메모책', // text_memo_books
    memoBooksHint: '메모책을 추가하거나 이름·순서·입력 방식을 바꿉니다', // text_memo_books_summary
    memoMarkHidden: '숨긴 메모 연필 표시', // text_pref_memo_mark_hidden
    memoMarkHiddenHint: '메모를 숨겼을 때 메모가 있는 절에 연필(✎)을 표시합니다.', // text_pref_memo_mark_hidden_summary
    memoOptions: ['저장하면 다음 절로', '메모 있는 절 건너뛰기', '장 끝에서 다음 장으로', '엔터를 누르면 저장'], // text_memo_book_continuous, _skip_filled, _next_chapter, _enter_saves(memoBook.MEMO_OPTIONS 차례)
    memoOptionOn: (name) => `${name}: 켜짐`, // text_memo_option_on
    memoOptionOff: (name) => `${name}: 꺼짐`, // text_memo_option_off
    memoNoNextVerse: '이 장에는 더 쓸 절이 없습니다', // text_memo_no_next_verse
    memoBookDefault: '기본 메모책', // text_memo_book_default
    memoBookAdd: '+ 메모책 추가', // text_memo_book_add
    memoBookNew: '새 메모책', // text_memo_book_new
    memoBookName: '이름', // text_memo_book_name
    memoBookManage: '메모책 관리', // text_memo_book_manage
    memoBookCount: (n) => `메모 ${n}개`, // text_memo_book_count
    memoBookMoveUp: (name) => `${name} 위로 옮기기`, // text_memo_book_move_up
    memoBookMoveDown: (name) => `${name} 아래로 옮기기`, // text_memo_book_move_down
    memoBookDelete: (name) => `${name} 삭제`,
    memoBookDeleteConfirm: (name, n) => `“${name}” 메모책을 지울까요? 이 메모책의 메모 ${n}개도 모두 지워집니다.`, // text_memo_book_delete_confirm
    memoBookDeleteConfirmEmpty: (name) => `“${name}” 메모책을 지울까요?`, // text_memo_book_delete_confirm_empty
    memoBookPick: '메모책 바꾸기',
    memoBookFailed: '메모책을 저장하지 못했습니다',
    backupMenu: '데이터 관리', // text_title_pref_3(앱 설정의 데이터 관리 묶음). 동기화·백업·복구를 한 창에(2026-11-28)
    backupSaveTitle: '데이터 백업', // menu_db_backup
    backupSaveHint: '나의 형광펜, 메모, 읽기통계 데이터를 모두 백업합니다. 책갈피와 메모책도 들어갑니다. 안드로이드 앱과 같은 백업 파일(.db)이라 앱의 설정 > 데이터 복구로도 열 수 있습니다.', // text_pref_db_backup_summary에 웹 설명을 붙임
    backupRun: '백업 실행', // menu_db_backup_run
    backupInProgress: '데이터를 백업 중입니다...', // text_backup_in_progress
    backupSaved: (name) => `데이터를 성공적으로 백업 하였습니다.\n파일: ${name} (브라우저의 다운로드 폴더)`, // text_backup_successfully + text_backup_location
    backupFailed: '데이터 백업에 실패하였습니다.', // text_backup_failed
    backupLast: (when) => `마지막 백업: ${when}`,
    backupNever: '아직 백업한 적이 없습니다.',
    backupMoveHint: '백업 파일은 다른 기기에서도 쓸 수 있습니다. 메일, 메신저, 클라우드 드라이브 등으로 파일을 옮긴 뒤 안드로이드 폰·태블릿의 Lifove Bible 앱에서는 설정 > 데이터 복구, 다른 기기나 브라우저의 웹 버전에서는 데이터 관리 > 데이터 복구 > [복구 실행]으로 그 파일을 고르면 형광펜, 메모 등을 이어서 쓸 수 있습니다.', // 다른 기기의 앱·웹에서 복구해 이어 쓰기(사용자 요청 2026-11-26)
    backupNoticeTitle: '꼭 읽어 주세요: 기록 보관 안내',
    backupNotice1: '형광펜, 메모, 책갈피, 읽기 기록은 이 기기의 이 브라우저 안에만 저장되며, 서버에는 따로 보관되지 않습니다. 브라우저의 사이트 데이터를 지우거나, 저장 공간이 부족하거나, 기기나 브라우저를 바꾸면 기록이 사라질 수 있고, 사라진 기록은 되살릴 방법이 없습니다. 아이폰·아이패드의 사파리는 홈 화면에 추가하지 않은 채 7일 넘게 열지 않으면 기록을 지울 수도 있습니다.',
    backupNotice2: '소중한 기록을 잃지 않도록 정기적으로 백업해 주시고, 받은 백업 파일은 PC나 클라우드 드라이브처럼 안전한 곳에 함께 보관해 주세요. 백업한 지 7일이 지나면 화면 위에 알려 드립니다.',
    backupNoticeSync: '구글 드라이브 동기화(설정 → 데이터 관리 맨 위)를 켜면 기록이 본인의 구글 드라이브에도 저장되어 다른 기기에서도 이어서 쓸 수 있습니다. 동기화를 켜 두고 7일 안에 동기화되었으면 백업 알림은 띄우지 않습니다. 그래도 백업 파일을 함께 보관해 두시면 더 안전합니다.', // 동기화를 켜면(2026-11-28 사용자 승인, 기록 보관 안내에 더함)
    backupNotice3: '백업과 백업 파일 보관은 사용자께서 직접 관리해 주셔야 합니다. 백업하지 않아 사라진 기록은 저희가 되돌려 드릴 수 없으며, 그 책임은 사용자께 있다는 점을 너그러이 양해해 주시기 바랍니다.',
    reminderNever: '아직 백업하지 않은 기록이 있습니다. 기록이 사라지지 않도록 백업해 주세요.',
    reminderDays: (n) => `마지막 백업 후 ${n}일이 지났습니다. 기록이 사라지지 않도록 백업해 주세요.`,
    reminderBackup: '백업',
    reminderLater: '나중에',
    restoreTitle: '데이터 복구', // menu_db_restore
    restoreHint: '백업한 나의 형광펜, 메모, 읽기통계 데이터를 복구 합니다. 안드로이드 앱의 백업 파일(다운로드/LifoveBible 폴더의 lifovebible_backup_….db, lifovebible_autobackup.db, 옛 버전의 lifovebible)도 고를 수 있습니다.', // text_pref_db_restore_summary에 웹 설명을 붙임
    restoreRun: '복구 실행', // menu_db_restore_run
    restoreMerge: ['합치기 (추천)', '지금 데이터는 그대로 두고, 백업에만 있거나 백업 쪽이 더 나중에 고친 기록을 더합니다. 내용이 다른 메모는 하나씩 고릅니다.'], // restore_mode_merge
    restoreReplace: ['바꾸기', '지금 데이터를 지우고 백업으로 바꿉니다. 백업에 책갈피가 없으면 지금 책갈피는 남깁니다.'], // restore_mode_replace에서 위젯 문장을 뺌
    restoreInProgress: '데이터를 복구 중입니다...', // text_restore_in_progress
    restoreDone: '데이터를 성공적으로 복구 하였습니다.', // text_restore_successfully
    restoreFailed: '데이터 복구에 실패하였습니다.', // text_restore_failed
    restoreNotBackup: 'Lifove Bible 백업 파일이 아닙니다. 지금 데이터는 바뀌지 않았습니다.',
    restoreNewer: '더 새로운 버전의 Lifove Bible에서 만든 백업입니다. 웹 버전이 업데이트된 뒤 다시 시도해 주세요. 지금 데이터는 바뀌지 않았습니다.', // text_restore_newer_backup을 웹에 맞게
    mergeDone: (u, m, r, b) => `백업을 합쳤습니다.\n백업에서 가져온 것: 형광펜 ${u}개, 메모 ${m}개, 읽기 기록 ${r}개, 책갈피 ${b}개`, // restore_merge_done
    mergeNothing: '백업에서 더 가져올 기록이 없습니다. 지금 데이터가 이미 최신입니다.', // restore_merge_nothing
    mergeConflicts: (n) => `이 기기와 백업의 내용이 다른 메모가 ${n}개 있습니다. 하나씩 골라 주세요.`, // restore_merge_conflicts(이 폰 → 이 기기)
    conflictTitle: (i, n) => `메모 고르기 (${i}/${n})`, // memo_conflict_title
    conflictLocal: '이 기기', // memo_conflict_local(이 폰)
    conflictBackup: '백업', // memo_conflict_backup
    conflictOther: '다른 기기', // 웹에서 먼저: 동기화 메모 충돌(앱 7.7 동기화 화면 문구가 생기면 맞춘다)
    conflictDeleted: '(지움)', // memo_conflict_deleted(앱 7.7)
    conflictStoppedSync: '고르지 않은 메모는 일단 이 기기 것을 그대로 두었습니다. 다음 동기화 때 다시 묻습니다.', // memo_conflict_stopped_sync
    syncOtherBooks: (list) => `다른 메모책에 새로 온 메모가 있습니다: ${list}. 메모 목록에서 메모책을 바꿔 보세요.`, // text_sync_other_books
    // 구글 드라이브 동기화 화면(syncUi.js). 앱 7.7에 아직 화면이 없어 웹에서 먼저(2026-11-28)
    dmDownloadHint: '성경·주석·원문분해 데이터를 받고, 업데이트하고, 지웁니다.', // text_pref_data_manage_summary
    importRowHint: '가지고 있는 성경 파일(.lfa, .bdf)이나 다른 기기에서 보낸 .lifove 파일을 넣고, 넣은 성경을 관리합니다', // 데이터 관리 목록의 '성경 파일 넣기 및 관리' 줄 설명(웹)
    syncTitle: '구글 드라이브 동기화',
    syncRowOff: '꺼짐',
    syncRowOn: (email) => `켜짐 · ${email}`,
    syncRowOnNoEmail: '켜짐',
    syncAbout: '형광펜, 메모, 메모책, 책갈피, 읽기 기록, 역본 순서를 내 구글 드라이브에 저장해 다른 기기와 맞춥니다. 안드로이드 앱(7.7 이상)과 다른 브라우저의 웹 버전에서도 같은 구글 계정으로 켜 두면 이어서 쓸 수 있습니다. 드라이브에서는 이 앱 전용 폴더만 쓰며, 내 드라이브의 다른 파일은 보지 않습니다.',
    syncOn: '동기화 사용',
    syncOnHint: '켜면 구글 계정을 고르고, 이 브라우저의 기록과 드라이브의 기록을 합칩니다.',
    syncAccount: (email) => `계정: ${email}`,
    syncLast: (when) => `마지막 동기화: ${when}`,
    syncNever: '아직 동기화하지 않았습니다.',
    syncNow: '지금 동기화', // text_drive_sync_now
    syncRunning: '동기화 중…',
    syncDone: '동기화를 마쳤습니다.',
    syncNewer: '다른 기기의 앱이 더 새 버전이라 그 기록 일부를 읽지 못했습니다. 웹 버전이 업데이트되면 다시 맞춥니다.',
    syncLeft: (n) => `아직 고르지 않은 메모가 ${n}개 있습니다. 다 고르기 전에는 이 기기의 기록을 올리지 않습니다.`,
    syncFailed: (msg) => `동기화하지 못했습니다. 인터넷 연결을 확인해 주세요. (${msg})`,
    syncSignInFailed: '구글 로그인을 하지 못했습니다. 팝업이 막히지 않았는지 확인해 주세요.',
    syncOffDone: '동기화를 껐습니다. 드라이브와 이 기기의 기록은 그대로 있습니다.',
    syncWebNote: '웹 버전에서는 구글 로그인이 1시간 동안만 유지됩니다. 웹을 열 때와 1시간이 지난 뒤에는 화면 위에 뜨는 [동기화]를 한 번 눌러 주세요. 그 뒤로는 기록을 고칠 때마다 저절로 맞춥니다.',
    syncLogTitle: '자세히(동기화 기록)',
    syncPaused: '구글 드라이브 동기화가 멈춰 있습니다.',
    syncResume: '동기화',
    syncConflicts: (n) => `동기화한 메모 ${n}개가 서로 다릅니다.`,
    syncChoose: '고르기',
    // 역본 파일 동기화(sync-format 6b). 웹에서 먼저(2026-11-28)
    syncFilesTitle: '드라이브에 올린 역본 파일',
    syncFilesHint: '서버에서 받을 수 없는 역본(직접 넣은 역본, 유료 역본)은 파일째 드라이브에 올려 다른 기기에서도 받을 수 있게 합니다. 드라이브 저장 용량을 차지합니다. 이 기기에서 역본을 지워도 드라이브의 파일은 남습니다.',
    syncFilesSummary: (n, mb) => `역본 ${n}개, ${mb} MB`,
    syncFilesNone: '드라이브에 올린 역본 파일이 없습니다.',
    syncFilesUnknown: '동기화하면 보입니다.',
    syncFileDeleteAsk: (name) => `${name}: 드라이브에서 지우면 다른 기기에서 다시 받을 수 없습니다. 지울까요?`,
    syncFileDeleteAskPlain: (name) => `${name} 파일을 드라이브에서 지울까요?`,
    syncFileDeleted: (name) => `${name} 파일을 드라이브에서 지웠습니다.`,
    syncFilesAsk: (names) => `다른 기기에서 올린 역본 파일을 이 기기에도 받을까요?\n${names}`,
    syncFileReplaceAsk: (name) => `다른 기기에서 더 나중에 넣은 ${name} 파일이 드라이브에 있습니다. 이 기기의 파일을 그것으로 바꿀까요?`,
    syncGet: '받기',
    syncReplace: '바꾸기',
    syncFilesFailed: (msg) => `역본 파일을 주고받지 못했습니다. (${msg})`,
    syncFilesWaiting: (n) => `아직 올리지 않은 역본 ${n}개는 와이파이처럼 데이터 요금이 없는 네트워크에서 올립니다. 폰에서는 [지금 동기화]를 누르면 바로 올립니다(모바일 데이터로 알려진 때는 빼고).`, // 6b: 데이터 요금이 없는 네트워크에서만 올림(모르면 PC는 올리고 폰은 직접 누를 때만, 2026-11-28 JC)
    syncFileReplaceConfirm: (name) => `${name}: 이 기기에 이미 있습니다. 받으면 드라이브의 것으로 바꿉니다. 받을까요?`, // 6b 동기화 창의 [다운로드](2026-11-28 앱 7-4)
    syncFileIncomplete: '(아직 다 올라오지 않음)',
    syncUpload: '드라이브에 올리기', // 동기화 창 역본 파일: 이 기기에만 있는 것을 다시 올리기(앱 9zx)
    syncFileLocal: '(이 기기에만 있음)',
    syncFilesNotReady: (names) => `다른 기기에서 아직 올리는 중이라 받지 않았습니다: ${names}`,
    syncPositionAsk: (device, ref) => `${device}에서 읽던 곳은 ${ref}입니다. 이동할까요?`, // 웹에서 먼저: 동기화 읽던 곳 제안(sync-format 4절)
    syncAskPos: '다른 기기에서 읽던 곳으로 이동할지 묻기',
    syncGo: '이동',
    syncVersionsAsk: (names) => `다른 기기에 있는 역본을 이 기기에도 받을까요?
${names}`, // 웹에서 먼저: 동기화 역본 제안(5a)
    conflictBoth: '둘 다', // memo_conflict_both
    conflictApplyRest: (n) => `남은 ${n}개에도 같게 적용`, // memo_conflict_apply_rest
    conflictDone: '메모 고르기를 마쳤습니다.', // memo_conflict_done
    conflictStopped: '고르지 않은 메모는 이 기기 것을 그대로 두었습니다.', // memo_conflict_stopped
  },
  en: {
    listLoading: 'Loading list…',
    ilMenu: 'Interlinear', // menu_interlinear
    ilButton: 'Interlinear', // 절 동작 바 단추(좁아 짧게)
    ilText: 'Other versions', // menu_interlinear_text
    ilLayers: 'Breakdown items', // menu_interlinear_layers
    ilMoveUp: 'Move up', // interlinear_move_up
    ilMoveDown: 'Move down', // interlinear_move_down
    ilParallel: 'Parallel Bibles & commentaries', // menu_interlinear_parallel
    ilEmpty: 'No interlinear data yet. Tap here to get it.', // text_interlinear_empty
    ilNoMemo: 'This verse is numbered differently from the reading screen, so a memo can’t be written here.', // text_interlinear_no_memo
    ilNoDict: 'Dictionary not installed. Get it from “Get texts & breakdown items”.', // text_interlinear_no_dict
    ilFullscreen: 'Full screen', // text_interlinear_fullscreen
    cmtMenu: 'Commentary', // menu_commentary
    cmtButton: 'Commentary', // text_interlinear_commentary_button(동작 바는 자리가 좁아 짧은 것)
    cmtNone: 'There is no commentary on this verse.', // text_commentary_none
    cmtChapter: 'Chapter intro', // text_commentary_chapter_intro
    cmtBook: 'Book notes', // text_commentary_book_intro
    cmtPref: 'Commentaries', // text_pref_commentary
    cmtPrefNone: 'None selected', // text_pref_commentary_none
    cmtPrefDialog: 'Commentaries in the popup (top one first)', // text_pref_commentary_dialog
    groupCmt: 'Commentary and interlinear popup settings', // text_title_pref_commentary
    popupBg: 'Commentary, interlinear and dictionary popup background', // text_pref_popup_bg
    popupBgSame: 'Same as the reading view', // text_popup_bg_same
    popupBgSlight: 'Slightly different', // text_popup_bg_slight
    popupBgStrong: 'Clearly different', // text_popup_bg_strong
    dictPos: 'Interlinear dictionary position', // text_pref_dict_position
    dictPosTop: 'Top of the reading screen', // text_dict_pos_top
    dictPosPopup: 'Just above the popup', // text_dict_pos_popup
    dictPosBottom: 'Bottom of the reading screen', // text_dict_pos_bottom
    popupHeight: 'Popup maximum height', // text_pref_commentary_height
    popupFixed: 'Fixed popup height', // text_pref_commentary_fixed
    popupFixedHint: 'On: always opens at the chosen height, whatever the length. Off: only as tall as the text, up to the chosen height.', // text_pref_commentary_fixed_summary
    popupCross: 'Continue into the next or previous chapter', // text_pref_commentary_cross
    popupCrossHint: 'When ◀ ▶ has no more notes in this chapter, move the reading screen to the previous or next chapter that has one.', // text_pref_commentary_cross_summary
    popupPlace: 'Keep the verse just above the popup', // text_pref_commentary_place
    popupPlaceHint: 'When moving to another verse with ◀ ▶ or a link, scroll the text so that verse stays just above the popup.', // text_pref_commentary_place_summary
    cmtNoMoreChapter: 'No commentary in other chapters.', // text_commentary_no_more_chapter
    ilNoMoreChapter: 'No original text in other chapters.', // text_interlinear_no_more_chapter
    cmtGoVerse: 'Go to this verse', // text_commentary_go_verse
    cmtOriginal: 'Original', // text_commentary_original_tab
    ilDownload: 'Get texts & breakdown items', // text_interlinear_download
    ilCommons: 'Common (dictionaries)', // text_interlinear_commons
    ilSecInterlinear: 'Interlinear', // text_dl_tab_interlinear(받기 창의 묶음 제목, 앱은 데이터 관리 탭)
    ilSecOther: 'Other (research)', // text_dl_tab_other(외경·번호가 다른 본문 등 연구용 본문)
    dlTabBible: 'Bibles', // text_dl_tab_bible
    dlTabCommentary: 'Commentaries', // text_dl_tab_commentary
    dlEmpty: 'Nothing matches', // text_dl_empty
    dlSearchHint: 'Search by name or code', // text_dl_search_hint
    dlStates: ['All', 'Downloaded', 'Update available', 'Not downloaded'], // text_dl_state_all·installed·update·new
    dlUpdates: (n) => `${n} updates`, // text_dl_updates
    dlUpdateAll: 'Update all', // text_dl_update_all
    dlAllLangs: 'All languages', // text_dl_all_languages
    dlLangOther: 'Other', // text_dl_lang_other
    dlGet: (n, s) => `Download ${n} (${s})`, // text_dl_get
    dlGetNone: 'Choose what to download', // text_dl_get_none
    dlLongPress: 'Long-press (or right-click) a downloaded item to select several and delete them', // text_dl_long_press_delete
    dlDeleteN: (n, s) => `Delete ${n} (${s})`, // text_dl_delete_n
    dlDeleteNone: 'Choose items to delete', // text_dl_delete_none
    dlDeleteMany: (n) => `Delete ${n} items from this device?`, // text_dl_delete_many_confirm
    dlDeletedN: (n) => `Deleted ${n}`, // text_dl_deleted_n
    ilGet: (n) => `Download (${n})`, // text_interlinear_get
    ilOtOriginal: 'Old Testament original', // text_interlinear_ot_original
    ilNtOriginal: 'New Testament original', // text_interlinear_nt_original
    ilGetOriginal: (s) => `Please download the ${s} data.`, // text_original_get
    ilInstalled: 'Installed', // text_interlinear_installed
    ilDeleteConfirm: (name) => `Delete “${name}” from this device?`, // text_interlinear_delete_confirm
    ilDeleteWith: (n) => `${n} breakdown item(s) built on it will be deleted too.`, // text_interlinear_delete_with
    ilDeleted: 'Deleted', // text_interlinear_deleted
    ilUpdate: 'Update available', // text_interlinear_update
    dlUpdate: 'Update available', // 성경다운로드의 받아 둔 역본 업데이트(원문분해 ilUpdate와 같은 문구)
    ilNeedText: 'Select the original text too', // text_interlinear_need_text
    ilListFailed: (msg) => `Could not load the list: ${msg}`, // text_interlinear_list_failed
    ilDone: (n) => `Downloaded ${n} file(s)`, // text_interlinear_done
    ilFailed: (msg) => `Download failed: ${msg}`, // text_interlinear_failed
    ilLoading: 'Loading the list…', // text_interlinear_loading
    ilDownloading: (i, n) => `Downloading ${i}/${n}`, // text_interlinear_downloading
    ilBack: 'Back to the Bible text',
    ilNoVerse: 'No interlinear data for this verse',
    ilStorage: 'Files can’t be stored at this address, so they can’t be downloaded (https only).',
    listFailed: 'Could not load the Bible list',
    downloading: 'Downloading...',
    missingVerse: '(None)',
    ot: 'Old Testament',
    nt: 'New Testament',
    textSize: 'Text Size',
    smaller: 'Smaller',
    larger: 'Larger',
    prev: 'Previous chapter',
    next: 'Next chapter',
    pickBook: 'Choose a book',
    pickChapter: 'Choose a chapter',
    pickVerse: 'Choose a verse',
    versePos: (now, last) => `Verse ${now} of ${last}`,
    readCheck: 'Mark this chapter as read',
    checkedAsRead: 'Checked as Read.', // text_checked_as_read_in_chapter_list
    uncheckedRead: 'Uncheck the Read mark.', // text_release_as_unread_in_chapter_list
    checkedAllTrans: 'Check the selected trans. as Read', // text_checked_all_trans
    uncheckedAllTrans: "Uncheck the selected trans.'s Read mark", // text_ubchecked_all_trans
    readCheckFailed: 'Could not save the read mark',
    readStats: 'Read Statistics', // menu_read_check_table
    statsTotal: 'All', // text_total
    statsValue: (read, total, pct) => `${read} / ${total} · ${pct}%`, // 앱 text_chapter가 영어는 빈 문자열
    statsReset: 'Reset reading checks', // menu_init_read_check
    statsResetConfirm: (name) => `Clear all read marks of ${name}?`,
    statsResetDone: 'Reset read statistics', // text_initiated_reading_statistics
    backToBooks: 'Books',
    close: 'Close',
    version: 'Version',
    pickVersions: 'Parallel Bibles & commentaries', // menu_interlinear_parallel(앱 통합 보기와 같은 이름, 2026-12-19 JC)
    pickOneVersion: 'Main Bible', // menu_interlinear_text(앱 통합 보기와 같은 이름, 2026-12-19 JC)
    mainBibleIs: (name) => `Main Bible: ${name}`, // text_main_bible_is(함께 읽을 성경 창 맨 위 고정 줄)
    parallelClearAll: 'Clear all', // text_parallel_clear_all
    colorTitle: 'Set Translation Text Color', // color_dialog_ver_text_color(함께 읽을 성경 창의 색 점)
    colorDefault: 'Default', // alert_dialog_basic
    colorSaveAsk: 'Save the color and text style changes?', // text_color_save_changes
    colorDiscard: 'Don\'t save', // memo_discard_changes
    styleShortName: 'Short name', // text_style_short_name
    styleShortHelp: 'Shown before this Bible\'s lines. Leave empty to use the full name.', // text_style_short_name_help(웹 화면 이름이 없는 '통합 보기에서'는 뺌)
    styleBold: 'Bold', // text_style_bold
    styleItalic: 'Italic', // text_style_italic
    styleSize: (n) => `Size ${n}%`, // text_style_size
    styleBox: (n) => `Max box height ${n}%`, // text_style_box_height
    fontDefault: 'Default (device font)', // text_style_font_default(웹은 기기)
    fontLabel: 'Font', // text_style_font
    fontTitle: 'Choose a font', // text_font_title
    fontImport: 'Load from file (.ttf, .otf)', // text_font_import
    fontImportFailed: 'This is not a font file or it cannot be read.', // text_font_import_failed
    fontDeleteConfirm: (name) => `Delete the ${name} font file from this device? Bibles using it will go back to the default font.`, // text_font_delete_confirm
    fontKindSerif: 'Serif', // text_font_kind_serif
    fontKindSans: 'Sans-serif', // text_font_kind_sans
    fontKindHand: 'Handwriting', // text_font_kind_hand
    fontGroupLatin: 'Latin script (English, European languages, etc.)', // text_font_group_latin
    fontGroupCyrillic: 'Cyrillic script (Russian, etc.)', // text_font_group_cyrillic
    fontOther: 'Fonts for other languages', // text_font_other_languages
    fontShowOther: 'Show fonts for other languages', // text_font_show_other_languages
    parNames: 'Names of parallel Bibles', // text_pref_parallel_names(앱 parallel_names_preference)
    parNamesPos: 'Name position', // text_pref_parallel_names_pos
    parNamesHelp: 'In the reading screen and Interlinear, show which translation each line is, for the main Bible and the parallel Bibles. Shown only when a parallel Bible is open.', // text_pref_parallel_names_summary('통합 보기' 자리를 본문 화면과 원문분해보기로, 2026-12-21 역본명 보이기를 대신함)
    parNamesLink: (v) => `Bible names: ${v}`, // text_parallel_names_link
    parNamesWhens: { 0: 'Don\'t show', 1: 'First verse of the chapter only', 3: 'Once per screen', 2: 'Every verse' }, // entries_parallel_names(값 0·1·3·2)
    parNamesWheres: { inline: 'Before the text', line: 'On its own line above' }, // entries_parallel_names_pos
    barBottom: 'Book/chapter bar at bottom', // text_pref_header_bottom
    viewerSettings: 'Viewer Settings', // text_title_pref_1
    groupScreen: 'Screen layout', // pref_group_screen
    settingsMenu: 'Settings', // menu_settings
    prefThemeText: 'Theme and Text', // text_title_pref_theme_text
    prefMemo: 'Memo Settings', // text_title_pref_memo
    prefList: 'List Management', // text_title_pref_2
    groupReading: 'Reading record', // pref_group_reading
    back: 'Back',
    prefMenu: 'Menu Setting', // text_title_pref_5
    menuMain: 'Main menu', // text_pref_menu_main
    menuAlwaysShown: '(always shown)', // text_menu_always_shown
    menuReset: 'Default', // text_menu_reset
    menuMainHint: 'Choose which items appear in the ☰ menu and drag = on the right to set their order. Items marked (always shown) cannot be hidden.', // text_pref_menu_main_summary를 웹에 맞춤(통합 보기·숨길 수 없는 항목 이름 대신)
    menuReverse: 'Reverse main menu when the bar is at the bottom', // 앱 text_pref_menu_reverse
    menuReverseHint: 'With the book/chapter bar at the bottom, show the ☰ menu in reverse order so its first item sits right above the bar.', // 앱 text_pref_menu_reverse_summary
    menuIcons: 'Show as icons', // 앱 text_pref_menu_icons
    quickMenu: 'Quick menu', // 웹에만(2026-12-19 JC)
    quickMenuHint: 'Choose what to put on the book/chapter bar. Pick one and its button sits right on the bar; pick two or more and the ⚡\uFE0E button spreads them out in a row. Drag the = handle in the In use list to change the order. Items checked in the groups below move to the end of In use when you tap Gather checked. Pick none to hide the button.',
    quickSettings: 'Quick menu settings',
    quickDrag: 'Change order',
    quickHelp: "Quick menu help",
    dataInfo: "Data description",
    // 퀵 메뉴 설정 줄마다 ? 설명(2026-12-20 JC, 앱 quick_menu_descriptions와 같은 뜻, 웹 기능에 맞춤)
    quickAbout: {
      search: "Opens Bible search.",
      text: "Opens the window to pick the Bible you read as the main text.",
      parallel: "Opens the window to pick parallel Bibles and commentaries.",
      parallel_on: "Hides the chosen parallel Bibles, commentaries and interlinear texts without unchoosing them, or shows them again. An eye means they are hidden; a slashed eye means they are shown.",
      original: "Opens this chapter in Interlinear.",
      font: "Opens a text size slider. Drag it or tap + / − to change the size.",
      memo: "Turns memo mode on or off. While it is on, tap a verse to write a memo right away. A slashed icon means it is on.",
      bookmark: "Adds the current verse to bookmarks. If it already has a bookmark, the icon is colored and a tap removes the bookmark.",
      layers: "Opens the window to choose the breakdown items of the interlinear text. Shown only when you have interlinear data.",
      line_gap: "Steps the line spacing through narrow → normal → slightly wide → wide → very wide.",
      verse_gap: "Steps the space between verses from none up to very wide.",
      memo_mark: "When memos are hidden, shows a pencil next to the number of verses that have a memo. A slashed icon means it is on.",
      night: "Switches to night colors (dark background, softer text, dimmer memo and highlight colors) and makes the buttons follow them; turning it off brings back your colors. While it is on, the bar button shows a moon. A slashed icon means it is on.",
      theme_next: "Changes to the next theme in turn. The icon shows the next theme's background and text colors.",
      bookmarks: "Opens the bookmark list.",
      highlights: "Opens the list of your highlights.",
      memos: "Opens the list of your memos.",
      read_table: "Opens the Bible reading statistics.",
      download: "Opens the download window at the tab you last used, where you can download, update and delete Bibles, commentaries, original-language and study texts.",
      fullscreen: "Switches the browser to full screen, hiding the address bar and system bars. Tap again or go back to leave. A slashed icon means it is on.",
      keep_on: "Keeps the screen from turning off while you read. A slashed icon means it is on.",
      nav: "Steps through which move buttons (screen, chapter, history) are shown.",
      swipe: "Swipe the text sideways to go to the previous or next chapter. A slashed icon means it is on.",
      swipe_anim: "Turns the sliding animation for swipe chapter changes on or off. A slashed icon means it is on.",
      audio_read: "When the audio Bible or text-to-speech finishes a chapter, it is checked as read. A slashed icon means it is on.",
      divider: "Draws a thin line between verses. A slashed icon means it is on.",
      words_ltr: "Turns on and off laying out right-to-left original words such as Hebrew from the left. A slashed icon means it is on. The default is on if your device (browser) language reads left to right.",
      scroll_handle: "Turns on and off the circle (scroll handle) that scrolls the whole screen when commentary or interlinear boxes are shown. A slashed icon means it is on.",
      ruby: 'Cycles the pronunciation (pinyin, furigana) size: off, 50%, 60%, 70%, 80%, then off again. Shown when you have downloaded 和合本简体拼音 or 口語訳(ふりがな).',
      app_font: 'Cycles the app font: Off → App text (menus, lists and windows in the main Bible’s font) → All versions too (parallel Bibles, interlinear texts and commentaries as well). Same as Theme and Text › App font.',
      bar_bottom: "Moves the book/chapter bar to the bottom or top of the screen. The arrow shows where it will go.",
      verse_after_book: "Sets whether the verse picker opens right after you pick a book and chapter with the book button. A slashed icon means it is on.",
      one_column: "With several versions, switches between one column (stacked) and several columns (side by side). A two-column icon means one column now; tap it for several columns.",
      par_names: "Moves to the next choice of when parallel Bible names are shown (never, first verse of the chapter, once per screen, every verse) and tells you which.",
      par_names_pos: "Switches parallel Bible names between before the text and a line above the verse, and tells you which.",
      settings: "Opens Settings.",
      quick: "Opens these Quick menu settings, so you can change the Quick menu right from the bar.",
    },
    quickMemo: 'Memo mode on/off', // 웹에만(퀵 메뉴)
    quickOnOff: (n, on) => `${n}: ${on ? 'on' : 'off'}`, // 앱 text_quick_on/off(퀵 메뉴 설정 단추 안내)
    nightMode: "Night Mode", // 앱 퀵 메뉴 이름(quick_menu_entries)
    themeNext: "Next theme",
    keepOn: "Keep the screen on",
    quickKeepOpen: 'Keep the Quick menu open after tapping a button', // text_quick_keep_open
    quickInUse: 'In use', // text_quick_in_use
    quickGroups: ['Bibles & originals', 'Text & colors', 'Memos', 'Reading aids', 'Screen & controls', 'Lists & screens'], // text_quick_group_*
    quickRemoveUnchecked: 'Remove unchecked', // text_quick_remove_unchecked
    quickGather: 'Gather checked', // text_quick_checked_first
    quickFullscreen: "Full screen reading",
    bookmarkRemoved: (ref) => `Bookmark removed: ${ref}`, // text_bookmark_removed
    keepOnFailed: "This browser cannot keep the screen on.", // 웹에만(Screen Wake Lock이 안 될 때)
    parallelToggle: 'Show/hide parallel Bibles', // 앱 menu_parallel_toggle(퀵 메뉴)
    quickNone: 'None (button hidden)', // 아무것도 고르지 않았을 때 메뉴 설정 줄 아래
    menuDragItem: (name) => `Move ${name} (drag, or ↑ ↓ keys)`,
    oneColumnHint: 'When off, versions sit side by side in two or more columns to fit the screen width.',
    versionBookNames: "Bible's own names",
    versionBookNamesHint: 'Use the book names stored in the Bible file when it has them. With several versions, the first one decides.',
    fontColor: 'Text color', // text_pref_fontcolor
    bgColor: 'Background color', // text_pref_bgcolor
    theme: 'Theme', // text_pref_theme
    themeCustom: 'Custom', // text_theme_custom
    themeExtra: 'Also change memo and highlight colors', // text_theme_apply_extra
    readerThemes: { black: 'Black', darkgray: 'Dark gray', navy: 'Midnight blue', white: 'White', sepia: 'Sepia', lightgray: 'Light gray', green: 'Eye-care green' }, // text_theme_<key>(앱 ReaderTheme)
    memoColor: 'Memo color', // text_pref_memocolor
    colorSample: 'In the beginning God created the heaven and the earth.',
    colorReset: 'Default colors',
    groupHighlight: 'Highlight Settings', // text_title_pref_highlight
    hlStyle: 'Highlight style', // text_pref_underline_preferences
    hlStyleHint: 'Choose how highlighted verses look. You can pick more than one.', // text_pref_underline_preferences_summary
    hlStyles: ['Highlighter background', 'Underline', 'Text color', 'Bold'], // entries_highlight_style(highlightStyle.STYLES 차례)
    hlColor: 'Highlighter color', // text_pref_highlightcolor
    hlTextColor: 'Underline/text color', // text_pref_underlinecolor
    hlNeedOne: 'Pick at least one highlight style.', // text_highlight_style_need_one
    groupNav: 'Navigation and touch', // pref_group_navigation
    navBar: 'Show navigation buttons', // text_pref_navigation_bar_preference
    navBarHint: 'Show move buttons over the text.',
    navPos: 'Navigation buttons position',
    navPositions: {
      'right-middle': 'Middle right',
      'right-bottom': 'Bottom right',
      'left-middle': 'Middle left',
      'left-bottom': 'Bottom left',
    },
    lineSpacing: 'Line Spacing', // text_pref_linespacing_preferences(앱 entries_line_spacing)
    lineSpacings: ['Narrow', 'Normal', 'Slightly Wide', 'Wider', 'Double Space'],
    verseSpacing: 'Verse Spacing', // text_pref_versespacing_preferences
    verseSpacings: ['None (same as line spacing)', 'Narrow', 'Normal', 'Slightly Wide', 'Wider', 'Widest'],
    verseDivider: 'Use Verse Divider', // text_pref_versedivider
    verseDividerHint: 'You can display the verse divider.',
    wordsLtr: 'Original words left to right',
    wordsLtrHint: 'Lays out right-to-left originals such as Hebrew with the first word on the left (the letters in each word stay as they are). The default follows your device (browser) language. With Auto, verse number position and alignment follow this setting.',
    rubySize: 'Show pronunciation', // 앱 text_pref_ruby(설정 '발음 표시' 크기)
    rubySizeHint: 'Shows pinyin above the Chinese Union Version (simplified) and furigana above the Japanese Colloquial Bible when you have downloaded 和合本简体拼音 or 口語訳(ふりがな). Choose the size relative to the text, or Off.', // 앱 text_pref_ruby_summary
    rubyOff: 'Off', // 앱 text_ruby_off
    appFont: 'App font', // 앱 text_pref_app_font(2027-01-01 JC)
    appFontHint: 'Uses the font set for the main Bible (in its color dot window) for menus, lists and windows. With “All versions too”, parallel Bibles, interlinear texts and commentaries also use it. If the main Bible has no font, the default font stays.',
    appFontOptions: ['Off', 'App text', 'All versions too'], // off · ui · all
    appFontNone: (n) => `The main Bible (${n}) has no font. Tap its color dot to choose one.`,
    scrollHandle: "Scroll handle", // text_scroll_handle
    scrollHandleHint: "When commentary or interlinear boxes are on screen, a small circle appears. Drag it to scroll the whole screen instead of the box. Long-press to move it, or drop it on the trash at the bottom to turn it off.", // text_scroll_handle_summary
    scrollHandleRemoved: "Scroll handle turned off. You can turn it back on in the quick menu or Settings.", // text_scroll_handle_removed
    numSide: 'Verse number position',
    numSides: { auto: 'Auto (right for right-to-left Bibles)', left: 'Left', right: 'Right' },
    verseAlign: 'Verse alignment',
    verseAligns: {
      auto: 'Auto (right for right-to-left Bibles)', left: 'Left', right: 'Right',
      center: 'Center',
    },
    navBarOptions: { // entries_navigation_bar
      1: 'Hide Navigation Bar',
      2: 'Only Verse Navigation Bar',
      3: 'Only Chapter Navigation Bar',
      5: 'Only History Navigation Bar',
      4: 'Verse, Chapter Navigation Bar',
      6: 'Verse, History Navigation Bar',
      7: 'Chapter, History Navigation Bar',
      8: 'Verse, Chapter, History Navigation Bar',
    },
    navUnit: 'Move with up/down buttons',
    navUnits: { verse: 'Move One Verse', page: 'Move One Screen(verses)', chapter: 'Move One Chapter' }, // entries_volumekey
    swipeChapter: 'Swipe to change chapters', // text_pref_swipe_chapter
    swipeChapterHint: 'Swipe the text left or right to go to the next or previous chapter. Turn off if chapters change when you only meant to scroll.',
    swipeAnim: 'Chapter turn animation', // text_pref_swipe_anim(앱 8.0.9). 웹은 옆 장을 미리 그리지 않아 '손을 떼면 들어옵니다'
    swipeAnimHint: 'When you swipe to change chapters, the chapter slides with your finger and the next one comes in when you let go. A quick flick turns the chapter even with a short swipe. Turn off if it stutters on a slow device.',
    verseAfterBook: 'Choose verse after book', // text_pref_verse_after_book
    verseAfterBookHint: 'After picking a book and chapter with the book button, also open the verse picker', // text_pref_verse_after_book_summary
    newsUpdateTitle: 'Data updates', // text_news_update_title
    noticeTitle: 'Notices', // help_notice(새 판 안내 창 제목)
    fullNotice: 'All notices', // text_news_full_notice(공지 창 → 도움말 공지 탭)
    newsBibleUpdates: (n) => `Bible and commentary updates: ${n}`, // text_news_bible_updates
    newsLayerUpdates: (n) => `Interlinear data updates: ${n}`, // text_news_layer_updates
    updateNotice: 'Data update notice', // text_pref_update_notice
    updateNoticeHint: 'Checks once a week when the app opens and tells you on the reading screen if there are Bible or interlinear data to update', // text_pref_update_notice_summary
    ttsPlay: 'Read a chapter (TTS)', // text_launch_tts_player
    ttsPlayVerse: 'Read from the selected verse (TTS)', // text_launch_tts_player_for_a_verse를 고침
    ttsSpeed: (rate) => `Speech speed ${rate}`,
    ttsPause: 'Pause',
    ttsResume: 'Resume',
    ttsStop: 'Stop',
    ttsNoVoice: 'No voice for this language. Please install voice data.', // text_tts_no_voice
    ttsFailed: 'Could not create speech for this chapter.', // text_tts_failed
    groupTts: 'Speech (TTS) Settings', // text_title_pref_tts
    ttsButton: 'Show audio button', // text_pref_audio_button
    ttsButtonHint: 'Show the audio button (▶) in the Bible viewer. Turn off if you don\'t use audio.', // text_pref_audio_button_summary
    ttsReadCheck: 'Audio Bible Read Check', // text_pref_autoaudioreadcheck_preference
    ttsReadCheckHint: 'Automatically check the chapter as read when finished reading the chapter by Audio Bible', // text_pref_autoaudioreadcheck_preference_summary
    ttsVoice: 'Voice', // text_pref_tts_voice
    ttsVoiceSummary: (lang, voice) => `Current Bible language: ${lang} / ${voice}`, // text_pref_tts_voice_summary
    ttsVoiceDefault: 'Phone default', // text_tts_voice_default
    ttsVoiceNetwork: 'needs internet', // text_tts_voice_network
    ttsVoiceItem: (n) => `Voice ${n}`, // text_tts_voice_item
    ttsInstall: 'Install/manage voice data', // text_pref_tts_install
    ttsInstallHint: 'See how to add voices to your device.',
    ttsNoLanguage: 'No text-to-speech voice for this language on your phone. Install voice data?', // text_tts_no_language
    ttsOpenSettings: 'Install voice', // text_tts_open_settings
    navUp: 'Up',
    navDown: 'Down',
    navBack: 'History back',
    navForward: 'History forward',
    downAgain: 'Press Down again to move to the next chapter.', // text_vol_down_next_chapter
    pickOneHint: 'Choose one of the downloaded or added versions to read.',
    mainBibleOnly: 'This Bible only', // text_main_bible_only
    readTogether: 'With parallels', // text_parallel_read_together
    pickVersionsHint: 'Downloaded and added versions. Choose several to read them side by side, in the order you choose them.',
    oneColumn: 'Compare translations in one column',
    ok: 'OK',
    cancel: 'Cancel',
    delete: 'Delete',
    downloaded: 'Downloaded',
    deleteConfirm: (name) => `Delete the downloaded "${name}"? To read it again, download it again.`,
    menu: 'Menu',
    help: 'Help', // menu_help
    helpFailed: 'Could not load help',
    download: 'Download', // menu_download
    downloadHint: 'Choose versions and tap Download. Downloaded versions can be read without the Internet and chosen in the Parallel Viewer.',
    downloadAll: (i, n) => `Downloading... (${i}/${n})`,
    downloadDone: 'Download completed!', // txt_install_result_success
    downloadFailed: (names) => `Could not download: ${names}. Please, check your Internet connection and try again.`,
    noCache: 'This address cannot keep Bible files, so they are downloaded each time you read.',
    moreVersions: 'Get other versions (Download) ›',
    noVersions: 'No Bible downloaded yet. Download a version to read.',
    importTitle: 'Add and manage Bible files',
    noLocal: 'No versions added by you.',
    listOld: 'Could not load the latest list. Showing the list from before',
    updateReady: 'A new version is available',
    updateApply: 'Reload',
    dbBlocked: 'Close Lifove Bible in other tabs or app windows to use memos and highlights.',
    noChapter: 'This chapter is not in this version',
    loadFailed: 'Could not load the text',
    ref: (book, chapter) => `${book} ${chapter}`,
    importFiles: 'Add files',
    importFolder: 'Add folder',
    importHint: 'Add Bible files you have (.lfa, .bdf), or drag them onto the page. You can also add the Download/LifoveBible/bible folder exported from the app. Translation files (.lifove) sent from the Lifove Bible app on another device work too.',
    importing: 'Adding...',
    imported: (names) => `Added: ${names}`,
    importFailed: (items) => `Could not add: ${items}`,
    importNone: 'No Bible files (.lfa, .bdf, .lifove) found',
    reasons: {
      notZip: 'cannot open the file',
      noChapters: 'no chapter files',
      badText: 'unknown text format',
      storeFailed: 'could not save',
      notLifove: 'not a Lifove Bible translation file (.lifove)',
      newerLifove: 'made by a newer version; please reload the page',
      badLifove: 'the file is damaged or has unexpected contents',
    },
    localGroup: 'Added by you',
    localBadge: 'Added',
    deleteLocalConfirm: (names) => `Delete "${[].concat(names).join('", "')}" that you added? You will need to add the file again to read it.`,
    localRename: (name) => `Rename ${name}`,
    localRenamePrompt: (name, code) => `Enter a name for this Bible version (${code}). Leave it empty to show the original name (${name}).`,
    localMissing: 'The file you added is gone. Please add it again',
    dropHere: 'Drop here to add Bible files (.lfa, .bdf, .lifove)',
    lifoveConfirm: (list) => `Add these Bibles?\n\n${list}`, // ver_import_confirm_list
    lifoveReplace: '(replaces the one on this device)', // ver_import_replace_mark
    search: 'Search',
    keywordA: 'Keyword A',
    keywordB: 'Keyword B',
    searchRange: 'Search range',
    searchVersion: 'Version to search',
    themes: 'Groups',
    rangeAll: 'All',
    themeNames: {
      moses: 'Pentateuch',
      hist: 'History',
      poet: 'Wisdom',
      majProphet: 'Major Prophets',
      mnrProphet: 'Minor Prophets',
      gospel: 'Gospels',
      ntHist: 'NT History(Act)',
      paulLetter: "Paul's epistles",
      genLetter: "-Paul's General Epistles",
      prisonLetter: '-Prison epistles',
      pastorLetter: '-Pastoral epistles',
      comLetter: 'General Epistles',
      rev: 'Apocalyptic literature(Rev.)',
    },
    keywordRequired: 'Enter a word in Keyword A.',
    keywordTooShort: 'Enter at least two letters in Keyword A.',
    searching: (book) => `Searching... ${book}`,
    noResult: 'No results!',
    found: (n) => `${n} verses found.`,
    searchKinds: ['Bible', 'Memos', 'Commentary'], // text_search_bible_check·memo_check·commentary_check (성경·메모·주석 찾기 체크)
    searchRowMemo: 'Memo', // text_search_row_memo
    searchRowCmt: 'Commentary', // text_search_row_commentary
    foundItems: (n) => `Results found: ${n}`, // text_search_found_items
    searchCanceled: (n) => `Search canceled. ${n} verses found.`,
    searchFailed: 'Could not search',
    stop: 'Stop',
    more: (n) => `Show more (${n} left)`,
    verseRef: (book, chapter, verse) => `${book} ${chapter}:${verse}`,
    selCount: (n) => (n === 1 ? '1 verse' : `${n} verses`),
    copy: 'Copy',
    share: 'Share',
    copyVerses: 'Copy the selected verse(s)', // menu_copy_verse
    shareVerses: 'Send the selected verse(s)', // menu_verse_send
    clearSelection: 'Un-check the selected verse(s)', // menu_check_clear
    copied: 'Copied the selected verse(s)', // text_copied_selected_verses
    copyFailed: 'Could not copy',
    shareFailed: 'Could not share',
    highlight: 'Highlight',
    highlightOff: 'Remove',
    highlightVerses: 'Highlight the selected verse(s)', // menu_verse_underline
    removeHighlight: 'Remove the highlight', // menu_verse_underline_remove
    highlightFailed: 'Could not save the highlight',
    myHighlights: 'My Highlight', // menu_underline_list
    orderRecent: 'Recently Added', // menu_timely_order
    orderEdited: 'Recently Edited', // menu_edited_order
    orderBook: 'Book Order', // menu_book_order
    hlEmpty: 'No highlighted verses yet.\nTap verses in the reading screen to select them, then press [Highlight].', // text_underline_empty, adapted
    hlSend: 'Send Highlights', // menu_underline_send
    hlCopiedAll: 'Copied the highlight list',
    deleteAll: 'Delete All', // menu_delete_all
    hlDeleteAllConfirm: 'Do you really want to delete all your highlights?', // text_ask_to_delete_all_my_underlines
    hlDeletedAll: 'Deleted all my highlights!', // text_deleted_all_my_underline
    hlDelete: (ref) => `Remove highlight on ${ref}`,
    hlDeleteConfirm: (ref) => `Remove the highlight on ${ref}?`,
    hlLoadFailed: 'Could not read the highlights',
    noSuchVersion: (name) => `${name} is not available. Download or import it again.`,
    addBookmark: 'Add Bookmark', // menu_add_bookmark
    copyChapter: 'Copy a chapter', // menu_copy_chapter
    sendChapter: 'Send the chapter', // menu_chapter_send
    copiedChapter: 'Copied this chapter', // text_copied_this_chapter
    reportVerseError: 'Report Text Error', // menu_report_verse_error
    verseErrorSubject: '[Text error] Lifove Bible', // text_verse_error_subject
    verseErrorGuide: 'Please describe below which part of the verse is wrong and what it should be. If you can, also tell us your source (e.g., a printed Bible and its page).', // text_verse_error_guide
    reportMailHint: 'If no email app opens, please send your report to bible@lifove.net.', // text_no_mail_app를 고침(웹은 메일 앱이 열렸는지 알 수 없다)
    bookmarks: 'Bookmark', // menu_bookmark
    bookmarkAdded: (ref) => `Bookmark saved successfully! (${ref})`, // text_bookmark_added with the place
    bookmarkFailed: 'Could not save the bookmark',
    bmEmpty: 'No bookmarks\nPress ☰ → [Add Bookmark] while reading to save the verse at the top of the screen.', // text_no_bookmark, adapted
    bmDelete: (ref) => `Delete bookmark ${ref}`,
    bmDeleteConfirm: (ref) => `Delete the bookmark ${ref}?`,
    bmLoadFailed: 'Could not read the bookmarks',
    memo: 'Memo',
    memoVerse: 'Write/show a memo', // menu_memo
    memoOpen: (ref) => `Show the memo on ${ref}`,
    rmMenu: 'Multi-verse memo', // menu_range_memo
    rmToRange: 'Multi-verse', // range_memo_to_range
    rmChooserTitle: (ref) => `${ref} memos`, // range_memo_chooser_title
    rmThisVerse: 'This verse memo', // range_memo_this_verse
    rmAddVerse: '+ Write a memo for this verse', // range_memo_add_verse
    rmAddRange: '+ Write a multi-verse memo', // range_memo_add_range
    rmRange: 'Range', // range_memo_range
    rmTitleHint: 'Title (empty: date and range)', // range_memo_title_hint
    rmTitleAuto: (t) => `Title: ${t}`, // range_memo_title_auto
    rmNoTime: 'No time', // range_memo_no_time
    rmMemoHint: 'Memo', // range_memo_memo_hint
    memoStyleBold: 'Bold', // memo_style_bold
    memoStyleItalic: 'Italic', // memo_style_italic
    rmLink: 'Also show the verse memos in the range', // range_memo_link
    rmLinkedDivider: '── Verse memos ──', // range_memo_linked_divider
    rmLinkBook: (name) => `Memo book to show: ${name} ▾`, // range_memo_link_book
    rmListName: 'Multi-verse memos', // range_memo_list_name
    rmDeleteAllConfirm: 'Delete all multi-verse memos?', // range_memo_delete_all_confirm
    rmGapConfirm: (range) => `The selected verses are not next to each other. Write one memo for the whole range ${range}?`, // range_memo_gap_confirm
    rmGapOk: 'Use the range', // range_memo_gap_ok
    rmGather: 'Gather memos', // menu_gather_memo
    rmGatherTitle: (n) => `Gather ${n} verse memos`, // range_memo_gather_title
    rmGatherHint: 'Choose how to gather them', // range_memo_gather_hint
    rmGatherCopy: 'Copy into a new memo\nYou edit it apart from the original memos', // range_memo_gather_copy
    rmGatherLink: 'Link into a new memo\nChanges to the original memos show up here', // range_memo_gather_link
    rmGatherAppend: (title) => `Copy and add to “${title}”`, // range_memo_gather_append
    rmVerseLabel: (v) => `[v. ${v}]`, // range_memo_verse_label
    rmVerseLabelCh: (c, v) => `[${c}:${v}]`, // range_memo_verse_label_chapter
    rmDeleteOriginals: 'Delete the original verse memos?', // range_memo_delete_originals
    rmKeepOriginals: 'Keep them', // range_memo_keep_originals
    rmBadRange: 'Please check the range.', // range_memo_bad_range
    rmDeleteConfirm: 'Delete this multi-verse memo?', // range_memo_delete_confirm
    rmPickFirst: 'Select two or more verses first, then write a multi-verse memo.', // range_memo_pick_first
    rmGatherPickFirst: 'Select two or more verses that have memos first.', // range_memo_gather_pick_first
    rmDate: (y, m, d, w) => `${y}-${String(m).padStart(2, '0')}-${String(d).padStart(2, '0')} (${w})`, // range_memo_date_format
    rmDateShort: (m, d, w) => `${m}-${d} (${w})`, // 창 제목 줄, 올해 날짜(앱 RangeMemo.yearlessFormat)
    rmWeekdays: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'], // range_memo_weekdays
    rmPeriods: ['Dawn', 'Morning', 'Afternoon', 'Evening'], // range_memo_periods
    save: 'Save', // alert_dialog_save
    del: 'Delete', // alert_dialog_del
    memoSaveChanges: 'Save your changes to this memo?', // memo_save_changes
    memoDiscard: "Don't save", // memo_discard_changes
    memoDeleteConfirm: 'Delete this memo?', // memo_delete_confirm
    memoShow: 'Show memos', // menu_memo_show
    memoHide: 'Hide memos', // menu_memo_hide
    memoModeOn: 'Memo mode on',
    memoModeOff: 'Memo mode off',
    memoModeOnToast: 'Memo mode is on. Tap a verse to write its memo.',
    memoModeOffToast: 'Memo mode is off.',
    memoFailed: 'Could not save the memo',
    memoLoadFailed: 'Could not read the memo',
    myMemos: 'My Memos', // menu_memo_list
    myMemoList: 'My Memo', // text_my_memo_list
    mlEmpty: 'No memos yet.\nTap a verse in the reading screen to select it, then press [Memo] to add a memo.', // text_memo_empty, adapted
    mlSearchHint: 'Search memos', // text_memo_search_hint
    mlSearchNone: 'No memos match your search.', // text_memo_search_none
    mlSearchClear: 'Clear search', // text_memo_search_clear
    mlSend: 'Send Memos', // menu_memo_backup
    mlCopiedAll: 'Copied the memo list',
    mlDeleteAllConfirm: 'Do you really want to delete all your memos?', // text_ask_to_delete_all_my_memos
    mlDeletedAll: 'Deleted all my memos!', // text_deleted_all_my_memo
    mlDelete: (ref) => `Delete the memo on ${ref}`,
    mlEdit: (ref) => `Edit the memo on ${ref}`,
    mlDeleteConfirm: (ref) => `Delete the memo on ${ref}?`,
    memoBooks: 'Memo books', // text_memo_books
    memoBooksHint: 'Add memo books, or change their names, order and how you write in them', // text_memo_books_summary
    memoMarkHidden: 'Pencil mark for hidden memos', // text_pref_memo_mark_hidden
    memoMarkHiddenHint: 'When memos are hidden, show a pencil (✎) on verses that have a memo.', // text_pref_memo_mark_hidden_summary
    memoOptions: ['Go to the next verse after saving', 'Skip verses that already have a memo', 'At the end of a chapter, go to the next chapter', 'Save with the Enter key'], // text_memo_book_continuous, _skip_filled, _next_chapter, _enter_saves
    memoOptionOn: (name) => `${name}: on`, // text_memo_option_on
    memoOptionOff: (name) => `${name}: off`, // text_memo_option_off
    memoNoNextVerse: 'No more verses to write in this chapter', // text_memo_no_next_verse
    memoBookDefault: 'Default memo book', // text_memo_book_default
    memoBookAdd: '+ Add memo book', // text_memo_book_add
    memoBookNew: 'New memo book', // text_memo_book_new
    memoBookName: 'Name', // text_memo_book_name
    memoBookManage: 'Manage memo books', // text_memo_book_manage
    memoBookCount: (n) => `Memos: ${n}`, // text_memo_book_count
    memoBookMoveUp: (name) => `Move ${name} up`, // text_memo_book_move_up
    memoBookMoveDown: (name) => `Move ${name} down`, // text_memo_book_move_down
    memoBookDelete: (name) => `Delete ${name}`,
    memoBookDeleteConfirm: (name, n) => `Delete the memo book “${name}”? All ${n} memos in it will be deleted too.`, // text_memo_book_delete_confirm
    memoBookDeleteConfirmEmpty: (name) => `Delete the memo book “${name}”?`, // text_memo_book_delete_confirm_empty
    memoBookPick: 'Change memo book',
    memoBookFailed: 'Could not save the memo book',
    backupMenu: 'Data Management', // text_title_pref_3(앱 설정의 데이터 관리 묶음). 동기화·백업·복구를 한 창에(2026-11-28)
    backupSaveTitle: 'Data Backup', // menu_db_backup
    backupSaveHint: 'Backup My Highlight, My Memo, and Read Statistics. Bookmarks and memo books are included. The file is the same backup file (.db) as the Android app, so you can open it in the app under Settings > Restore Data.', // text_pref_db_backup_summary + web note
    backupRun: 'Proceed Backup', // menu_db_backup_run
    backupInProgress: 'Backup in progress...', // text_backup_in_progress
    backupSaved: (name) => `Backup completed.\nFile: ${name} (your browser's download folder)`, // text_backup_successfully + text_backup_location
    backupFailed: 'Backup failed!', // text_backup_failed
    backupLast: (when) => `Last backup: ${when}`,
    backupNever: 'You have not made a backup yet.',
    backupMoveHint: 'You can use the backup file on other devices too. Move the file by email, messenger, cloud drive, or similar, then pick it in the Lifove Bible app on an Android phone or tablet (Settings > Restore Data), or in the web version on another device or browser (Data Management > Restore Data > [Proceed Restore]), to keep using your highlights, memos, and more.', // 다른 기기의 앱·웹에서 복구해 이어 쓰기(사용자 요청 2026-11-26)
    backupNoticeTitle: 'Please read: keeping your records',
    backupNotice1: 'Your highlights, memos, bookmarks, and reading records are stored only in this browser on this device; they are not kept on our server. They can be lost if you clear the browser\'s site data, the device runs low on storage, or you change devices or browsers, and lost records cannot be recovered. Safari on iPhone and iPad may also delete them if the site is not added to the Home Screen and is not opened for more than 7 days.',
    backupNotice2: 'To keep your records safe, please back up regularly and keep the backup files in a safe place such as a computer or a cloud drive. If 7 days pass since your last backup, a reminder appears at the top of the screen.',
    backupNoticeSync: 'If you turn on Google Drive sync (at the top of Settings → Data Management), your records are also saved in your own Google Drive and you can continue on your other devices. While sync is on and has run within the last 7 days, the backup reminder does not appear. Keeping backup files as well is still safer.',
    backupNotice3: 'Making backups and keeping the files is up to you. We cannot restore records that were lost without a backup, and we kindly ask for your understanding that this responsibility rests with you.',
    reminderNever: 'Some of your records have not been backed up yet. Please back up so they are not lost.',
    reminderDays: (n) => `It has been ${n} days since your last backup. Please back up so your records are not lost.`,
    reminderBackup: 'Back up',
    reminderLater: 'Later',
    restoreTitle: 'Restore Data', // menu_db_restore
    restoreHint: 'Restore backup data. You can also pick a backup file from the Android app (lifovebible_backup_….db or lifovebible_autobackup.db in Download/LifoveBible, or lifovebible from older versions).', // text_pref_db_restore_summary + web note
    restoreRun: 'Proceed Restore', // menu_db_restore_run
    restoreMerge: ['Merge (recommended)', 'Keep your current data and add what is only in the backup or was changed later there. You choose for memos that differ.'], // restore_mode_merge
    restoreReplace: ['Replace', 'Delete your current data and use the backup instead. Your bookmarks stay if the backup has none.'], // restore_mode_replace without the widget sentence
    restoreInProgress: 'Data restoration in progress...', // text_restore_in_progress
    restoreDone: 'Data restoration completed', // text_restore_successfully
    restoreFailed: 'Data restoration failed!', // text_restore_failed
    restoreNotBackup: 'This is not a Lifove Bible backup file. Your current data was not changed.',
    restoreNewer: 'This backup was made by a newer version of Lifove Bible. Try again after the web version is updated. Your current data was not changed.', // text_restore_newer_backup for the web
    mergeDone: (u, m, r, b) => `Backup merged.\nTaken from the backup: ${u} highlight(s), ${m} memo(s), ${r} reading record(s), ${b} bookmark(s).`, // restore_merge_done
    mergeNothing: 'Nothing new in the backup. Your current data is already up to date.', // restore_merge_nothing
    mergeConflicts: (n) => `${n} memo(s) differ between this device and the backup. Choose for each one.`, // restore_merge_conflicts (phone → device)
    conflictTitle: (i, n) => `Choose a memo (${i}/${n})`, // memo_conflict_title
    conflictLocal: 'This device', // memo_conflict_local (This phone)
    conflictBackup: 'Backup', // memo_conflict_backup
    conflictOther: 'Other device', // sync memo conflict (web first)
    conflictDeleted: '(deleted)', // memo_conflict_deleted(앱 7.7)
    conflictStoppedSync: 'Memos you did not choose keep this device\'s version for now. You will be asked again at the next sync.', // memo_conflict_stopped_sync
    syncOtherBooks: (list) => `New memos arrived in other memo books: ${list}. Switch the memo book in My Memo to see them.`, // text_sync_other_books
    dmDownloadHint: 'Download, update or delete Bibles, commentaries and interlinear data.', // text_pref_data_manage_summary
    importRowHint: 'Add Bible files you have (.lfa, .bdf) or .lifove files sent from another device, and manage the Bibles you added',
    syncTitle: 'Google Drive sync',
    syncRowOff: 'Off',
    syncRowOn: (email) => `On · ${email}`,
    syncRowOnNoEmail: 'On',
    syncAbout: 'Saves your highlights, memos, memo books, bookmarks, reading records, and translation order to your Google Drive and keeps them the same on your other devices. Turn it on with the same Google account in the Android app (7.7 or later) and in the web version on other browsers to continue where you left off. Only a folder for this app is used on your Drive; other files on your Drive are not read.',
    syncOn: 'Use sync',
    syncOnHint: 'When you turn it on, choose a Google account. The records in this browser and on your Drive are merged.',
    syncAccount: (email) => `Account: ${email}`,
    syncLast: (when) => `Last sync: ${when}`,
    syncNever: 'Not synced yet.',
    syncNow: 'Sync now', // text_drive_sync_now
    syncRunning: 'Syncing…',
    syncDone: 'Sync finished.',
    syncNewer: 'Some records from another device could not be read because its app is a newer version. They will be synced after the web version is updated.',
    syncLeft: (n) => `${n} memo(s) still need your choice. Records from this device are not uploaded until you choose them all.`,
    syncFailed: (msg) => `Could not sync. Please check your internet connection. (${msg})`,
    syncSignInFailed: 'Could not sign in to Google. Please check that pop-ups are not blocked.',
    syncOffDone: 'Sync is off. The records on your Drive and on this device stay as they are.',
    syncWebNote: 'In the web version, Google sign-in lasts only one hour. When you open the web version, and after an hour has passed, tap [Sync] at the top of the screen once. After that, changes are synced automatically.',
    syncLogTitle: 'Details (sync log)',
    syncPaused: 'Google Drive sync is paused.',
    syncResume: 'Sync',
    syncConflicts: (n) => `${n} synced memo(s) differ.`,
    syncChoose: 'Choose',
    syncFilesTitle: 'Version files on your Drive',
    syncFilesHint: 'Versions that cannot be downloaded from the server (versions you added yourself, paid versions) are uploaded to your Drive as files so your other devices can download them too. They use your Drive storage. Deleting a version on this device does not delete its file on your Drive.',
    syncFilesSummary: (n, mb) => `${n} version(s), ${mb} MB`,
    syncFilesNone: 'No version files on your Drive.',
    syncFilesUnknown: 'Shown after syncing.',
    syncFileDeleteAsk: (name) => `${name}: files deleted from your Drive cannot be downloaded again on your other devices. Delete?`,
    syncFileDeleteAskPlain: (name) => `Delete the ${name} file from your Drive?`,
    syncFileDeleted: (name) => `Deleted the ${name} file from your Drive.`,
    syncFilesAsk: (names) => `Download the version files uploaded from your other devices to this device too?\n${names}`,
    syncFileReplaceAsk: (name) => `Your Drive has a ${name} file that was added later on another device. Replace the file on this device with it?`,
    syncGet: 'Download',
    syncReplace: 'Replace',
    syncFilesFailed: (msg) => `Could not sync the version files. (${msg})`,
    syncFilesWaiting: (n) => `${n} version(s) not uploaded yet will be uploaded on a network without data charges, such as Wi-Fi. On a phone, tapping [Sync now] uploads them right away (unless you are known to be on mobile data).`,
    syncFileReplaceConfirm: (name) => `${name} is already on this device. Downloading replaces it with the one on your Drive. Download it?`,
    syncFileIncomplete: '(not fully uploaded yet)',
    syncUpload: 'Upload to Drive', // 동기화 창 역본 파일: 이 기기에만 있는 것을 다시 올리기(앱 9zx)
    syncFileLocal: '(only on this device)',
    syncFilesNotReady: (names) => `Not downloaded because another device is still uploading it: ${names}`,
    syncPositionAsk: (device, ref) => `You were reading ${ref} on ${device}. Go there?`,
    syncAskPos: 'Ask to go to where you were reading on another device',
    syncGo: 'Go',
    syncVersionsAsk: (names) => `Download the versions you have on your other devices?
${names}`,
    conflictBoth: 'Both', // memo_conflict_both
    conflictApplyRest: (n) => `Do the same for the remaining ${n}`, // memo_conflict_apply_rest
    conflictDone: 'Finished choosing memos.', // memo_conflict_done
    conflictStopped: "Memos you did not choose keep this device's version.", // memo_conflict_stopped
  },
  // 일본어. 앱 values-ja의 문구를 그대로 쓰고(형광펜은 앱처럼 '線', 목록은 'マイライン'), 앱에 없는 웹 문구는 새로 옮겼다
  ja: {
    listLoading: '一覧を読み込み中…',
    ilMenu: '原語分解', // menu_interlinear
    ilButton: '原語分解', // 절 동작 바 단추(좁아 짧게)
    ilText: '他の訳を見る', // menu_interlinear_text
    ilLayers: '分解項目の選択', // menu_interlinear_layers
    ilMoveUp: '上へ', // interlinear_move_up
    ilMoveDown: '下へ', // interlinear_move_down
    ilParallel: '併記する聖書・注解を選ぶ', // menu_interlinear_parallel
    ilEmpty: '原語分解のデータがまだありません。ここをタップして取得してください。', // text_interlinear_empty
    ilNoMemo: 'この節は本文画面と節番号が異なるため、ここではメモを書けません。', // text_interlinear_no_memo
    ilNoDict: '辞書がありません。「原文と分解項目を取得」から取得してください。', // text_interlinear_no_dict
    ilFullscreen: '全画面', // text_interlinear_fullscreen
    cmtMenu: '注解', // menu_commentary
    cmtButton: '注解', // text_interlinear_commentary_button(동작 바는 자리가 좁아 짧은 것)
    cmtNone: 'この節には注解がありません。', // text_commentary_none
    cmtChapter: '章の概要', // text_commentary_chapter_intro
    cmtBook: '書の解説', // text_commentary_book_intro
    cmtPref: '注解', // text_pref_commentary
    cmtPrefNone: '選択なし', // text_pref_commentary_none
    cmtPrefDialog: 'ポップアップに表示する注解（上から優先）', // text_pref_commentary_dialog
    groupCmt: '注解・原語分解ポップアップの設定', // text_title_pref_commentary
    popupBg: '注解・原語分解・辞書ポップアップの背景', // text_pref_popup_bg
    popupBgSame: '本文と同じ', // text_popup_bg_same
    popupBgSlight: '少し変える', // text_popup_bg_slight
    popupBgStrong: 'はっきり変える', // text_popup_bg_strong
    dictPos: '原語分解の辞書の位置', // text_pref_dict_position
    dictPosTop: '本文画面の一番上', // text_dict_pos_top
    dictPosPopup: 'ポップアップのすぐ上', // text_dict_pos_popup
    dictPosBottom: '本文画面の一番下', // text_dict_pos_bottom
    popupHeight: 'ポップアップの最大の高さ', // text_pref_commentary_height
    popupFixed: 'ポップアップの高さを固定', // text_pref_commentary_fixed
    popupFixedHint: 'オン: 長さに関係なく、選んだ高さで開きます。オフ: 内容の分だけ(選んだ高さまで)。', // text_pref_commentary_fixed_summary
    popupCross: '章の端で前後の章へ', // text_pref_commentary_cross
    popupCrossHint: '◀ ▶ でこの章にこれ以上注解がないとき、注解のある前後の章へ本文を移します。', // text_pref_commentary_cross_summary
    popupPlace: '移動した節をポップアップのすぐ上に表示', // text_pref_commentary_place
    popupPlaceHint: '◀ ▶ やリンクで別の節へ移るとき、その節がポップアップのすぐ上に来るよう本文を動かします。', // text_pref_commentary_place_summary
    cmtNoMoreChapter: '他の章にはこれ以上注解がありません。', // text_commentary_no_more_chapter
    ilNoMoreChapter: '他の章にはこれ以上原文がありません。', // text_interlinear_no_more_chapter
    cmtGoVerse: 'この節へ移動', // text_commentary_go_verse
    cmtOriginal: '原文', // text_commentary_original_tab
    ilDownload: '原文と分解項目を取得', // text_interlinear_download
    ilCommons: '共通（辞書）', // text_interlinear_commons
    ilSecInterlinear: '原語分解', // text_dl_tab_interlinear(받기 창의 묶음 제목, 앱은 데이터 관리 탭)
    ilSecOther: 'その他(研究用)', // text_dl_tab_other(외경·번호가 다른 본문 등 연구용 본문)
    dlTabBible: '聖書', // text_dl_tab_bible
    dlTabCommentary: '注解', // text_dl_tab_commentary
    dlEmpty: '該当するデータがありません', // text_dl_empty
    dlSearchHint: '名前やコードで検索', // text_dl_search_hint
    dlStates: ['すべて', '取得済み', '更新あり', '未取得'], // text_dl_state_all·installed·update·new
    dlUpdates: (n) => `更新 ${n}件`, // text_dl_updates
    dlUpdateAll: 'すべて更新', // text_dl_update_all
    dlAllLangs: 'すべての言語', // text_dl_all_languages
    dlLangOther: 'その他', // text_dl_lang_other
    dlGet: (n, s) => `${n}件をダウンロード (${s})`, // text_dl_get
    dlGetNone: 'ダウンロードするものを選んでください', // text_dl_get_none
    dlLongPress: 'ダウンロード済みの項目を長押し(PCは右クリック)すると複数選んで削除できます', // text_dl_long_press_delete
    dlDeleteN: (n, s) => `${n}件を削除 (${s})`, // text_dl_delete_n
    dlDeleteNone: '削除する項目を選んでください', // text_dl_delete_none
    dlDeleteMany: (n) => `${n}件をこの端末から削除しますか?`, // text_dl_delete_many_confirm
    dlDeletedN: (n) => `${n}件を削除しました`, // text_dl_deleted_n
    ilGet: (n) => `ダウンロード（${n}）`, // text_interlinear_get
    ilOtOriginal: '旧約の原語', // text_interlinear_ot_original
    ilNtOriginal: '新約の原語', // text_interlinear_nt_original
    ilGetOriginal: (s) => `${s}のデータをダウンロードしてください。`, // text_original_get
    ilInstalled: 'インストール済み', // text_interlinear_installed
    ilDeleteConfirm: (name) => `この端末から「${name}」を削除しますか？`, // text_interlinear_delete_confirm
    ilDeleteWith: (n) => `これに基づく分解項目 ${n} 件も一緒に削除されます。`, // text_interlinear_delete_with
    ilDeleted: '削除しました', // text_interlinear_deleted
    ilUpdate: '更新あり', // text_interlinear_update
    dlUpdate: '更新あり', // 성경다운로드의 받아 둔 역본 업데이트(원문분해 ilUpdate와 같은 문구)
    ilNeedText: '原文も一緒に選んでください', // text_interlinear_need_text
    ilListFailed: (msg) => `一覧を取得できませんでした: ${msg}`, // text_interlinear_list_failed
    ilDone: (n) => `${n}件をダウンロードしました`, // text_interlinear_done
    ilFailed: (msg) => `ダウンロードに失敗しました: ${msg}`, // text_interlinear_failed
    ilLoading: '一覧を読み込み中…', // text_interlinear_loading
    ilDownloading: (i, n) => `ダウンロード中 ${i}/${n}`, // text_interlinear_downloading
    ilBack: '本文に戻る',
    ilNoVerse: 'この節の原文分解データがありません',
    ilStorage: 'このアドレスではファイルを保存できないためダウンロードできません（https のみ）。',
    listFailed: '聖書の一覧を読み込めませんでした',
    downloading: 'ダウンロード中…', // text_downloading
    missingVerse: '(なし)', // text_not_exist_verses
    ot: '旧約', // text_ot
    nt: '新約', // text_nt
    textSize: '文字の大きさ', // text_pref_textsize_preferences
    smaller: '小さく',
    larger: '大きく',
    prev: '前の章',
    next: '次の章',
    pickBook: '書を選ぶ',
    pickChapter: '章を選ぶ',
    pickVerse: '節を選ぶ',
    versePos: (now, last) => `${last}節中 ${now}節`,
    readCheck: 'この章を既読にする',
    checkedAsRead: '既読にしました。', // text_checked_as_read_in_chapter_list
    uncheckedRead: '既読を外しました。', // text_release_as_unread_in_chapter_list
    checkedAllTrans: '選んだ訳で既読にする', // text_checked_all_trans
    uncheckedAllTrans: '選んだ訳の既読を外す', // text_ubchecked_all_trans
    readCheckFailed: '既読を保存できませんでした',
    readStats: '通読の統計', // menu_read_check_table
    statsTotal: '全体', // text_total
    statsValue: (read, total, pct) => `${read} / ${total}章 · ${pct}%`, // text_chapter
    statsReset: '既読の記録をリセット', // menu_init_read_check
    statsResetConfirm: (name) => `${name}の既読をすべて消しますか?`,
    statsResetDone: '通読の統計をリセットしました', // text_initiated_reading_statistics
    backToBooks: '書の一覧',
    close: '閉じる',
    version: '訳',
    pickVersions: '併記する聖書・注解を選ぶ', // menu_interlinear_parallel(앱 통합 보기와 같은 이름, 2026-12-19 JC)
    pickOneVersion: '読む聖書を選ぶ', // menu_interlinear_text(앱 통합 보기와 같은 이름, 2026-12-19 JC)
    mainBibleIs: (name) => `読む聖書: ${name}`, // text_main_bible_is(함께 읽을 성경 창 맨 위 고정 줄)
    parallelClearAll: 'すべて解除', // text_parallel_clear_all
    colorTitle: '訳の文字の色', // color_dialog_ver_text_color(함께 읽을 성경 창의 색 점)
    colorDefault: '既定', // alert_dialog_basic
    colorSaveAsk: '変更した色と文字の形を保存しますか？', // text_color_save_changes
    colorDiscard: '保存しない', // memo_discard_changes
    styleShortName: '短い名前', // text_style_short_name
    styleShortHelp: 'この聖書の行の前に表示する名前です。空にすると元の名前を使います。', // text_style_short_name_help(웹 화면 이름이 없는 '통합 보기에서'는 뺌)
    styleBold: '太字', // text_style_bold
    styleItalic: '斜体', // text_style_italic
    styleSize: (n) => `大きさ ${n}%`, // text_style_size
    styleBox: (n) => `枠の最大の高さ ${n}%`, // text_style_box_height
    fontDefault: '標準（端末のフォント）', // text_style_font_default(웹은 기기)
    fontLabel: 'フォント', // text_style_font
    fontTitle: 'フォントを選ぶ', // text_font_title
    fontImport: 'ファイルから読み込む（.ttf, .otf）', // text_font_import
    fontImportFailed: 'フォントファイルではないか、読み込めません。', // text_font_import_failed
    fontDeleteConfirm: (name) => `${name} のフォントファイルをこの端末から削除しますか？このフォントを使っている聖書は標準フォントに戻ります。`, // text_font_delete_confirm
    fontKindSerif: '明朝', // text_font_kind_serif
    fontKindSans: 'ゴシック', // text_font_kind_sans
    fontKindHand: '手書き', // text_font_kind_hand
    fontGroupLatin: 'ラテン文字（英語・ヨーロッパの言語など）', // text_font_group_latin
    fontGroupCyrillic: 'キリル文字（ロシア語など）', // text_font_group_cyrillic
    fontOther: 'ほかの言語のフォント', // text_font_other_languages
    fontShowOther: 'ほかの言語のフォントを表示', // text_font_show_other_languages
    parNames: '併記する聖書の名前', // text_pref_parallel_names(앱 parallel_names_preference)
    parNamesPos: '名前の位置', // text_pref_parallel_names_pos
    parNamesHelp: '本文画面と原語分解で、読む聖書と併記する聖書の各行がどの訳かを名前で示します。併記する聖書があるときだけ表示します。', // text_pref_parallel_names_summary('통합 보기' 자리를 본문 화면과 원문분해보기로, 2026-12-21 역본명 보이기를 대신함)
    parNamesLink: (v) => `聖書の名前: ${v}`, // text_parallel_names_link
    parNamesWhens: { 0: '表示しない', 1: '章の最初の節だけ', 3: '画面ごとに一度', 2: 'すべての節' }, // entries_parallel_names(값 0·1·3·2)
    parNamesWheres: { inline: '本文の前に', line: '節の上に一行で' }, // entries_parallel_names_pos
    barBottom: '書・章バーを下に表示', // text_pref_header_bottom
    viewerSettings: '本文の設定', // text_title_pref_1
    groupScreen: '画面の構成', // pref_group_screen
    settingsMenu: '設定', // menu_settings
    prefThemeText: 'テーマと文字', // text_title_pref_theme_text
    prefMemo: 'メモの設定', // text_title_pref_memo
    prefList: '一覧の管理', // text_title_pref_2
    groupReading: '既読の記録', // pref_group_reading
    back: '戻る',
    prefMenu: 'メニューの設定', // text_title_pref_5
    menuMain: 'メインメニュー', // text_pref_menu_main
    menuAlwaysShown: '（常に表示）', // text_menu_always_shown
    menuReset: '既定に戻す', // text_menu_reset
    menuMainHint: '☰ メニューに表示する項目を選び、右の = をドラッグして順番を決めます。（常に表示）の項目は隠せません。', // text_pref_menu_main_summary를 웹에 맞춤(통합 보기·숨길 수 없는 항목 이름 대신)
    menuReverse: 'バーが下のときメインメニューを逆順に', // 앱 text_pref_menu_reverse
    menuReverseHint: '書・章バーを下に表示しているとき、☰ メニューを逆順に表示し、先頭の項目がバーのすぐ上に来ます。', // 앱 text_pref_menu_reverse_summary
    menuIcons: 'アイコンで表示', // 앱 text_pref_menu_icons
    quickMenu: 'クイックメニュー', // 웹에만(2026-12-19 JC)
    quickMenuHint: '書・章バーに置く機能を選びます。一つだけ選ぶとそのボタンがバーに直接出て、二つ以上なら⚡\uFE0Eボタンを押すと選んだものが一列に並びます。使用中の一覧で右の = をドラッグすると順番を変えられます。下のグループでチェックした項目は「チェックを集める」で使用中の最後に移ります。何も選ばないとボタンを隠します。',
    quickSettings: 'クイックメニューの設定',
    quickDrag: '順番を変える',
    quickHelp: "クイックメニューの説明",
    dataInfo: "データの説明",
    // 퀵 메뉴 설정 줄마다 ? 설명(2026-12-20 JC, 앱 quick_menu_descriptions와 같은 뜻, 웹 기능에 맞춤)
    quickAbout: {
      search: "聖書の検索を開きます。",
      text: "本文として読む聖書を選ぶ画面を開きます。",
      parallel: "併記する聖書・注解を選ぶ画面を開きます。",
      parallel_on: "選んだ併記する聖書・注解・原文分解を、選んだまま隠したり、また表示したりします。目のアイコンは非表示中、斜線の目は表示中です。",
      original: "この章を原語分解表示で開きます。",
      font: "文字サイズのスライダーを開きます。ドラッグするか+/−をタップして変えます。",
      memo: "メモモードをオン/オフします。オンの間は節をタップするとすぐにメモを書けます。斜線のアイコンはオンを表します。",
      bookmark: "今の節をしおりに追加します。この節にしおりがあれば色付きのアイコンになり、タップするとしおりを削除します。",
      layers: "原文分解の本文に表示する分解項目を選ぶ画面を開きます。原文分解データがあるときだけ表示されます。",
      line_gap: "本文の行間を狭く → 普通 → 少し広く → 広く → とても広くの順に切り替えます。",
      verse_gap: "節の間隔をなしからとても広くまで順に切り替えます。",
      memo_mark: "メモを非表示にしたとき、メモのある節の番号の横に鉛筆を表示します。斜線のアイコンはオンを表します。",
      night: "夜の色（濃い背景、やわらかい文字、抑えたメモ・蛍光ペンの色）にし、ボタンもその色に合わせます。オフにすると元の色に戻ります。オンの間、バーのボタンは月の形です。斜線のアイコンはオンを表します。",
      theme_next: "テーマを順に切り替えます。アイコンは次のテーマの背景色と文字色です。",
      bookmarks: "しおりの一覧を開きます。",
      highlights: "ラインを引いた節の一覧を開きます。",
      memos: "メモの一覧を開きます。",
      read_table: "通読の統計を開きます。",
      download: "ダウンロード画面を最後に見ていたタブで開きます。聖書・注解・原文分解・研究用データをダウンロード・更新・削除できます。",
      fullscreen: "ブラウザを全画面表示にし、アドレスバーとシステムバーを隠します。もう一度タップするか戻ると元に戻ります。斜線のアイコンはオンを表します。",
      keep_on: "読んでいる間、画面が消えないようにします。斜線のアイコンはオンを表します。",
      nav: "移動ボタン（1画面・章・履歴の移動）の表示を順に切り替えます。",
      swipe: "本文を横にスワイプして前の章・次の章に移ります。斜線のアイコンはオンを表します。",
      swipe_anim: "スワイプで章を移動するときのアニメーションをオン・オフします。斜線のアイコンはオンを表します。",
      audio_read: "オーディオ聖書や音声読み上げが章の終わりまで読むと、自動で既読チェックをします。斜線のアイコンはオンを表します。",
      divider: "節と節の間に細い線を引きます。斜線のアイコンはオンを表します。",
      words_ltr: "ヘブライ語のように右から書く原語の単語を左から並べるかを切り替えます。斜線のアイコンはオンを表します。初期値は端末(ブラウザ)の言語が左から書く言語ならオンです。",
      scroll_handle: "注解・原語分解の枠があるとき画面全体をスクロールする円(スクロールハンドル)をオン・オフします。斜線のアイコンはオンを表します。",
      ruby: '読み(ピンイン・ふりがな)の大きさをオフ → 50% → 60% → 70% → 80% → オフの順に切り替えます。和合本简体拼音または口語訳(ふりがな)をダウンロードしているときに表示されます。',
      app_font: 'アプリのフォントを順に切り替えます：適用しない → 画面の文字に(メニュー・リスト・ウィンドウを読む聖書のフォントで) → すべての訳にも(一緒に読む聖書・原文分解・注解の本文も)。設定「テーマと文字」のアプリのフォントと同じです。',
      bar_bottom: "書・章・節のバーを画面の下か上に移します。矢印は移る方向です。",
      verse_after_book: "書ボタンで書と章を選んだあと、節の選択画面も続けて開くかを決めます。斜線のアイコンはオンを表します。",
      one_column: "複数の訳を見るとき、1段（縦に並べる）と複数段（横に並べる）を切り替えます。2段のアイコンは今1段で、押すと複数段になります。",
      par_names: "併記する聖書の名前をいつ表示するか（表示しない、章の最初の節だけ、画面ごとに一度、すべての節）を次に変え、変わった値をお知らせします。",
      par_names_pos: "併記する聖書の名前を本文の前に置くか節の上の一行にするかを切り替え、変わった値をお知らせします。",
      settings: "設定を開きます。",
      quick: "このクイックメニューの設定を開きます。バーからすぐにクイックメニューを変えられます。",
    },
    quickMemo: 'メモモードのオン/オフ', // 웹에만(퀵 메뉴)
    quickOnOff: (n, on) => `${n}:${on ? 'オン' : 'オフ'}`, // 앱 text_quick_on/off(퀵 메뉴 설정 단추 안내)
    nightMode: "夜間モード", // 앱 퀵 메뉴 이름(quick_menu_entries)
    themeNext: "テーマを順に切り替え",
    keepOn: "画面をつけたままにする",
    quickKeepOpen: 'ボタンを押した後もクイックメニューを開いたままにする', // text_quick_keep_open
    quickInUse: '使用中', // text_quick_in_use
    quickGroups: ['聖書・原文', '文字・画面の色', 'メモ', '読書補助', '画面・操作', '一覧・画面を開く'], // text_quick_group_*
    quickRemoveUnchecked: '解除した項目を外す', // text_quick_remove_unchecked
    quickGather: 'チェックを集める', // text_quick_checked_first
    quickFullscreen: "全画面表示",
    bookmarkRemoved: (ref) => `${ref} のしおりを削除しました。`, // text_bookmark_removed
    keepOnFailed: "このブラウザでは画面をつけたままにできません。", // 웹에만(Screen Wake Lock이 안 될 때)
    parallelToggle: '併記する聖書の表示/非表示', // 앱 menu_parallel_toggle(퀵 메뉴)
    quickNone: 'なし(ボタンを隠す)', // 아무것도 고르지 않았을 때 메뉴 설정 줄 아래
    menuDragItem: (name) => `${name}を移動（ドラッグまたは ↑ ↓ キー）`,
    oneColumnHint: 'オフにすると、画面の幅に合わせて2列以上で並べて表示します。広い画面では複数の訳が1行に並びます。',
    versionBookNames: '聖書自体の書名',
    versionBookNamesHint: '聖書ファイルに書名が入っていれば、その名前で表示します。複数の訳を表示するときは最初の訳に従います。',
    fontColor: '文字の色', // text_pref_fontcolor
    bgColor: '背景の色', // text_pref_bgcolor
    theme: 'テーマ', // text_pref_theme
    themeCustom: 'カスタム', // text_theme_custom
    themeExtra: 'メモと線の色も一緒に変える', // text_theme_apply_extra
    readerThemes: { black: 'ブラック', darkgray: 'ダークグレー', navy: 'ミッドナイトブルー', white: 'ホワイト', sepia: 'セピア', lightgray: 'ライトグレー', green: '目に優しいグリーン' }, // text_theme_<key>(앱 ReaderTheme)
    memoColor: 'メモの色', // text_pref_memocolor
    colorSample: '初めに、神が天と地を創造した。',
    colorReset: '標準の色に戻す',
    groupHighlight: 'マイラインの設定', // text_title_pref_highlight
    hlStyle: '線の種類', // text_pref_underline_preferences
    hlStyleHint: '線を引いた節の見た目を選びます。複数選べます。', // text_pref_underline_preferences_summary
    hlStyles: ['マーカー(背景)', '下線', '文字の色', '太字'], // entries_highlight_style(highlightStyle.STYLES 차례)
    hlColor: 'マーカーの色', // text_pref_highlightcolor
    hlTextColor: '下線・文字の色', // text_pref_underlinecolor
    hlNeedOne: '線の種類を1つ以上選んでください。', // text_highlight_style_need_one
    groupNav: '移動とタッチ', // pref_group_navigation
    navBar: '移動ボタンを表示', // text_pref_navigation_bar_preference
    navBarHint: '本文の上に移動ボタンを表示します。',
    navPos: '移動ボタンの位置',
    navPositions: {
      'right-middle': '右の中央',
      'right-bottom': '右下',
      'left-middle': '左の中央',
      'left-bottom': '左下',
    },
    lineSpacing: '行間', // text_pref_linespacing_preferences(앱 entries_line_spacing)
    lineSpacings: ['狭い', '標準', 'やや広い', '広い', '2倍'],
    verseSpacing: '節の間隔', // text_pref_versespacing_preferences
    verseSpacings: ['なし（行間と同じ）', '狭い', '標準', 'やや広い', '広い', 'とても広い'],
    verseDivider: '節の区切り線を使う', // text_pref_versedivider
    verseDividerHint: '節と節の間に線を表示します。',
    wordsLtr: '原語の単語を左から',
    wordsLtrHint: 'ヘブライ語のように右から書く原語分解の単語も、最初の単語を左に置いて右へ並べます(単語内の文字はそのまま)。初期値は端末(ブラウザ)の言語に合わせます。節番号の位置と節の揃えが自動なら、この設定に従います。',
    rubySize: '読みを表示', // 앱 text_pref_ruby(설정 '발음 표시' 크기)
    rubySizeHint: '和合本简体拼音または口語訳(ふりがな)をダウンロードしていると、和合本(簡体字)の上にピンイン、口語訳の漢字の上にふりがなを表示します。本文の文字に対する大きさを選び、オフにすると表示しません。', // 앱 text_pref_ruby_summary
    rubyOff: 'オフ', // 앱 text_ruby_off
    appFont: 'アプリのフォント', // 앱 text_pref_app_font(2027-01-01 JC)
    appFontHint: '読む聖書に設定したフォント(色の点のウィンドウのフォント)をメニュー・リスト・ウィンドウの文字に使います。「すべての訳にも」では、一緒に読む聖書・原文分解・注解の本文も同じフォントになります。読む聖書にフォントを設定していなければ既定のフォントのままです。',
    appFontOptions: ['適用しない', '画面の文字に', 'すべての訳にも'], // off · ui · all
    appFontNone: (n) => `読む聖書(${n})にフォントが設定されていません。その訳の色の点をタップしてフォントを選んでください。`,
    scrollHandle: "スクロールハンドル", // text_scroll_handle
    scrollHandleHint: "注解・原語分解の枠が画面にあると、小さな円が表示されます。円をドラッグすると、枠の中ではなく画面全体がスクロールします。長押しで移動でき、下のごみ箱に置くとオフになります。", // text_scroll_handle_summary
    scrollHandleRemoved: "スクロールハンドルをオフにしました。クイックメニューまたは設定で再びオンにできます。", // text_scroll_handle_removed
    numSide: '節番号の位置',
    numSides: { auto: '自動(右から読む聖書は右)', left: '左', right: '右' },
    verseAlign: '節の揃え',
    verseAligns: {
      auto: '自動(右から読む聖書は右揃え)', left: '左揃え', right: '右揃え',
      center: '中央揃え',
    },
    navBarOptions: { // entries_navigation_bar
      1: 'ナビゲーションバーを隠す',
      2: '節の移動のみ',
      3: '章の移動のみ',
      5: '履歴の移動のみ',
      4: '節と章',
      6: '節と履歴',
      7: '章と履歴',
      8: '節・章・履歴',
    },
    navUnit: '上下ボタンで移動', // text_pref_volumekey_preference를 웹에 맞게
    navUnits: { verse: '1節ずつ移動', page: '1画面ずつ移動', chapter: '1章ずつ移動' }, // entries_volumekey
    swipeChapter: 'スワイプで章を移動', // text_pref_swipe_chapter
    swipeChapterHint: '本文を左右にスワイプすると、次の章や前の章に移動します。スクロール中に章が変わってしまうことが多ければ、オフにしてください。',
    swipeAnim: '章送りのアニメーション', // text_pref_swipe_anim(앱 8.0.9). 웹은 옆 장을 미리 그리지 않아 '손을 떼면 들어옵니다'
    swipeAnimHint: 'スワイプで章を移動するとき、今の章が指に合わせて動き、指を離すと隣の章が入ってきます。素早くはじくと短いスワイプでも移動します。動作の遅い端末で引っかかる場合はオフにしてください。',
    verseAfterBook: '書名のあとに節も選ぶ', // text_pref_verse_after_book
    verseAfterBookHint: '書名ボタンで書と章を選んだあと、節の選択画面も続けて開きます', // text_pref_verse_after_book_summary
    newsUpdateTitle: 'データの更新', // text_news_update_title
    noticeTitle: 'お知らせ', // help_notice(새 판 안내 창 제목)
    fullNotice: 'お知らせをすべて見る', // text_news_full_notice(공지 창 → 도움말 공지 탭)
    newsBibleUpdates: (n) => `聖書・注解の更新 ${n}件`, // text_news_bible_updates
    newsLayerUpdates: (n) => `原文分解データの更新 ${n}件`, // text_news_layer_updates
    updateNotice: 'データ更新のお知らせ', // text_pref_update_notice
    updateNoticeHint: 'アプリを開いたときに週に一度確認し、更新できる聖書・原文分解データがあれば本文画面でお知らせします', // text_pref_update_notice_summary
    ttsPlay: '章を読み上げる', // text_launch_tts_player
    ttsPlayVerse: '選んだ節から読み上げる', // text_launch_tts_player_for_a_verse를 고침
    ttsSpeed: (rate) => `読み上げ速度 ${rate}`,
    ttsPause: '一時停止',
    ttsResume: '再開',
    ttsStop: '停止',
    ttsNoVoice: 'この言語の声がありません。音声データをインストールしてください。', // text_tts_no_voice
    ttsFailed: 'この章の音声を作成できませんでした。', // text_tts_failed
    groupTts: '読み上げ(TTS)の設定', // text_title_pref_tts
    ttsButton: '音声ボタンを表示', // text_pref_audio_button
    ttsButtonHint: '本文画面に音声ボタン(▶)を表示します。音声を使わない場合はオフにしてください。', // text_pref_audio_button_summary
    ttsReadCheck: '音声で既読にする', // text_pref_autoaudioreadcheck_preference
    ttsReadCheckHint: 'オーディオ聖書が章を読み終えると、その章を既読にします', // text_pref_autoaudioreadcheck_preference_summary
    ttsVoice: '声', // text_pref_tts_voice
    ttsVoiceSummary: (lang, voice) => `今の聖書の言語: ${lang} / ${voice}`, // text_pref_tts_voice_summary
    ttsVoiceDefault: '端末の既定', // text_tts_voice_default
    ttsVoiceNetwork: 'インターネットが必要', // text_tts_voice_network
    ttsVoiceItem: (n) => `声 ${n}`, // text_tts_voice_item
    ttsInstall: '音声データのインストール/管理', // text_pref_tts_install
    ttsInstallHint: '端末に声を追加する方法を見ます。',
    ttsNoLanguage: 'この言語の読み上げ音声が端末にありません。音声データをインストールしますか?', // text_tts_no_language
    ttsOpenSettings: '音声をインストール', // text_tts_open_settings
    navUp: '上へ',
    navDown: '下へ',
    navBack: '履歴を戻る',
    navForward: '履歴を進む',
    downAgain: '下キーを押すと次の章に移動します。', // text_vol_down_next_chapter
    pickOneHint: 'ダウンロードした訳と自分で追加した訳から一つ選んで読みます。',
    mainBibleOnly: 'この聖書だけ表示', // text_main_bible_only
    readTogether: '併記して表示', // text_parallel_read_together
    pickVersionsHint: 'ダウンロードした訳と自分で追加した訳です。複数選ぶと、選んだ順に並べて表示します。',
    oneColumn: '1列で訳を比較', // text_pref_multilayout_preference
    ok: 'OK', // alert_dialog_ok
    cancel: 'キャンセル', // alert_dialog_cancel
    delete: '削除', // menu_delete
    downloaded: 'ダウンロード済み',
    deleteConfirm: (name) => `ダウンロードした「${name}」を削除しますか?もう一度読むには、ダウンロードし直す必要があります。`,
    menu: 'メニュー',
    help: 'ヘルプ', // menu_help
    helpFailed: 'ヘルプを読み込めませんでした',
    download: 'ダウンロード', // menu_download
    downloadHint: 'ダウンロードする訳を選んで[ダウンロード]を押してください。ダウンロードした訳はインターネットなしでも読め、[訳を比較]で選べます。',
    downloadAll: (i, n) => `ダウンロード中… (${i}/${n})`,
    downloadDone: 'ダウンロードが完了しました。', // txt_install_result_success
    downloadFailed: (names) => `ダウンロードできませんでした: ${names}。インターネット接続を確認して、もう一度お試しください。`, // txt_check_internet 앞부분
    noCache: 'このアドレスでは聖書を保存できないため、読むたびにダウンロードします。',
    moreVersions: 'ほかの訳を入手(ダウンロード) ›',
    noVersions: 'ダウンロードした聖書がありません。[ダウンロード]で読む訳をダウンロードしてください。',
    importTitle: '聖書ファイルの追加と管理',
    noLocal: '自分で追加した訳はありません。',
    listOld: '最新の一覧を読み込めなかったため、以前の一覧を表示しています',
    updateReady: '新しいバージョンがあります',
    updateApply: '再読み込み',
    dbBlocked: 'ほかのタブやアプリのウィンドウで開いているLifove Bibleを閉じてください。閉じるとメモや線を使えます。',
    noChapter: 'この訳にはこの章がありません',
    loadFailed: '本文を読み込めませんでした',
    ref: (book, chapter) => `${book} ${chapter}章`,
    importFiles: 'ファイルを追加',
    importFolder: 'フォルダを追加',
    importHint: 'お持ちの聖書ファイル(.lfa, .bdf)を追加するか、画面のどこかにドラッグしてください。アプリから書き出したDownload/LifoveBible/bibleフォルダをそのまま追加することもできます。別の端末の Lifove Bible アプリから送られた訳ファイル(.lifove)も追加できます。',
    importing: '追加中…',
    imported: (names) => `追加しました: ${names}`,
    importFailed: (items) => `追加できませんでした: ${items}`,
    importNone: '聖書ファイル(.lfa, .bdf, .lifove)が見つかりませんでした',
    reasons: {
      notZip: '開けないファイル',
      noChapters: '章のファイルがない',
      badText: '本文の形式が違う',
      storeFailed: '保存に失敗',
      notLifove: 'Lifove Bible の訳ファイル(.lifove)ではない',
      newerLifove: '新しいバージョンで作られたファイル。ページを再読み込みしてください',
      badLifove: 'ファイルが壊れているか、内容が正しくない',
    },
    localGroup: '自分で追加した訳',
    localBadge: '追加',
    deleteLocalConfirm: (names) => `自分で追加した「${[].concat(names).join('」「')}」を削除しますか?もう一度読むには、ファイルを追加し直す必要があります。`,
    localRename: (name) => `${name}の名前を変更`,
    localRenamePrompt: (name, code) => `この聖書の名前を入力してください(${code})。空欄にすると元の名前(${name})で表示されます。`,
    localMissing: '追加したファイルがなくなりました。もう一度追加してください',
    dropHere: 'ここにドロップすると聖書ファイル(.lfa, .bdf, .lifove)を追加します',
    lifoveConfirm: (list) => `次の聖書を追加しますか?\n\n${list}`, // ver_import_confirm_list
    lifoveReplace: '(既存のものを置き換え)', // ver_import_replace_mark
    search: '検索', // label_search
    keywordA: 'キーワードA', // txt_hint_search
    keywordB: 'キーワードB', // txt_hint_search2
    searchRange: '検索範囲',
    searchVersion: '検索する訳',
    themes: 'テーマ別',
    rangeAll: '全体', // text_total
    themeNames: { // text_moses ~ text_rev
      moses: 'モーセ五書',
      hist: '歴史書',
      poet: '詩歌書',
      majProphet: '大預言書',
      mnrProphet: '小預言書',
      gospel: '福音書',
      ntHist: '新約の歴史書(使徒)',
      paulLetter: 'パウロ書簡',
      genLetter: '-パウロの一般書簡',
      prisonLetter: '-獄中書簡',
      pastorLetter: '-牧会書簡',
      comLetter: '公同書簡',
      rev: '預言書(黙示録)',
    },
    keywordRequired: 'キーワードAを入力してください。', // text_search_keyword_required
    keywordTooShort: 'キーワードAに2文字以上入力してください。', // text_search_keyword_too_short
    searching: (book) => `検索中… ${book}`, // text_searching
    noResult: '結果がありません。', // text_no_search_result
    found: (n) => `合計 ${n}節が見つかりました。`, // text_total_count + text_found_verses
    searchKinds: ['聖書', 'メモ', '注解'], // text_search_bible_check·memo_check·commentary_check (성경·메모·주석 찾기 체크)
    searchRowMemo: 'メモ', // text_search_row_memo
    searchRowCmt: '注解', // text_search_row_commentary
    foundItems: (n) => `${n}件見つかりました。`, // text_search_found_items
    searchCanceled: (n) => `検索を中止しました。${n}節が見つかりました。`, // text_search_canceled
    searchFailed: '検索できませんでした',
    stop: '中止',
    more: (n) => `もっと見る(残り${n}件)`,
    verseRef: (book, chapter, verse) => `${book} ${chapter}:${verse}`,
    selCount: (n) => `${n}節`, // '1節を選択'은 360px 동작 바에서 잘렸다
    copy: 'コピー',
    share: '共有',
    copyVerses: '選んだ節をコピー', // menu_copy_verse
    shareVerses: '選んだ節を送る', // menu_verse_send
    clearSelection: '節の選択を解除', // menu_check_clear
    copied: '選んだ節をコピーしました', // text_copied_selected_verses
    copyFailed: 'コピーできませんでした',
    shareFailed: '共有できませんでした',
    highlight: '線を引く',
    highlightOff: '消す',
    highlightVerses: '選んだ節に線を引く', // menu_verse_underline
    removeHighlight: '線を消す', // menu_verse_underline_remove
    highlightFailed: '線を保存できませんでした',
    myHighlights: 'マイライン', // menu_underline_list
    orderRecent: '作成が新しい順', // menu_timely_order
    orderEdited: '編集が新しい順', // menu_edited_order
    orderBook: '書名順', // menu_book_order
    hlEmpty: 'まだ線を引いた節がありません。\n本文画面で節をタップして選び、[線を引く]を押すと線を引けます。', // text_underline_empty를 웹에 맞게
    hlSend: '線を送る', // menu_underline_send
    hlCopiedAll: '線の一覧をクリップボードにコピーしました。',
    deleteAll: 'すべて削除', // menu_delete_all
    hlDeleteAllConfirm: '本当に線をすべて削除しますか?', // text_ask_to_delete_all_my_underlines(위젯 문구는 뺌)
    hlDeletedAll: '線をすべて削除しました。', // text_deleted_all_my_underline
    hlDelete: (ref) => `${ref}の線を消す`,
    hlDeleteConfirm: (ref) => `${ref}の線を消しますか?`,
    hlLoadFailed: '線を読み込めませんでした',
    noSuchVersion: (name) => `${name}が見つかりません。[ダウンロード]か[聖書ファイルの追加と管理]でもう一度追加してください。`,
    addBookmark: 'しおりを追加', // menu_add_bookmark
    copyChapter: 'この章をコピー', // menu_copy_chapter
    sendChapter: 'この章を送る', // menu_chapter_send
    copiedChapter: 'この章をコピーしました', // text_copied_this_chapter
    reportVerseError: '本文の誤りを報告', // menu_report_verse_error
    verseErrorSubject: '[本文の誤り] Lifove Bible', // text_verse_error_subject
    verseErrorGuide: '下の節のどの部分が誤っていて、どう直すべきかを詳しくご記入ください。可能であれば、根拠(印刷版の聖書とページなど)もお書きください。', // text_verse_error_guide
    reportMailHint: 'メールアプリが開かない場合は、bible@lifove.net までお送りください。', // text_no_mail_app를 고침(웹은 메일 앱이 열렸는지 알 수 없다)
    bookmarks: 'しおり', // menu_bookmark
    bookmarkAdded: (ref) => `しおりを保存しました。(${ref})`, // text_bookmark_added에 위치를 붙임
    bookmarkFailed: 'しおりを保存できませんでした',
    bmEmpty: 'しおりはありません\n読んでいる所で ☰ → [しおりを追加] を押すと、画面のいちばん上の節を保存します。', // text_no_bookmark를 웹에 맞게
    bmDelete: (ref) => `${ref}のしおりを削除`,
    bmDeleteConfirm: (ref) => `${ref}のしおりを削除しますか?`,
    bmLoadFailed: 'しおりを読み込めませんでした',
    memo: 'メモ',
    memoVerse: 'メモを書く/見る', // menu_memo
    memoOpen: (ref) => `${ref}のメモを見る`,
    rmMenu: '複数節メモ', // menu_range_memo
    rmToRange: '複数節メモに', // range_memo_to_range
    rmChooserTitle: (ref) => `${ref} のメモ`, // range_memo_chooser_title
    rmThisVerse: 'この節のメモ', // range_memo_this_verse
    rmAddVerse: '＋ この節のメモを書く', // range_memo_add_verse
    rmAddRange: '＋ 複数節メモを書く', // range_memo_add_range
    rmRange: '範囲', // range_memo_range
    rmTitleHint: 'タイトル（空欄なら日付と範囲）', // range_memo_title_hint
    rmTitleAuto: (t) => `タイトル：${t}`, // range_memo_title_auto
    rmNoTime: '時刻なし', // range_memo_no_time
    rmMemoHint: 'メモ', // range_memo_memo_hint
    memoStyleBold: '太字', // memo_style_bold
    memoStyleItalic: '斜体', // memo_style_italic
    rmLink: '範囲内の節メモも表示', // range_memo_link
    rmLinkedDivider: '── 節メモ ──', // range_memo_linked_divider
    rmLinkBook: (name) => `連動するメモ帳: ${name} ▾`, // range_memo_link_book
    rmListName: '複数節メモ', // range_memo_list_name
    rmDeleteAllConfirm: '複数節メモをすべて削除しますか？', // range_memo_delete_all_confirm
    rmGapConfirm: (range) => `選んだ節が離れています。${range} の範囲で書きますか？`, // range_memo_gap_confirm
    rmGapOk: '範囲で書く', // range_memo_gap_ok
    rmGather: 'メモをまとめる', // menu_gather_memo
    rmGatherTitle: (n) => `節メモ ${n} 件をまとめる`, // range_memo_gather_title
    rmGatherHint: 'まとめ方を選んでください', // range_memo_gather_hint
    rmGatherCopy: 'コピーしてまとめる\n元のメモとは別に編集します', // range_memo_gather_copy
    rmGatherLink: '連動してまとめる\n元のメモを編集すると一緒に変わります', // range_memo_gather_link
    rmGatherAppend: (title) => `「${title}」にコピーして追加`, // range_memo_gather_append
    rmVerseLabel: (v) => `[${v}節]`, // range_memo_verse_label
    rmVerseLabelCh: (c, v) => `[${c}:${v}]`, // range_memo_verse_label_chapter
    rmDeleteOriginals: '元の節メモを削除しますか？', // range_memo_delete_originals
    rmKeepOriginals: 'そのまま残す', // range_memo_keep_originals
    rmBadRange: '範囲を確認してください。', // range_memo_bad_range
    rmDeleteConfirm: 'この複数節メモを削除しますか？', // range_memo_delete_confirm
    rmPickFirst: '複数節メモを書く節を、先に2つ以上選んでください。', // range_memo_pick_first
    rmGatherPickFirst: 'メモのある節を、先に2つ以上選んでください。', // range_memo_gather_pick_first
    rmDate: (y, m, d, w) => `${y}/${String(m).padStart(2, '0')}/${String(d).padStart(2, '0')}(${w})`, // range_memo_date_format
    rmDateShort: (m, d, w) => `${m}/${d}(${w})`, // 창 제목 줄, 올해 날짜(앱 RangeMemo.yearlessFormat)
    rmWeekdays: ['日', '月', '火', '水', '木', '金', '土'], // range_memo_weekdays
    rmPeriods: ['早朝', '午前', '午後', '夜'], // range_memo_periods
    save: '保存', // alert_dialog_save
    del: '削除', // alert_dialog_del
    memoSaveChanges: '変更したメモを保存しますか?', // memo_save_changes
    memoDiscard: '保存しない', // memo_discard_changes
    memoDeleteConfirm: 'このメモを削除しますか?', // memo_delete_confirm
    memoShow: 'メモを表示', // menu_memo_show
    memoHide: 'メモを隠す', // menu_memo_hide
    memoModeOn: 'メモモードをオン',
    memoModeOff: 'メモモードをオフ',
    memoModeOnToast: 'メモモードをオンにしました。節をタップするとすぐにメモを書けます。',
    memoModeOffToast: 'メモモードをオフにしました。',
    memoFailed: 'メモを保存できませんでした',
    memoLoadFailed: 'メモを読み込めませんでした',
    myMemos: 'マイメモ', // menu_memo_list
    myMemoList: 'マイメモ', // text_my_memo_list
    mlEmpty: 'まだメモがありません。\n本文画面で節をタップして選び、[メモ]を押すとメモを書けます。', // text_memo_empty를 웹에 맞게
    mlSearchHint: 'メモを検索', // text_memo_search_hint
    mlSearchNone: '該当するメモはありません。', // text_memo_search_none
    mlSearchClear: '検索をクリア', // text_memo_search_clear
    mlSend: 'メモを送る', // menu_memo_backup
    mlCopiedAll: 'メモの一覧をクリップボードにコピーしました。',
    mlDeleteAllConfirm: '本当にメモをすべて削除しますか?', // text_ask_to_delete_all_my_memos
    mlDeletedAll: 'メモをすべて削除しました。', // text_deleted_all_my_memo
    mlDelete: (ref) => `${ref}のメモを削除`,
    mlEdit: (ref) => `${ref}のメモを編集`,
    mlDeleteConfirm: (ref) => `${ref}のメモを削除しますか?`,
    memoBooks: 'メモ帳', // text_memo_books
    memoBooksHint: 'メモ帳の追加、名前・順番・入力方法の変更', // text_memo_books_summary
    memoMarkHidden: '隠したメモの鉛筆表示', // text_pref_memo_mark_hidden
    memoMarkHiddenHint: 'メモを隠したとき、メモのある節に鉛筆(✎)を表示します。', // text_pref_memo_mark_hidden_summary
    memoOptions: ['保存したら次の節へ', 'メモのある節を飛ばす', '章の終わりで次の章へ', 'Enterキーで保存'], // text_memo_book_continuous, _skip_filled, _next_chapter, _enter_saves
    memoOptionOn: (name) => `${name}: オン`, // text_memo_option_on
    memoOptionOff: (name) => `${name}: オフ`, // text_memo_option_off
    memoNoNextVerse: 'この章には書く節がもうありません', // text_memo_no_next_verse
    memoBookDefault: '標準のメモ帳', // text_memo_book_default
    memoBookAdd: '+ メモ帳を追加', // text_memo_book_add
    memoBookNew: '新しいメモ帳', // text_memo_book_new
    memoBookName: '名前', // text_memo_book_name
    memoBookManage: 'メモ帳の管理', // text_memo_book_manage
    memoBookCount: (n) => `メモ ${n}件`, // text_memo_book_count
    memoBookMoveUp: (name) => `${name}を上へ移動`, // text_memo_book_move_up
    memoBookMoveDown: (name) => `${name}を下へ移動`, // text_memo_book_move_down
    memoBookDelete: (name) => `${name}を削除`,
    memoBookDeleteConfirm: (name, n) => `メモ帳「${name}」を削除しますか？このメモ帳のメモ${n}件もすべて削除されます。`, // text_memo_book_delete_confirm
    memoBookDeleteConfirmEmpty: (name) => `メモ帳「${name}」を削除しますか？`, // text_memo_book_delete_confirm_empty
    memoBookPick: 'メモ帳を切り替え',
    memoBookFailed: 'メモ帳を保存できませんでした',
    backupMenu: 'データ管理', // text_title_pref_3(앱 설정의 데이터 관리 묶음). 동기화·백업·복구를 한 창에(2026-11-28)
    backupSaveTitle: 'データのバックアップ', // menu_db_backup
    backupSaveHint: 'マイライン、マイメモ、通読の統計をバックアップします。しおりとメモ帳も含まれます。Androidアプリと同じバックアップファイル(.db)なので、アプリの[設定] > [データの復元]でも開けます。', // text_pref_db_backup_summary에 웹 설명을 붙임
    backupRun: 'バックアップする', // menu_db_backup_run
    backupInProgress: 'バックアップしています…', // text_backup_in_progress
    backupSaved: (name) => `バックアップが完了しました。\n保存先: ${name}(ブラウザのダウンロードフォルダ)`, // text_backup_successfully + text_backup_location
    backupFailed: 'バックアップに失敗しました。', // text_backup_failed
    backupLast: (when) => `最後のバックアップ: ${when}`,
    backupNever: 'まだバックアップしたことがありません。',
    backupMoveHint: 'バックアップファイルはほかの端末でも使えます。メール、メッセンジャー、クラウドドライブなどでファイルを移し、AndroidスマートフォンやタブレットのLifove Bibleアプリでは[設定] > [データの復元]、ほかの端末やブラウザのウェブ版では[データ管理] > [データの復元] > [復元する]でそのファイルを選ぶと、線やメモなどを引き続き使えます。', // 다른 기기의 앱·웹에서 복구해 이어 쓰기(사용자 요청 2026-11-26)
    // 기록 보관 안내·책임 안내(backupNotice1~3)는 사용자와 정한 문구. 뜻을 바꾸지 않고 정중하게 옮겼다
    backupNoticeTitle: '必ずお読みください: 記録の保管について',
    backupNotice1: '線、メモ、しおり、既読の記録は、この端末のこのブラウザの中にだけ保存され、サーバーには保管されません。ブラウザのサイトデータを消したり、保存容量が足りなくなったり、端末やブラウザを替えたりすると記録が失われることがあり、失われた記録を元に戻す方法はありません。iPhone・iPadのSafariでは、ホーム画面に追加しないまま7日以上開かないと、記録が削除されることもあります。',
    backupNotice2: '大切な記録を失わないよう、定期的にバックアップし、バックアップファイルはパソコンやクラウドドライブなど安全な場所にあわせて保管してください。最後のバックアップから7日が過ぎると、画面の上でお知らせします。',
    backupNoticeSync: 'Googleドライブ同期(設定 → データ管理の一番上)をオンにすると、記録はご自分のGoogleドライブにも保存され、ほかの端末でも続けて使えます。同期をオンにして7日以内に同期されていれば、バックアップのお知らせは表示しません。それでもバックアップファイルも一緒に保管しておくと、より安全です。',
    backupNotice3: 'バックアップとバックアップファイルの保管は、ご自身で管理していただく必要があります。バックアップしなかったために失われた記録を私たちが元に戻すことはできず、その責任はご利用者様にあることを、どうかご了承ください。',
    reminderNever: 'まだバックアップしていない記録があります。記録が失われないようバックアップしてください。',
    reminderDays: (n) => `最後のバックアップから${n}日が過ぎました。記録が失われないようバックアップしてください。`,
    reminderBackup: 'バックアップ',
    reminderLater: 'あとで',
    restoreTitle: 'データの復元', // menu_db_restore
    restoreHint: 'バックアップを復元します。Androidアプリのバックアップファイル(Download/LifoveBibleフォルダのlifovebible_backup_….db、lifovebible_autobackup.db、旧バージョンのlifovebible)も選べます。', // text_pref_db_restore_summary에 웹 설명을 붙임
    restoreRun: '復元する', // menu_db_restore_run
    restoreMerge: ['統合(おすすめ)', '今のデータはそのままにして、バックアップにだけある記録や、バックアップのほうが後で変更した記録を加えます。内容が違うメモは一つずつ選びます。'], // restore_mode_merge
    restoreReplace: ['置き換え', '今のデータを消してバックアップに置き換えます。バックアップにしおりがなければ、今のしおりは残ります。'], // restore_mode_replace에서 위젯 문장을 뺌
    restoreInProgress: 'データを復元しています…', // text_restore_in_progress
    restoreDone: 'データの復元が完了しました', // text_restore_successfully
    restoreFailed: 'データの復元に失敗しました。', // text_restore_failed
    restoreNotBackup: 'Lifove Bibleのバックアップファイルではありません。今のデータは変更されていません。',
    restoreNewer: 'このバックアップは新しいバージョンのLifove Bibleで作成されました。ウェブ版が更新されてからもう一度お試しください。今のデータは変更されていません。', // text_restore_newer_backup을 웹에 맞게
    mergeDone: (u, m, r, b) => `バックアップを統合しました。\nバックアップから取り込んだもの: 線${u}個、メモ${m}個、既読の記録${r}個、しおり${b}個`, // restore_merge_done(앱의 マーカー를 線으로 맞춤)
    mergeNothing: 'バックアップに新しい記録はありません。今のデータは最新です。', // restore_merge_nothing
    mergeConflicts: (n) => `この端末とバックアップで内容が違うメモが${n}個あります。一つずつ選んでください。`, // restore_merge_conflicts(スマートフォン → 端末)
    conflictTitle: (i, n) => `メモを選ぶ (${i}/${n})`, // memo_conflict_title
    conflictLocal: 'この端末', // memo_conflict_local(このスマホ)
    conflictBackup: 'バックアップ', // memo_conflict_backup
    conflictOther: '他の端末', // sync memo conflict (web first)
    conflictDeleted: '(削除済み)', // memo_conflict_deleted(앱 7.7)
    conflictStoppedSync: '選ばなかったメモは、ひとまずこの端末のものをそのまま残しました。次の同期でもう一度確認します。', // memo_conflict_stopped_sync
    syncOtherBooks: (list) => `他のメモ帳に新しいメモが届きました：${list}。メモの一覧でメモ帳を切り替えてご覧ください。`, // text_sync_other_books
    dmDownloadHint: '聖書・注解・原語分解データのダウンロード、更新、削除を行います。', // text_pref_data_manage_summary
    importRowHint: '持っている聖書ファイル(.lfa、.bdf)やほかの端末から送られた .lifove ファイルを追加し、追加した聖書を管理します',
    syncTitle: 'Googleドライブ同期',
    syncRowOff: 'オフ',
    syncRowOn: (email) => `オン · ${email}`,
    syncRowOnNoEmail: 'オン',
    syncAbout: '線、メモ、メモ帳、しおり、既読の記録、訳の順番を自分のGoogleドライブに保存し、ほかの端末とそろえます。Androidアプリ(7.7以降)やほかのブラウザのウェブ版でも同じGoogleアカウントでオンにすると、続けて使えます。ドライブではこのアプリ専用のフォルダだけを使い、ドライブのほかのファイルは見ません。',
    syncOn: '同期を使う',
    syncOnHint: 'オンにするとGoogleアカウントを選び、このブラウザの記録とドライブの記録をまとめます。',
    syncAccount: (email) => `アカウント: ${email}`,
    syncLast: (when) => `最後の同期: ${when}`,
    syncNever: 'まだ同期していません。',
    syncNow: '今すぐ同期',
    syncRunning: '同期中…',
    syncDone: '同期が終わりました。',
    syncNewer: 'ほかの端末のアプリが新しいバージョンのため、その記録の一部を読めませんでした。ウェブ版が更新されたら、またそろえます。',
    syncLeft: (n) => `まだ選んでいないメモが${n}件あります。すべて選ぶまで、この端末の記録はアップロードしません。`,
    syncFailed: (msg) => `同期できませんでした。インターネット接続を確認してください。(${msg})`,
    syncSignInFailed: 'Googleにログインできませんでした。ポップアップがブロックされていないか確認してください。',
    syncOffDone: '同期をオフにしました。ドライブとこの端末の記録はそのまま残ります。',
    syncWebNote: 'ウェブ版ではGoogleのログインが1時間しか続きません。ウェブ版を開いたときと1時間たった後は、画面の上に出る[同期]を一度押してください。その後は、記録を変えるたびに自動でそろえます。',
    syncLogTitle: '詳しく(同期の記録)',
    syncPaused: 'Googleドライブ同期が止まっています。',
    syncResume: '同期',
    syncConflicts: (n) => `同期したメモ${n}件の内容が違います。`,
    syncChoose: '選ぶ',
    syncFilesTitle: 'ドライブに保存した訳のファイル',
    syncFilesHint: 'サーバーからダウンロードできない訳(自分で入れた訳、有料の訳)は、ファイルごとドライブに保存し、ほかの端末でもダウンロードできるようにします。ドライブの保存容量を使います。この端末で訳を削除しても、ドライブのファイルは残ります。',
    syncFilesSummary: (n, mb) => `訳${n}件、${mb} MB`,
    syncFilesNone: 'ドライブに保存した訳のファイルはありません。',
    syncFilesUnknown: '同期すると表示されます。',
    syncFileDeleteAsk: (name) => `${name}: ドライブから削除すると、ほかの端末で再びダウンロードできなくなります。削除しますか?`,
    syncFileDeleteAskPlain: (name) => `${name}のファイルをドライブから削除しますか?`,
    syncFileDeleted: (name) => `${name}のファイルをドライブから削除しました。`,
    syncFilesAsk: (names) => `ほかの端末から保存された訳のファイルを、この端末にもダウンロードしますか?\n${names}`,
    syncFileReplaceAsk: (name) => `ほかの端末で後から入れた${name}のファイルがドライブにあります。この端末のファイルをそれに置き換えますか?`,
    syncGet: 'ダウンロード',
    syncReplace: '置き換える',
    syncFilesFailed: (msg) => `訳のファイルを同期できませんでした。(${msg})`,
    syncFilesWaiting: (n) => `まだアップロードしていない訳${n}件は、Wi-Fiなどデータ料金のかからないネットワークでアップロードします。スマートフォンでは[今すぐ同期]を押すとすぐにアップロードします(モバイルデータとわかっているときを除く)。`,
    syncFileReplaceConfirm: (name) => `${name}はこの端末にすでにあります。ダウンロードするとドライブのものに置き換えます。ダウンロードしますか?`,
    syncFileIncomplete: '(まだすべてアップロードされていません)',
    syncUpload: 'ドライブにアップロード', // 동기화 창 역본 파일: 이 기기에만 있는 것을 다시 올리기(앱 9zx)
    syncFileLocal: '(この端末だけ)',
    syncFilesNotReady: (names) => `他の端末がまだアップロード中のため、ダウンロードしませんでした: ${names}`,
    syncPositionAsk: (device, ref) => `${device}で読んでいた所は${ref}です。移動しますか？`,
    syncAskPos: '他の端末で読んでいた所へ移動するか尋ねる',
    syncGo: '移動',
    syncVersionsAsk: (names) => `他の端末にある訳をこの端末にもダウンロードしますか？
${names}`,
    conflictBoth: '両方', // memo_conflict_both
    conflictApplyRest: (n) => `残りの${n}個にも同じように適用`, // memo_conflict_apply_rest
    conflictDone: 'メモの選択が終わりました。', // memo_conflict_done
    conflictStopped: '選ばなかったメモは、この端末のものをそのまま残しました。', // memo_conflict_stopped
  },
  // 번체 중국어. 앱 values-zh의 문구를 그대로 쓰고(형광펜은 앱처럼 '精選'), 앱에 없는 웹 문구는 새로 옮겼다.
  // 간체(zh-CN)는 이 블록에서 OpenCC t2s로 만든다
  zh: {
    listLoading: '正在載入清單…',
    ilMenu: '原文分解', // menu_interlinear
    ilButton: '原文分解', // 절 동작 바 단추(좁아 짧게)
    ilText: '查看其他譯本', // menu_interlinear_text
    ilLayers: '選擇分解項目', // menu_interlinear_layers
    ilMoveUp: '上移', // interlinear_move_up
    ilMoveDown: '下移', // interlinear_move_down
    ilParallel: '並列聖經、註釋', // menu_interlinear_parallel
    ilEmpty: '尚無原文分解資料。點此下載。', // text_interlinear_empty
    ilNoMemo: '此經節的節號與閱讀畫面不同，無法在此寫備忘。', // text_interlinear_no_memo
    ilNoDict: '尚未安裝字典。請從「下載原文與分解項目」下載。', // text_interlinear_no_dict
    ilFullscreen: '全螢幕', // text_interlinear_fullscreen
    cmtMenu: '註釋', // menu_commentary
    cmtButton: '註釋', // text_interlinear_commentary_button(동작 바는 자리가 좁아 짧은 것)
    cmtNone: '此節沒有註釋。', // text_commentary_none
    cmtChapter: '本章概要', // text_commentary_chapter_intro
    cmtBook: '書卷解說', // text_commentary_book_intro
    cmtPref: '註釋', // text_pref_commentary
    cmtPrefNone: '未選擇', // text_pref_commentary_none
    cmtPrefDialog: '在彈出視窗顯示的註釋（上方優先）', // text_pref_commentary_dialog
    groupCmt: '註釋・原文分解彈出視窗設定', // text_title_pref_commentary
    popupBg: '註釋・原文分解・字典彈出視窗背景', // text_pref_popup_bg
    popupBgSame: '與本文相同', // text_popup_bg_same
    popupBgSlight: '稍微不同', // text_popup_bg_slight
    popupBgStrong: '明顯不同', // text_popup_bg_strong
    dictPos: '原文分解字典位置', // text_pref_dict_position
    dictPosTop: '閱讀畫面最上方', // text_dict_pos_top
    dictPosPopup: '彈出視窗正上方', // text_dict_pos_popup
    dictPosBottom: '閱讀畫面最下方', // text_dict_pos_bottom
    popupHeight: '彈出視窗最大高度', // text_pref_commentary_height
    popupFixed: '固定彈出視窗高度', // text_pref_commentary_fixed
    popupFixedHint: '開啟:不論內容長短,一律以所選高度開啟。關閉:只隨內容增高(最高到所選高度)。', // text_pref_commentary_fixed_summary
    popupCross: '到章末時前往前後章', // text_pref_commentary_cross
    popupCrossHint: '在此章已無註釋可看時,按 ◀ ▶ 會把本文移到有註釋的前一章或後一章。', // text_pref_commentary_cross_summary
    popupPlace: '讓移動後的經節顯示在彈出視窗正上方', // text_pref_commentary_place
    popupPlaceHint: '用 ◀ ▶ 或連結移到其他經節時,捲動本文使該節位於彈出視窗正上方。', // text_pref_commentary_place_summary
    cmtNoMoreChapter: '其他章已沒有註釋。', // text_commentary_no_more_chapter
    ilNoMoreChapter: '其他章已沒有原文。', // text_interlinear_no_more_chapter
    cmtGoVerse: '前往該經節', // text_commentary_go_verse
    cmtOriginal: '原文', // text_commentary_original_tab
    ilDownload: '下載原文與分解項目', // text_interlinear_download
    ilCommons: '共通（字典）', // text_interlinear_commons
    ilSecInterlinear: '原文分解', // text_dl_tab_interlinear(받기 창의 묶음 제목, 앱은 데이터 관리 탭)
    ilSecOther: '其他（研究用）', // text_dl_tab_other(외경·번호가 다른 본문 등 연구용 본문)
    dlTabBible: '聖經', // text_dl_tab_bible
    dlTabCommentary: '註釋', // text_dl_tab_commentary
    dlEmpty: '沒有符合的資料', // text_dl_empty
    dlSearchHint: '以名稱或代碼搜尋', // text_dl_search_hint
    dlStates: ['全部', '已下載', '有更新', '未下載'], // text_dl_state_all·installed·update·new
    dlUpdates: (n) => `${n} 項更新`, // text_dl_updates
    dlUpdateAll: '全部更新', // text_dl_update_all
    dlAllLangs: '所有語言', // text_dl_all_languages
    dlLangOther: '其他', // text_dl_lang_other
    dlGet: (n, s) => `下載 ${n} 項 (${s})`, // text_dl_get
    dlGetNone: '請選擇要下載的項目', // text_dl_get_none
    dlLongPress: '長按（電腦按右鍵）已下載的項目即可選取多個並刪除', // text_dl_long_press_delete
    dlDeleteN: (n, s) => `刪除 ${n} 項 (${s})`, // text_dl_delete_n
    dlDeleteNone: '請選擇要刪除的項目', // text_dl_delete_none
    dlDeleteMany: (n) => `要從此裝置刪除 ${n} 項嗎？`, // text_dl_delete_many_confirm
    dlDeletedN: (n) => `已刪除 ${n} 項`, // text_dl_deleted_n
    ilGet: (n) => `下載（${n}）`, // text_interlinear_get
    ilOtOriginal: '舊約原文', // text_interlinear_ot_original
    ilNtOriginal: '新約原文', // text_interlinear_nt_original
    ilGetOriginal: (s) => `請下載${s}資料。`, // text_original_get
    ilInstalled: '已安裝', // text_interlinear_installed
    ilDeleteConfirm: (name) => `要從此裝置刪除「${name}」嗎？`, // text_interlinear_delete_confirm
    ilDeleteWith: (n) => `以此為基礎的 ${n} 個分解項目也會一併刪除。`, // text_interlinear_delete_with
    ilDeleted: '已刪除', // text_interlinear_deleted
    ilUpdate: '有更新', // text_interlinear_update
    dlUpdate: '有更新', // 성경다운로드의 받아 둔 역본 업데이트(원문분해 ilUpdate와 같은 문구)
    ilNeedText: '請一併選擇原文', // text_interlinear_need_text
    ilListFailed: (msg) => `無法載入清單：${msg}`, // text_interlinear_list_failed
    ilDone: (n) => `已下載 ${n} 個檔案`, // text_interlinear_done
    ilFailed: (msg) => `下載失敗：${msg}`, // text_interlinear_failed
    ilLoading: '正在載入清單…', // text_interlinear_loading
    ilDownloading: (i, n) => `下載中 ${i}/${n}`, // text_interlinear_downloading
    ilBack: '回到經文',
    ilNoVerse: '這節沒有原文分解資料',
    ilStorage: '這個網址無法保存檔案，所以不能下載（僅限 https）。',
    listFailed: '無法載入聖經清單',
    downloading: '下載中……', // text_downloading
    missingVerse: '（沒有）', // text_not_exist_verses
    ot: '舊約', // text_ot
    nt: '新約', // text_nt
    textSize: '文字大小', // text_pref_textsize_preferences
    smaller: '縮小',
    larger: '放大',
    prev: '上一章',
    next: '下一章',
    pickBook: '選擇書卷',
    pickChapter: '選擇章',
    pickVerse: '選擇節',
    versePos: (now, last) => `共 ${last} 節中的第 ${now} 節`,
    readCheck: '將本章標記為已閱讀',
    checkedAsRead: '標記為已閱讀。', // text_checked_as_read_in_chapter_list
    uncheckedRead: '取消閱讀標記。', // text_release_as_unread_in_chapter_list
    checkedAllTrans: '標示本譯本為已閱讀', // text_checked_all_trans
    uncheckedAllTrans: '取消標示本譯本的閱讀標記', // text_ubchecked_all_trans
    readCheckFailed: '無法儲存閱讀標記',
    readStats: '閱讀統計', // menu_read_check_table
    statsTotal: '全部', // text_total
    statsValue: (read, total, pct) => `${read} / ${total} 章 · ${pct}%`,
    statsReset: '重設閱讀檢查', // menu_init_read_check
    statsResetConfirm: (name) => `要清除「${name}」的所有閱讀標記嗎？`,
    statsResetDone: '重設閱讀統計', // text_initiated_reading_statistics
    backToBooks: '書卷',
    close: '關閉',
    version: '譯本',
    pickVersions: '並列聖經、註釋', // menu_interlinear_parallel(앱 통합 보기와 같은 이름, 2026-12-19 JC)
    pickOneVersion: '主要聖經', // menu_interlinear_text(앱 통합 보기와 같은 이름, 2026-12-19 JC)
    mainBibleIs: (name) => `主要聖經：${name}`, // text_main_bible_is(함께 읽을 성경 창 맨 위 고정 줄)
    parallelClearAll: '全部取消', // text_parallel_clear_all
    colorTitle: '設定譯本文字顏色', // color_dialog_ver_text_color(함께 읽을 성경 창의 색 점)
    colorDefault: '預設', // alert_dialog_basic
    colorSaveAsk: '要儲存變更的顏色與文字樣式嗎？', // text_color_save_changes
    colorDiscard: '不儲存', // memo_discard_changes
    styleShortName: '簡稱', // text_style_short_name
    styleShortHelp: '顯示於此聖經各行之前的名稱。留空則使用原名稱。', // text_style_short_name_help(웹 화면 이름이 없는 '통합 보기에서'는 뺌)
    styleBold: '粗體', // text_style_bold
    styleItalic: '斜體', // text_style_italic
    styleSize: (n) => `大小 ${n}%`, // text_style_size
    styleBox: (n) => `方框最大高度 ${n}%`, // text_style_box_height
    fontDefault: '預設（裝置字型）', // text_style_font_default(웹은 기기)
    fontLabel: '字型', // text_style_font
    fontTitle: '選擇字型', // text_font_title
    fontImport: '從檔案載入（.ttf, .otf）', // text_font_import
    fontImportFailed: '不是字型檔或無法讀取。', // text_font_import_failed
    fontDeleteConfirm: (name) => `要從此裝置刪除 ${name} 字型檔嗎？使用此字型的聖經將改回預設字型。`, // text_font_delete_confirm
    fontKindSerif: '明體', // text_font_kind_serif
    fontKindSans: '黑體', // text_font_kind_sans
    fontKindHand: '手寫', // text_font_kind_hand
    fontGroupLatin: '拉丁字母（英語、歐洲語言等）', // text_font_group_latin
    fontGroupCyrillic: '西里爾字母（俄語等）', // text_font_group_cyrillic
    fontOther: '其他語言的字型', // text_font_other_languages
    fontShowOther: '顯示其他語言的字型', // text_font_show_other_languages
    parNames: '並列聖經名稱', // text_pref_parallel_names(앱 parallel_names_preference)
    parNamesPos: '名稱位置', // text_pref_parallel_names_pos
    parNamesHelp: '在經文畫面與原文分解中，於閱讀的聖經與每行並列聖經前顯示是哪個譯本。只在有並列聖經時顯示。', // text_pref_parallel_names_summary('통합 보기' 자리를 본문 화면과 원문분해보기로, 2026-12-21 역본명 보이기를 대신함)
    parNamesLink: (v) => `聖經名稱：${v}`, // text_parallel_names_link
    parNamesWhens: { 0: '不顯示', 1: '只在章的第一節', 3: '每個畫面一次', 2: '每一節' }, // entries_parallel_names(값 0·1·3·2)
    parNamesWheres: { inline: '在經文前', line: '在節上方單獨一行' }, // entries_parallel_names_pos
    barBottom: '書卷/章列置於下方', // text_pref_header_bottom
    viewerSettings: '閱讀器設定', // text_title_pref_1
    groupScreen: '畫面配置', // pref_group_screen
    settingsMenu: '設定', // menu_settings
    prefThemeText: '主題與文字', // text_title_pref_theme_text
    prefMemo: '備忘設定', // text_title_pref_memo
    prefList: '清單管理', // text_title_pref_2
    groupReading: '閱讀紀錄', // pref_group_reading
    back: '返回',
    prefMenu: '選單設定', // text_title_pref_5
    menuMain: '主選單', // text_pref_menu_main
    menuAlwaysShown: '（一律顯示）', // text_menu_always_shown
    menuReset: '還原預設', // text_menu_reset
    menuMainHint: '選擇 ☰ 選單中要顯示的項目，並拖曳右側的 = 調整順序。標示（一律顯示）的項目無法隱藏。', // text_pref_menu_main_summary를 웹에 맞춤(통합 보기·숨길 수 없는 항목 이름 대신)
    menuReverse: '列在下方時反轉主選單', // 앱 text_pref_menu_reverse
    menuReverseHint: '書卷/章列置於下方時，☰ 選單以相反順序顯示，第一個項目就在列的正上方。', // 앱 text_pref_menu_reverse_summary
    menuIcons: '以圖示顯示', // 앱 text_pref_menu_icons
    quickMenu: '快速選單', // 웹에만(2026-12-19 JC)
    quickMenuHint: '選擇要放在書卷/章列上的功能。只選一個時，該按鈕會直接出現在列上；選兩個以上時，按⚡\uFE0E按鈕會把選好的排成一列展開。在「使用中」列表拖曳右側的 = 可調整順序。在下方分組勾選的項目，按「集中勾選項目」後會移到使用中的最後。都不選則隱藏按鈕。',
    quickSettings: '快速選單設定',
    quickDrag: '調整順序',
    quickHelp: "快速選單說明",
    dataInfo: "資料說明",
    // 퀵 메뉴 설정 줄마다 ? 설명(2026-12-20 JC, 앱 quick_menu_descriptions와 같은 뜻, 웹 기능에 맞춤)
    quickAbout: {
      search: "開啟聖經搜尋。",
      text: "開啟選擇作為本文閱讀之聖經的視窗。",
      parallel: "開啟選擇並列聖經與註釋的視窗。",
      parallel_on: "在保留選擇的情況下隱藏或重新顯示所選的並列聖經、註釋與原文分解。眼睛圖示表示已隱藏，斜線眼睛表示正在顯示。",
      original: "以原文分解檢視開啟本章。",
      font: "開啟文字大小滑桿。拖動或點 +/− 來調整。",
      memo: "開啟或關閉備忘模式。開啟時點經節即可直接寫備忘。斜線圖示表示已開啟。",
      bookmark: "將目前經節加入書籤。此節已有書籤時圖示會上色，點一下即刪除書籤。",
      layers: "開啟選擇原文分解經文要顯示之分解項目的視窗。只有在有原文分解資料時才會顯示。",
      line_gap: "依序切換經文行距：窄 → 一般 → 稍寬 → 寬 → 很寬。",
      verse_gap: "依序切換節距，從無到很寬。",
      memo_mark: "隱藏備忘時，在有備忘的經節號碼旁顯示鉛筆。斜線圖示表示已開啟。",
      night: "換成夜間顏色（深色背景、柔和文字、調暗的筆記與螢光筆顏色），按鍵也跟隨；關閉後回到原本的顏色。開啟期間，列上的按鈕顯示為月亮。圖示有斜線表示已開啟。",
      theme_next: "依序切換主題。圖示為下一個主題的背景色與文字色。",
      bookmarks: "開啟書籤清單。",
      highlights: "開啟精選經節清單。",
      memos: "開啟備忘清單。",
      read_table: "開啟聖經閱讀統計。",
      download: "以上次看的分頁開啟下載畫面，可以下載、更新、刪除聖經、註釋、原文分解、研究用資料。",
      fullscreen: "將瀏覽器切換為全螢幕，隱藏網址列與系統列。再點一下或返回即可離開。斜線圖示表示已開啟。",
      keep_on: "閱讀時讓螢幕不會關閉。斜線圖示表示已開啟。",
      nav: "依序切換要顯示哪些移動按鈕（一頁、章、紀錄）。",
      swipe: "將經文左右滑動，移到上一章或下一章。斜線圖示表示已開啟。",
      swipe_anim: "開啟或關閉左右滑動換章時的動畫。斜線圖示表示已開啟。",
      audio_read: "有聲聖經或語音朗讀讀完一章時，自動打勾為已讀。斜線圖示表示已開啟。",
      divider: "在經節之間畫一條細線。斜線圖示表示已開啟。",
      words_ltr: "切換是否把希伯來文等由右至左的原文單字由左邊排起。斜線圖示表示已開啟。裝置(瀏覽器)語言由左至右書寫時預設開啟。",
      scroll_handle: "開啟或關閉在有註釋・原文分解框時捲動整個畫面的圓圈(捲動把手)。斜線圖示表示已開啟。",
      ruby: '依序切換讀音(拼音・假名注音)大小：關閉 → 50% → 60% → 70% → 80% → 關閉。下載了和合本简体拼音或口語訳(ふりがな)時才會出現。',
      app_font: '輪流切換 App 字型：不套用 → 畫面文字(選單、清單與視窗使用主要聖經的字型) → 所有譯本也套用(並讀聖經、原文分解與註釋本文也一樣)。與設定「主題與文字」的 App 字型相同。',
      bar_bottom: "將書卷·章·節列移到畫面下方或上方。箭頭表示要移去的方向。",
      verse_after_book: "設定用書卷按鈕選好書卷與章後，是否接著開啟經節選擇視窗。斜線圖示表示已開啟。",
      one_column: "檢視多個譯本時，在一欄（上下排列）與多欄（左右並排）之間切換。兩欄圖示表示目前為一欄，點按即變為多欄。",
      par_names: "把並列聖經名稱的顯示時機（不顯示、只在章的第一節、每個畫面一次、每一節）換成下一個，並告訴您改成了什麼。",
      par_names_pos: "把並列聖經名稱在經文前與經節上方一行之間切換，並告訴您改成了什麼。",
      settings: "開啟設定。",
      quick: "開啟這個快速選單設定，可直接從列上變更快速選單。",
    },
    quickMemo: '開啟/關閉備忘模式', // 웹에만(퀵 메뉴)
    quickOnOff: (n, on) => `${n}:${on ? '開啟' : '關閉'}`, // 앱 text_quick_on/off(퀵 메뉴 설정 단추 안내)
    nightMode: "夜間模式", // 앱 퀵 메뉴 이름(quick_menu_entries)
    themeNext: "依序切換主題",
    keepOn: "保持螢幕開啟",
    quickKeepOpen: '按下按鈕後仍保持快速選單開啟', // text_quick_keep_open
    quickInUse: '使用中', // text_quick_in_use
    quickGroups: ['聖經·原文', '文字·畫面顏色', '備忘', '閱讀輔助', '畫面·操作', '列表·開啟畫面'], // text_quick_group_*
    quickRemoveUnchecked: '移除未勾選', // text_quick_remove_unchecked
    quickGather: '集中勾選項目', // text_quick_checked_first
    quickFullscreen: "全螢幕閱讀",
    bookmarkRemoved: (ref) => `已刪除 ${ref} 的書籤。`, // text_bookmark_removed
    keepOnFailed: "此瀏覽器無法保持螢幕開啟。", // 웹에만(Screen Wake Lock이 안 될 때)
    parallelToggle: '顯示/隱藏並列聖經', // 앱 menu_parallel_toggle(퀵 메뉴)
    quickNone: '無(隱藏按鈕)', // 아무것도 고르지 않았을 때 메뉴 설정 줄 아래
    menuDragItem: (name) => `移動${name}（拖曳或按 ↑ ↓ 鍵）`,
    oneColumnHint: '關閉時，會依畫面寬度分成兩欄以上並排顯示。在寬螢幕上，多個譯本會排在同一列。',
    versionBookNames: '該譯本的書卷名',
    versionBookNamesHint: '聖經檔案內含書卷名時，以該名稱顯示。同時閱讀多個譯本時，以第一個譯本為準。',
    fontColor: '文字顏色', // text_pref_fontcolor
    bgColor: '背景顏色', // text_pref_bgcolor
    theme: '主題', // text_pref_theme
    themeCustom: '自訂', // text_theme_custom
    themeExtra: '一併變更備忘與精選的顏色', // text_theme_apply_extra
    readerThemes: { black: '黑色', darkgray: '深灰色', navy: '午夜藍', white: '白色', sepia: '懷舊米黃', lightgray: '淺灰色', green: '護眼綠' }, // text_theme_<key>(앱 ReaderTheme)
    memoColor: '備忘顏色', // text_pref_memocolor
    colorSample: '起初，神創造天地。',
    colorReset: '恢復預設顏色',
    groupHighlight: '精選設定', // text_title_pref_highlight
    hlStyle: '精選標示方式', // text_pref_underline_preferences
    hlStyleHint: '選擇精選經節的顯示方式，可以複選。', // text_pref_underline_preferences_summary
    hlStyles: ['螢光筆背景', '底線', '文字顏色', '粗體'], // entries_highlight_style(highlightStyle.STYLES 차례)
    hlColor: '螢光筆顏色', // text_pref_highlightcolor
    hlTextColor: '底線/文字顏色', // text_pref_underlinecolor
    hlNeedOne: '請至少選擇一種精選標示方式。', // text_highlight_style_need_one
    groupNav: '移動與觸控', // pref_group_navigation
    navBar: '顯示移動按鈕', // text_pref_navigation_bar_preference
    navBarHint: '在經文上方顯示移動按鈕。',
    navPos: '移動按鈕位置',
    navPositions: {
      'right-middle': '右側中間',
      'right-bottom': '右下',
      'left-middle': '左側中間',
      'left-bottom': '左下',
    },
    lineSpacing: '行距', // text_pref_linespacing_preferences(앱 entries_line_spacing)
    lineSpacings: ['狹窄', '正常', '稍闊', '更闊', '雙行'],
    verseSpacing: '節距', // text_pref_versespacing_preferences
    verseSpacings: ['無（與行距相同）', '狹窄', '正常', '稍闊', '更闊', '最闊'],
    verseDivider: '使用經節分隔線', // text_pref_versedivider
    verseDividerHint: '你可以顯示經節分隔線。',
    wordsLtr: '原文單字由左至右',
    wordsLtrHint: '希伯來文等由右至左書寫的原文分解單字，也把第一個字放在左邊、向右排列(字內的字母不變)。預設值依裝置(瀏覽器)語言。節號位置和經節對齊為自動時，依此設定。',
    rubySize: '顯示讀音', // 앱 text_pref_ruby(설정 '발음 표시' 크기)
    rubySizeHint: '下載了和合本简体拼音或口語訳(ふりがな)後，於和合本(簡體)文字上方顯示拼音，於日語口語譯漢字上方顯示假名注音。可選擇相對於經文文字的大小，選「關閉」則不顯示。', // 앱 text_pref_ruby_summary
    rubyOff: '關閉', // 앱 text_ruby_off
    appFont: 'App 字型', // 앱 text_pref_app_font(2027-01-01 JC)
    appFontHint: '將主要聖經設定的字型(顏色圓點視窗中的字型)用於選單、清單與視窗文字。選「所有譯本也套用」時，並讀聖經、原文分解與註釋本文也使用同一字型。主要聖經沒有設定字型時，維持預設字型。',
    appFontOptions: ['不套用', '畫面文字', '所有譯本也套用'], // off · ui · all
    appFontNone: (n) => `主要聖經(${n})沒有設定字型。請點選該譯本的顏色圓點來選擇字型。`,
    scrollHandle: "捲動把手", // text_scroll_handle
    scrollHandleHint: "畫面上有註釋或原文分解框時，會出現一個小圓圈。拖動它可捲動整個畫面，而不是框內。長按可移動位置，放到下方的垃圾桶即可關閉。", // text_scroll_handle_summary
    scrollHandleRemoved: "已關閉捲動把手。可在快速選單或設定中重新開啟。", // text_scroll_handle_removed
    numSide: '節號位置',
    numSides: { auto: '自動(由右至左的聖經在右側)', left: '左側', right: '右側' },
    verseAlign: '經節對齊',
    verseAligns: {
      auto: '自動(由右至左的聖經靠右對齊)', left: '靠左對齊', right: '靠右對齊',
      center: '置中',
    },
    navBarOptions: { // entries_navigation_bar(앱 zh에는 1~4만 있어 나머지는 새로 옮김)
      1: '隱藏導航欄',
      2: '只有經節的導航欄',
      3: '只有本章的導航欄',
      5: '只有歷史的導航欄',
      4: '本章與經節的導航欄',
      6: '經節與歷史的導航欄',
      7: '本章與歷史的導航欄',
      8: '經節、本章與歷史的導航欄',
    },
    navUnit: '用上下按鈕移動', // text_pref_volumekey_preference를 웹에 맞게
    navUnits: { verse: '移動1節', page: '移動1畫面', chapter: '移動1章' }, // entries_volumekey
    swipeChapter: '左右滑動換章', // text_pref_swipe_chapter
    swipeChapterHint: '將經文向左或向右滑動，即可前往下一章或上一章。若捲動時常常不小心換章，請關閉此功能。',
    swipeAnim: '換章動畫', // text_pref_swipe_anim(앱 8.0.9). 웹은 옆 장을 미리 그리지 않아 '손을 떼면 들어옵니다'
    swipeAnimHint: '左右滑動換章時，目前的章會跟著手指移動，放開後旁邊的章隨之進來。快速一撥，即使只滑一點也會換章。如果在較慢的裝置上卡頓，請關閉。',
    verseAfterBook: '選書後接著選節', // text_pref_verse_after_book
    verseAfterBookHint: '以書卷按鈕選好書卷與章後，接著開啟節選擇視窗', // text_pref_verse_after_book_summary
    newsUpdateTitle: '資料更新', // text_news_update_title
    noticeTitle: '公告', // help_notice(새 판 안내 창 제목)
    fullNotice: '查看全部公告', // text_news_full_notice(공지 창 → 도움말 공지 탭)
    newsBibleUpdates: (n) => `聖經與註釋更新 ${n} 項`, // text_news_bible_updates
    newsLayerUpdates: (n) => `原文分解資料更新 ${n} 項`, // text_news_layer_updates
    updateNotice: '資料更新提示', // text_pref_update_notice
    updateNoticeHint: '開啟應用程式時每週檢查一次，若有可更新的聖經或原文分解資料，就在閱讀畫面告訴您', // text_pref_update_notice_summary
    ttsPlay: '朗讀本章（語音）', // text_launch_tts_player
    ttsPlayVerse: '從選取的經節開始朗讀（語音）', // text_launch_tts_player_for_a_verse를 고침
    ttsSpeed: (rate) => `朗讀速度 ${rate}`,
    ttsPause: '暫停',
    ttsResume: '繼續朗讀',
    ttsStop: '停止朗讀',
    ttsNoVoice: '沒有這個語言的聲音，請安裝語音資料。', // text_tts_no_voice
    ttsFailed: '無法產生本章的語音。', // text_tts_failed
    groupTts: '語音（TTS）設定', // text_title_pref_tts
    ttsButton: '顯示音訊按鈕', // text_pref_audio_button
    ttsButtonHint: '在閱讀器中顯示音訊按鈕（▶）。不使用音訊時可以關閉。', // text_pref_audio_button_summary
    ttsReadCheck: '有聲聖經閱讀標記', // text_pref_autoaudioreadcheck_preference
    ttsReadCheckHint: '有聲聖經讀完一章時，自動將該章標記為已讀', // text_pref_autoaudioreadcheck_preference_summary
    ttsVoice: '聲音', // text_pref_tts_voice
    ttsVoiceSummary: (lang, voice) => `目前聖經語言：${lang} / ${voice}`, // text_pref_tts_voice_summary
    ttsVoiceDefault: '手機預設', // text_tts_voice_default
    ttsVoiceNetwork: '需要網路', // text_tts_voice_network
    ttsVoiceItem: (n) => `聲音 ${n}`, // text_tts_voice_item
    ttsInstall: '安裝/管理語音資料', // text_pref_tts_install
    ttsInstallHint: '查看如何在裝置上新增聲音。',
    ttsNoLanguage: '手機上沒有這個語言的朗讀語音。要安裝語音資料嗎？', // text_tts_no_language
    ttsOpenSettings: '安裝語音', // text_tts_open_settings
    navUp: '向上',
    navDown: '向下',
    navBack: '歷史上一筆',
    navForward: '歷史下一筆',
    downAgain: '請按下鍵，然後你便可以前往下一章。', // text_vol_down_next_chapter
    pickOneHint: '從已下載的譯本和自行加入的譯本中選一個來閱讀。',
    mainBibleOnly: '只看這本聖經', // text_main_bible_only
    readTogether: '並列顯示', // text_parallel_read_together
    pickVersionsHint: '已下載的譯本和自行加入的譯本。選擇多個時，會依選擇的順序並排顯示。',
    oneColumn: '單欄並列檢視', // text_pref_multilayout_preference
    ok: '完成', // alert_dialog_ok
    cancel: '取消', // alert_dialog_cancel
    delete: '刪除', // menu_delete
    downloaded: '已下載',
    deleteConfirm: (name) => `要刪除已下載的「${name}」嗎？若要再次閱讀，需要重新下載。`,
    menu: '選單',
    help: '求助', // menu_help
    helpFailed: '無法載入求助內容',
    download: '下載', // menu_download
    downloadHint: '選擇要下載的譯本後按「下載」。已下載的譯本不需網路也能閱讀，並可在「並列檢視」中選擇。',
    downloadAll: (i, n) => `下載中……（${i}/${n}）`,
    downloadDone: '下載完成。', // txt_install_result_success는 앱 메뉴 안내라 앞부분만 뜻으로
    downloadFailed: (names) => `無法下載：${names}。請檢查你的互聯網連線並再次嘗試。`, // txt_check_internet 앞부분
    noCache: '此網址無法保存聖經檔案，因此每次閱讀時都會重新下載。',
    moreVersions: '取得其他譯本（下載）›',
    noVersions: '還沒有下載任何聖經。請在「下載」中下載要閱讀的譯本。',
    importTitle: '加入及管理聖經檔案',
    noLocal: '沒有自行加入的譯本。',
    listOld: '無法載入最新清單，顯示之前的清單',
    updateReady: '有新版本',
    updateApply: '重新載入',
    dbBlocked: '請關閉其他分頁或 App 視窗中開啟的 Lifove Bible，才能使用備忘和精選。',
    noChapter: '此譯本沒有這一章',
    loadFailed: '無法載入經文',
    ref: (book, chapter) => `${book} ${chapter}章`,
    importFiles: '加入檔案',
    importFolder: '加入資料夾',
    importHint: '加入你擁有的聖經檔案（.lfa、.bdf），或將檔案拖曳到畫面上。也可以直接加入從 App 匯出的 Download/LifoveBible/bible 資料夾。也可以加入從其他裝置的 Lifove Bible App 傳來的譯本檔案（.lifove）。',
    importing: '加入中……',
    imported: (names) => `已加入：${names}`,
    importFailed: (items) => `無法加入：${items}`,
    importNone: '找不到聖經檔案（.lfa、.bdf、.lifove）',
    reasons: {
      notZip: '無法開啟的檔案',
      noChapters: '沒有章的檔案',
      badText: '經文格式不同',
      storeFailed: '儲存失敗',
      notLifove: '不是 Lifove Bible 的譯本檔案（.lifove）',
      newerLifove: '由較新版本製作的檔案，請重新載入頁面',
      badLifove: '檔案已損壞或內容不正確',
    },
    localGroup: '自行加入的譯本',
    localBadge: '自行加入',
    deleteLocalConfirm: (names) => `要刪除自行加入的「${[].concat(names).join('」「')}」嗎？若要再次閱讀，需要重新加入檔案。`,
    localRename: (name) => `重新命名${name}`,
    localRenamePrompt: (name, code) => `請輸入這本聖經的名稱(${code})。留空則顯示原來的名稱(${name})。`,
    localMissing: '你加入的檔案已不存在。請重新加入',
    dropHere: '放在這裡即可加入聖經檔案（.lfa、.bdf、.lifove）',
    lifoveConfirm: (list) => `要加入以下聖經嗎？\n\n${list}`, // ver_import_confirm_list
    lifoveReplace: '（取代此裝置上的）', // ver_import_replace_mark
    search: '搜尋', // label_search
    keywordA: '關鍵字A', // txt_hint_search
    keywordB: '關鍵字B', // txt_hint_search2
    searchRange: '搜尋範圍',
    searchVersion: '要搜尋的譯本',
    themes: '分類',
    rangeAll: '全部', // text_total
    themeNames: { // text_moses ~ text_rev
      moses: '摩西五經',
      hist: '歷史書',
      poet: '智慧書',
      majProphet: '大先知書',
      mnrProphet: '小先知書',
      gospel: '福音書',
      ntHist: '新約歷史書（徒）',
      paulLetter: '保羅書信',
      genLetter: '─保羅一般書信',
      prisonLetter: '─監獄書信',
      pastorLetter: '─牧養書信',
      comLetter: '一般書信',
      rev: '啟示書（啟）',
    },
    keywordRequired: '請輸入關鍵字A。', // text_search_keyword_required
    keywordTooShort: '請在關鍵字A輸入兩個字以上。', // text_search_keyword_too_short
    searching: (book) => `搜尋中…… ${book}`, // text_searching
    noResult: '沒有結果！', // text_no_search_result
    found: (n) => `總數 ${n} 節經文被找到。`, // text_total_count + text_found_verses
    searchKinds: ['聖經', '備忘', '註釋'], // text_search_bible_check·memo_check·commentary_check (성경·메모·주석 찾기 체크)
    searchRowMemo: '備忘', // text_search_row_memo
    searchRowCmt: '註釋', // text_search_row_commentary
    foundItems: (n) => `找到 ${n} 筆結果。`, // text_search_found_items
    searchCanceled: (n) => `搜尋取消。找到 ${n} 節經文。`, // text_search_canceled
    searchFailed: '無法搜尋',
    stop: '停止',
    more: (n) => `顯示更多（還有 ${n} 筆）`,
    verseRef: (book, chapter, verse) => `${book} ${chapter}:${verse}`,
    selCount: (n) => `已選 ${n} 節`,
    copy: '複製',
    share: '分享',
    copyVerses: '複製所選經節', // menu_copy_verse
    shareVerses: '傳送所選經節', // menu_verse_send
    clearSelection: '取消選取所選經節', // menu_check_clear
    copied: '已複製選取的經節', // text_copied_selected_verses
    copyFailed: '無法複製',
    shareFailed: '無法分享',
    highlight: '精選',
    highlightOff: '取消',
    highlightVerses: '精選所選經節', // menu_verse_underline
    removeHighlight: '取消精選', // menu_verse_underline_remove
    highlightFailed: '無法儲存精選',
    myHighlights: '我的精選', // menu_underline_list
    orderRecent: '最近新增排序', // menu_timely_order
    orderEdited: '最近編輯排序', // menu_edited_order
    orderBook: '書卷排序', // menu_book_order
    hlEmpty: '還沒有精選的經節。\n在閱讀畫面點選經節後，按「精選」即可加入精選。', // text_underline_empty를 웹에 맞게
    hlSend: '傳送精選', // menu_underline_send
    hlCopiedAll: '已將精選清單複製到剪貼簿。',
    deleteAll: '全部刪除', // menu_delete_all
    hlDeleteAllConfirm: '你真的要刪除你所有的精選？', // text_ask_to_delete_all_my_underlines(위젯 문구는 뺌)
    hlDeletedAll: '已刪除所有我的精選！', // text_deleted_all_my_underline
    hlDelete: (ref) => `取消 ${ref} 的精選`,
    hlDeleteConfirm: (ref) => `要取消 ${ref} 的精選嗎？`,
    hlLoadFailed: '無法讀取精選',
    noSuchVersion: (name) => `找不到譯本「${name}」。請透過「下載」或「加入及管理聖經檔案」重新加入。`,
    addBookmark: '加入書籤', // menu_add_bookmark
    copyChapter: '複製本章', // menu_copy_chapter
    sendChapter: '傳送本章', // menu_chapter_send
    copiedChapter: '已複製本章', // text_copied_this_chapter (앱은 메뉴와 같은 '複製本章')
    reportVerseError: '回報經文錯誤', // menu_report_verse_error
    verseErrorSubject: '[經文錯誤] 靈愛聖經', // text_verse_error_subject
    verseErrorGuide: '請在下方詳細寫明經節哪個部分有誤，以及應如何修正。若可以，也請附上依據（例如紙本聖經及頁數）。', // text_verse_error_guide
    reportMailHint: '若沒有開啟電子郵件 App，請將回報寄到 bible@lifove.net。', // text_no_mail_app를 고침(웹은 메일 앱이 열렸는지 알 수 없다)
    bookmarks: '書籤', // menu_bookmark
    bookmarkAdded: (ref) => `儲存書籤成功！（${ref}）`, // text_bookmark_added에 위치를 붙임
    bookmarkFailed: '無法儲存書籤',
    bmEmpty: '沒有書籤\n閱讀時按 ☰ →「加入書籤」，即可儲存畫面最上方的經節。', // text_no_bookmark를 웹에 맞게
    bmDelete: (ref) => `刪除書籤 ${ref}`,
    bmDeleteConfirm: (ref) => `要刪除書籤 ${ref} 嗎？`,
    bmLoadFailed: '無法讀取書籤',
    memo: '備忘',
    memoVerse: '新增備忘', // menu_memo
    memoOpen: (ref) => `查看 ${ref} 的備忘`,
    rmMenu: '多節備忘', // menu_range_memo
    rmToRange: '改為多節備忘', // range_memo_to_range
    rmChooserTitle: (ref) => `${ref} 的備忘`, // range_memo_chooser_title
    rmThisVerse: '本節備忘', // range_memo_this_verse
    rmAddVerse: '＋ 寫本節備忘', // range_memo_add_verse
    rmAddRange: '＋ 寫多節備忘', // range_memo_add_range
    rmRange: '範圍', // range_memo_range
    rmTitleHint: '標題（留空則用日期與範圍）', // range_memo_title_hint
    rmTitleAuto: (t) => `標題：${t}`, // range_memo_title_auto
    rmNoTime: '無時間', // range_memo_no_time
    rmMemoHint: '備忘', // range_memo_memo_hint
    memoStyleBold: '粗體', // memo_style_bold
    memoStyleItalic: '斜體', // memo_style_italic
    rmLink: '一併顯示範圍內的節備忘', // range_memo_link
    rmLinkedDivider: '── 節備忘 ──', // range_memo_linked_divider
    rmLinkBook: (name) => `連動的備忘冊：${name} ▾`, // range_memo_link_book
    rmListName: '多節備忘', // range_memo_list_name
    rmDeleteAllConfirm: '要刪除所有多節備忘嗎？', // range_memo_delete_all_confirm
    rmGapConfirm: (range) => `所選的節不相連。要以 ${range} 的範圍來寫嗎？`, // range_memo_gap_confirm
    rmGapOk: '以範圍來寫', // range_memo_gap_ok
    rmGather: '彙整備忘', // menu_gather_memo
    rmGatherTitle: (n) => `彙整 ${n} 則節備忘`, // range_memo_gather_title
    rmGatherHint: '請選擇彙整方式', // range_memo_gather_hint
    rmGatherCopy: '複製後彙整\n與原備忘分開編輯', // range_memo_gather_copy
    rmGatherLink: '連動彙整\n修改原備忘時會一起變更', // range_memo_gather_link
    rmGatherAppend: (title) => `複製並接續到「${title}」`, // range_memo_gather_append
    rmVerseLabel: (v) => `[第${v}節]`, // range_memo_verse_label
    rmVerseLabelCh: (c, v) => `[${c}:${v}]`, // range_memo_verse_label_chapter
    rmDeleteOriginals: '要刪除原本的節備忘嗎？', // range_memo_delete_originals
    rmKeepOriginals: '保留', // range_memo_keep_originals
    rmBadRange: '請確認範圍。', // range_memo_bad_range
    rmDeleteConfirm: '要刪除這則多節備忘嗎？', // range_memo_delete_confirm
    rmPickFirst: '請先選擇兩節以上，再寫多節備忘。', // range_memo_pick_first
    rmGatherPickFirst: '請先選擇兩節以上有備忘的節。', // range_memo_gather_pick_first
    rmDate: (y, m, d, w) => `${y}/${String(m).padStart(2, '0')}/${String(d).padStart(2, '0')}(${w})`, // range_memo_date_format
    rmDateShort: (m, d, w) => `${m}/${d}(${w})`, // 창 제목 줄, 올해 날짜(앱 RangeMemo.yearlessFormat)
    rmWeekdays: ['日', '一', '二', '三', '四', '五', '六'], // range_memo_weekdays
    rmPeriods: ['清晨', '上午', '下午', '晚上'], // range_memo_periods
    save: '儲存', // alert_dialog_save
    del: '刪除', // alert_dialog_del
    memoSaveChanges: '要儲存備忘的修改嗎？', // memo_save_changes
    memoDiscard: '不儲存', // memo_discard_changes
    memoDeleteConfirm: '要刪除這個備忘嗎？', // memo_delete_confirm
    memoShow: '顯示備忘', // menu_memo_show
    memoHide: '隱藏備忘', // menu_memo_hide
    memoModeOn: '開啟備忘模式',
    memoModeOff: '關閉備忘模式',
    memoModeOnToast: '已開啟備忘模式。點一下經文即可直接寫備忘。',
    memoModeOffToast: '已關閉備忘模式。',
    memoFailed: '無法儲存備忘',
    memoLoadFailed: '無法讀取備忘',
    myMemos: '我的備忘', // menu_memo_list
    myMemoList: '我的備忘', // text_my_memo_list
    mlEmpty: '還沒有備忘。\n在閱讀畫面點選經節後，按「備忘」即可新增備忘。', // text_memo_empty를 웹에 맞게
    mlSearchHint: '搜尋備忘', // text_memo_search_hint
    mlSearchNone: '沒有符合搜尋的備忘。', // text_memo_search_none
    mlSearchClear: '清除搜尋', // text_memo_search_clear
    mlSend: '傳送備忘', // menu_memo_backup
    mlCopiedAll: '已將備忘清單複製到剪貼簿。',
    mlDeleteAllConfirm: '你真的要刪除你所有的備忘？', // text_ask_to_delete_all_my_memos
    mlDeletedAll: '已刪除所有我的備忘！', // text_deleted_all_my_memo
    mlDelete: (ref) => `刪除 ${ref} 的備忘`,
    mlEdit: (ref) => `修改 ${ref} 的備忘`,
    mlDeleteConfirm: (ref) => `要刪除 ${ref} 的備忘嗎？`,
    memoBooks: '備忘冊', // text_memo_books
    memoBooksHint: '新增備忘冊，或變更名稱、順序與輸入方式', // text_memo_books_summary
    memoMarkHidden: '隱藏備忘時顯示鉛筆', // text_pref_memo_mark_hidden
    memoMarkHiddenHint: '隱藏備忘時，在有備忘的經節顯示鉛筆（✎）。', // text_pref_memo_mark_hidden_summary
    memoOptions: ['儲存後跳到下一節', '略過已有備忘的經節', '章末時跳到下一章', '按 Enter 鍵儲存'], // text_memo_book_continuous, _skip_filled, _next_chapter, _enter_saves
    memoOptionOn: (name) => `${name}：開啟`, // text_memo_option_on
    memoOptionOff: (name) => `${name}：關閉`, // text_memo_option_off
    memoNoNextVerse: '這一章已沒有可寫的經節', // text_memo_no_next_verse
    memoBookDefault: '預設備忘冊', // text_memo_book_default
    memoBookAdd: '+ 新增備忘冊', // text_memo_book_add
    memoBookNew: '新備忘冊', // text_memo_book_new
    memoBookName: '名稱', // text_memo_book_name
    memoBookManage: '管理備忘冊', // text_memo_book_manage
    memoBookCount: (n) => `備忘 ${n} 則`, // text_memo_book_count
    memoBookMoveUp: (name) => `將「${name}」上移`, // text_memo_book_move_up
    memoBookMoveDown: (name) => `將「${name}」下移`, // text_memo_book_move_down
    memoBookDelete: (name) => `刪除「${name}」`,
    memoBookDeleteConfirm: (name, n) => `要刪除備忘冊「${name}」嗎？其中的 ${n} 則備忘也會全部刪除。`, // text_memo_book_delete_confirm
    memoBookDeleteConfirmEmpty: (name) => `要刪除備忘冊「${name}」嗎？`, // text_memo_book_delete_confirm_empty
    memoBookPick: '切換備忘冊',
    memoBookFailed: '無法儲存備忘冊',
    backupMenu: '資料管理', // text_title_pref_3(앱 설정의 데이터 관리 묶음). 동기화·백업·복구를 한 창에(2026-11-28)
    backupSaveTitle: '資料備份', // menu_db_backup
    backupSaveHint: '備份我的精選、我的備忘及閱讀統計。書籤和備忘冊也會一併備份。這是與 Android App 相同的備份檔（.db），也可以在 App 的「設定 > 恢復資料」中開啟。', // text_pref_db_backup_summary에 웹 설명을 붙임
    backupRun: '進行備份', // menu_db_backup_run
    backupInProgress: '備份進行中……', // text_backup_in_progress
    backupSaved: (name) => `備份完成。\n已儲存至：${name}（瀏覽器的下載資料夾）`, // text_backup_successfully + text_backup_location
    backupFailed: '備份失敗！', // text_backup_failed
    backupLast: (when) => `上次備份：${when}`,
    backupNever: '尚未備份過。',
    backupMoveHint: '備份檔也可以在其他裝置上使用。透過電子郵件、通訊軟體、雲端硬碟等方式移動檔案後，在 Android 手機或平板的 Lifove Bible App 中到「設定 > 恢復資料」，或在其他裝置或瀏覽器的網頁版中到「資料管理 > 恢復資料」按「進行恢復」，選擇該檔案，即可繼續使用精選、備忘等紀錄。', // 다른 기기의 앱·웹에서 복구해 이어 쓰기(사용자 요청 2026-11-26)
    // 기록 보관 안내·책임 안내(backupNotice1~3)는 사용자와 정한 문구. 뜻을 바꾸지 않고 정중하게 옮겼다
    backupNoticeTitle: '請務必閱讀：紀錄保存須知',
    backupNotice1: '精選、備忘、書籤和閱讀紀錄只儲存在這部裝置的這個瀏覽器中，不會另外保存在伺服器上。若清除瀏覽器的網站資料、儲存空間不足，或更換裝置或瀏覽器，紀錄可能會遺失，而遺失的紀錄無法復原。iPhone、iPad 的 Safari 若未加入主畫面，且超過 7 天沒有開啟，也可能會刪除紀錄。',
    backupNotice2: '為了避免遺失寶貴的紀錄，請定期備份，並將備份檔一併保存在電腦或雲端硬碟等安全的地方。距離上次備份超過 7 天時，會在畫面上方提醒您。',
    backupNoticeSync: '開啟 Google 雲端硬碟同步（設定 → 資料管理的最上方）後，紀錄也會儲存在您自己的 Google 雲端硬碟中，可以在其他裝置上接著使用。開啟同步且 7 天內完成過同步時，不會顯示備份提醒。不過，同時保存備份檔案會更安全。',
    backupNotice3: '備份及備份檔的保存需要由您自行管理。因未備份而遺失的紀錄，我們無法為您復原，此責任由使用者自行承擔，敬請見諒。',
    reminderNever: '還有尚未備份的紀錄。為了避免紀錄遺失，請進行備份。',
    reminderDays: (n) => `距離上次備份已經 ${n} 天了。為了避免紀錄遺失，請進行備份。`,
    reminderBackup: '備份',
    reminderLater: '稍後',
    restoreTitle: '恢復資料', // menu_db_restore
    restoreHint: '恢復已備份的資料。也可以選擇 Android App 的備份檔（Download/LifoveBible 資料夾中的 lifovebible_backup_….db、lifovebible_autobackup.db，或舊版本的 lifovebible）。', // text_pref_db_restore_summary에 웹 설명을 붙임
    restoreRun: '進行恢復', // menu_db_restore_run
    restoreMerge: ['合併（建議）', '保留目前的資料，加入只在備份中、或在備份中較晚修改的紀錄。內容不同的備忘會逐一讓你選擇。'], // restore_mode_merge
    restoreReplace: ['取代', '刪除目前的資料，改用備份。備份中沒有書籤時，會保留目前的書籤。'], // restore_mode_replace에서 위젯 문장을 뺌
    restoreInProgress: '資料恢復進行中……', // text_restore_in_progress
    restoreDone: '資料恢復完成。', // text_restore_successfully
    restoreFailed: '資料恢復失敗！', // text_restore_failed
    restoreNotBackup: '這不是 Lifove Bible 的備份檔。目前的資料沒有變更。',
    restoreNewer: '這個備份是由較新版本的 Lifove Bible 建立的。請在網頁版更新後再試一次。目前的資料沒有變更。', // text_restore_newer_backup을 웹에 맞게
    mergeDone: (u, m, r, b) => `已合併備份。\n從備份取得：精選 ${u} 個、備忘 ${m} 個、閱讀紀錄 ${r} 個、書籤 ${b} 個`, // restore_merge_done
    mergeNothing: '備份中沒有新的紀錄。目前的資料已是最新。', // restore_merge_nothing
    mergeConflicts: (n) => `這部裝置和備份中有 ${n} 個內容不同的備忘。請逐一選擇。`, // restore_merge_conflicts(這支手機 → 這部裝置)
    conflictTitle: (i, n) => `選擇備忘（${i}/${n}）`, // memo_conflict_title
    conflictLocal: '這部裝置', // memo_conflict_local(這支手機)
    conflictBackup: '備份', // memo_conflict_backup
    conflictOther: '其他裝置', // sync memo conflict (web first)
    conflictDeleted: '（已刪除）', // memo_conflict_deleted(앱 7.7)
    conflictStoppedSync: '未選擇的備忘暫時保留這個裝置的內容，下次同步時會再詢問。', // memo_conflict_stopped_sync
    syncOtherBooks: (list) => `其他備忘冊有新的備忘：${list}。請在備忘列表中切換備忘冊查看。`, // text_sync_other_books
    dmDownloadHint: '下載、更新或刪除聖經、註釋與原文分解資料。', // text_pref_data_manage_summary
    importRowHint: '加入您擁有的聖經檔案（.lfa、.bdf）或其他裝置傳來的 .lifove 檔案，並管理已加入的聖經',
    syncTitle: 'Google 雲端硬碟同步',
    syncRowOff: '關閉',
    syncRowOn: (email) => `開啟 · ${email}`,
    syncRowOnNoEmail: '開啟',
    syncAbout: '將精選、備忘、備忘冊、書籤、閱讀紀錄和譯本順序儲存到您的 Google 雲端硬碟，並與其他裝置保持一致。在 Android 應用程式（7.7 以上）和其他瀏覽器的網頁版中，以同一個 Google 帳戶開啟後，即可接著使用。雲端硬碟中只使用本應用程式專用的資料夾，不會讀取您雲端硬碟中的其他檔案。',
    syncOn: '使用同步',
    syncOnHint: '開啟時請選擇 Google 帳戶，這個瀏覽器的紀錄和雲端硬碟的紀錄會合併。',
    syncAccount: (email) => `帳戶：${email}`,
    syncLast: (when) => `上次同步：${when}`,
    syncNever: '尚未同步。',
    syncNow: '立即同步',
    syncRunning: '同步中…',
    syncDone: '同步完成。',
    syncNewer: '其他裝置的應用程式版本較新，因此有部分紀錄無法讀取。網頁版更新後會再同步。',
    syncLeft: (n) => `還有 ${n} 則備忘尚未選擇。全部選擇之前，不會上傳這部裝置的紀錄。`,
    syncFailed: (msg) => `無法同步。請檢查網路連線。（${msg}）`,
    syncSignInFailed: '無法登入 Google。請確認彈出式視窗未被封鎖。',
    syncOffDone: '已關閉同步。雲端硬碟和這部裝置的紀錄都會保留。',
    syncWebNote: '網頁版的 Google 登入只能維持 1 小時。開啟網頁版時以及超過 1 小時後，請按一下畫面上方出現的 [同步]。之後每次修改紀錄都會自動同步。',
    syncLogTitle: '詳細資料（同步紀錄）',
    syncPaused: 'Google 雲端硬碟同步已暫停。',
    syncResume: '同步',
    syncConflicts: (n) => `有 ${n} 則同步的備忘內容不同。`,
    syncChoose: '選擇',
    syncFilesTitle: '雲端硬碟中的譯本檔案',
    syncFilesHint: '無法從伺服器下載的譯本（自行加入的譯本、付費譯本）會以檔案上傳到雲端硬碟，讓其他裝置也能下載。這會佔用雲端硬碟的儲存空間。在這部裝置上刪除譯本，雲端硬碟中的檔案仍會保留。',
    syncFilesSummary: (n, mb) => `譯本 ${n} 個，${mb} MB`,
    syncFilesNone: '雲端硬碟中沒有譯本檔案。',
    syncFilesUnknown: '同步後會顯示。',
    syncFileDeleteAsk: (name) => `${name}：從雲端硬碟刪除後，其他裝置將無法再下載。要刪除嗎？`,
    syncFileDeleteAskPlain: (name) => `要從雲端硬碟刪除 ${name} 檔案嗎？`,
    syncFileDeleted: (name) => `已從雲端硬碟刪除 ${name} 檔案。`,
    syncFilesAsk: (names) => `要將其他裝置上傳的譯本檔案也下載到這部裝置嗎？\n${names}`,
    syncFileReplaceAsk: (name) => `雲端硬碟中有其他裝置較晚加入的 ${name} 檔案。要用它取代這部裝置的檔案嗎？`,
    syncGet: '下載',
    syncReplace: '取代',
    syncFilesFailed: (msg) => `無法同步譯本檔案。（${msg}）`,
    syncFilesWaiting: (n) => `尚未上傳的 ${n} 個譯本，會在 Wi-Fi 等不產生數據費用的網路上上傳。在手機上按 [立即同步] 會立刻上傳（已知使用行動數據時除外）。`,
    syncFileReplaceConfirm: (name) => `這部裝置已有 ${name}。下載後會以雲端硬碟中的檔案取代。要下載嗎？`,
    syncFileIncomplete: '（尚未完整上傳）',
    syncUpload: '上傳到雲端硬碟', // 동기화 창 역본 파일: 이 기기에만 있는 것을 다시 올리기(앱 9zx)
    syncFileLocal: '（僅在此裝置）',
    syncFilesNotReady: (names) => `其他裝置仍在上傳中，因此未下載：${names}`,
    syncPositionAsk: (device, ref) => `在${device}上讀到${ref}。要前往嗎？`,
    syncAskPos: '詢問是否前往在其他裝置上讀到的位置',
    syncGo: '前往',
    syncVersionsAsk: (names) => `要在此裝置下載其他裝置上的譯本嗎？
${names}`,
    conflictBoth: '兩者都要', // memo_conflict_both
    conflictApplyRest: (n) => `剩下的 ${n} 個也同樣處理`, // memo_conflict_apply_rest
    conflictDone: '備忘選擇完成。', // memo_conflict_done
    conflictStopped: '未選擇的備忘保留這部裝置的內容。', // memo_conflict_stopped
  },
  // 간체 중국어. 위 zh(번체) 블록을 OpenCC t2s로 바꿨다. 앱 values-zh-rCN도 번체를 글자만 바꾼 것이라 용어(设定, 资料, 检视, 储存)가 같다.
  // 번체를 고치면 여기도 같이 고친다
  'zh-CN': {
    listLoading: '正在载入清单…',
    ilMenu: '原文分解', // menu_interlinear
    ilButton: '原文分解', // 절 동작 바 단추(좁아 짧게)
    ilText: '查看其他译本', // menu_interlinear_text
    ilLayers: '选择分解项目', // menu_interlinear_layers
    ilMoveUp: '上移', // interlinear_move_up
    ilMoveDown: '下移', // interlinear_move_down
    ilParallel: '并列圣经、注释', // menu_interlinear_parallel
    ilEmpty: '尚无原文分解资料。点此下载。', // text_interlinear_empty
    ilNoMemo: '此经节的节号与阅读画面不同，无法在此写备忘。', // text_interlinear_no_memo
    ilNoDict: '尚未安装字典。请从“下载原文与分解项目”下载。', // text_interlinear_no_dict
    ilFullscreen: '全屏', // text_interlinear_fullscreen
    cmtMenu: '注释', // menu_commentary
    cmtButton: '注释', // text_interlinear_commentary_button(동작 바는 자리가 좁아 짧은 것)
    cmtNone: '此节没有注释。', // text_commentary_none
    cmtChapter: '本章概要', // text_commentary_chapter_intro
    cmtBook: '书卷解说', // text_commentary_book_intro
    cmtPref: '注释', // text_pref_commentary
    cmtPrefNone: '未选择', // text_pref_commentary_none
    cmtPrefDialog: '在弹出视窗显示的注释（上方优先）', // text_pref_commentary_dialog
    groupCmt: '注释・原文分解弹出视窗设定', // text_title_pref_commentary
    popupBg: '注释・原文分解・字典弹出视窗背景', // text_pref_popup_bg
    popupBgSame: '与本文相同', // text_popup_bg_same
    popupBgSlight: '稍微不同', // text_popup_bg_slight
    popupBgStrong: '明显不同', // text_popup_bg_strong
    dictPos: '原文分解字典位置', // text_pref_dict_position
    dictPosTop: '阅读画面最上方', // text_dict_pos_top
    dictPosPopup: '弹出视窗正上方', // text_dict_pos_popup
    dictPosBottom: '阅读画面最下方', // text_dict_pos_bottom
    popupHeight: '弹出视窗最大高度', // text_pref_commentary_height
    popupFixed: '固定弹出视窗高度', // text_pref_commentary_fixed
    popupFixedHint: '开启:不论内容长短,一律以所选高度开启。关闭:只随内容增高(最高到所选高度)。', // text_pref_commentary_fixed_summary
    popupCross: '到章末时前往前后章', // text_pref_commentary_cross
    popupCrossHint: '在此章已无注释可看时,按 ◀ ▶ 会把本文移到有注释的前一章或后一章。', // text_pref_commentary_cross_summary
    popupPlace: '让移动后的经节显示在弹出视窗正上方', // text_pref_commentary_place
    popupPlaceHint: '用 ◀ ▶ 或连结移到其他经节时,卷动本文使该节位于弹出视窗正上方。', // text_pref_commentary_place_summary
    cmtNoMoreChapter: '其他章已没有注释。', // text_commentary_no_more_chapter
    ilNoMoreChapter: '其他章已没有原文。', // text_interlinear_no_more_chapter
    cmtGoVerse: '前往该经节', // text_commentary_go_verse
    cmtOriginal: '原文', // text_commentary_original_tab
    ilDownload: '下载原文与分解项目', // text_interlinear_download
    ilCommons: '共通（字典）', // text_interlinear_commons
    ilSecInterlinear: '原文分解', // text_dl_tab_interlinear(받기 창의 묶음 제목, 앱은 데이터 관리 탭)
    ilSecOther: '其他（研究用）', // text_dl_tab_other(외경·번호가 다른 본문 등 연구용 본문)
    dlTabBible: '圣经', // text_dl_tab_bible
    dlTabCommentary: '注释', // text_dl_tab_commentary
    dlEmpty: '没有符合的资料', // text_dl_empty
    dlSearchHint: '以名称或代码搜索', // text_dl_search_hint
    dlStates: ['全部', '已下载', '有更新', '未下载'], // text_dl_state_all·installed·update·new
    dlUpdates: (n) => `${n} 项更新`, // text_dl_updates
    dlUpdateAll: '全部更新', // text_dl_update_all
    dlAllLangs: '所有语言', // text_dl_all_languages
    dlLangOther: '其他', // text_dl_lang_other
    dlGet: (n, s) => `下载 ${n} 项 (${s})`, // text_dl_get
    dlGetNone: '请选择要下载的项目', // text_dl_get_none
    dlLongPress: '长按（电脑按右键）已下载的项目即可选取多个并删除', // text_dl_long_press_delete
    dlDeleteN: (n, s) => `删除 ${n} 项 (${s})`, // text_dl_delete_n
    dlDeleteNone: '请选择要删除的项目', // text_dl_delete_none
    dlDeleteMany: (n) => `要从此设备删除 ${n} 项吗？`, // text_dl_delete_many_confirm
    dlDeletedN: (n) => `已删除 ${n} 项`, // text_dl_deleted_n
    ilGet: (n) => `下载（${n}）`, // text_interlinear_get
    ilOtOriginal: '旧约原文', // text_interlinear_ot_original
    ilNtOriginal: '新约原文', // text_interlinear_nt_original
    ilGetOriginal: (s) => `请下载${s}资料。`, // text_original_get
    ilInstalled: '已安装', // text_interlinear_installed
    ilDeleteConfirm: (name) => `要从此设备删除“${name}”吗？`, // text_interlinear_delete_confirm
    ilDeleteWith: (n) => `以此为基础的 ${n} 个分解项目也会一并删除。`, // text_interlinear_delete_with
    ilDeleted: '已删除', // text_interlinear_deleted
    ilUpdate: '有更新', // text_interlinear_update
    dlUpdate: '有更新', // 성경다운로드의 받아 둔 역본 업데이트(원문분해 ilUpdate와 같은 문구)
    ilNeedText: '请一并选择原文', // text_interlinear_need_text
    ilListFailed: (msg) => `无法加载列表：${msg}`, // text_interlinear_list_failed
    ilDone: (n) => `已下载 ${n} 个文件`, // text_interlinear_done
    ilFailed: (msg) => `下载失败：${msg}`, // text_interlinear_failed
    ilLoading: '正在加载列表…', // text_interlinear_loading
    ilDownloading: (i, n) => `下载中 ${i}/${n}`, // text_interlinear_downloading
    ilBack: '回到经文',
    ilNoVerse: '这节没有原文分解资料',
    ilStorage: '这个网址无法保存文件，所以不能下载（仅限 https）。',
    listFailed: '无法载入圣经清单',
    downloading: '下载中……', // text_downloading
    missingVerse: '（没有）', // text_not_exist_verses
    ot: '旧约', // text_ot
    nt: '新约', // text_nt
    textSize: '文字大小', // text_pref_textsize_preferences
    smaller: '缩小',
    larger: '放大',
    prev: '上一章',
    next: '下一章',
    pickBook: '选择书卷',
    pickChapter: '选择章',
    pickVerse: '选择节',
    versePos: (now, last) => `共 ${last} 节中的第 ${now} 节`,
    readCheck: '将本章标记为已阅读',
    checkedAsRead: '标记为已阅读。', // text_checked_as_read_in_chapter_list
    uncheckedRead: '取消阅读标记。', // text_release_as_unread_in_chapter_list
    checkedAllTrans: '标示本译本为已阅读', // text_checked_all_trans
    uncheckedAllTrans: '取消标示本译本的阅读标记', // text_ubchecked_all_trans
    readCheckFailed: '无法储存阅读标记',
    readStats: '阅读统计', // menu_read_check_table
    statsTotal: '全部', // text_total
    statsValue: (read, total, pct) => `${read} / ${total} 章 · ${pct}%`,
    statsReset: '重设阅读检查', // menu_init_read_check
    statsResetConfirm: (name) => `要清除「${name}」的所有阅读标记吗？`,
    statsResetDone: '重设阅读统计', // text_initiated_reading_statistics
    backToBooks: '书卷',
    close: '关闭',
    version: '译本',
    pickVersions: '并列圣经、注释', // menu_interlinear_parallel(앱 통합 보기와 같은 이름, 2026-12-19 JC)
    pickOneVersion: '主要圣经', // menu_interlinear_text(앱 통합 보기와 같은 이름, 2026-12-19 JC)
    mainBibleIs: (name) => `主要圣经：${name}`, // text_main_bible_is(함께 읽을 성경 창 맨 위 고정 줄)
    parallelClearAll: '全部取消', // text_parallel_clear_all
    colorTitle: '设定译本文字颜色', // color_dialog_ver_text_color(함께 읽을 성경 창의 색 점)
    colorDefault: '预设', // alert_dialog_basic
    colorSaveAsk: '要保存变更的颜色与文字样式吗？', // text_color_save_changes
    colorDiscard: '不储存', // memo_discard_changes
    styleShortName: '简称', // text_style_short_name
    styleShortHelp: '显示于此圣经各行之前的名称。留空则使用原名称。', // text_style_short_name_help(웹 화면 이름이 없는 '통합 보기에서'는 뺌)
    styleBold: '粗体', // text_style_bold
    styleItalic: '斜体', // text_style_italic
    styleSize: (n) => `大小 ${n}%`, // text_style_size
    styleBox: (n) => `方框最大高度 ${n}%`, // text_style_box_height
    fontDefault: '预设（装置字型）', // text_style_font_default(웹은 기기)
    fontLabel: '字型', // text_style_font
    fontTitle: '选择字型', // text_font_title
    fontImport: '从档案载入（.ttf, .otf）', // text_font_import
    fontImportFailed: '不是字型档或无法读取。', // text_font_import_failed
    fontDeleteConfirm: (name) => `要从此装置删除 ${name} 字型档吗？使用此字型的圣经将改回预设字型。`, // text_font_delete_confirm
    fontKindSerif: '明体', // text_font_kind_serif
    fontKindSans: '黑体', // text_font_kind_sans
    fontKindHand: '手写', // text_font_kind_hand
    fontGroupLatin: '拉丁字母（英语、欧洲语言等）', // text_font_group_latin
    fontGroupCyrillic: '西里尔字母（俄语等）', // text_font_group_cyrillic
    fontOther: '其他语言的字型', // text_font_other_languages
    fontShowOther: '显示其他语言的字型', // text_font_show_other_languages
    parNames: '并列圣经名称', // text_pref_parallel_names(앱 parallel_names_preference)
    parNamesPos: '名称位置', // text_pref_parallel_names_pos
    parNamesHelp: '在经文画面与原文分解中，于阅读的圣经与每行并列圣经前显示是哪个译本。只在有并列圣经时显示。', // text_pref_parallel_names_summary('통합 보기' 자리를 본문 화면과 원문분해보기로, 2026-12-21 역본명 보이기를 대신함)
    parNamesLink: (v) => `圣经名称：${v}`, // text_parallel_names_link
    parNamesWhens: { 0: '不显示', 1: '只在章的第一节', 3: '每个画面一次', 2: '每一节' }, // entries_parallel_names(값 0·1·3·2)
    parNamesWheres: { inline: '在经文前', line: '在节上方单独一行' }, // entries_parallel_names_pos
    barBottom: '书卷/章列置于下方', // text_pref_header_bottom
    viewerSettings: '阅读器设定', // text_title_pref_1
    groupScreen: '画面配置', // pref_group_screen
    settingsMenu: '设定', // menu_settings
    prefThemeText: '主题与文字', // text_title_pref_theme_text
    prefMemo: '备忘设定', // text_title_pref_memo
    prefList: '清单管理', // text_title_pref_2
    groupReading: '阅读纪录', // pref_group_reading
    back: '返回',
    prefMenu: '选单设定', // text_title_pref_5
    menuMain: '主选单', // text_pref_menu_main
    menuAlwaysShown: '（一律显示）', // text_menu_always_shown
    menuReset: '还原预设', // text_menu_reset
    menuMainHint: '选择 ☰ 选单中要显示的项目，并拖曳右侧的 = 调整顺序。标示（一律显示）的项目无法隐藏。', // text_pref_menu_main_summary를 웹에 맞춤(통합 보기·숨길 수 없는 항목 이름 대신)
    menuReverse: '列在下方时反转主选单', // 앱 text_pref_menu_reverse
    menuReverseHint: '书卷/章列置于下方时，☰ 选单以相反顺序显示，第一个项目就在列的正上方。', // 앱 text_pref_menu_reverse_summary
    menuIcons: '以图示显示', // 앱 text_pref_menu_icons
    quickMenu: '快速选单', // 웹에만(2026-12-19 JC)
    quickMenuHint: '选择要放在书卷/章列上的功能。只选一个时，该按钮会直接出现在列上；选两个以上时，按⚡\uFE0E按钮会把选好的排成一列展开。在“使用中”列表拖曳右侧的 = 可调整顺序。在下方分组勾选的项目，按“集中勾选项目”后会移到使用中的最后。都不选则隐藏按钮。',
    quickSettings: '快速选单设定',
    quickDrag: '调整顺序',
    quickHelp: "快速选单说明",
    dataInfo: "数据说明",
    // 퀵 메뉴 설정 줄마다 ? 설명(2026-12-20 JC, 앱 quick_menu_descriptions와 같은 뜻, 웹 기능에 맞춤)
    quickAbout: {
      search: "开启圣经搜寻。",
      text: "开启选择作为本文阅读之圣经的视窗。",
      parallel: "开启选择并列圣经与注释的视窗。",
      parallel_on: "在保留选择的情况下隐藏或重新显示所选的并列圣经、注释与原文分解。眼睛图示表示已隐藏，斜线眼睛表示正在显示。",
      original: "以原文分解检视开启本章。",
      font: "开启文字大小滑杆。拖动或点 +/− 来调整。",
      memo: "开启或关闭备忘模式。开启时点经节即可直接写备忘。斜线图示表示已开启。",
      bookmark: "将目前经节加入书签。此节已有书签时图示会上色，点一下即删除书签。",
      layers: "开启选择原文分解经文要显示之分解项目的视窗。只有在有原文分解资料时才会显示。",
      line_gap: "依序切换经文行距：窄 → 一般 → 稍宽 → 宽 → 很宽。",
      verse_gap: "依序切换节距，从无到很宽。",
      memo_mark: "隐藏备忘时，在有备忘的经节号码旁显示铅笔。斜线图示表示已开启。",
      night: "换成夜间颜色（深色背景、柔和文字、调暗的笔记与萤光笔颜色），按键也跟随；关闭后回到原本的颜色。开启期间，列上的按钮显示为月亮。图示有斜线表示已开启。",
      theme_next: "依序切换主题。图示为下一个主题的背景色与文字色。",
      bookmarks: "开启书签清单。",
      highlights: "开启精选经节清单。",
      memos: "开启备忘清单。",
      read_table: "开启圣经阅读统计。",
      download: "以上次看的分页开启下载画面，可以下载、更新、删除圣经、注释、原文分解、研究用资料。",
      fullscreen: "将浏览器切换为全萤幕，隐藏网址列与系统列。再点一下或返回即可离开。斜线图示表示已开启。",
      keep_on: "阅读时让萤幕不会关闭。斜线图示表示已开启。",
      nav: "依序切换要显示哪些移动按钮（一页、章、纪录）。",
      swipe: "将经文左右滑动，移到上一章或下一章。斜线图示表示已开启。",
      swipe_anim: "开启或关闭左右滑动换章时的动画。斜线图示表示已开启。",
      audio_read: "有声圣经或语音朗读读完一章时，自动打勾为已读。斜线图示表示已开启。",
      divider: "在经节之间画一条细线。斜线图示表示已开启。",
      words_ltr: "切换是否把希伯来文等从右到左的原文单词从左边排起。斜线图标表示已开启。设备(浏览器)语言从左到右书写时默认开启。",
      scroll_handle: "开启或关闭在有注释・原文分解框时滚动整个画面的圆圈(滚动把手)。斜线图标表示已开启。",
      ruby: '依序切换读音(拼音・假名注音)大小：关闭 → 50% → 60% → 70% → 80% → 关闭。下载了和合本简体拼音或口語訳(ふりがな)时才会出现。',
      app_font: '轮流切换 App 字型：不套用 → 画面文字(选单、清单与视窗使用主要圣经的字型) → 所有译本也套用(并读圣经、原文分解与注释本文也一样)。与设定「主题与文字」的 App 字型相同。',
      bar_bottom: "将书卷·章·节列移到画面下方或上方。箭头表示要移去的方向。",
      verse_after_book: "设定用书卷按钮选好书卷与章后，是否接著开启经节选择视窗。斜线图示表示已开启。",
      one_column: "检视多个译本时，在一栏（上下排列）与多栏（左右并排）之间切换。两栏图示表示目前为一栏，点按即变为多栏。",
      par_names: "把并列圣经名称的显示时机（不显示、只在章的第一节、每个画面一次、每一节）换成下一个，并告诉您改成了什么。",
      par_names_pos: "把并列圣经名称在经文前与经节上方一行之间切换，并告诉您改成了什么。",
      settings: "开启设定。",
      quick: "开启这个快速选单设定，可直接从列上变更快速选单。",
    },
    quickMemo: '开启/关闭备忘模式', // 웹에만(퀵 메뉴)
    quickOnOff: (n, on) => `${n}:${on ? '开启' : '关闭'}`, // 앱 text_quick_on/off(퀵 메뉴 설정 단추 안내)
    nightMode: "夜间模式", // 앱 퀵 메뉴 이름(quick_menu_entries)
    themeNext: "依序切换主题",
    keepOn: "保持萤幕开启",
    quickKeepOpen: '按下按钮后仍保持快速选单开启', // text_quick_keep_open
    quickInUse: '使用中', // text_quick_in_use
    quickGroups: ['圣经·原文', '文字·画面颜色', '备忘', '阅读辅助', '画面·操作', '列表·开启画面'], // text_quick_group_*
    quickRemoveUnchecked: '移除未勾选', // text_quick_remove_unchecked
    quickGather: '集中勾选项目', // text_quick_checked_first
    quickFullscreen: "全萤幕阅读",
    bookmarkRemoved: (ref) => `已删除 ${ref} 的书签。`, // text_bookmark_removed
    keepOnFailed: "此浏览器无法保持萤幕开启。", // 웹에만(Screen Wake Lock이 안 될 때)
    parallelToggle: '显示/隐藏并列圣经', // 앱 menu_parallel_toggle(퀵 메뉴)
    quickNone: '无(隐藏按钮)', // 아무것도 고르지 않았을 때 메뉴 설정 줄 아래
    menuDragItem: (name) => `移动${name}（拖曳或按 ↑ ↓ 键）`,
    oneColumnHint: '关闭时，会依画面宽度分成两栏以上并排显示。在宽萤幕上，多个译本会排在同一列。',
    versionBookNames: '该译本的书卷名',
    versionBookNamesHint: '圣经档案内含书卷名时，以该名称显示。同时阅读多个译本时，以第一个译本为准。',
    fontColor: '文字颜色', // text_pref_fontcolor
    bgColor: '背景颜色', // text_pref_bgcolor
    theme: '主题', // text_pref_theme
    themeCustom: '自订', // text_theme_custom
    themeExtra: '一并变更备忘与精选的颜色', // text_theme_apply_extra
    readerThemes: { black: '黑色', darkgray: '深灰色', navy: '午夜蓝', white: '白色', sepia: '怀旧米黄', lightgray: '浅灰色', green: '护眼绿' }, // text_theme_<key>(앱 ReaderTheme)
    memoColor: '备忘颜色', // text_pref_memocolor
    colorSample: '起初，神创造天地。',
    colorReset: '恢复预设颜色',
    groupHighlight: '精选设定', // text_title_pref_highlight
    hlStyle: '精选标示方式', // text_pref_underline_preferences
    hlStyleHint: '选择精选经节的显示方式，可以复选。', // text_pref_underline_preferences_summary
    hlStyles: ['萤光笔背景', '底线', '文字颜色', '粗体'], // entries_highlight_style(highlightStyle.STYLES 차례)
    hlColor: '萤光笔颜色', // text_pref_highlightcolor
    hlTextColor: '底线/文字颜色', // text_pref_underlinecolor
    hlNeedOne: '请至少选择一种精选标示方式。', // text_highlight_style_need_one
    groupNav: '移动与触控', // pref_group_navigation
    navBar: '显示移动按钮', // text_pref_navigation_bar_preference
    navBarHint: '在经文上方显示移动按钮。',
    navPos: '移动按钮位置',
    navPositions: {
      'right-middle': '右侧中间',
      'right-bottom': '右下',
      'left-middle': '左侧中间',
      'left-bottom': '左下',
    },
    lineSpacing: '行距', // text_pref_linespacing_preferences(앱 entries_line_spacing)
    lineSpacings: ['狭窄', '正常', '稍阔', '更阔', '双行'],
    verseSpacing: '节距', // text_pref_versespacing_preferences
    verseSpacings: ['无（与行距相同）', '狭窄', '正常', '稍阔', '更阔', '最阔'],
    verseDivider: '使用经节分隔线', // text_pref_versedivider
    verseDividerHint: '你可以显示经节分隔线。',
    wordsLtr: '原文单词从左到右',
    wordsLtrHint: '希伯来文等从右到左书写的原文分解单词，也把第一个词放在左边、向右排列(词内的字母不变)。默认值依设备(浏览器)语言。节号位置和经节对齐为自动时，依此设置。',
    rubySize: '显示读音', // 앱 text_pref_ruby(설정 '발음 표시' 크기)
    rubySizeHint: '下载了和合本简体拼音或口語訳(ふりがな)后，于和合本(简体)文字上方显示拼音，于日语口语译汉字上方显示假名注音。可选择相对于经文文字的大小，选「关闭」则不显示。', // 앱 text_pref_ruby_summary
    rubyOff: '关闭', // 앱 text_ruby_off
    appFont: 'App 字型', // 앱 text_pref_app_font(2027-01-01 JC)
    appFontHint: '将主要圣经设定的字型(颜色圆点视窗中的字型)用于选单、清单与视窗文字。选「所有译本也套用」时，并读圣经、原文分解与注释本文也使用同一字型。主要圣经没有设定字型时，维持预设字型。',
    appFontOptions: ['不套用', '画面文字', '所有译本也套用'], // off · ui · all
    appFontNone: (n) => `主要圣经(${n})没有设定字型。请点选该译本的颜色圆点来选择字型。`,
    scrollHandle: "滚动把手", // text_scroll_handle
    scrollHandleHint: "画面上有注释或原文分解框时，会出现一个小圆圈。拖动它可滚动整个画面，而不是框内。长按可移动位置，放到下方的垃圾桶即可关闭。", // text_scroll_handle_summary
    scrollHandleRemoved: "已关闭滚动把手。可在快速选单或设定中重新开启。", // text_scroll_handle_removed
    numSide: '节号位置',
    numSides: { auto: '自动(由右至左的圣经在右侧)', left: '左侧', right: '右侧' },
    verseAlign: '经节对齐',
    verseAligns: {
      auto: '自动(由右至左的圣经靠右对齐)', left: '靠左对齐', right: '靠右对齐',
      center: '置中',
    },
    navBarOptions: { // entries_navigation_bar(앱 zh에는 1~4만 있어 나머지는 새로 옮김)
      1: '隐藏导航栏',
      2: '只有经节的导航栏',
      3: '只有本章的导航栏',
      5: '只有历史的导航栏',
      4: '本章与经节的导航栏',
      6: '经节与历史的导航栏',
      7: '本章与历史的导航栏',
      8: '经节、本章与历史的导航栏',
    },
    navUnit: '用上下按钮移动', // text_pref_volumekey_preference를 웹에 맞게
    navUnits: { verse: '移动1节', page: '移动1画面', chapter: '移动1章' }, // entries_volumekey
    swipeChapter: '左右滑动换章', // text_pref_swipe_chapter
    swipeChapterHint: '将经文向左或向右滑动，即可前往下一章或上一章。若卷动时常常不小心换章，请关闭此功能。',
    swipeAnim: '换章动画', // text_pref_swipe_anim(앱 8.0.9). 웹은 옆 장을 미리 그리지 않아 '손을 떼면 들어옵니다'
    swipeAnimHint: '左右滑动换章时，目前的章会跟着手指移动，放开后旁边的章随之进来。快速一拨，即使只滑一点也会换章。如果在较慢的装置上卡顿，请关闭。',
    verseAfterBook: '选书后接着选节', // text_pref_verse_after_book
    verseAfterBookHint: '用书卷按钮选好书卷与章后，接着打开节选择窗口', // text_pref_verse_after_book_summary
    newsUpdateTitle: '资料更新', // text_news_update_title
    noticeTitle: '公告', // help_notice(새 판 안내 창 제목)
    fullNotice: '查看全部公告', // text_news_full_notice(공지 창 → 도움말 공지 탭)
    newsBibleUpdates: (n) => `圣经与注释更新 ${n} 项`, // text_news_bible_updates
    newsLayerUpdates: (n) => `原文分解资料更新 ${n} 项`, // text_news_layer_updates
    updateNotice: '资料更新提示', // text_pref_update_notice
    updateNoticeHint: '打开应用时每周检查一次，如有可更新的圣经或原文分解资料，就在阅读画面告诉您', // text_pref_update_notice_summary
    ttsPlay: '朗读本章（语音）', // text_launch_tts_player
    ttsPlayVerse: '从选取的经节开始朗读（语音）', // text_launch_tts_player_for_a_verse를 고침
    ttsSpeed: (rate) => `朗读速度 ${rate}`,
    ttsPause: '暂停',
    ttsResume: '继续朗读',
    ttsStop: '停止朗读',
    ttsNoVoice: '没有这个语言的声音，请安装语音资料。', // text_tts_no_voice
    ttsFailed: '无法产生本章的语音。', // text_tts_failed
    groupTts: '语音（TTS）设定', // text_title_pref_tts
    ttsButton: '显示音讯按钮', // text_pref_audio_button
    ttsButtonHint: '在阅读器中显示音讯按钮（▶）。不使用音讯时可以关闭。', // text_pref_audio_button_summary
    ttsReadCheck: '有声圣经阅读标记', // text_pref_autoaudioreadcheck_preference
    ttsReadCheckHint: '有声圣经读完一章时，自动将该章标记为已读', // text_pref_autoaudioreadcheck_preference_summary
    ttsVoice: '声音', // text_pref_tts_voice
    ttsVoiceSummary: (lang, voice) => `目前圣经语言：${lang} / ${voice}`, // text_pref_tts_voice_summary
    ttsVoiceDefault: '手机预设', // text_tts_voice_default
    ttsVoiceNetwork: '需要网路', // text_tts_voice_network
    ttsVoiceItem: (n) => `声音 ${n}`, // text_tts_voice_item
    ttsInstall: '安装/管理语音资料', // text_pref_tts_install
    ttsInstallHint: '查看如何在装置上新增声音。',
    ttsNoLanguage: '手机上没有这个语言的朗读语音。要安装语音资料吗？', // text_tts_no_language
    ttsOpenSettings: '安装语音', // text_tts_open_settings
    navUp: '向上',
    navDown: '向下',
    navBack: '历史上一笔',
    navForward: '历史下一笔',
    downAgain: '请按下键，然后你便可以前往下一章。', // text_vol_down_next_chapter
    pickOneHint: '从已下载的译本和自行加入的译本中选一个来阅读。',
    mainBibleOnly: '只看这本圣经', // text_main_bible_only
    readTogether: '并列显示', // text_parallel_read_together
    pickVersionsHint: '已下载的译本和自行加入的译本。选择多个时，会依选择的顺序并排显示。',
    oneColumn: '单栏并列检视', // text_pref_multilayout_preference
    ok: '完成', // alert_dialog_ok
    cancel: '取消', // alert_dialog_cancel
    delete: '删除', // menu_delete
    downloaded: '已下载',
    deleteConfirm: (name) => `要删除已下载的「${name}」吗？若要再次阅读，需要重新下载。`,
    menu: '选单',
    help: '求助', // menu_help
    helpFailed: '无法载入求助内容',
    download: '下载', // menu_download
    downloadHint: '选择要下载的译本后按「下载」。已下载的译本不需网路也能阅读，并可在「并列检视」中选择。',
    downloadAll: (i, n) => `下载中……（${i}/${n}）`,
    downloadDone: '下载完成。', // txt_install_result_success는 앱 메뉴 안내라 앞부분만 뜻으로
    downloadFailed: (names) => `无法下载：${names}。请检查你的互联网连线并再次尝试。`, // txt_check_internet 앞부분
    noCache: '此网址无法保存圣经档案，因此每次阅读时都会重新下载。',
    moreVersions: '取得其他译本（下载）›',
    noVersions: '还没有下载任何圣经。请在「下载」中下载要阅读的译本。',
    importTitle: '加入及管理圣经档案',
    noLocal: '没有自行加入的译本。',
    listOld: '无法载入最新清单，显示之前的清单',
    updateReady: '有新版本',
    updateApply: '重新载入',
    dbBlocked: '请关闭其他分页或 App 视窗中开启的 Lifove Bible，才能使用备忘和精选。',
    noChapter: '此译本没有这一章',
    loadFailed: '无法载入经文',
    ref: (book, chapter) => `${book} ${chapter}章`,
    importFiles: '加入档案',
    importFolder: '加入资料夹',
    importHint: '加入你拥有的圣经档案（.lfa、.bdf），或将档案拖曳到画面上。也可以直接加入从 App 汇出的 Download/LifoveBible/bible 资料夹。也可以加入从其他装置的 Lifove Bible App 传来的译本档案（.lifove）。',
    importing: '加入中……',
    imported: (names) => `已加入：${names}`,
    importFailed: (items) => `无法加入：${items}`,
    importNone: '找不到圣经档案（.lfa、.bdf、.lifove）',
    reasons: {
      notZip: '无法开启的档案',
      noChapters: '没有章的档案',
      badText: '经文格式不同',
      storeFailed: '储存失败',
      notLifove: '不是 Lifove Bible 的译本档案（.lifove）',
      newerLifove: '由较新版本制作的档案，请重新载入页面',
      badLifove: '档案已损坏或内容不正确',
    },
    localGroup: '自行加入的译本',
    localBadge: '自行加入',
    deleteLocalConfirm: (names) => `要删除自行加入的「${[].concat(names).join('」「')}」吗？若要再次阅读，需要重新加入档案。`,
    localRename: (name) => `重新命名${name}`,
    localRenamePrompt: (name, code) => `请输入这本圣经的名称(${code})。留空则显示原来的名称(${name})。`,
    localMissing: '你加入的档案已不存在。请重新加入',
    dropHere: '放在这里即可加入圣经档案（.lfa、.bdf、.lifove）',
    lifoveConfirm: (list) => `要加入以下圣经吗？\n\n${list}`, // ver_import_confirm_list
    lifoveReplace: '（取代此装置上的）', // ver_import_replace_mark
    search: '搜寻', // label_search
    keywordA: '关键字A', // txt_hint_search
    keywordB: '关键字B', // txt_hint_search2
    searchRange: '搜寻范围',
    searchVersion: '要搜寻的译本',
    themes: '分类',
    rangeAll: '全部', // text_total
    themeNames: { // text_moses ~ text_rev
      moses: '摩西五经',
      hist: '历史书',
      poet: '智慧书',
      majProphet: '大先知书',
      mnrProphet: '小先知书',
      gospel: '福音书',
      ntHist: '新约历史书（徒）',
      paulLetter: '保罗书信',
      genLetter: '─保罗一般书信',
      prisonLetter: '─监狱书信',
      pastorLetter: '─牧养书信',
      comLetter: '一般书信',
      rev: '启示书（启）',
    },
    keywordRequired: '请输入关键字A。', // text_search_keyword_required
    keywordTooShort: '请在关键字A输入两个字以上。', // text_search_keyword_too_short
    searching: (book) => `搜寻中…… ${book}`, // text_searching
    noResult: '没有结果！', // text_no_search_result
    found: (n) => `总数 ${n} 节经文被找到。`, // text_total_count + text_found_verses
    searchKinds: ['圣经', '备忘', '注释'], // text_search_bible_check·memo_check·commentary_check (성경·메모·주석 찾기 체크)
    searchRowMemo: '备忘', // text_search_row_memo
    searchRowCmt: '注释', // text_search_row_commentary
    foundItems: (n) => `找到 ${n} 笔结果。`, // text_search_found_items
    searchCanceled: (n) => `搜寻取消。找到 ${n} 节经文。`, // text_search_canceled
    searchFailed: '无法搜寻',
    stop: '停止',
    more: (n) => `显示更多（还有 ${n} 笔）`,
    verseRef: (book, chapter, verse) => `${book} ${chapter}:${verse}`,
    selCount: (n) => `已选 ${n} 节`,
    copy: '复制',
    share: '分享',
    copyVerses: '复制所选经节', // menu_copy_verse
    shareVerses: '传送所选经节', // menu_verse_send
    clearSelection: '取消选取所选经节', // menu_check_clear
    copied: '已复制选取的经节', // text_copied_selected_verses
    copyFailed: '无法复制',
    shareFailed: '无法分享',
    highlight: '精选',
    highlightOff: '取消',
    highlightVerses: '精选所选经节', // menu_verse_underline
    removeHighlight: '取消精选', // menu_verse_underline_remove
    highlightFailed: '无法储存精选',
    myHighlights: '我的精选', // menu_underline_list
    orderRecent: '最近新增排序', // menu_timely_order
    orderEdited: '最近编辑排序', // menu_edited_order
    orderBook: '书卷排序', // menu_book_order
    hlEmpty: '还没有精选的经节。\n在阅读画面点选经节后，按「精选」即可加入精选。', // text_underline_empty를 웹에 맞게
    hlSend: '传送精选', // menu_underline_send
    hlCopiedAll: '已将精选清单复制到剪贴簿。',
    deleteAll: '全部删除', // menu_delete_all
    hlDeleteAllConfirm: '你真的要删除你所有的精选？', // text_ask_to_delete_all_my_underlines(위젯 문구는 뺌)
    hlDeletedAll: '已删除所有我的精选！', // text_deleted_all_my_underline
    hlDelete: (ref) => `取消 ${ref} 的精选`,
    hlDeleteConfirm: (ref) => `要取消 ${ref} 的精选吗？`,
    hlLoadFailed: '无法读取精选',
    noSuchVersion: (name) => `找不到译本「${name}」。请透过「下载」或「加入及管理圣经档案」重新加入。`,
    addBookmark: '加入书签', // menu_add_bookmark
    copyChapter: '复制本章', // menu_copy_chapter
    sendChapter: '传送本章', // menu_chapter_send
    copiedChapter: '已复制本章', // text_copied_this_chapter (앱은 메뉴와 같은 '复制本章')
    reportVerseError: '回报经文错误', // menu_report_verse_error
    verseErrorSubject: '[经文错误] 灵爱圣经', // text_verse_error_subject
    verseErrorGuide: '请在下方详细写明经节哪个部分有误，以及应如何修正。若可以，也请附上依据（例如纸本圣经及页数）。', // text_verse_error_guide
    reportMailHint: '若没有开启电子邮件 App，请将回报寄到 bible@lifove.net。', // text_no_mail_app를 고침(웹은 메일 앱이 열렸는지 알 수 없다)
    bookmarks: '书签', // menu_bookmark
    bookmarkAdded: (ref) => `储存书签成功！（${ref}）`, // text_bookmark_added에 위치를 붙임
    bookmarkFailed: '无法储存书签',
    bmEmpty: '没有书签\n阅读时按 ☰ →「加入书签」，即可储存画面最上方的经节。', // text_no_bookmark를 웹에 맞게
    bmDelete: (ref) => `删除书签 ${ref}`,
    bmDeleteConfirm: (ref) => `要删除书签 ${ref} 吗？`,
    bmLoadFailed: '无法读取书签',
    memo: '备忘',
    memoVerse: '新增备忘', // menu_memo
    memoOpen: (ref) => `查看 ${ref} 的备忘`,
    rmMenu: '多节备忘', // menu_range_memo
    rmToRange: '改为多节备忘', // range_memo_to_range
    rmChooserTitle: (ref) => `${ref} 的备忘`, // range_memo_chooser_title
    rmThisVerse: '本节备忘', // range_memo_this_verse
    rmAddVerse: '＋ 写本节备忘', // range_memo_add_verse
    rmAddRange: '＋ 写多节备忘', // range_memo_add_range
    rmRange: '范围', // range_memo_range
    rmTitleHint: '标题（留空则用日期与范围）', // range_memo_title_hint
    rmTitleAuto: (t) => `标题：${t}`, // range_memo_title_auto
    rmNoTime: '无时间', // range_memo_no_time
    rmMemoHint: '备忘', // range_memo_memo_hint
    memoStyleBold: '粗体', // memo_style_bold
    memoStyleItalic: '斜体', // memo_style_italic
    rmLink: '一并显示范围内的节备忘', // range_memo_link
    rmLinkedDivider: '── 节备忘 ──', // range_memo_linked_divider
    rmLinkBook: (name) => `连动的备忘册：${name} ▾`, // range_memo_link_book
    rmListName: '多节备忘', // range_memo_list_name
    rmDeleteAllConfirm: '要删除所有多节备忘吗？', // range_memo_delete_all_confirm
    rmGapConfirm: (range) => `所选的节不相连。要以 ${range} 的范围来写吗？`, // range_memo_gap_confirm
    rmGapOk: '以范围来写', // range_memo_gap_ok
    rmGather: '汇整备忘', // menu_gather_memo
    rmGatherTitle: (n) => `汇整 ${n} 则节备忘`, // range_memo_gather_title
    rmGatherHint: '请选择汇整方式', // range_memo_gather_hint
    rmGatherCopy: '复制后汇整\n与原备忘分开编辑', // range_memo_gather_copy
    rmGatherLink: '连动汇整\n修改原备忘时会一起变更', // range_memo_gather_link
    rmGatherAppend: (title) => `复制并接续到「${title}」`, // range_memo_gather_append
    rmVerseLabel: (v) => `[第${v}节]`, // range_memo_verse_label
    rmVerseLabelCh: (c, v) => `[${c}:${v}]`, // range_memo_verse_label_chapter
    rmDeleteOriginals: '要删除原本的节备忘吗？', // range_memo_delete_originals
    rmKeepOriginals: '保留', // range_memo_keep_originals
    rmBadRange: '请确认范围。', // range_memo_bad_range
    rmDeleteConfirm: '要删除这则多节备忘吗？', // range_memo_delete_confirm
    rmPickFirst: '请先选择两节以上，再写多节备忘。', // range_memo_pick_first
    rmGatherPickFirst: '请先选择两节以上有备忘的节。', // range_memo_gather_pick_first
    rmDate: (y, m, d, w) => `${y}/${String(m).padStart(2, '0')}/${String(d).padStart(2, '0')}(${w})`, // range_memo_date_format
    rmDateShort: (m, d, w) => `${m}/${d}(${w})`, // 창 제목 줄, 올해 날짜(앱 RangeMemo.yearlessFormat)
    rmWeekdays: ['日', '一', '二', '三', '四', '五', '六'], // range_memo_weekdays
    rmPeriods: ['清晨', '上午', '下午', '晚上'], // range_memo_periods
    save: '储存', // alert_dialog_save
    del: '删除', // alert_dialog_del
    memoSaveChanges: '要储存备忘的修改吗？', // memo_save_changes
    memoDiscard: '不储存', // memo_discard_changes
    memoDeleteConfirm: '要删除这个备忘吗？', // memo_delete_confirm
    memoShow: '显示备忘', // menu_memo_show
    memoHide: '隐藏备忘', // menu_memo_hide
    memoModeOn: '开启备忘模式',
    memoModeOff: '关闭备忘模式',
    memoModeOnToast: '已开启备忘模式。点一下经文即可直接写备忘。',
    memoModeOffToast: '已关闭备忘模式。',
    memoFailed: '无法储存备忘',
    memoLoadFailed: '无法读取备忘',
    myMemos: '我的备忘', // menu_memo_list
    myMemoList: '我的备忘', // text_my_memo_list
    mlEmpty: '还没有备忘。\n在阅读画面点选经节后，按「备忘」即可新增备忘。', // text_memo_empty를 웹에 맞게
    mlSearchHint: '搜寻备忘', // text_memo_search_hint
    mlSearchNone: '没有符合搜寻的备忘。', // text_memo_search_none
    mlSearchClear: '清除搜寻', // text_memo_search_clear
    mlSend: '传送备忘', // menu_memo_backup
    mlCopiedAll: '已将备忘清单复制到剪贴簿。',
    mlDeleteAllConfirm: '你真的要删除你所有的备忘？', // text_ask_to_delete_all_my_memos
    mlDeletedAll: '已删除所有我的备忘！', // text_deleted_all_my_memo
    mlDelete: (ref) => `删除 ${ref} 的备忘`,
    mlEdit: (ref) => `修改 ${ref} 的备忘`,
    mlDeleteConfirm: (ref) => `要删除 ${ref} 的备忘吗？`,
    memoBooks: '备忘册', // text_memo_books
    memoBooksHint: '新增备忘册，或变更名称、顺序与输入方式', // text_memo_books_summary
    memoMarkHidden: '隐藏备忘时显示铅笔', // text_pref_memo_mark_hidden
    memoMarkHiddenHint: '隐藏备忘时，在有备忘的经节显示铅笔（✎）。', // text_pref_memo_mark_hidden_summary
    memoOptions: ['储存后跳到下一节', '略过已有备忘的经节', '章末时跳到下一章', '按 Enter 键储存'], // text_memo_book_continuous, _skip_filled, _next_chapter, _enter_saves
    memoOptionOn: (name) => `${name}：开启`, // text_memo_option_on
    memoOptionOff: (name) => `${name}：关闭`, // text_memo_option_off
    memoNoNextVerse: '这一章已没有可写的经节', // text_memo_no_next_verse
    memoBookDefault: '预设备忘册', // text_memo_book_default
    memoBookAdd: '+ 新增备忘册', // text_memo_book_add
    memoBookNew: '新备忘册', // text_memo_book_new
    memoBookName: '名称', // text_memo_book_name
    memoBookManage: '管理备忘册', // text_memo_book_manage
    memoBookCount: (n) => `备忘 ${n} 则`, // text_memo_book_count
    memoBookMoveUp: (name) => `将「${name}」上移`, // text_memo_book_move_up
    memoBookMoveDown: (name) => `将「${name}」下移`, // text_memo_book_move_down
    memoBookDelete: (name) => `删除「${name}」`,
    memoBookDeleteConfirm: (name, n) => `要删除备忘册「${name}」吗？其中的 ${n} 则备忘也会全部删除。`, // text_memo_book_delete_confirm
    memoBookDeleteConfirmEmpty: (name) => `要删除备忘册「${name}」吗？`, // text_memo_book_delete_confirm_empty
    memoBookPick: '切换备忘册',
    memoBookFailed: '无法储存备忘册',
    backupMenu: '资料管理', // text_title_pref_3(앱 설정의 데이터 관리 묶음). 동기화·백업·복구를 한 창에(2026-11-28)
    backupSaveTitle: '资料备份', // menu_db_backup
    backupSaveHint: '备份我的精选、我的备忘及阅读统计。书签和备忘册也会一并备份。这是与 Android App 相同的备份档（.db），也可以在 App 的「设定 > 恢复资料」中开启。', // text_pref_db_backup_summary에 웹 설명을 붙임
    backupRun: '进行备份', // menu_db_backup_run
    backupInProgress: '备份进行中……', // text_backup_in_progress
    backupSaved: (name) => `备份完成。\n已储存至：${name}（浏览器的下载资料夹）`, // text_backup_successfully + text_backup_location
    backupFailed: '备份失败！', // text_backup_failed
    backupLast: (when) => `上次备份：${when}`,
    backupNever: '尚未备份过。',
    backupMoveHint: '备份档也可以在其他装置上使用。透过电子邮件、通讯软体、云端硬碟等方式移动档案后，在 Android 手机或平板的 Lifove Bible App 中到「设定 > 恢复资料」，或在其他装置或浏览器的网页版中到「资料管理 > 恢复资料」按「进行恢复」，选择该档案，即可继续使用精选、备忘等纪录。', // 다른 기기의 앱·웹에서 복구해 이어 쓰기(사용자 요청 2026-11-26)
    // 기록 보관 안내·책임 안내(backupNotice1~3)는 사용자와 정한 문구. 뜻을 바꾸지 않고 정중하게 옮겼다
    backupNoticeTitle: '请务必阅读：纪录保存须知',
    backupNotice1: '精选、备忘、书签和阅读纪录只储存在这部装置的这个浏览器中，不会另外保存在伺服器上。若清除浏览器的网站资料、储存空间不足，或更换装置或浏览器，纪录可能会遗失，而遗失的纪录无法复原。iPhone、iPad 的 Safari 若未加入主画面，且超过 7 天没有开启，也可能会删除纪录。',
    backupNotice2: '为了避免遗失宝贵的纪录，请定期备份，并将备份档一并保存在电脑或云端硬碟等安全的地方。距离上次备份超过 7 天时，会在画面上方提醒您。',
    backupNoticeSync: '开启 Google 云端硬碟同步（设定 → 资料管理的最上方）后，纪录也会储存在您自己的 Google 云端硬碟中，可以在其他装置上接著使用。开启同步且 7 天内完成过同步时，不会显示备份提醒。不过，同时保存备份档案会更安全。',
    backupNotice3: '备份及备份档的保存需要由您自行管理。因未备份而遗失的纪录，我们无法为您复原，此责任由使用者自行承担，敬请见谅。',
    reminderNever: '还有尚未备份的纪录。为了避免纪录遗失，请进行备份。',
    reminderDays: (n) => `距离上次备份已经 ${n} 天了。为了避免纪录遗失，请进行备份。`,
    reminderBackup: '备份',
    reminderLater: '稍后',
    restoreTitle: '恢复资料', // menu_db_restore
    restoreHint: '恢复已备份的资料。也可以选择 Android App 的备份档（Download/LifoveBible 资料夹中的 lifovebible_backup_….db、lifovebible_autobackup.db，或旧版本的 lifovebible）。', // text_pref_db_restore_summary에 웹 설명을 붙임
    restoreRun: '进行恢复', // menu_db_restore_run
    restoreMerge: ['合并（建议）', '保留目前的资料，加入只在备份中、或在备份中较晚修改的纪录。内容不同的备忘会逐一让你选择。'], // restore_mode_merge
    restoreReplace: ['取代', '删除目前的资料，改用备份。备份中没有书签时，会保留目前的书签。'], // restore_mode_replace에서 위젯 문장을 뺌
    restoreInProgress: '资料恢复进行中……', // text_restore_in_progress
    restoreDone: '资料恢复完成。', // text_restore_successfully
    restoreFailed: '资料恢复失败！', // text_restore_failed
    restoreNotBackup: '这不是 Lifove Bible 的备份档。目前的资料没有变更。',
    restoreNewer: '这个备份是由较新版本的 Lifove Bible 建立的。请在网页版更新后再试一次。目前的资料没有变更。', // text_restore_newer_backup을 웹에 맞게
    mergeDone: (u, m, r, b) => `已合并备份。\n从备份取得：精选 ${u} 个、备忘 ${m} 个、阅读纪录 ${r} 个、书签 ${b} 个`, // restore_merge_done
    mergeNothing: '备份中没有新的纪录。目前的资料已是最新。', // restore_merge_nothing
    mergeConflicts: (n) => `这部装置和备份中有 ${n} 个内容不同的备忘。请逐一选择。`, // restore_merge_conflicts(這支手機 → 這部裝置)
    conflictTitle: (i, n) => `选择备忘（${i}/${n}）`, // memo_conflict_title
    conflictLocal: '这部装置', // memo_conflict_local(這支手機)
    conflictBackup: '备份', // memo_conflict_backup
    conflictOther: '其他装置', // sync memo conflict (web first)
    conflictDeleted: '（已删除）', // memo_conflict_deleted(앱 7.7)
    conflictStoppedSync: '未选择的备忘暂时保留这个装置的内容，下次同步时会再询问。', // memo_conflict_stopped_sync
    syncOtherBooks: (list) => `其他备忘册有新的备忘：${list}。请在备忘列表中切换备忘册查看。`, // text_sync_other_books
    dmDownloadHint: '下载、更新或删除圣经、注释与原文分解资料。', // text_pref_data_manage_summary
    importRowHint: '加入您拥有的圣经档案（.lfa、.bdf）或其他装置传来的 .lifove 档案，并管理已加入的圣经',
    syncTitle: 'Google 云端硬碟同步',
    syncRowOff: '关闭',
    syncRowOn: (email) => `开启 · ${email}`,
    syncRowOnNoEmail: '开启',
    syncAbout: '将精选、备忘、备忘册、书签、阅读纪录和译本顺序储存到您的 Google 云端硬碟，并与其他装置保持一致。在 Android 应用程式（7.7 以上）和其他浏览器的网页版中，以同一个 Google 帐户开启后，即可接著使用。云端硬碟中只使用本应用程式专用的资料夹，不会读取您云端硬碟中的其他档案。',
    syncOn: '使用同步',
    syncOnHint: '开启时请选择 Google 帐户，这个浏览器的纪录和云端硬碟的纪录会合并。',
    syncAccount: (email) => `帐户：${email}`,
    syncLast: (when) => `上次同步：${when}`,
    syncNever: '尚未同步。',
    syncNow: '立即同步',
    syncRunning: '同步中…',
    syncDone: '同步完成。',
    syncNewer: '其他装置的应用程式版本较新，因此有部分纪录无法读取。网页版更新后会再同步。',
    syncLeft: (n) => `还有 ${n} 则备忘尚未选择。全部选择之前，不会上传这部装置的纪录。`,
    syncFailed: (msg) => `无法同步。请检查网路连线。（${msg}）`,
    syncSignInFailed: '无法登入 Google。请确认弹出式视窗未被封锁。',
    syncOffDone: '已关闭同步。云端硬碟和这部装置的纪录都会保留。',
    syncWebNote: '网页版的 Google 登入只能维持 1 小时。开启网页版时以及超过 1 小时后，请按一下画面上方出现的 [同步]。之后每次修改纪录都会自动同步。',
    syncLogTitle: '详细资料（同步纪录）',
    syncPaused: 'Google 云端硬碟同步已暂停。',
    syncResume: '同步',
    syncConflicts: (n) => `有 ${n} 则同步的备忘内容不同。`,
    syncChoose: '选择',
    syncFilesTitle: '云端硬碟中的译本档案',
    syncFilesHint: '无法从伺服器下载的译本（自行加入的译本、付费译本）会以档案上传到云端硬碟，让其他装置也能下载。这会占用云端硬碟的储存空间。在这部装置上删除译本，云端硬碟中的档案仍会保留。',
    syncFilesSummary: (n, mb) => `译本 ${n} 个，${mb} MB`,
    syncFilesNone: '云端硬碟中没有译本档案。',
    syncFilesUnknown: '同步后会显示。',
    syncFileDeleteAsk: (name) => `${name}：从云端硬碟删除后，其他装置将无法再下载。要删除吗？`,
    syncFileDeleteAskPlain: (name) => `要从云端硬碟删除 ${name} 档案吗？`,
    syncFileDeleted: (name) => `已从云端硬碟删除 ${name} 档案。`,
    syncFilesAsk: (names) => `要将其他装置上传的译本档案也下载到这部装置吗？\n${names}`,
    syncFileReplaceAsk: (name) => `云端硬碟中有其他装置较晚加入的 ${name} 档案。要用它取代这部装置的档案吗？`,
    syncGet: '下载',
    syncReplace: '取代',
    syncFilesFailed: (msg) => `无法同步译本档案。（${msg}）`,
    syncFilesWaiting: (n) => `尚未上传的 ${n} 个译本，会在 Wi-Fi 等不产生数据费用的网路上上传。在手机上按 [立即同步] 会立刻上传（已知使用行动数据时除外）。`,
    syncFileReplaceConfirm: (name) => `这部装置已有 ${name}。下载后会以云端硬碟中的档案取代。要下载吗？`,
    syncFileIncomplete: '（尚未完整上传）',
    syncUpload: '上传到云端硬碟', // 동기화 창 역본 파일: 이 기기에만 있는 것을 다시 올리기(앱 9zx)
    syncFileLocal: '（仅在此装置）',
    syncFilesNotReady: (names) => `其他装置仍在上传中，因此未下载：${names}`,
    syncPositionAsk: (device, ref) => `在${device}上读到${ref}。要前往吗？`,
    syncAskPos: '询问是否前往在其他装置上读到的位置',
    syncGo: '前往',
    syncVersionsAsk: (names) => `要在此装置下载其他装置上的译本吗？
${names}`,
    conflictBoth: '两者都要', // memo_conflict_both
    conflictApplyRest: (n) => `剩下的 ${n} 个也同样处理`, // memo_conflict_apply_rest
    conflictDone: '备忘选择完成。', // memo_conflict_done
    conflictStopped: '未选择的备忘保留这部装置的内容。', // memo_conflict_stopped
  },
  // 스페인어. 앱 values-es의 문구를 그대로 쓰고(앱처럼 tú), 앱에 없는 웹 문구는 새로 옮겼다
  es: {
    listLoading: 'Cargando la lista…',
    ilMenu: 'Interlineal', // menu_interlinear
    ilButton: 'Interlineal', // 절 동작 바 단추(좁아 짧게)
    ilText: 'Otras versiones', // menu_interlinear_text
    ilLayers: 'Elementos de análisis', // menu_interlinear_layers
    ilMoveUp: 'Subir', // interlinear_move_up
    ilMoveDown: 'Bajar', // interlinear_move_down
    ilParallel: 'Biblias y comentarios paralelos', // menu_interlinear_parallel
    ilEmpty: 'Aún no hay datos interlineales. Toca aquí para descargarlos.', // text_interlinear_empty
    ilNoMemo: 'Este versículo tiene una numeración distinta a la de la pantalla de lectura, así que no se puede escribir una nota aquí.', // text_interlinear_no_memo
    ilNoDict: 'Diccionario no instalado. Descárgalo en “Descargar textos y elementos de análisis”.', // text_interlinear_no_dict
    ilFullscreen: 'Pantalla completa', // text_interlinear_fullscreen
    cmtMenu: 'Comentario', // menu_commentary
    cmtButton: 'Comentario', // text_interlinear_commentary_button(동작 바는 자리가 좁아 짧은 것)
    cmtNone: 'No hay comentario para este versículo.', // text_commentary_none
    cmtChapter: 'Introducción del capítulo', // text_commentary_chapter_intro
    cmtBook: 'Notas del libro', // text_commentary_book_intro
    cmtPref: 'Comentarios', // text_pref_commentary
    cmtPrefNone: 'Ninguno seleccionado', // text_pref_commentary_none
    cmtPrefDialog: 'Comentarios en la ventana (el de arriba primero)', // text_pref_commentary_dialog
    groupCmt: 'Ajustes de ventanas de comentarios e interlineal', // text_title_pref_commentary
    popupBg: 'Fondo de las ventanas de comentario, interlineal y diccionario', // text_pref_popup_bg
    popupBgSame: 'Igual que la lectura', // text_popup_bg_same
    popupBgSlight: 'Ligeramente distinto', // text_popup_bg_slight
    popupBgStrong: 'Claramente distinto', // text_popup_bg_strong
    dictPos: 'Posición del diccionario interlineal', // text_pref_dict_position
    dictPosTop: 'Parte superior de la pantalla de lectura', // text_dict_pos_top
    dictPosPopup: 'Justo encima de la ventana', // text_dict_pos_popup
    dictPosBottom: 'Parte inferior de la pantalla de lectura', // text_dict_pos_bottom
    popupHeight: 'Altura máxima de la ventana', // text_pref_commentary_height
    popupFixed: 'Altura fija de la ventana', // text_pref_commentary_fixed
    popupFixedHint: 'Activado: se abre siempre con la altura elegida, sea cual sea la longitud. Desactivado: solo lo que ocupe el texto, hasta la altura elegida.', // text_pref_commentary_fixed_summary
    popupCross: 'Pasar al capítulo siguiente o anterior', // text_pref_commentary_cross
    popupCrossHint: 'Cuando ◀ ▶ no tiene más notas en este capítulo, lleva la lectura al capítulo anterior o siguiente que tenga.', // text_pref_commentary_cross_summary
    popupPlace: 'Mantener el versículo justo encima de la ventana', // text_pref_commentary_place
    popupPlaceHint: 'Al cambiar de versículo con ◀ ▶ o un enlace, desplaza el texto para que ese versículo quede justo encima de la ventana.', // text_pref_commentary_place_summary
    cmtNoMoreChapter: 'No hay más comentarios en otros capítulos.', // text_commentary_no_more_chapter
    ilNoMoreChapter: 'No hay más texto original en otros capítulos.', // text_interlinear_no_more_chapter
    cmtGoVerse: 'Ir al versículo', // text_commentary_go_verse
    cmtOriginal: 'Original', // text_commentary_original_tab
    ilDownload: 'Descargar textos y elementos de análisis', // text_interlinear_download
    ilCommons: 'Común (diccionarios)', // text_interlinear_commons
    ilSecInterlinear: 'Interlineal', // text_dl_tab_interlinear(받기 창의 묶음 제목, 앱은 데이터 관리 탭)
    ilSecOther: 'Otros (investigación)', // text_dl_tab_other(외경·번호가 다른 본문 등 연구용 본문)
    dlTabBible: 'Biblias', // text_dl_tab_bible
    dlTabCommentary: 'Comentarios', // text_dl_tab_commentary
    dlEmpty: 'No hay resultados', // text_dl_empty
    dlSearchHint: 'Buscar por nombre o código', // text_dl_search_hint
    dlStates: ['Todos', 'Descargados', 'Actualización disponible', 'No descargados'], // text_dl_state_all·installed·update·new
    dlUpdates: (n) => `${n} actualizaciones`, // text_dl_updates
    dlUpdateAll: 'Actualizar todo', // text_dl_update_all
    dlAllLangs: 'Todos los idiomas', // text_dl_all_languages
    dlLangOther: 'Otros', // text_dl_lang_other
    dlGet: (n, s) => `Descargar ${n} (${s})`, // text_dl_get
    dlGetNone: 'Elige qué descargar', // text_dl_get_none
    dlLongPress: 'Mantén pulsado (o haz clic derecho en) un elemento descargado para seleccionar varios y eliminarlos', // text_dl_long_press_delete
    dlDeleteN: (n, s) => `Eliminar ${n} (${s})`, // text_dl_delete_n
    dlDeleteNone: 'Elige los elementos que eliminar', // text_dl_delete_none
    dlDeleteMany: (n) => `¿Eliminar ${n} elementos de este dispositivo?`, // text_dl_delete_many_confirm
    dlDeletedN: (n) => `${n} eliminados`, // text_dl_deleted_n
    ilGet: (n) => `Descargar (${n})`, // text_interlinear_get
    ilOtOriginal: 'Original del Antiguo Testamento', // text_interlinear_ot_original
    ilNtOriginal: 'Original del Nuevo Testamento', // text_interlinear_nt_original
    ilGetOriginal: (s) => `Descargue los datos del ${s}.`, // text_original_get
    ilInstalled: 'Instalado', // text_interlinear_installed
    ilDeleteConfirm: (name) => `¿Eliminar “${name}” de este dispositivo?`, // text_interlinear_delete_confirm
    ilDeleteWith: (n) => `También se eliminarán ${n} elemento(s) de análisis basados en él.`, // text_interlinear_delete_with
    ilDeleted: 'Eliminado', // text_interlinear_deleted
    ilUpdate: 'Actualización disponible', // text_interlinear_update
    dlUpdate: 'Actualización disponible', // 성경다운로드의 받아 둔 역본 업데이트(원문분해 ilUpdate와 같은 문구)
    ilNeedText: 'Descarga también el texto original', // text_interlinear_need_text
    ilListFailed: (msg) => `No se pudo cargar la lista: ${msg}`, // text_interlinear_list_failed
    ilDone: (n) => `${n} archivo(s) descargado(s)`, // text_interlinear_done
    ilFailed: (msg) => `Error de descarga: ${msg}`, // text_interlinear_failed
    ilLoading: 'Cargando la lista…', // text_interlinear_loading
    ilDownloading: (i, n) => `Descargando ${i}/${n}`, // text_interlinear_downloading
    ilBack: 'Volver al texto bíblico',
    ilNoVerse: 'No hay datos de análisis del texto original para este versículo',
    ilStorage: 'En esta dirección no se pueden guardar archivos, así que no se pueden descargar (solo https).',
    listFailed: 'No se pudo cargar la lista de Biblias',
    downloading: 'Descargando...', // text_downloading
    missingVerse: '(Ninguno)', // text_not_exist_verses
    ot: 'Antiguo Testamento', // 앱 text_ot는 'AT'
    nt: 'Nuevo Testamento', // 앱 text_nt는 'NT'
    textSize: 'Tamaño del texto', // text_pref_textsize_preferences
    smaller: 'Más pequeño',
    larger: 'Más grande',
    prev: 'Capítulo anterior',
    next: 'Capítulo siguiente',
    pickBook: 'Elegir libro',
    pickChapter: 'Elegir capítulo',
    pickVerse: 'Elegir versículo',
    versePos: (now, last) => `Versículo ${now} de ${last}`,
    readCheck: 'Marcar este capítulo como leído',
    checkedAsRead: 'Marcado como leído.', // text_checked_as_read_in_chapter_list
    uncheckedRead: 'Marca de lectura quitada.', // text_release_as_unread_in_chapter_list
    checkedAllTrans: 'Marcar como leído en las versiones seleccionadas', // text_checked_all_trans
    uncheckedAllTrans: 'Quitar la marca de lectura de las versiones seleccionadas', // text_ubchecked_all_trans
    readCheckFailed: 'No se pudo guardar la marca de lectura',
    readStats: 'Estadísticas de lectura', // menu_read_check_table
    statsTotal: 'Todo', // text_total
    statsValue: (read, total, pct) => `${read} / ${total} · ${pct}%`,
    statsReset: 'Reiniciar marcas de lectura', // menu_init_read_check
    statsResetConfirm: (name) => `¿Borrar todas las marcas de lectura de ${name}?`,
    statsResetDone: 'Estadísticas de lectura reiniciadas', // text_initiated_reading_statistics
    backToBooks: 'Libros',
    close: 'Cerrar',
    version: 'Versión',
    pickVersions: 'Biblias y comentarios paralelos', // menu_interlinear_parallel(앱 통합 보기와 같은 이름, 2026-12-19 JC)
    pickOneVersion: 'Biblia principal', // menu_interlinear_text(앱 통합 보기와 같은 이름, 2026-12-19 JC)
    mainBibleIs: (name) => `Biblia principal: ${name}`, // text_main_bible_is(함께 읽을 성경 창 맨 위 고정 줄)
    parallelClearAll: 'Desmarcar todo', // text_parallel_clear_all
    colorTitle: 'Color del texto de la versión', // color_dialog_ver_text_color(함께 읽을 성경 창의 색 점)
    colorDefault: 'Predeterminado', // alert_dialog_basic
    colorSaveAsk: '¿Guardar los cambios de color y estilo del texto?', // text_color_save_changes
    colorDiscard: 'No guardar', // memo_discard_changes
    styleShortName: 'Nombre corto', // text_style_short_name
    styleShortHelp: 'Aparece antes de las líneas de esta Biblia. Déjelo vacío para usar el nombre completo.', // text_style_short_name_help(웹 화면 이름이 없는 '통합 보기에서'는 뺌)
    styleBold: 'Negrita', // text_style_bold
    styleItalic: 'Cursiva', // text_style_italic
    styleSize: (n) => `Tamaño ${n}%`, // text_style_size
    styleBox: (n) => `Altura máxima del cuadro ${n}%`, // text_style_box_height
    fontDefault: 'Predeterminada (fuente del dispositivo)', // text_style_font_default(웹은 기기)
    fontLabel: 'Fuente', // text_style_font
    fontTitle: 'Elegir fuente', // text_font_title
    fontImport: 'Cargar desde archivo (.ttf, .otf)', // text_font_import
    fontImportFailed: 'No es un archivo de fuente o no se puede leer.', // text_font_import_failed
    fontDeleteConfirm: (name) => `¿Eliminar el archivo de la fuente ${name} de este dispositivo? Las Biblias que la usan volverán a la fuente predeterminada.`, // text_font_delete_confirm
    fontKindSerif: 'Con serifa', // text_font_kind_serif
    fontKindSans: 'Sin serifa', // text_font_kind_sans
    fontKindHand: 'Manuscrita', // text_font_kind_hand
    fontGroupLatin: 'Alfabeto latino (inglés, idiomas europeos, etc.)', // text_font_group_latin
    fontGroupCyrillic: 'Alfabeto cirílico (ruso, etc.)', // text_font_group_cyrillic
    fontOther: 'Fuentes de otros idiomas', // text_font_other_languages
    fontShowOther: 'Mostrar fuentes de otros idiomas', // text_font_show_other_languages
    parNames: 'Nombres de las Biblias paralelas', // text_pref_parallel_names(앱 parallel_names_preference)
    parNamesPos: 'Posición del nombre', // text_pref_parallel_names_pos
    parNamesHelp: 'En la pantalla de lectura y en la vista interlineal, muestra a qué versión pertenece cada línea, de la Biblia principal y de las Biblias paralelas. Solo aparece cuando hay una Biblia paralela abierta.', // text_pref_parallel_names_summary('통합 보기' 자리를 본문 화면과 원문분해보기로, 2026-12-21 역본명 보이기를 대신함)
    parNamesLink: (v) => `Nombres de las Biblias: ${v}`, // text_parallel_names_link
    parNamesWhens: { 0: 'No mostrar', 1: 'Solo en el primer versículo del capítulo', 3: 'Una vez por pantalla', 2: 'En todos los versículos' }, // entries_parallel_names(값 0·1·3·2)
    parNamesWheres: { inline: 'Antes del texto', line: 'En su propia línea arriba' }, // entries_parallel_names_pos
    barBottom: 'Barra de libro/capítulo abajo', // text_pref_header_bottom
    viewerSettings: 'Ajustes del lector', // text_title_pref_1
    groupScreen: 'Diseño de pantalla', // pref_group_screen
    settingsMenu: 'Ajustes', // menu_settings
    prefThemeText: 'Tema y texto', // text_title_pref_theme_text
    prefMemo: 'Ajustes de notas', // text_title_pref_memo
    prefList: 'Gestión de listas', // text_title_pref_2
    groupReading: 'Registro de lectura', // pref_group_reading
    back: 'Atrás',
    prefMenu: 'Ajustes del menú', // text_title_pref_5
    menuMain: 'Menú principal', // text_pref_menu_main
    menuAlwaysShown: '(siempre visible)', // text_menu_always_shown
    menuReset: 'Predeterminado', // text_menu_reset
    menuMainHint: 'Elige qué elementos aparecen en el menú ☰ y arrastra = a la derecha para ordenarlos. Los elementos (siempre visible) no se pueden ocultar.', // text_pref_menu_main_summary를 웹에 맞춤(통합 보기·숨길 수 없는 항목 이름 대신)
    menuReverse: 'Invertir el menú principal con la barra abajo', // 앱 text_pref_menu_reverse
    menuReverseHint: 'Con la barra de libro/capítulo abajo, muestra el menú ☰ en orden inverso, con el primer elemento justo encima de la barra.', // 앱 text_pref_menu_reverse_summary
    menuIcons: 'Mostrar como iconos', // 앱 text_pref_menu_icons
    quickMenu: 'Menú rápido', // 웹에만(2026-12-19 JC)
    quickMenuHint: 'Elija qué poner en la barra de libro/capítulo. Con una opción, su botón queda directamente en la barra; con dos o más, el botón ⚡\uFE0E las despliega en una fila. Arrastre = a la derecha en la lista En uso para cambiar el orden. Lo marcado en los grupos de abajo pasa al final de En uso al pulsar Reunir marcados. Sin ninguna, el botón se oculta.',
    quickSettings: 'Ajustes del menú rápido',
    quickDrag: 'Cambiar el orden',
    quickHelp: "Ayuda del menú rápido",
    dataInfo: "Descripción de los datos",
    // 퀵 메뉴 설정 줄마다 ? 설명(2026-12-20 JC, 앱 quick_menu_descriptions와 같은 뜻, 웹 기능에 맞춤)
    quickAbout: {
      search: "Abre la búsqueda en la Biblia.",
      text: "Abre la ventana para elegir la Biblia que lee como texto principal.",
      parallel: "Abre la ventana para elegir Biblias paralelas y comentarios.",
      parallel_on: "Oculta las Biblias paralelas, comentarios y textos interlineales elegidos sin quitarlos, o los vuelve a mostrar. Un ojo indica que están ocultos; un ojo tachado, que se ven.",
      original: "Abre este capítulo en Interlineal.",
      font: "Abre un control deslizante del tamaño del texto. Arrástrelo o toque + / − para cambiarlo.",
      memo: "Activa o desactiva el modo nota. Mientras está activado, toque un versículo para escribir una nota al instante. Un icono tachado indica que está activado.",
      bookmark: "Añade el versículo actual a los marcadores. Si ya tiene marcador, el icono aparece coloreado y un toque quita el marcador.",
      layers: "Abre la ventana para elegir los elementos de análisis del texto interlineal. Solo aparece cuando hay datos interlineales.",
      line_gap: "Cambia el interlineado por orden: estrecho → normal → algo ancho → ancho → muy ancho.",
      verse_gap: "Cambia el espacio entre versículos por orden, de ninguno a muy ancho.",
      memo_mark: "Con las notas ocultas, muestra un lápiz junto al número de los versículos que tienen nota. Un icono tachado indica que está activado.",
      night: "Cambia a colores de noche (fondo oscuro, texto más suave, colores de notas y resaltado más tenues) y los botones los siguen; al desactivarlo vuelven sus colores. Mientras está activado, el botón de la barra muestra una luna. Un icono tachado significa que está activado.",
      theme_next: "Cambia al siguiente tema, por orden. El icono muestra los colores de fondo y de texto del siguiente tema.",
      bookmarks: "Abre la lista de marcadores.",
      highlights: "Abre la lista de sus resaltados.",
      memos: "Abre la lista de sus notas.",
      read_table: "Abre las estadísticas de lectura de la Biblia.",
      download: "Abre la ventana de descarga en la última pestaña usada, donde puedes descargar, actualizar y eliminar Biblias, comentarios, textos originales y de estudio.",
      fullscreen: "Pone el navegador en pantalla completa y oculta la barra de direcciones y las barras del sistema. Toque de nuevo o vuelva atrás para salir. Un icono tachado indica que está activado.",
      keep_on: "Evita que la pantalla se apague mientras lee. Un icono tachado indica que está activado.",
      nav: "Cambia por orden qué botones de desplazamiento (pantalla, capítulo, historial) se muestran.",
      swipe: "Deslice el texto hacia un lado para ir al capítulo anterior o siguiente. Un icono tachado indica que está activado.",
      swipe_anim: "Activa o desactiva la animación al deslizar para cambiar de capítulo. Un icono tachado indica que está activado.",
      audio_read: "Cuando la Biblia en audio o la lectura en voz termina un capítulo, se marca como leído. Un icono tachado indica que está activado.",
      divider: "Traza una línea fina entre los versículos. Un icono tachado indica que está activado.",
      words_ltr: "Activa o desactiva colocar desde la izquierda las palabras originales de derecha a izquierda, como el hebreo. Un icono tachado indica que está activado. Viene activado si el idioma del dispositivo (navegador) se lee de izquierda a derecha.",
      scroll_handle: "Activa o desactiva el círculo (asa de desplazamiento) que desplaza toda la pantalla cuando hay cuadros de comentario o interlineales. Un icono tachado indica que está activado.",
      ruby: 'Cambia el tamaño de la pronunciación (pinyin, furigana): desactivado, 50%, 60%, 70%, 80% y de nuevo desactivado. Aparece si descargó 和合本简体拼音 o 口語訳(ふりがな).',
      app_font: 'Cambia la fuente de la app: Desactivado → Textos de la app (menús, listas y ventanas con la fuente de la Biblia principal) → Todas las versiones también (Biblias paralelas, textos interlineales y comentarios también). Igual que Tema y texto › Fuente de la app.',
      bar_bottom: "Mueve la barra de libro/capítulo abajo o arriba de la pantalla. La flecha muestra adónde irá.",
      verse_after_book: "Decide si la ventana de versículos se abre justo después de elegir libro y capítulo con el botón del libro. Un icono tachado indica que está activado.",
      one_column: "Con varias versiones, cambia entre una columna (una debajo de otra) y varias columnas (lado a lado). Un icono de dos columnas indica que ahora hay una columna; tóquelo para varias.",
      par_names: "Pasa a la siguiente opción de cuándo se muestran los nombres de las Biblias paralelas (nunca, primer versículo del capítulo, una vez por pantalla, cada versículo) y le dice cuál.",
      par_names_pos: "Cambia los nombres de las Biblias paralelas entre antes del texto y una línea encima del versículo, y le dice cuál.",
      settings: "Abre los Ajustes.",
      quick: "Abre estos ajustes del menú rápido, para cambiarlo desde la barra.",
    },
    quickMemo: 'Modo de notas sí/no', // 웹에만(퀵 메뉴)
    quickOnOff: (n, on) => `${n}: ${on ? 'activado' : 'desactivado'}`, // 앱 text_quick_on/off(퀵 메뉴 설정 단추 안내)
    nightMode: "Modo nocturno", // 앱 퀵 메뉴 이름(quick_menu_entries)
    themeNext: "Siguiente tema",
    keepOn: "Mantener la pantalla encendida",
    quickKeepOpen: 'Mantener abierto el menú rápido tras pulsar un botón', // text_quick_keep_open
    quickInUse: 'En uso', // text_quick_in_use
    quickGroups: ['Biblias y originales', 'Texto y colores', 'Notas', 'Ayudas de lectura', 'Pantalla y controles', 'Listas y pantallas'], // text_quick_group_*
    quickRemoveUnchecked: 'Quitar desmarcados', // text_quick_remove_unchecked
    quickGather: 'Reunir marcados', // text_quick_checked_first
    quickFullscreen: "Lectura en pantalla completa",
    bookmarkRemoved: (ref) => `Marcador quitado: ${ref}`, // text_bookmark_removed
    keepOnFailed: "Este navegador no puede mantener la pantalla encendida.", // 웹에만(Screen Wake Lock이 안 될 때)
    parallelToggle: 'Mostrar/ocultar Biblias paralelas', // 앱 menu_parallel_toggle(퀵 메뉴)
    quickNone: 'Ninguna (botón oculto)', // 아무것도 고르지 않았을 때 메뉴 설정 줄 아래
    menuDragItem: (name) => `Mover ${name} (arrastra o usa las teclas ↑ ↓)`,
    oneColumnHint: 'Si está desactivado, las versiones se muestran lado a lado en dos o más columnas según el ancho de la pantalla.',
    versionBookNames: 'Nombres de la propia Biblia',
    versionBookNamesHint: 'Usa los nombres de los libros guardados en el archivo de la Biblia, si los tiene. Con varias versiones, manda la primera.',
    fontColor: 'Color del texto', // text_pref_fontcolor
    bgColor: 'Color de fondo', // text_pref_bgcolor
    theme: 'Tema', // text_pref_theme
    themeCustom: 'Personalizado', // text_theme_custom
    themeExtra: 'Cambiar también los colores de las notas y los resaltados', // text_theme_apply_extra
    readerThemes: { black: 'Negro', darkgray: 'Gris oscuro', navy: 'Azul medianoche', white: 'Blanco', sepia: 'Sepia', lightgray: 'Gris claro', green: 'Verde para la vista' }, // text_theme_<key>(앱 ReaderTheme)
    memoColor: 'Color de las notas', // text_pref_memocolor
    colorSample: 'En el principio creó Dios los cielos y la tierra.',
    colorReset: 'Colores predeterminados',
    groupHighlight: 'Ajustes de resaltados', // text_title_pref_highlight
    hlStyle: 'Tipo de resaltado', // text_pref_underline_preferences
    hlStyleHint: 'Elige cómo se ven los versículos resaltados. Puedes elegir más de uno.', // text_pref_underline_preferences_summary
    hlStyles: ['Fondo de resaltador', 'Subrayado', 'Color del texto', 'Negrita'], // entries_highlight_style(highlightStyle.STYLES 차례)
    hlColor: 'Color del resaltador', // text_pref_highlightcolor
    hlTextColor: 'Color del subrayado/texto', // text_pref_underlinecolor
    hlNeedOne: 'Elige al menos un tipo de resaltado.', // text_highlight_style_need_one
    groupNav: 'Navegación y toque', // pref_group_navigation
    navBar: 'Mostrar botones de navegación', // text_pref_navigation_bar_preference
    navBarHint: 'Muestra botones para moverte sobre el texto.',
    navPos: 'Posición de los botones de navegación',
    navPositions: {
      'right-middle': 'Derecha, centro',
      'right-bottom': 'Derecha, abajo',
      'left-middle': 'Izquierda, centro',
      'left-bottom': 'Izquierda, abajo',
    },
    lineSpacing: 'Interlineado', // text_pref_linespacing_preferences(앱 entries_line_spacing)
    lineSpacings: ['Estrecho', 'Normal', 'Algo amplio', 'Amplio', 'Doble espacio'],
    verseSpacing: 'Espacio entre versículos', // text_pref_versespacing_preferences
    verseSpacings: ['Ninguno (igual al interlineado)', 'Estrecho', 'Normal', 'Algo amplio', 'Amplio', 'Muy amplio'],
    verseDivider: 'Usar separador de versículos', // text_pref_versedivider
    verseDividerHint: 'Muestra una línea entre los versículos.',
    wordsLtr: 'Palabras originales de izquierda a derecha',
    wordsLtrHint: 'Coloca también las palabras del original que se escriben de derecha a izquierda, como el hebreo, con la primera a la izquierda (las letras de cada palabra no cambian). El valor inicial sigue el idioma del dispositivo (navegador). Con Automático, la posición del número y la alineación siguen este ajuste.',
    rubySize: 'Mostrar pronunciación', // 앱 text_pref_ruby(설정 '발음 표시' 크기)
    rubySizeHint: 'Si descargó 和合本简体拼音 o 口語訳(ふりがな), el texto muestra pinyin sobre la Versión Unión china (simplificada) y furigana sobre la Biblia japonesa coloquial. Elija el tamaño respecto al texto, o Desactivado.', // 앱 text_pref_ruby_summary
    rubyOff: 'Desactivado', // 앱 text_ruby_off
    appFont: 'Fuente de la app', // 앱 text_pref_app_font(2027-01-01 JC)
    appFontHint: 'Usa la fuente definida para la Biblia principal (en la ventana de su punto de color) en menús, listas y ventanas. Con «Todas las versiones también», las Biblias paralelas, los textos interlineales y los comentarios también la usan. Si la Biblia principal no tiene fuente, se mantiene la predeterminada.',
    appFontOptions: ['Desactivado', 'Textos de la app', 'Todas las versiones también'], // off · ui · all
    appFontNone: (n) => `La Biblia principal (${n}) no tiene fuente. Toque su punto de color para elegir una.`,
    scrollHandle: "Asa de desplazamiento", // text_scroll_handle
    scrollHandleHint: "Cuando hay cuadros de comentario o interlineales en la pantalla, aparece un pequeño círculo. Arrástrelo para desplazar toda la pantalla en lugar del cuadro. Manténgalo pulsado para moverlo, o suéltelo en la papelera de abajo para desactivarlo.", // text_scroll_handle_summary
    scrollHandleRemoved: "Asa de desplazamiento desactivada. Puede volver a activarla en el menú rápido o en Ajustes.", // text_scroll_handle_removed
    numSide: 'Posición del número de versículo',
    numSides: { auto: 'Automática (a la derecha en Biblias de derecha a izquierda)', left: 'Izquierda', right: 'Derecha' },
    verseAlign: 'Alineación de los versículos',
    verseAligns: {
      auto: 'Automática (a la derecha en Biblias de derecha a izquierda)', left: 'Izquierda', right: 'Derecha',
      center: 'Centrada',
    },
    navBarOptions: { // entries_navigation_bar
      1: 'Ocultar barra de navegación',
      2: 'Solo por versículo',
      3: 'Solo por capítulo',
      5: 'Solo por historial',
      4: 'Versículo y capítulo',
      6: 'Versículo e historial',
      7: 'Capítulo e historial',
      8: 'Versículo, capítulo e historial',
    },
    navUnit: 'Moverse con los botones arriba/abajo', // text_pref_volumekey_preference를 웹에 맞게
    navUnits: { verse: 'Mover un versículo', page: 'Mover una pantalla', chapter: 'Mover un capítulo' }, // entries_volumekey
    swipeChapter: 'Deslizar para cambiar de capítulo', // text_pref_swipe_chapter
    swipeChapterHint: 'Desliza el texto a la izquierda o a la derecha para ir al capítulo siguiente o anterior. Desactívalo si el capítulo cambia cuando solo querías desplazarte.',
    swipeAnim: 'Animación al cambiar de capítulo', // text_pref_swipe_anim(앱 8.0.9). 웹은 옆 장을 미리 그리지 않아 '손을 떼면 들어옵니다'
    swipeAnimHint: 'Al deslizar para cambiar de capítulo, el capítulo sigue tu dedo y el siguiente entra al soltar. Un gesto rápido cambia de capítulo aunque deslices poco. Desactívalo si se traba en un dispositivo lento.',
    verseAfterBook: 'Elegir versículo tras el libro', // text_pref_verse_after_book
    verseAfterBookHint: 'Tras elegir libro y capítulo con el botón del libro, abre también el selector de versículo', // text_pref_verse_after_book_summary
    newsUpdateTitle: 'Actualizaciones de datos', // text_news_update_title
    noticeTitle: 'Avisos', // help_notice(새 판 안내 창 제목)
    fullNotice: 'Ver todos los avisos', // text_news_full_notice(공지 창 → 도움말 공지 탭)
    newsBibleUpdates: (n) => `Actualizaciones de Biblias y comentarios: ${n}`, // text_news_bible_updates
    newsLayerUpdates: (n) => `Actualizaciones de datos interlineales: ${n}`, // text_news_layer_updates
    updateNotice: 'Aviso de actualización de datos', // text_pref_update_notice
    updateNoticeHint: 'Comprueba una vez por semana al abrir la app y avisa en la pantalla de lectura si hay datos bíblicos o interlineales que actualizar', // text_pref_update_notice_summary
    ttsPlay: 'Leer el capítulo (voz)', // text_launch_tts_player
    ttsPlayVerse: 'Leer desde el versículo elegido (voz)', // text_launch_tts_player_for_a_verse를 고침
    ttsSpeed: (rate) => `Velocidad de lectura ${rate}`,
    ttsPause: 'Pausa',
    ttsResume: 'Reanudar',
    ttsStop: 'Detener',
    ttsNoVoice: 'No hay voz para este idioma. Instala los datos de voz.', // text_tts_no_voice
    ttsFailed: 'No se pudo crear la voz de este capítulo.', // text_tts_failed
    groupTts: 'Ajustes de voz (TTS)', // text_title_pref_tts
    ttsButton: 'Mostrar botón de audio', // text_pref_audio_button
    ttsButtonHint: 'Muestra el botón de audio (▶) en el lector. Desactívalo si no usas audio.', // text_pref_audio_button_summary
    ttsReadCheck: 'Marcar lectura con audio', // text_pref_autoaudioreadcheck_preference
    ttsReadCheckHint: 'Marca el capítulo como leído cuando el audio de la Biblia termina el capítulo', // text_pref_autoaudioreadcheck_preference_summary
    ttsVoice: 'Voz', // text_pref_tts_voice
    ttsVoiceSummary: (lang, voice) => `Idioma de la Biblia actual: ${lang} / ${voice}`, // text_pref_tts_voice_summary
    ttsVoiceDefault: 'Predeterminada del teléfono', // text_tts_voice_default
    ttsVoiceNetwork: 'requiere internet', // text_tts_voice_network
    ttsVoiceItem: (n) => `Voz ${n}`, // text_tts_voice_item
    ttsInstall: 'Instalar/gestionar datos de voz', // text_pref_tts_install
    ttsInstallHint: 'Mira cómo añadir voces a tu dispositivo.',
    ttsNoLanguage: 'No hay voz de lectura para este idioma en tu teléfono. ¿Instalar datos de voz?', // text_tts_no_language
    ttsOpenSettings: 'Instalar voz', // text_tts_open_settings
    navUp: 'Arriba',
    navDown: 'Abajo',
    navBack: 'Atrás en el historial',
    navForward: 'Adelante en el historial',
    downAgain: 'Pulsa la tecla de bajar para ir al siguiente capítulo.', // text_vol_down_next_chapter
    pickOneHint: 'Elige una de las versiones descargadas o añadidas para leer.',
    mainBibleOnly: 'Solo esta Biblia', // text_main_bible_only
    readTogether: 'Con paralelas', // text_parallel_read_together
    pickVersionsHint: 'Versiones descargadas y añadidas. Elige varias para leerlas lado a lado, en el orden en que las elijas.',
    oneColumn: 'Comparar en una columna', // text_pref_multilayout_preference
    ok: 'Aceptar', // alert_dialog_ok
    cancel: 'Cancelar', // alert_dialog_cancel
    delete: 'Eliminar', // menu_delete
    downloaded: 'Descargada',
    deleteConfirm: (name) => `¿Eliminar la versión descargada «${name}»? Para volver a leerla, tendrás que descargarla de nuevo.`,
    menu: 'Menú',
    help: 'Ayuda', // menu_help
    helpFailed: 'No se pudo cargar la ayuda',
    download: 'Descargar', // menu_download
    downloadHint: 'Elige las versiones y pulsa Descargar. Las versiones descargadas se pueden leer sin internet y elegir en Comparar versiones.',
    downloadAll: (i, n) => `Descargando... (${i}/${n})`,
    downloadDone: '¡Descarga completada!', // txt_install_result_success
    downloadFailed: (names) => `No se pudo descargar: ${names}. Comprueba tu conexión a internet y vuelve a intentarlo.`, // txt_check_internet 앞부분
    noCache: 'Esta dirección no puede guardar archivos de la Biblia, así que se descargan cada vez que lees.',
    moreVersions: 'Obtener otras versiones (Descargar) ›',
    noVersions: 'Aún no has descargado ninguna Biblia. Descarga una versión para leer.',
    importTitle: 'Añadir y gestionar archivos de la Biblia',
    noLocal: 'No has añadido ninguna versión.',
    listOld: 'No se pudo cargar la lista más reciente. Se muestra la lista anterior',
    updateReady: 'Hay una nueva versión',
    updateApply: 'Recargar',
    dbBlocked: 'Cierra Lifove Bible en otras pestañas o ventanas de la aplicación para usar las notas y los resaltados.',
    noChapter: 'Este capítulo no está en esta versión',
    loadFailed: 'No se pudo cargar el texto',
    ref: (book, chapter) => `${book} ${chapter}`,
    importFiles: 'Añadir archivos',
    importFolder: 'Añadir carpeta',
    importHint: 'Añade los archivos de la Biblia que tengas (.lfa, .bdf) o arrástralos a la página. También puedes añadir la carpeta Download/LifoveBible/bible exportada desde la aplicación. También puedes añadir un archivo de versión (.lifove) enviado desde la app Lifove Bible de otro dispositivo.',
    importing: 'Añadiendo...',
    imported: (names) => `Añadido: ${names}`,
    importFailed: (items) => `No se pudo añadir: ${items}`,
    importNone: 'No se encontraron archivos de la Biblia (.lfa, .bdf, .lifove)',
    reasons: {
      notZip: 'no se puede abrir el archivo',
      noChapters: 'no hay archivos de capítulos',
      badText: 'formato de texto desconocido',
      storeFailed: 'no se pudo guardar',
      notLifove: 'no es un archivo de versión de Lifove Bible (.lifove)',
      newerLifove: 'creado con una versión más reciente; vuelve a cargar la página',
      badLifove: 'el archivo está dañado o tiene un contenido inesperado',
    },
    localGroup: 'Añadidas por ti',
    localBadge: 'Añadida',
    deleteLocalConfirm: (names) => `¿Eliminar «${[].concat(names).join('», «')}», que añadiste tú? Para volver a leerla, tendrás que añadir el archivo de nuevo.`,
    localRename: (name) => `Cambiar el nombre de ${name}`,
    localRenamePrompt: (name, code) => `Escribe un nombre para esta versión de la Biblia (${code}). Si lo dejas vacío, se mostrará el nombre original (${name}).`,
    localMissing: 'El archivo que añadiste ya no está. Vuelve a añadirlo',
    dropHere: 'Suelta aquí para añadir archivos de la Biblia (.lfa, .bdf, .lifove)',
    lifoveConfirm: (list) => `¿Añadir estas Biblias?\n\n${list}`, // ver_import_confirm_list
    lifoveReplace: '(reemplaza la de este dispositivo)', // ver_import_replace_mark
    search: 'Buscar', // label_search
    keywordA: 'Palabra A', // txt_hint_search
    keywordB: 'Palabra B', // txt_hint_search2
    searchRange: 'Rango de búsqueda',
    searchVersion: 'Versión en la que buscar',
    themes: 'Grupos',
    rangeAll: 'Todo', // text_total
    themeNames: { // text_moses ~ text_rev
      moses: 'Pentateuco',
      hist: 'Históricos',
      poet: 'Poéticos',
      majProphet: 'Profetas mayores',
      mnrProphet: 'Profetas menores',
      gospel: 'Evangelios',
      ntHist: 'Histórico del NT (Hechos)',
      paulLetter: 'Cartas de Pablo',
      genLetter: '-Cartas generales de Pablo',
      prisonLetter: '-Cartas de la prisión',
      pastorLetter: '-Cartas pastorales',
      comLetter: 'Cartas generales',
      rev: 'Profecía (Apocalipsis)',
    },
    keywordRequired: 'Escribe una palabra en Palabra A.', // text_search_keyword_required
    keywordTooShort: 'Escribe al menos dos letras en Palabra A.', // text_search_keyword_too_short
    searching: (book) => `Buscando... ${book}`, // text_searching
    noResult: '¡Sin resultados!', // text_no_search_result
    found: (n) => `Total: ${n} versículos encontrados.`, // text_total_count + text_found_verses
    searchKinds: ['Biblia', 'Notas', 'Comentario'], // text_search_bible_check·memo_check·commentary_check (성경·메모·주석 찾기 체크)
    searchRowMemo: 'Nota', // text_search_row_memo
    searchRowCmt: 'Comentario', // text_search_row_commentary
    foundItems: (n) => `Resultados encontrados: ${n}`, // text_search_found_items
    searchCanceled: (n) => `Búsqueda cancelada. ${n} versículos encontrados.`, // text_search_canceled
    searchFailed: 'No se pudo buscar',
    stop: 'Detener',
    more: (n) => `Ver más (quedan ${n})`,
    verseRef: (book, chapter, verse) => `${book} ${chapter}:${verse}`,
    selCount: (n) => (n === 1 ? '1 versículo' : `${n} versículos`),
    copy: 'Copiar',
    share: 'Compartir',
    copyVerses: 'Copiar versículo(s) seleccionado(s)', // menu_copy_verse
    shareVerses: 'Enviar versículo(s) seleccionado(s)', // menu_verse_send
    clearSelection: 'Deseleccionar versículo(s)', // menu_check_clear
    copied: 'Versículo(s) seleccionado(s) copiado(s)', // text_copied_selected_verses
    copyFailed: 'No se pudo copiar',
    shareFailed: 'No se pudo compartir',
    highlight: 'Resaltar',
    highlightOff: 'Quitar',
    highlightVerses: 'Resaltar versículo(s) seleccionado(s)', // menu_verse_underline
    removeHighlight: 'Quitar el resaltado', // menu_verse_underline_remove
    highlightFailed: 'No se pudo guardar el resaltado',
    myHighlights: 'Mis resaltados', // menu_underline_list
    orderRecent: 'Añadidos recientemente', // menu_timely_order
    orderEdited: 'Editados recientemente', // menu_edited_order
    orderBook: 'Orden de los libros', // menu_book_order
    hlEmpty: 'Aún no hay versículos resaltados.\nToca versículos en la pantalla de lectura para seleccionarlos y pulsa [Resaltar].', // text_underline_empty를 웹에 맞게
    hlSend: 'Enviar resaltados', // menu_underline_send
    hlCopiedAll: 'Lista de resaltados copiada',
    deleteAll: 'Eliminar todo', // menu_delete_all
    hlDeleteAllConfirm: '¿Seguro que quieres eliminar todos tus resaltados?', // text_ask_to_delete_all_my_underlines(위젯 문구는 뺌)
    hlDeletedAll: '¡Se eliminaron todos los resaltados!', // text_deleted_all_my_underline
    hlDelete: (ref) => `Quitar el resaltado de ${ref}`,
    hlDeleteConfirm: (ref) => `¿Quitar el resaltado de ${ref}?`,
    hlLoadFailed: 'No se pudieron leer los resaltados',
    noSuchVersion: (name) => `${name} no está disponible. Descárgala o añádela de nuevo.`,
    addBookmark: 'Añadir marcador', // menu_add_bookmark
    copyChapter: 'Copiar el capítulo', // menu_copy_chapter
    sendChapter: 'Enviar el capítulo', // menu_chapter_send
    copiedChapter: 'Capítulo copiado', // text_copied_this_chapter
    reportVerseError: 'Informar error en el texto', // menu_report_verse_error
    verseErrorSubject: '[Error en el texto] Lifove Bible', // text_verse_error_subject
    verseErrorGuide: 'Describa abajo qué parte del versículo está mal y cómo debería ser. Si es posible, indique también la fuente (por ejemplo, una Biblia impresa y la página).', // text_verse_error_guide
    reportMailHint: 'Si no se abre ninguna aplicación de correo, envía tu informe a bible@lifove.net.', // text_no_mail_app를 고침(웹은 메일 앱이 열렸는지 알 수 없다)
    bookmarks: 'Marcadores', // menu_bookmark
    bookmarkAdded: (ref) => `¡Marcador guardado! (${ref})`, // text_bookmark_added에 위치를 붙임
    bookmarkFailed: 'No se pudo guardar el marcador',
    bmEmpty: 'No hay marcadores\nMientras lees, pulsa ☰ → [Añadir marcador] para guardar el versículo de arriba de la pantalla.', // text_no_bookmark를 웹에 맞게
    bmDelete: (ref) => `Eliminar el marcador ${ref}`,
    bmDeleteConfirm: (ref) => `¿Eliminar el marcador ${ref}?`,
    bmLoadFailed: 'No se pudieron leer los marcadores',
    memo: 'Nota',
    memoVerse: 'Escribir/ver nota', // menu_memo
    memoOpen: (ref) => `Ver la nota de ${ref}`,
    rmMenu: 'Nota de varios versículos', // menu_range_memo
    rmToRange: 'Varios versículos', // range_memo_to_range
    rmChooserTitle: (ref) => `Notas de ${ref}`, // range_memo_chooser_title
    rmThisVerse: 'Nota de este versículo', // range_memo_this_verse
    rmAddVerse: '+ Escribir nota de este versículo', // range_memo_add_verse
    rmAddRange: '+ Escribir nota de varios versículos', // range_memo_add_range
    rmRange: 'Rango', // range_memo_range
    rmTitleHint: 'Título (vacío: fecha y rango)', // range_memo_title_hint
    rmTitleAuto: (t) => `Título: ${t}`, // range_memo_title_auto
    rmNoTime: 'Sin hora', // range_memo_no_time
    rmMemoHint: 'Nota', // range_memo_memo_hint
    memoStyleBold: 'Negrita', // memo_style_bold
    memoStyleItalic: 'Cursiva', // memo_style_italic
    rmLink: 'Mostrar también las notas de los versículos del rango', // range_memo_link
    rmLinkedDivider: '── Notas de versículos ──', // range_memo_linked_divider
    rmLinkBook: (name) => `Cuaderno que mostrar: ${name} ▾`, // range_memo_link_book
    rmListName: 'Notas de varios versículos', // range_memo_list_name
    rmDeleteAllConfirm: '¿Borrar todas las notas de varios versículos?', // range_memo_delete_all_confirm
    rmGapConfirm: (range) => `Los versículos elegidos no están seguidos. ¿Escribir una nota para todo el rango ${range}?`, // range_memo_gap_confirm
    rmGapOk: 'Usar el rango', // range_memo_gap_ok
    rmGather: 'Juntar notas', // menu_gather_memo
    rmGatherTitle: (n) => `Juntar ${n} notas de versículos`, // range_memo_gather_title
    rmGatherHint: 'Elige cómo juntarlas', // range_memo_gather_hint
    rmGatherCopy: 'Copiar en una nota nueva\nLa editas aparte de las notas originales', // range_memo_gather_copy
    rmGatherLink: 'Vincular en una nota nueva\nLos cambios en las notas originales se ven aquí', // range_memo_gather_link
    rmGatherAppend: (title) => `Copiar y añadir a “${title}”`, // range_memo_gather_append
    rmVerseLabel: (v) => `[v. ${v}]`, // range_memo_verse_label
    rmVerseLabelCh: (c, v) => `[${c}:${v}]`, // range_memo_verse_label_chapter
    rmDeleteOriginals: '¿Borrar las notas originales de los versículos?', // range_memo_delete_originals
    rmKeepOriginals: 'Conservarlas', // range_memo_keep_originals
    rmBadRange: 'Revisa el rango.', // range_memo_bad_range
    rmDeleteConfirm: '¿Borrar esta nota de varios versículos?', // range_memo_delete_confirm
    rmPickFirst: 'Elige primero dos o más versículos para la nota de varios versículos.', // range_memo_pick_first
    rmGatherPickFirst: 'Elige primero dos o más versículos que tengan notas.', // range_memo_gather_pick_first
    rmDate: (y, m, d, w) => `${String(d).padStart(2, '0')}/${String(m).padStart(2, '0')}/${y} (${w})`, // range_memo_date_format
    rmDateShort: (m, d, w) => `${d}/${m} (${w})`, // 창 제목 줄, 올해 날짜(앱 RangeMemo.yearlessFormat)
    rmWeekdays: ['Dom', 'Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb'], // range_memo_weekdays
    rmPeriods: ['Madrugada', 'Mañana', 'Tarde', 'Noche'], // range_memo_periods
    save: 'Guardar', // alert_dialog_save
    del: 'Eliminar', // alert_dialog_del
    memoSaveChanges: '¿Guardar los cambios de esta nota?', // memo_save_changes
    memoDiscard: 'No guardar', // memo_discard_changes
    memoDeleteConfirm: '¿Eliminar esta nota?', // memo_delete_confirm
    memoShow: 'Mostrar notas', // menu_memo_show
    memoHide: 'Ocultar notas', // menu_memo_hide
    memoModeOn: 'Activar modo de notas',
    memoModeOff: 'Desactivar modo de notas',
    memoModeOnToast: 'Modo de notas activado. Toca un versículo para escribir su nota.',
    memoModeOffToast: 'Modo de notas desactivado.',
    memoFailed: 'No se pudo guardar la nota',
    memoLoadFailed: 'No se pudo leer la nota',
    myMemos: 'Mis notas', // menu_memo_list
    myMemoList: 'Mis notas', // text_my_memo_list
    mlEmpty: 'Aún no hay notas.\nToca un versículo en la pantalla de lectura para seleccionarlo y pulsa [Nota] para añadir una nota.', // text_memo_empty를 웹에 맞게
    mlSearchHint: 'Buscar notas', // text_memo_search_hint
    mlSearchNone: 'Ninguna nota coincide con la búsqueda.', // text_memo_search_none
    mlSearchClear: 'Borrar búsqueda', // text_memo_search_clear
    mlSend: 'Enviar notas', // menu_memo_backup
    mlCopiedAll: 'Lista de notas copiada',
    mlDeleteAllConfirm: '¿Seguro que quieres eliminar todas tus notas?', // text_ask_to_delete_all_my_memos
    mlDeletedAll: '¡Se eliminaron todas las notas!', // text_deleted_all_my_memo
    mlDelete: (ref) => `Eliminar la nota de ${ref}`,
    mlEdit: (ref) => `Editar la nota de ${ref}`,
    mlDeleteConfirm: (ref) => `¿Eliminar la nota de ${ref}?`,
    memoBooks: 'Cuadernos de notas', // text_memo_books
    memoBooksHint: 'Añade cuadernos de notas o cambia su nombre, su orden y la forma de escribir', // text_memo_books_summary
    memoMarkHidden: 'Lápiz en las notas ocultas', // text_pref_memo_mark_hidden
    memoMarkHiddenHint: 'Con las notas ocultas, muestra un lápiz (✎) en los versículos que tienen nota.', // text_pref_memo_mark_hidden_summary
    memoOptions: ['Ir al siguiente versículo al guardar', 'Saltar versículos que ya tienen nota', 'Al final del capítulo, pasar al siguiente', 'Guardar con la tecla Intro'], // text_memo_book_continuous, _skip_filled, _next_chapter, _enter_saves
    memoOptionOn: (name) => `${name}: activado`, // text_memo_option_on
    memoOptionOff: (name) => `${name}: desactivado`, // text_memo_option_off
    memoNoNextVerse: 'No quedan versículos por escribir en este capítulo', // text_memo_no_next_verse
    memoBookDefault: 'Cuaderno predeterminado', // text_memo_book_default
    memoBookAdd: '+ Añadir cuaderno', // text_memo_book_add
    memoBookNew: 'Nuevo cuaderno de notas', // text_memo_book_new
    memoBookName: 'Nombre', // text_memo_book_name
    memoBookManage: 'Administrar cuadernos', // text_memo_book_manage
    memoBookCount: (n) => `Notas: ${n}`, // text_memo_book_count
    memoBookMoveUp: (name) => `Subir ${name}`, // text_memo_book_move_up
    memoBookMoveDown: (name) => `Bajar ${name}`, // text_memo_book_move_down
    memoBookDelete: (name) => `Eliminar ${name}`,
    memoBookDeleteConfirm: (name, n) => `¿Eliminar el cuaderno “${name}”? También se eliminarán sus ${n} notas.`, // text_memo_book_delete_confirm
    memoBookDeleteConfirmEmpty: (name) => `¿Eliminar el cuaderno “${name}”?`, // text_memo_book_delete_confirm_empty
    memoBookPick: 'Cambiar de cuaderno',
    memoBookFailed: 'No se pudo guardar el cuaderno',
    backupMenu: 'Gestión de datos', // text_title_pref_3(앱 설정의 데이터 관리 묶음). 동기화·백업·복구를 한 창에(2026-11-28)
    backupSaveTitle: 'Copia de seguridad', // menu_db_backup
    backupSaveHint: 'Copia Mis resaltados, Mis notas y Estadísticas de lectura. También incluye los marcadores y los cuadernos de notas. Es el mismo archivo de copia (.db) que el de la aplicación de Android, así que puedes abrirlo en la aplicación en Ajustes > Restaurar datos.', // text_pref_db_backup_summary에 웹 설명을 붙임
    backupRun: 'Hacer copia', // menu_db_backup_run
    backupInProgress: 'Haciendo copia de seguridad...', // text_backup_in_progress
    backupSaved: (name) => `Copia de seguridad completada.\nGuardado en: ${name} (la carpeta de descargas del navegador)`, // text_backup_successfully + text_backup_location
    backupFailed: '¡Error en la copia de seguridad!', // text_backup_failed
    backupLast: (when) => `Última copia: ${when}`,
    backupNever: 'Todavía no has hecho ninguna copia de seguridad.',
    backupMoveHint: 'También puedes usar el archivo de copia en otros dispositivos. Pásalo por correo, mensajería, una unidad en la nube o similar y elígelo en la aplicación Lifove Bible de un teléfono o tableta Android (Ajustes > Restaurar datos), o en la versión web de otro dispositivo o navegador (Gestión de datos > Restaurar datos > [Restaurar]), para seguir usando tus resaltados, notas y demás.', // 다른 기기의 앱·웹에서 복구해 이어 쓰기
    // 기록 보관 안내·책임 안내(backupNotice1~3)는 사용자와 정한 문구. 뜻을 바꾸지 않고 정중하게(여기만 usted) 옮겼다
    backupNoticeTitle: 'Lea esto, por favor: cómo conservar sus registros',
    backupNotice1: 'Sus resaltados, notas, marcadores y registros de lectura se guardan solo en este navegador de este dispositivo; no se conservan en nuestro servidor. Pueden perderse si borra los datos del sitio del navegador, si el dispositivo se queda sin espacio o si cambia de dispositivo o de navegador, y los registros perdidos no se pueden recuperar. Safari en iPhone y iPad también puede borrarlos si el sitio no se ha añadido a la pantalla de inicio y no se abre durante más de 7 días.',
    backupNotice2: 'Para no perder sus registros, haga copias de seguridad con regularidad y guarde los archivos en un lugar seguro, como una computadora o una unidad en la nube. Si pasan 7 días desde la última copia, aparecerá un aviso en la parte superior de la pantalla.',
    backupNoticeSync: 'Si activa la sincronización con Google Drive (arriba en Ajustes → Gestión de datos), sus registros también se guardan en su propio Google Drive y puede seguir usándolos en sus otros dispositivos. Mientras la sincronización esté activada y se haya realizado en los últimos 7 días, no aparecerá el aviso de copia de seguridad. Aun así, es más seguro conservar también los archivos de copia de seguridad.',
    backupNotice3: 'Hacer las copias y guardar los archivos queda a su cargo. No podemos recuperar los registros que se pierdan sin una copia, y le pedimos amablemente que comprenda que esta responsabilidad es suya.',
    reminderNever: 'Algunos de tus registros todavía no tienen copia. Haz una copia para no perderlos.',
    reminderDays: (n) => `Han pasado ${n} días desde tu última copia. Haz una copia para no perder tus registros.`,
    reminderBackup: 'Hacer copia',
    reminderLater: 'Más tarde',
    restoreTitle: 'Restaurar datos', // menu_db_restore
    restoreHint: 'Restaura una copia de seguridad. También puedes elegir un archivo de copia de la aplicación de Android (lifovebible_backup_….db o lifovebible_autobackup.db en Download/LifoveBible, o lifovebible de versiones antiguas).', // text_pref_db_restore_summary에 웹 설명을 붙임
    restoreRun: 'Restaurar', // menu_db_restore_run
    restoreMerge: ['Combinar (recomendado)', 'Conserva tus datos actuales y añade lo que solo está en la copia o se cambió después en ella. Eliges tú las notas que sean distintas.'], // restore_mode_merge
    restoreReplace: ['Reemplazar', 'Borra tus datos actuales y usa la copia en su lugar. Tus marcadores se conservan si la copia no tiene ninguno.'], // restore_mode_replace에서 위젯 문장을 뺌
    restoreInProgress: 'Restaurando datos...', // text_restore_in_progress
    restoreDone: 'Restauración de datos completada', // text_restore_successfully
    restoreFailed: '¡Error al restaurar los datos!', // text_restore_failed
    restoreNotBackup: 'No es un archivo de copia de Lifove Bible. Tus datos actuales no se cambiaron.',
    restoreNewer: 'Esta copia la hizo una versión más nueva de Lifove Bible. Inténtalo de nuevo cuando se actualice la versión web. Tus datos actuales no se cambiaron.', // text_restore_newer_backup을 웹에 맞게
    mergeDone: (u, m, r, b) => `Copia combinada.\nTomado de la copia: ${u} resaltado(s), ${m} nota(s), ${r} marca(s) de lectura, ${b} marcador(es).`, // restore_merge_done
    mergeNothing: 'No hay nada nuevo en la copia. Tus datos actuales ya están al día.', // restore_merge_nothing
    mergeConflicts: (n) => `${n} nota(s) son distintas en este dispositivo y en la copia. Elige cada una.`, // restore_merge_conflicts(teléfono → dispositivo)
    conflictTitle: (i, n) => `Elegir nota (${i}/${n})`, // memo_conflict_title
    conflictLocal: 'Este dispositivo', // memo_conflict_local(Este teléfono)
    conflictBackup: 'Copia', // memo_conflict_backup
    conflictOther: 'Otro dispositivo', // sync memo conflict (web first)
    conflictDeleted: '(eliminada)', // memo_conflict_deleted(앱 7.7)
    conflictStoppedSync: 'Las notas que no elegiste conservan por ahora la versión de este dispositivo. Se te preguntará de nuevo en la próxima sincronización.', // memo_conflict_stopped_sync
    syncOtherBooks: (list) => `Llegaron notas nuevas a otros cuadernos de notas: ${list}. Cambia el cuaderno en la lista de notas para verlas.`, // text_sync_other_books
    dmDownloadHint: 'Descargue, actualice o elimine Biblias, comentarios y datos interlineales.', // text_pref_data_manage_summary
    importRowHint: 'Añade archivos de Biblia que tengas (.lfa, .bdf) o archivos .lifove enviados desde otro dispositivo, y gestiona las Biblias añadidas',
    syncTitle: 'Sincronización con Google Drive',
    syncRowOff: 'Desactivada',
    syncRowOn: (email) => `Activada · ${email}`,
    syncRowOnNoEmail: 'Activada',
    syncAbout: 'Guarda tus resaltados, notas, cuadernos de notas, marcadores, registros de lectura y el orden de las versiones en tu Google Drive y los mantiene iguales en tus otros dispositivos. Actívala con la misma cuenta de Google en la app de Android (7.7 o posterior) y en la versión web de otros navegadores para seguir donde lo dejaste. En Drive solo se usa una carpeta propia de esta app; no se leen los demás archivos de tu Drive.',
    syncOn: 'Usar sincronización',
    syncOnHint: 'Al activarla, elige una cuenta de Google. Los registros de este navegador y los de tu Drive se combinan.',
    syncAccount: (email) => `Cuenta: ${email}`,
    syncLast: (when) => `Última sincronización: ${when}`,
    syncNever: 'Aún no se ha sincronizado.',
    syncNow: 'Sincronizar ahora',
    syncRunning: 'Sincronizando…',
    syncDone: 'Sincronización terminada.',
    syncNewer: 'No se pudieron leer algunos registros de otro dispositivo porque su app es una versión más reciente. Se sincronizarán cuando se actualice la versión web.',
    syncLeft: (n) => `Aún tienes ${n} nota(s) por elegir. Los registros de este dispositivo no se suben hasta que las elijas todas.`,
    syncFailed: (msg) => `No se pudo sincronizar. Comprueba tu conexión a internet. (${msg})`,
    syncSignInFailed: 'No se pudo iniciar sesión en Google. Comprueba que las ventanas emergentes no estén bloqueadas.',
    syncOffDone: 'Sincronización desactivada. Los registros de tu Drive y de este dispositivo se mantienen.',
    syncWebNote: 'En la versión web, la sesión de Google dura solo una hora. Al abrir la versión web y después de una hora, toca una vez [Sincronizar] en la parte superior de la pantalla. Después, los cambios se sincronizan automáticamente.',
    syncLogTitle: 'Detalles (registro de sincronización)',
    syncPaused: 'La sincronización con Google Drive está en pausa.',
    syncResume: 'Sincronizar',
    syncConflicts: (n) => `${n} nota(s) sincronizada(s) son distintas.`,
    syncChoose: 'Elegir',
    syncFilesTitle: 'Archivos de versiones en tu Drive',
    syncFilesHint: 'Las versiones que no se pueden descargar del servidor (las que agregaste tú, las de pago) se suben a tu Drive como archivos para que tus otros dispositivos también puedan descargarlas. Ocupan espacio de tu Drive. Si eliminas una versión en este dispositivo, su archivo sigue en tu Drive.',
    syncFilesSummary: (n, mb) => `${n} versión(es), ${mb} MB`,
    syncFilesNone: 'No hay archivos de versiones en tu Drive.',
    syncFilesUnknown: 'Se muestra después de sincronizar.',
    syncFileDeleteAsk: (name) => `${name}: los archivos eliminados de tu Drive no se podrán volver a descargar en tus otros dispositivos. ¿Eliminar?`,
    syncFileDeleteAskPlain: (name) => `¿Eliminar el archivo ${name} de tu Drive?`,
    syncFileDeleted: (name) => `Se eliminó el archivo ${name} de tu Drive.`,
    syncFilesAsk: (names) => `¿Descargar también en este dispositivo los archivos de versiones subidos desde tus otros dispositivos?\n${names}`,
    syncFileReplaceAsk: (name) => `Tu Drive tiene un archivo ${name} agregado más tarde en otro dispositivo. ¿Reemplazar con él el archivo de este dispositivo?`,
    syncGet: 'Descargar',
    syncReplace: 'Reemplazar',
    syncFilesFailed: (msg) => `No se pudieron sincronizar los archivos de versiones. (${msg})`,
    syncFilesWaiting: (n) => `${n} versión(es) aún sin subir se subirán en una red sin cargos de datos, como Wi-Fi. En un teléfono, al tocar [Sincronizar ahora] se suben enseguida (salvo si se sabe que usas datos móviles).`,
    syncFileReplaceConfirm: (name) => `${name} ya está en este dispositivo. Al descargarlo se reemplaza por el de tu Drive. ¿Descargarlo?`,
    syncFileIncomplete: '(aún no se ha subido por completo)',
    syncUpload: 'Subir a Drive', // 동기화 창 역본 파일: 이 기기에만 있는 것을 다시 올리기(앱 9zx)
    syncFileLocal: '(solo en este dispositivo)',
    syncFilesNotReady: (names) => `No se descargó porque otro dispositivo aún lo está subiendo: ${names}`,
    syncPositionAsk: (device, ref) => `En ${device} estabas leyendo ${ref}. ¿Ir allí?`,
    syncAskPos: 'Preguntar si quieres ir a donde estabas leyendo en otro dispositivo',
    syncGo: 'Ir',
    syncVersionsAsk: (names) => `¿Descargar en este dispositivo las versiones que tienes en otros dispositivos?
${names}`,
    conflictBoth: 'Ambas', // memo_conflict_both
    conflictApplyRest: (n) => `Hacer lo mismo con las ${n} restantes`, // memo_conflict_apply_rest
    conflictDone: 'Terminaste de elegir las notas.', // memo_conflict_done
    conflictStopped: 'Las notas que no elegiste conservan la versión de este dispositivo.', // memo_conflict_stopped
  },
  // 포르투갈어(브라질). 앱 values-pt의 문구를 그대로 쓰고(앱처럼 você), 앱에 없는 웹 문구는 새로 옮겼다
  pt: {
    listLoading: 'Carregando a lista…',
    ilMenu: 'Interlinear', // menu_interlinear
    ilButton: 'Interlinear', // 절 동작 바 단추(좁아 짧게)
    ilText: 'Outras versões', // menu_interlinear_text
    ilLayers: 'Itens de análise', // menu_interlinear_layers
    ilMoveUp: 'Mover para cima', // interlinear_move_up
    ilMoveDown: 'Mover para baixo', // interlinear_move_down
    ilParallel: 'Bíblias e comentários paralelos', // menu_interlinear_parallel
    ilEmpty: 'Ainda não há dados interlineares. Toque aqui para baixar.', // text_interlinear_empty
    ilNoMemo: 'Este versículo tem numeração diferente da tela de leitura, por isso não é possível escrever uma nota aqui.', // text_interlinear_no_memo
    ilNoDict: 'Dicionário não instalado. Baixe-o em “Baixar textos e itens de análise”.', // text_interlinear_no_dict
    ilFullscreen: 'Tela cheia', // text_interlinear_fullscreen
    cmtMenu: 'Comentário', // menu_commentary
    cmtButton: 'Comentário', // text_interlinear_commentary_button(동작 바는 자리가 좁아 짧은 것)
    cmtNone: 'Não há comentário para este versículo.', // text_commentary_none
    cmtChapter: 'Introdução do capítulo', // text_commentary_chapter_intro
    cmtBook: 'Notas do livro', // text_commentary_book_intro
    cmtPref: 'Comentários', // text_pref_commentary
    cmtPrefNone: 'Nenhum selecionado', // text_pref_commentary_none
    cmtPrefDialog: 'Comentários no pop-up (o de cima primeiro)', // text_pref_commentary_dialog
    groupCmt: 'Configurações dos pop-ups de comentários e interlinear', // text_title_pref_commentary
    popupBg: 'Fundo dos pop-ups de comentário, interlinear e dicionário', // text_pref_popup_bg
    popupBgSame: 'Igual à leitura', // text_popup_bg_same
    popupBgSlight: 'Levemente diferente', // text_popup_bg_slight
    popupBgStrong: 'Claramente diferente', // text_popup_bg_strong
    dictPos: 'Posição do dicionário interlinear', // text_pref_dict_position
    dictPosTop: 'Topo da tela de leitura', // text_dict_pos_top
    dictPosPopup: 'Logo acima da janela', // text_dict_pos_popup
    dictPosBottom: 'Parte de baixo da tela de leitura', // text_dict_pos_bottom
    popupHeight: 'Altura máxima da janela', // text_pref_commentary_height
    popupFixed: 'Altura fixa da janela', // text_pref_commentary_fixed
    popupFixedHint: 'Ligado: sempre abre na altura escolhida, qualquer que seja o tamanho do texto. Desligado: só do tamanho do texto, até a altura escolhida.', // text_pref_commentary_fixed_summary
    popupCross: 'Continuar no capítulo seguinte ou anterior', // text_pref_commentary_cross
    popupCrossHint: 'Quando ◀ ▶ não tem mais notas neste capítulo, leva a tela de leitura ao capítulo anterior ou seguinte que tenha.', // text_pref_commentary_cross_summary
    popupPlace: 'Manter o versículo logo acima da janela', // text_pref_commentary_place
    popupPlaceHint: 'Ao mudar de versículo com ◀ ▶ ou um link, rola o texto para que o versículo fique logo acima da janela.', // text_pref_commentary_place_summary
    cmtNoMoreChapter: 'Não há mais comentários em outros capítulos.', // text_commentary_no_more_chapter
    ilNoMoreChapter: 'Não há mais texto original em outros capítulos.', // text_interlinear_no_more_chapter
    cmtGoVerse: 'Ir para o versículo', // text_commentary_go_verse
    cmtOriginal: 'Original', // text_commentary_original_tab
    ilDownload: 'Baixar textos e itens de análise', // text_interlinear_download
    ilCommons: 'Comum (dicionários)', // text_interlinear_commons
    ilSecInterlinear: 'Interlinear', // text_dl_tab_interlinear(받기 창의 묶음 제목, 앱은 데이터 관리 탭)
    ilSecOther: 'Outros (pesquisa)', // text_dl_tab_other(외경·번호가 다른 본문 등 연구용 본문)
    dlTabBible: 'Bíblias', // text_dl_tab_bible
    dlTabCommentary: 'Comentários', // text_dl_tab_commentary
    dlEmpty: 'Nada encontrado', // text_dl_empty
    dlSearchHint: 'Buscar por nome ou código', // text_dl_search_hint
    dlStates: ['Todos', 'Baixados', 'Atualização disponível', 'Não baixados'], // text_dl_state_all·installed·update·new
    dlUpdates: (n) => `${n} atualizações`, // text_dl_updates
    dlUpdateAll: 'Atualizar tudo', // text_dl_update_all
    dlAllLangs: 'Todos os idiomas', // text_dl_all_languages
    dlLangOther: 'Outros', // text_dl_lang_other
    dlGet: (n, s) => `Baixar ${n} (${s})`, // text_dl_get
    dlGetNone: 'Escolha o que baixar', // text_dl_get_none
    dlLongPress: 'Toque e segure (ou clique com o botão direito em) um item baixado para selecionar vários e excluí-los', // text_dl_long_press_delete
    dlDeleteN: (n, s) => `Excluir ${n} (${s})`, // text_dl_delete_n
    dlDeleteNone: 'Escolha os itens a excluir', // text_dl_delete_none
    dlDeleteMany: (n) => `Excluir ${n} itens deste aparelho?`, // text_dl_delete_many_confirm
    dlDeletedN: (n) => `${n} excluídos`, // text_dl_deleted_n
    ilGet: (n) => `Baixar (${n})`, // text_interlinear_get
    ilOtOriginal: 'Original do Antigo Testamento', // text_interlinear_ot_original
    ilNtOriginal: 'Original do Novo Testamento', // text_interlinear_nt_original
    ilGetOriginal: (s) => `Baixe os dados do ${s}.`, // text_original_get
    ilInstalled: 'Instalado', // text_interlinear_installed
    ilDeleteConfirm: (name) => `Excluir “${name}” deste dispositivo?`, // text_interlinear_delete_confirm
    ilDeleteWith: (n) => `${n} item(ns) de análise baseado(s) nele também será(ão) excluído(s).`, // text_interlinear_delete_with
    ilDeleted: 'Excluído', // text_interlinear_deleted
    ilUpdate: 'Atualização disponível', // text_interlinear_update
    dlUpdate: 'Atualização disponível', // 성경다운로드의 받아 둔 역본 업데이트(원문분해 ilUpdate와 같은 문구)
    ilNeedText: 'Baixe também o texto original', // text_interlinear_need_text
    ilListFailed: (msg) => `Não foi possível carregar a lista: ${msg}`, // text_interlinear_list_failed
    ilDone: (n) => `${n} arquivo(s) baixado(s)`, // text_interlinear_done
    ilFailed: (msg) => `Falha no download: ${msg}`, // text_interlinear_failed
    ilLoading: 'Carregando a lista…', // text_interlinear_loading
    ilDownloading: (i, n) => `Baixando ${i}/${n}`, // text_interlinear_downloading
    ilBack: 'Voltar ao texto bíblico',
    ilNoVerse: 'Não há dados de análise do texto original para este versículo',
    ilStorage: 'Neste endereço não é possível guardar arquivos, então não dá para baixar (somente https).',
    listFailed: 'Não foi possível carregar a lista de Bíblias',
    downloading: 'Baixando...', // text_downloading
    missingVerse: '(Nenhum)', // text_not_exist_verses
    ot: 'Antigo Testamento', // 앱 text_ot는 'AT'
    nt: 'Novo Testamento', // 앱 text_nt는 'NT'
    textSize: 'Tamanho do texto', // text_pref_textsize_preferences
    smaller: 'Menor',
    larger: 'Maior',
    prev: 'Capítulo anterior',
    next: 'Próximo capítulo',
    pickBook: 'Escolher livro',
    pickChapter: 'Escolher capítulo',
    pickVerse: 'Escolher versículo',
    versePos: (now, last) => `Versículo ${now} de ${last}`,
    readCheck: 'Marcar este capítulo como lido',
    checkedAsRead: 'Marcado como lido.', // text_checked_as_read_in_chapter_list
    uncheckedRead: 'Marca de leitura removida.', // text_release_as_unread_in_chapter_list
    checkedAllTrans: 'Marcar como lido nas traduções selecionadas', // text_checked_all_trans
    uncheckedAllTrans: 'Desmarcar leitura nas traduções selecionadas', // text_ubchecked_all_trans
    readCheckFailed: 'Não foi possível salvar a marca de leitura',
    readStats: 'Estatísticas de leitura', // menu_read_check_table
    statsTotal: 'Tudo', // text_total
    statsValue: (read, total, pct) => `${read} / ${total} · ${pct}%`,
    statsReset: 'Zerar marcas de leitura', // menu_init_read_check
    statsResetConfirm: (name) => `Apagar todas as marcas de leitura de ${name}?`,
    statsResetDone: 'Estatísticas de leitura zeradas', // text_initiated_reading_statistics
    backToBooks: 'Livros',
    close: 'Fechar',
    version: 'Tradução',
    pickVersions: 'Bíblias e comentários paralelos', // menu_interlinear_parallel(앱 통합 보기와 같은 이름, 2026-12-19 JC)
    pickOneVersion: 'Bíblia principal', // menu_interlinear_text(앱 통합 보기와 같은 이름, 2026-12-19 JC)
    mainBibleIs: (name) => `Bíblia principal: ${name}`, // text_main_bible_is(함께 읽을 성경 창 맨 위 고정 줄)
    parallelClearAll: 'Desmarcar tudo', // text_parallel_clear_all
    colorTitle: 'Cor do texto da tradução', // color_dialog_ver_text_color(함께 읽을 성경 창의 색 점)
    colorDefault: 'Padrão', // alert_dialog_basic
    colorSaveAsk: 'Salvar as alterações de cor e estilo do texto?', // text_color_save_changes
    colorDiscard: 'Não salvar', // memo_discard_changes
    styleShortName: 'Nome curto', // text_style_short_name
    styleShortHelp: 'Aparece antes das linhas desta Bíblia. Deixe vazio para usar o nome completo.', // text_style_short_name_help(웹 화면 이름이 없는 '통합 보기에서'는 뺌)
    styleBold: 'Negrito', // text_style_bold
    styleItalic: 'Itálico', // text_style_italic
    styleSize: (n) => `Tamanho ${n}%`, // text_style_size
    styleBox: (n) => `Altura máxima da caixa ${n}%`, // text_style_box_height
    fontDefault: 'Padrão (fonte do dispositivo)', // text_style_font_default(웹은 기기)
    fontLabel: 'Fonte', // text_style_font
    fontTitle: 'Escolher fonte', // text_font_title
    fontImport: 'Carregar de arquivo (.ttf, .otf)', // text_font_import
    fontImportFailed: 'Não é um arquivo de fonte ou não pode ser lido.', // text_font_import_failed
    fontDeleteConfirm: (name) => `Excluir o arquivo da fonte ${name} deste aparelho? As Bíblias que a usam voltarão à fonte padrão.`, // text_font_delete_confirm
    fontKindSerif: 'Serifada', // text_font_kind_serif
    fontKindSans: 'Sem serifa', // text_font_kind_sans
    fontKindHand: 'Manuscrita', // text_font_kind_hand
    fontGroupLatin: 'Alfabeto latino (inglês, línguas europeias etc.)', // text_font_group_latin
    fontGroupCyrillic: 'Alfabeto cirílico (russo etc.)', // text_font_group_cyrillic
    fontOther: 'Fontes de outros idiomas', // text_font_other_languages
    fontShowOther: 'Mostrar fontes de outros idiomas', // text_font_show_other_languages
    parNames: 'Nomes das Bíblias paralelas', // text_pref_parallel_names(앱 parallel_names_preference)
    parNamesPos: 'Posição do nome', // text_pref_parallel_names_pos
    parNamesHelp: 'Na tela de leitura e na visão interlinear, mostra a que tradução pertence cada linha, da Bíblia principal e das Bíblias paralelas. Aparece só quando há uma Bíblia paralela aberta.', // text_pref_parallel_names_summary('통합 보기' 자리를 본문 화면과 원문분해보기로, 2026-12-21 역본명 보이기를 대신함)
    parNamesLink: (v) => `Nomes das Bíblias: ${v}`, // text_parallel_names_link
    parNamesWhens: { 0: 'Não mostrar', 1: 'Só no primeiro versículo do capítulo', 3: 'Uma vez por tela', 2: 'Em todos os versículos' }, // entries_parallel_names(값 0·1·3·2)
    parNamesWheres: { inline: 'Antes do texto', line: 'Numa linha própria acima' }, // entries_parallel_names_pos
    barBottom: 'Barra de livro/capítulo embaixo', // text_pref_header_bottom
    viewerSettings: 'Configurações do leitor', // text_title_pref_1
    groupScreen: 'Layout da tela', // pref_group_screen
    settingsMenu: 'Configurações', // menu_settings
    prefThemeText: 'Tema e texto', // text_title_pref_theme_text
    prefMemo: 'Configurações de notas', // text_title_pref_memo
    prefList: 'Gerenciamento de listas', // text_title_pref_2
    groupReading: 'Registro de leitura', // pref_group_reading
    back: 'Voltar',
    prefMenu: 'Configurações do menu', // text_title_pref_5
    menuMain: 'Menu principal', // text_pref_menu_main
    menuAlwaysShown: '(sempre visível)', // text_menu_always_shown
    menuReset: 'Padrão', // text_menu_reset
    menuMainHint: 'Escolha quais itens aparecem no menu ☰ e arraste = à direita para definir a ordem. Os itens (sempre visível) não podem ser ocultados.', // text_pref_menu_main_summary를 웹에 맞춤(통합 보기·숨길 수 없는 항목 이름 대신)
    menuReverse: 'Inverter o menu principal com a barra embaixo', // 앱 text_pref_menu_reverse
    menuReverseHint: 'Com a barra de livro/capítulo embaixo, mostra o menu ☰ em ordem inversa, com o primeiro item logo acima da barra.', // 앱 text_pref_menu_reverse_summary
    menuIcons: 'Mostrar como ícones', // 앱 text_pref_menu_icons
    quickMenu: 'Menu rápido', // 웹에만(2026-12-19 JC)
    quickMenuHint: 'Escolha o que colocar na barra de livro/capítulo. Com uma opção, o botão dela fica direto na barra; com duas ou mais, o botão ⚡\uFE0E as abre em uma linha. Arraste = à direita na lista Em uso para mudar a ordem. O que for marcado nos grupos abaixo vai para o fim de Em uso ao tocar em Reunir marcados. Sem nenhuma, o botão fica oculto.',
    quickSettings: 'Configurações do menu rápido',
    quickDrag: 'Mudar a ordem',
    quickHelp: "Ajuda do menu rápido",
    dataInfo: "Descrição dos dados",
    // 퀵 메뉴 설정 줄마다 ? 설명(2026-12-20 JC, 앱 quick_menu_descriptions와 같은 뜻, 웹 기능에 맞춤)
    quickAbout: {
      search: "Abre a busca na Bíblia.",
      text: "Abre a janela para escolher a Bíblia que você lê como texto principal.",
      parallel: "Abre a janela para escolher Bíblias paralelas e comentários.",
      parallel_on: "Oculta as Bíblias paralelas, comentários e textos interlineares escolhidos sem desmarcá-los, ou os mostra de novo. Um olho indica que estão ocultos; um olho riscado, que estão visíveis.",
      original: "Abre este capítulo no Interlinear.",
      font: "Abre um controle deslizante do tamanho do texto. Arraste ou toque em + / − para mudar.",
      memo: "Liga ou desliga o modo memo. Enquanto ligado, toque em um versículo para escrever um memo na hora. Um ícone riscado indica que está ligado.",
      bookmark: "Adiciona o versículo atual aos marcadores. Se já tiver marcador, o ícone fica colorido e um toque remove o marcador.",
      layers: "Abre a janela para escolher os itens de análise do texto interlinear. Aparece só quando há dados interlineares.",
      line_gap: "Muda o espaçamento entre linhas em sequência: estreito → normal → um pouco largo → largo → muito largo.",
      verse_gap: "Muda o espaço entre versículos em sequência, de nenhum até muito largo.",
      memo_mark: "Com as notas ocultas, mostra um lápis ao lado do número dos versículos que têm nota. Um ícone riscado indica que está ligado.",
      night: "Muda para cores noturnas (fundo escuro, texto mais suave, cores de notas e destaques mais fracas) e os botões as seguem; ao desativar, voltam suas cores. Enquanto está ativado, o botão da barra mostra uma lua. Um ícone riscado significa que está ativado.",
      theme_next: "Muda para o próximo tema, em sequência. O ícone mostra as cores de fundo e de texto do próximo tema.",
      bookmarks: "Abre a lista de marcadores.",
      highlights: "Abre a lista dos seus destaques.",
      memos: "Abre a lista das suas notas.",
      read_table: "Abre as estatísticas de leitura da Bíblia.",
      download: "Abre a janela de download na última aba usada, onde pode baixar, atualizar e excluir Bíblias, comentários, textos originais e de estudo.",
      fullscreen: "Coloca o navegador em tela cheia, ocultando a barra de endereço e as barras do sistema. Toque de novo ou volte para sair. Um ícone riscado indica que está ligado.",
      keep_on: "Impede que a tela se apague durante a leitura. Um ícone riscado indica que está ligado.",
      nav: "Muda em sequência quais botões de navegação (tela, capítulo, histórico) aparecem.",
      swipe: "Deslize o texto para o lado para ir ao capítulo anterior ou seguinte. Um ícone riscado indica que está ligado.",
      swipe_anim: "Liga ou desliga a animação ao deslizar para mudar de capítulo. Um ícone riscado indica que está ligado.",
      audio_read: "Quando a Bíblia em áudio ou a leitura em voz termina um capítulo, ele é marcado como lido. Um ícone riscado indica que está ligado.",
      divider: "Traça uma linha fina entre os versículos. Um ícone riscado indica que está ligado.",
      words_ltr: "Liga ou desliga colocar a partir da esquerda as palavras originais da direita para a esquerda, como o hebraico. Um ícone riscado indica que está ligado. Vem ligado se o idioma do dispositivo (navegador) é lido da esquerda para a direita.",
      scroll_handle: "Liga ou desliga o círculo (alça de rolagem) que rola a tela inteira quando há caixas de comentário ou interlineares. Um ícone riscado indica que está ligado.",
      ruby: 'Alterna o tamanho da pronúncia (pinyin, furigana): desativado, 50%, 60%, 70%, 80% e de novo desativado. Aparece se você baixou 和合本简体拼音 ou 口語訳(ふりがな).',
      app_font: 'Alterna a fonte do app: Desativado → Textos do app (menus, listas e janelas na fonte da Bíblia principal) → Todas as versões também (Bíblias paralelas, textos interlineares e comentários também). Igual a Tema e texto › Fonte do app.',
      bar_bottom: "Move a barra de livro/capítulo para baixo ou para cima da tela. A seta mostra para onde vai.",
      verse_after_book: "Define se a janela de versículos abre logo depois de escolher livro e capítulo com o botão do livro. Um ícone riscado indica que está ligado.",
      one_column: "Com várias versões, alterna entre uma coluna (uma abaixo da outra) e várias colunas (lado a lado). Um ícone de duas colunas indica uma coluna agora; toque para várias.",
      par_names: "Passa para a próxima opção de quando os nomes das Bíblias paralelas aparecem (nunca, primeiro versículo do capítulo, uma vez por tela, todo versículo) e avisa qual.",
      par_names_pos: "Alterna os nomes das Bíblias paralelas entre antes do texto e uma linha acima do versículo, e avisa qual.",
      settings: "Abre as Configurações.",
      quick: "Abre estas configurações do menu rápido, para mudá-lo direto da barra.",
    },
    quickMemo: 'Modo de notas liga/desliga', // 웹에만(퀵 메뉴)
    quickOnOff: (n, on) => `${n}: ${on ? 'ligado' : 'desligado'}`, // 앱 text_quick_on/off(퀵 메뉴 설정 단추 안내)
    nightMode: "Modo noturno", // 앱 퀵 메뉴 이름(quick_menu_entries)
    themeNext: "Próximo tema",
    keepOn: "Manter a tela ligada",
    quickKeepOpen: 'Manter o menu rápido aberto após tocar em um botão', // text_quick_keep_open
    quickInUse: 'Em uso', // text_quick_in_use
    quickGroups: ['Bíblias e originais', 'Texto e cores', 'Notas', 'Ajudas de leitura', 'Tela e controles', 'Listas e telas'], // text_quick_group_*
    quickRemoveUnchecked: 'Remover desmarcados', // text_quick_remove_unchecked
    quickGather: 'Reunir marcados', // text_quick_checked_first
    quickFullscreen: "Leitura em tela cheia",
    bookmarkRemoved: (ref) => `Marcador removido: ${ref}`, // text_bookmark_removed
    keepOnFailed: "Este navegador não consegue manter a tela ligada.", // 웹에만(Screen Wake Lock이 안 될 때)
    parallelToggle: 'Mostrar/ocultar Bíblias paralelas', // 앱 menu_parallel_toggle(퀵 메뉴)
    quickNone: 'Nenhuma (botão oculto)', // 아무것도 고르지 않았을 때 메뉴 설정 줄 아래
    menuDragItem: (name) => `Mover ${name} (arraste ou use as teclas ↑ ↓)`,
    oneColumnHint: 'Quando desativado, as traduções ficam lado a lado em duas ou mais colunas, conforme a largura da tela.',
    versionBookNames: 'Nomes da própria Bíblia',
    versionBookNamesHint: 'Usa os nomes dos livros gravados no arquivo da Bíblia, quando houver. Com várias traduções, vale a primeira.',
    fontColor: 'Cor do texto', // text_pref_fontcolor
    bgColor: 'Cor de fundo', // text_pref_bgcolor
    theme: 'Tema', // text_pref_theme
    themeCustom: 'Personalizado', // text_theme_custom
    themeExtra: 'Mudar também as cores das notas e dos destaques', // text_theme_apply_extra
    readerThemes: { black: 'Preto', darkgray: 'Cinza escuro', navy: 'Azul-meia-noite', white: 'Branco', sepia: 'Sépia', lightgray: 'Cinza claro', green: 'Verde para os olhos' }, // text_theme_<key>(앱 ReaderTheme)
    memoColor: 'Cor das notas', // text_pref_memocolor
    colorSample: 'No princípio criou Deus os céus e a terra.',
    colorReset: 'Cores padrão',
    groupHighlight: 'Configurações de destaques', // text_title_pref_highlight
    hlStyle: 'Tipo de destaque', // text_pref_underline_preferences
    hlStyleHint: 'Escolha como os versículos destacados aparecem. Você pode escolher mais de um.', // text_pref_underline_preferences_summary
    hlStyles: ['Fundo de marca-texto', 'Sublinhado', 'Cor do texto', 'Negrito'], // entries_highlight_style(highlightStyle.STYLES 차례)
    hlColor: 'Cor do marca-texto', // text_pref_highlightcolor
    hlTextColor: 'Cor do sublinhado/texto', // text_pref_underlinecolor
    hlNeedOne: 'Escolha pelo menos um tipo de destaque.', // text_highlight_style_need_one
    groupNav: 'Navegação e toque', // pref_group_navigation
    navBar: 'Mostrar botões de navegação', // text_pref_navigation_bar_preference
    navBarHint: 'Mostra botões para se mover sobre o texto.',
    navPos: 'Posição dos botões de navegação',
    navPositions: {
      'right-middle': 'Direita, no meio',
      'right-bottom': 'Direita, embaixo',
      'left-middle': 'Esquerda, no meio',
      'left-bottom': 'Esquerda, embaixo',
    },
    lineSpacing: 'Espaço entre linhas', // text_pref_linespacing_preferences(앱 entries_line_spacing)
    lineSpacings: ['Estreito', 'Normal', 'Um pouco largo', 'Largo', 'Espaço duplo'],
    verseSpacing: 'Espaço entre versículos', // text_pref_versespacing_preferences
    verseSpacings: ['Nenhum (igual às linhas)', 'Estreito', 'Normal', 'Um pouco largo', 'Largo', 'Muito largo'],
    verseDivider: 'Usar divisor de versículos', // text_pref_versedivider
    verseDividerHint: 'Mostra uma linha entre os versículos.',
    wordsLtr: 'Palavras originais da esquerda para a direita',
    wordsLtrHint: 'Coloca também as palavras do original escritas da direita para a esquerda, como o hebraico, com a primeira à esquerda (as letras de cada palavra não mudam). O valor inicial segue o idioma do dispositivo (navegador). Com Automático, a posição do número e o alinhamento seguem esta opção.',
    rubySize: 'Mostrar pronúncia', // 앱 text_pref_ruby(설정 '발음 표시' 크기)
    rubySizeHint: 'Se você baixou 和合本简体拼音 ou 口語訳(ふりがな), o texto mostra pinyin sobre a Versão União chinesa (simplificada) e furigana sobre a Bíblia japonesa coloquial. Escolha o tamanho em relação ao texto, ou Desativado.', // 앱 text_pref_ruby_summary
    rubyOff: 'Desativado', // 앱 text_ruby_off
    appFont: 'Fonte do app', // 앱 text_pref_app_font(2027-01-01 JC)
    appFontHint: 'Usa a fonte definida para a Bíblia principal (na janela do ponto de cor dela) nos menus, listas e janelas. Com “Todas as versões também”, as Bíblias paralelas, os textos interlineares e os comentários também a usam. Se a Bíblia principal não tiver fonte, fica a fonte padrão.',
    appFontOptions: ['Desativado', 'Textos do app', 'Todas as versões também'], // off · ui · all
    appFontNone: (n) => `A Bíblia principal (${n}) não tem fonte. Toque no ponto de cor dela para escolher uma.`,
    scrollHandle: "Alça de rolagem", // text_scroll_handle
    scrollHandleHint: "Quando há caixas de comentário ou interlineares na tela, aparece um pequeno círculo. Arraste-o para rolar a tela inteira em vez da caixa. Toque e segure para movê-lo ou solte-o na lixeira embaixo para desativá-lo.", // text_scroll_handle_summary
    scrollHandleRemoved: "Alça de rolagem desativada. Você pode ativá-la de novo no menu rápido ou em Configurações.", // text_scroll_handle_removed
    numSide: 'Posição do número do versículo',
    numSides: { auto: 'Automática (à direita em Bíblias da direita para a esquerda)', left: 'Esquerda', right: 'Direita' },
    verseAlign: 'Alinhamento dos versículos',
    verseAligns: {
      auto: 'Automático (à direita em Bíblias da direita para a esquerda)', left: 'À esquerda', right: 'À direita',
      center: 'Centralizado',
    },
    navBarOptions: { // entries_navigation_bar
      1: 'Ocultar barra de navegação',
      2: 'Só navegação por versículo',
      3: 'Só navegação por capítulo',
      5: 'Só navegação pelo histórico',
      4: 'Versículo e capítulo',
      6: 'Versículo e histórico',
      7: 'Capítulo e histórico',
      8: 'Versículo, capítulo e histórico',
    },
    navUnit: 'Mover com os botões para cima/baixo', // text_pref_volumekey_preference를 웹에 맞게
    navUnits: { verse: 'Mover um versículo', page: 'Mover uma tela', chapter: 'Mover um capítulo' }, // entries_volumekey
    swipeChapter: 'Deslizar para mudar de capítulo', // text_pref_swipe_chapter
    swipeChapterHint: 'Deslize o texto para a esquerda ou para a direita para ir ao próximo capítulo ou ao anterior. Desative se o capítulo mudar quando você só queria rolar.',
    swipeAnim: 'Animação ao mudar de capítulo', // text_pref_swipe_anim(앱 8.0.9). 웹은 옆 장을 미리 그리지 않아 '손을 떼면 들어옵니다'
    swipeAnimHint: 'Ao deslizar para mudar de capítulo, o capítulo acompanha o seu dedo e o próximo entra quando você solta. Um gesto rápido muda de capítulo mesmo com um deslize curto. Desative se travar em um aparelho lento.',
    verseAfterBook: 'Escolher versículo após o livro', // text_pref_verse_after_book
    verseAfterBookHint: 'Depois de escolher livro e capítulo pelo botão do livro, abre também a seleção de versículo', // text_pref_verse_after_book_summary
    newsUpdateTitle: 'Atualizações de dados', // text_news_update_title
    noticeTitle: 'Avisos', // help_notice(새 판 안내 창 제목)
    fullNotice: 'Ver todos os avisos', // text_news_full_notice(공지 창 → 도움말 공지 탭)
    newsBibleUpdates: (n) => `Atualizações de Bíblias e comentários: ${n}`, // text_news_bible_updates
    newsLayerUpdates: (n) => `Atualizações de dados interlineares: ${n}`, // text_news_layer_updates
    updateNotice: 'Aviso de atualização de dados', // text_pref_update_notice
    updateNoticeHint: 'Verifica uma vez por semana ao abrir o app e avisa na tela de leitura se houver dados bíblicos ou interlineares para atualizar', // text_pref_update_notice_summary
    ttsPlay: 'Ler o capítulo (voz)', // text_launch_tts_player
    ttsPlayVerse: 'Ler a partir do versículo escolhido (voz)', // text_launch_tts_player_for_a_verse를 고침
    ttsSpeed: (rate) => `Velocidade de leitura ${rate}`,
    ttsPause: 'Pausar',
    ttsResume: 'Continuar',
    ttsStop: 'Parar',
    ttsNoVoice: 'Não há voz para este idioma. Instale os dados de voz.', // text_tts_no_voice
    ttsFailed: 'Não foi possível criar a voz deste capítulo.', // text_tts_failed
    groupTts: 'Configurações de voz (TTS)', // text_title_pref_tts
    ttsButton: 'Mostrar botão de áudio', // text_pref_audio_button
    ttsButtonHint: 'Mostra o botão de áudio (▶) no leitor. Desative se você não usa áudio.', // text_pref_audio_button_summary
    ttsReadCheck: 'Marcar leitura com áudio', // text_pref_autoaudioreadcheck_preference
    ttsReadCheckHint: 'Marca o capítulo como lido quando o áudio da Bíblia termina o capítulo', // text_pref_autoaudioreadcheck_preference_summary
    ttsVoice: 'Voz', // text_pref_tts_voice
    ttsVoiceSummary: (lang, voice) => `Idioma da Bíblia atual: ${lang} / ${voice}`, // text_pref_tts_voice_summary
    ttsVoiceDefault: 'Padrão do celular', // text_tts_voice_default
    ttsVoiceNetwork: 'requer internet', // text_tts_voice_network
    ttsVoiceItem: (n) => `Voz ${n}`, // text_tts_voice_item
    ttsInstall: 'Instalar/gerenciar dados de voz', // text_pref_tts_install
    ttsInstallHint: 'Veja como adicionar vozes ao seu aparelho.',
    ttsNoLanguage: 'Não há voz de leitura para este idioma no seu celular. Instalar dados de voz?', // text_tts_no_language
    ttsOpenSettings: 'Instalar voz', // text_tts_open_settings
    navUp: 'Para cima',
    navDown: 'Para baixo',
    navBack: 'Voltar no histórico',
    navForward: 'Avançar no histórico',
    downAgain: 'Pressione a tecla para baixo para ir ao próximo capítulo.', // text_vol_down_next_chapter
    pickOneHint: 'Escolha uma das traduções baixadas ou adicionadas para ler.',
    mainBibleOnly: 'Só esta Bíblia', // text_main_bible_only
    readTogether: 'Com paralelas', // text_parallel_read_together
    pickVersionsHint: 'Traduções baixadas e adicionadas. Escolha várias para lê-las lado a lado, na ordem em que você as escolher.',
    oneColumn: 'Comparar em uma coluna', // text_pref_multilayout_preference
    ok: 'OK', // alert_dialog_ok
    cancel: 'Cancelar', // alert_dialog_cancel
    delete: 'Excluir', // menu_delete
    downloaded: 'Baixada',
    deleteConfirm: (name) => `Excluir a tradução baixada “${name}”? Para ler de novo, será preciso baixá-la outra vez.`,
    menu: 'Menu',
    help: 'Ajuda', // menu_help
    helpFailed: 'Não foi possível carregar a ajuda',
    download: 'Baixar', // menu_download
    downloadHint: 'Escolha as traduções e toque em Baixar. As traduções baixadas podem ser lidas sem internet e escolhidas em Comparar traduções.',
    downloadAll: (i, n) => `Baixando... (${i}/${n})`,
    downloadDone: 'Download concluído!', // txt_install_result_success
    downloadFailed: (names) => `Não foi possível baixar: ${names}. Verifique sua conexão com a internet e tente novamente.`, // txt_check_internet 앞부분
    noCache: 'Este endereço não pode guardar arquivos da Bíblia, então eles são baixados toda vez que você lê.',
    moreVersions: 'Obter outras traduções (Baixar) ›',
    noVersions: 'Nenhuma Bíblia baixada ainda. Baixe uma tradução para ler.',
    importTitle: 'Adicionar e gerenciar arquivos da Bíblia',
    noLocal: 'Você não adicionou nenhuma tradução.',
    listOld: 'Não foi possível carregar a lista mais recente. Mostrando a lista anterior',
    updateReady: 'Há uma nova versão',
    updateApply: 'Recarregar',
    dbBlocked: 'Feche o Lifove Bible em outras abas ou janelas do aplicativo para usar as notas e os destaques.',
    noChapter: 'Este capítulo não está nesta tradução',
    loadFailed: 'Não foi possível carregar o texto',
    ref: (book, chapter) => `${book} ${chapter}`,
    importFiles: 'Adicionar arquivos',
    importFolder: 'Adicionar pasta',
    importHint: 'Adicione os arquivos da Bíblia que você tem (.lfa, .bdf) ou arraste-os para a página. Também é possível adicionar a pasta Download/LifoveBible/bible exportada do aplicativo. Também é possível adicionar um arquivo de tradução (.lifove) enviado pelo app Lifove Bible de outro dispositivo.',
    importing: 'Adicionando...',
    imported: (names) => `Adicionado: ${names}`,
    importFailed: (items) => `Não foi possível adicionar: ${items}`,
    importNone: 'Nenhum arquivo da Bíblia (.lfa, .bdf, .lifove) encontrado',
    reasons: {
      notZip: 'não é possível abrir o arquivo',
      noChapters: 'sem arquivos de capítulos',
      badText: 'formato de texto desconhecido',
      storeFailed: 'não foi possível salvar',
      notLifove: 'não é um arquivo de tradução do Lifove Bible (.lifove)',
      newerLifove: 'criado por uma versão mais nova; recarregue a página',
      badLifove: 'o arquivo está danificado ou tem conteúdo inesperado',
    },
    localGroup: 'Adicionadas por você',
    localBadge: 'Adicionada',
    deleteLocalConfirm: (names) => `Excluir “${[].concat(names).join('”, “')}”, que você adicionou? Para ler de novo, será preciso adicionar o arquivo outra vez.`,
    localRename: (name) => `Renomear ${name}`,
    localRenamePrompt: (name, code) => `Digite um nome para esta versão da Bíblia (${code}). Se deixar vazio, aparecerá o nome original (${name}).`,
    localMissing: 'O arquivo que você adicionou não está mais disponível. Adicione-o novamente',
    dropHere: 'Solte aqui para adicionar arquivos da Bíblia (.lfa, .bdf, .lifove)',
    lifoveConfirm: (list) => `Adicionar estas Bíblias?\n\n${list}`, // ver_import_confirm_list
    lifoveReplace: '(substitui a deste dispositivo)', // ver_import_replace_mark
    search: 'Pesquisar', // label_search
    keywordA: 'Palavra A', // txt_hint_search
    keywordB: 'Palavra B', // txt_hint_search2
    searchRange: 'Intervalo da pesquisa',
    searchVersion: 'Tradução para pesquisar',
    themes: 'Grupos',
    rangeAll: 'Tudo', // text_total
    themeNames: { // text_moses ~ text_rev
      moses: 'Pentateuco',
      hist: 'Históricos',
      poet: 'Poéticos',
      majProphet: 'Profetas maiores',
      mnrProphet: 'Profetas menores',
      gospel: 'Evangelhos',
      ntHist: 'Histórico do NT (Atos)',
      paulLetter: 'Cartas de Paulo',
      genLetter: '-Cartas gerais de Paulo',
      prisonLetter: '-Cartas da prisão',
      pastorLetter: '-Cartas pastorais',
      comLetter: 'Cartas gerais',
      rev: 'Profecia (Apocalipse)',
    },
    keywordRequired: 'Digite uma palavra em Palavra A.', // text_search_keyword_required
    keywordTooShort: 'Digite pelo menos duas letras em Palavra A.', // text_search_keyword_too_short
    searching: (book) => `Pesquisando... ${book}`, // text_searching
    noResult: 'Nenhum resultado!', // text_no_search_result
    found: (n) => `Total: ${n} versículos encontrados.`, // text_total_count + text_found_verses
    searchKinds: ['Bíblia', 'Notas', 'Comentário'], // text_search_bible_check·memo_check·commentary_check (성경·메모·주석 찾기 체크)
    searchRowMemo: 'Nota', // text_search_row_memo
    searchRowCmt: 'Comentário', // text_search_row_commentary
    foundItems: (n) => `Resultados encontrados: ${n}`, // text_search_found_items
    searchCanceled: (n) => `Pesquisa cancelada. ${n} versículos encontrados.`, // text_search_canceled
    searchFailed: 'Não foi possível pesquisar',
    stop: 'Parar',
    more: (n) => `Mostrar mais (faltam ${n})`,
    verseRef: (book, chapter, verse) => `${book} ${chapter}:${verse}`,
    selCount: (n) => (n === 1 ? '1 versículo' : `${n} versículos`),
    copy: 'Copiar',
    share: 'Enviar', // 'Compartilhar'은 360px 동작 바에서 절 수를 0px로 밀어냈다. 앱 menu_verse_send도 'Enviar'
    copyVerses: 'Copiar versículo(s) selecionado(s)', // menu_copy_verse
    shareVerses: 'Enviar versículo(s) selecionado(s)', // menu_verse_send
    clearSelection: 'Desmarcar versículo(s) selecionado(s)', // menu_check_clear
    copied: 'Versículo(s) selecionado(s) copiado(s)', // text_copied_selected_verses
    copyFailed: 'Não foi possível copiar',
    shareFailed: 'Não foi possível compartilhar',
    highlight: 'Destacar',
    highlightOff: 'Remover',
    highlightVerses: 'Destacar versículo(s) selecionado(s)', // menu_verse_underline
    removeHighlight: 'Remover destaque', // menu_verse_underline_remove
    highlightFailed: 'Não foi possível salvar o destaque',
    myHighlights: 'Meus destaques', // menu_underline_list
    orderRecent: 'Adicionados recentemente', // menu_timely_order
    orderEdited: 'Editados recentemente', // menu_edited_order
    orderBook: 'Ordem dos livros', // menu_book_order
    hlEmpty: 'Ainda não há versículos destacados.\nToque nos versículos na tela de leitura para selecioná-los e depois em [Destacar].', // text_underline_empty를 웹에 맞게
    hlSend: 'Enviar destaques', // menu_underline_send
    hlCopiedAll: 'Lista de destaques copiada',
    deleteAll: 'Excluir tudo', // menu_delete_all
    hlDeleteAllConfirm: 'Deseja mesmo excluir todos os seus destaques?', // text_ask_to_delete_all_my_underlines(위젯 문구는 뺌)
    hlDeletedAll: 'Todos os destaques foram excluídos!', // text_deleted_all_my_underline
    hlDelete: (ref) => `Remover o destaque de ${ref}`,
    hlDeleteConfirm: (ref) => `Remover o destaque de ${ref}?`,
    hlLoadFailed: 'Não foi possível ler os destaques',
    noSuchVersion: (name) => `${name} não está disponível. Baixe ou adicione de novo.`,
    addBookmark: 'Adicionar marcador', // menu_add_bookmark
    copyChapter: 'Copiar o capítulo', // menu_copy_chapter
    sendChapter: 'Enviar o capítulo', // menu_chapter_send
    copiedChapter: 'Capítulo copiado', // text_copied_this_chapter
    reportVerseError: 'Relatar erro no texto', // menu_report_verse_error
    verseErrorSubject: '[Erro no texto] Lifove Bible', // text_verse_error_subject
    verseErrorGuide: 'Descreva abaixo qual parte do versículo está errada e como deveria ser. Se possível, informe também a fonte (por exemplo, uma Bíblia impressa e a página).', // text_verse_error_guide
    reportMailHint: 'Se nenhum aplicativo de e-mail abrir, envie seu relato para bible@lifove.net.', // text_no_mail_app를 고침(웹은 메일 앱이 열렸는지 알 수 없다)
    bookmarks: 'Marcadores', // menu_bookmark
    bookmarkAdded: (ref) => `Marcador salvo! (${ref})`, // text_bookmark_added에 위치를 붙임
    bookmarkFailed: 'Não foi possível salvar o marcador',
    bmEmpty: 'Nenhum marcador\nDurante a leitura, toque em ☰ → [Adicionar marcador] para salvar o versículo do topo da tela.', // text_no_bookmark를 웹에 맞게
    bmDelete: (ref) => `Excluir o marcador ${ref}`,
    bmDeleteConfirm: (ref) => `Excluir o marcador ${ref}?`,
    bmLoadFailed: 'Não foi possível ler os marcadores',
    memo: 'Nota',
    memoVerse: 'Escrever/ver nota', // menu_memo
    memoOpen: (ref) => `Ver a nota de ${ref}`,
    rmMenu: 'Nota de vários versículos', // menu_range_memo
    rmToRange: 'Vários versículos', // range_memo_to_range
    rmChooserTitle: (ref) => `Notas de ${ref}`, // range_memo_chooser_title
    rmThisVerse: 'Nota deste versículo', // range_memo_this_verse
    rmAddVerse: '+ Escrever nota deste versículo', // range_memo_add_verse
    rmAddRange: '+ Escrever nota de vários versículos', // range_memo_add_range
    rmRange: 'Intervalo', // range_memo_range
    rmTitleHint: 'Título (vazio: data e intervalo)', // range_memo_title_hint
    rmTitleAuto: (t) => `Título: ${t}`, // range_memo_title_auto
    rmNoTime: 'Sem hora', // range_memo_no_time
    rmMemoHint: 'Nota', // range_memo_memo_hint
    memoStyleBold: 'Negrito', // memo_style_bold
    memoStyleItalic: 'Itálico', // memo_style_italic
    rmLink: 'Mostrar também as notas dos versículos do intervalo', // range_memo_link
    rmLinkedDivider: '── Notas dos versículos ──', // range_memo_linked_divider
    rmLinkBook: (name) => `Caderno a mostrar: ${name} ▾`, // range_memo_link_book
    rmListName: 'Notas de vários versículos', // range_memo_list_name
    rmDeleteAllConfirm: 'Apagar todas as notas de vários versículos?', // range_memo_delete_all_confirm
    rmGapConfirm: (range) => `Os versículos escolhidos não estão seguidos. Escrever uma nota para todo o intervalo ${range}?`, // range_memo_gap_confirm
    rmGapOk: 'Usar o intervalo', // range_memo_gap_ok
    rmGather: 'Juntar notas', // menu_gather_memo
    rmGatherTitle: (n) => `Juntar ${n} notas de versículos`, // range_memo_gather_title
    rmGatherHint: 'Escolha como juntá-las', // range_memo_gather_hint
    rmGatherCopy: 'Copiar numa nota nova\nVocê a edita à parte das notas originais', // range_memo_gather_copy
    rmGatherLink: 'Vincular numa nota nova\nAs mudanças nas notas originais aparecem aqui', // range_memo_gather_link
    rmGatherAppend: (title) => `Copiar e acrescentar a “${title}”`, // range_memo_gather_append
    rmVerseLabel: (v) => `[v. ${v}]`, // range_memo_verse_label
    rmVerseLabelCh: (c, v) => `[${c}:${v}]`, // range_memo_verse_label_chapter
    rmDeleteOriginals: 'Apagar as notas originais dos versículos?', // range_memo_delete_originals
    rmKeepOriginals: 'Manter', // range_memo_keep_originals
    rmBadRange: 'Verifique o intervalo.', // range_memo_bad_range
    rmDeleteConfirm: 'Apagar esta nota de vários versículos?', // range_memo_delete_confirm
    rmPickFirst: 'Escolha antes dois ou mais versículos para a nota de vários versículos.', // range_memo_pick_first
    rmGatherPickFirst: 'Escolha antes dois ou mais versículos que tenham notas.', // range_memo_gather_pick_first
    rmDate: (y, m, d, w) => `${String(d).padStart(2, '0')}/${String(m).padStart(2, '0')}/${y} (${w})`, // range_memo_date_format
    rmDateShort: (m, d, w) => `${d}/${m} (${w})`, // 창 제목 줄, 올해 날짜(앱 RangeMemo.yearlessFormat)
    rmWeekdays: ['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb'], // range_memo_weekdays
    rmPeriods: ['Madrugada', 'Manhã', 'Tarde', 'Noite'], // range_memo_periods
    save: 'Salvar', // alert_dialog_save
    del: 'Excluir', // alert_dialog_del
    memoSaveChanges: 'Salvar as alterações desta nota?', // memo_save_changes
    memoDiscard: 'Não salvar', // memo_discard_changes
    memoDeleteConfirm: 'Excluir esta nota?', // memo_delete_confirm
    memoShow: 'Mostrar notas', // menu_memo_show
    memoHide: 'Ocultar notas', // menu_memo_hide
    memoModeOn: 'Ativar modo de notas',
    memoModeOff: 'Desativar modo de notas',
    memoModeOnToast: 'Modo de notas ativado. Toque em um versículo para escrever a nota.',
    memoModeOffToast: 'Modo de notas desativado.',
    memoFailed: 'Não foi possível salvar a nota',
    memoLoadFailed: 'Não foi possível ler a nota',
    myMemos: 'Minhas notas', // menu_memo_list
    myMemoList: 'Minhas notas', // text_my_memo_list
    mlEmpty: 'Ainda não há notas.\nToque em um versículo na tela de leitura para selecioná-lo e depois em [Nota] para adicionar uma nota.', // text_memo_empty를 웹에 맞게
    mlSearchHint: 'Pesquisar notas', // text_memo_search_hint
    mlSearchNone: 'Nenhuma nota corresponde à pesquisa.', // text_memo_search_none
    mlSearchClear: 'Limpar pesquisa', // text_memo_search_clear
    mlSend: 'Enviar notas', // menu_memo_backup
    mlCopiedAll: 'Lista de notas copiada',
    mlDeleteAllConfirm: 'Deseja mesmo excluir todas as suas notas?', // text_ask_to_delete_all_my_memos
    mlDeletedAll: 'Todas as notas foram excluídas!', // text_deleted_all_my_memo
    mlDelete: (ref) => `Excluir a nota de ${ref}`,
    mlEdit: (ref) => `Editar a nota de ${ref}`,
    mlDeleteConfirm: (ref) => `Excluir a nota de ${ref}?`,
    memoBooks: 'Cadernos de notas', // text_memo_books
    memoBooksHint: 'Adicione cadernos de notas ou mude o nome, a ordem e o modo de escrever', // text_memo_books_summary
    memoMarkHidden: 'Lápis nas notas ocultas', // text_pref_memo_mark_hidden
    memoMarkHiddenHint: 'Com as notas ocultas, mostra um lápis (✎) nos versículos que têm nota.', // text_pref_memo_mark_hidden_summary
    memoOptions: ['Ir para o próximo versículo ao salvar', 'Pular versículos que já têm nota', 'No fim do capítulo, ir para o próximo', 'Salvar com a tecla Enter'], // text_memo_book_continuous, _skip_filled, _next_chapter, _enter_saves
    memoOptionOn: (name) => `${name}: ativado`, // text_memo_option_on
    memoOptionOff: (name) => `${name}: desativado`, // text_memo_option_off
    memoNoNextVerse: 'Não há mais versículos para escrever neste capítulo', // text_memo_no_next_verse
    memoBookDefault: 'Caderno padrão', // text_memo_book_default
    memoBookAdd: '+ Adicionar caderno', // text_memo_book_add
    memoBookNew: 'Novo caderno de notas', // text_memo_book_new
    memoBookName: 'Nome', // text_memo_book_name
    memoBookManage: 'Gerenciar cadernos', // text_memo_book_manage
    memoBookCount: (n) => `Notas: ${n}`, // text_memo_book_count
    memoBookMoveUp: (name) => `Mover ${name} para cima`, // text_memo_book_move_up
    memoBookMoveDown: (name) => `Mover ${name} para baixo`, // text_memo_book_move_down
    memoBookDelete: (name) => `Excluir ${name}`,
    memoBookDeleteConfirm: (name, n) => `Excluir o caderno “${name}”? As ${n} notas dele também serão excluídas.`, // text_memo_book_delete_confirm
    memoBookDeleteConfirmEmpty: (name) => `Excluir o caderno “${name}”?`, // text_memo_book_delete_confirm_empty
    memoBookPick: 'Trocar de caderno',
    memoBookFailed: 'Não foi possível salvar o caderno',
    backupMenu: 'Gerenciamento de dados', // text_title_pref_3(앱 설정의 데이터 관리 묶음). 동기화·백업·복구를 한 창에(2026-11-28)
    backupSaveTitle: 'Backup de dados', // menu_db_backup
    backupSaveHint: 'Faz backup de Meus destaques, Minhas notas e Estatísticas de leitura. Marcadores e cadernos de notas também entram. É o mesmo arquivo de backup (.db) do aplicativo Android, então você pode abri-lo no aplicativo em Configurações > Restaurar dados.', // text_pref_db_backup_summary에 웹 설명을 붙임
    backupRun: 'Fazer backup', // menu_db_backup_run
    backupInProgress: 'Fazendo backup...', // text_backup_in_progress
    backupSaved: (name) => `Backup concluído.\nSalvo em: ${name} (a pasta de downloads do navegador)`, // text_backup_successfully + text_backup_location
    backupFailed: 'Falha no backup!', // text_backup_failed
    backupLast: (when) => `Último backup: ${when}`,
    backupNever: 'Você ainda não fez nenhum backup.',
    backupMoveHint: 'Você também pode usar o arquivo de backup em outros dispositivos. Passe o arquivo por e-mail, mensageiro, armazenamento na nuvem ou algo parecido e escolha-o no aplicativo Lifove Bible de um celular ou tablet Android (Configurações > Restaurar dados) ou na versão web de outro dispositivo ou navegador (Gerenciamento de dados > Restaurar dados > [Restaurar]) para continuar usando seus destaques, notas e mais.', // 다른 기기의 앱·웹에서 복구해 이어 쓰기
    // 기록 보관 안내·책임 안내(backupNotice1~3)는 사용자와 정한 문구. 뜻을 바꾸지 않고 정중하게 옮겼다
    backupNoticeTitle: 'Leia, por favor: como guardar seus registros',
    backupNotice1: 'Seus destaques, notas, marcadores e registros de leitura ficam salvos apenas neste navegador, neste dispositivo; eles não são guardados em nosso servidor. Eles podem se perder se você apagar os dados do site no navegador, se o dispositivo ficar sem espaço ou se você trocar de dispositivo ou de navegador, e os registros perdidos não podem ser recuperados. O Safari no iPhone e no iPad também pode apagá-los se o site não tiver sido adicionado à Tela de Início e não for aberto por mais de 7 dias.',
    backupNotice2: 'Para não perder seus registros, faça backup regularmente e guarde os arquivos em um lugar seguro, como um computador ou um armazenamento na nuvem. Se passarem 7 dias desde o último backup, um aviso aparecerá no topo da tela.',
    backupNoticeSync: 'Se você ativar a sincronização com o Google Drive (no alto de Configurações → Gerenciamento de dados), seus registros também ficam salvos no seu próprio Google Drive e você pode continuar nos seus outros dispositivos. Enquanto a sincronização estiver ativada e tiver sido feita nos últimos 7 dias, o aviso de backup não aparece. Mesmo assim, guardar também os arquivos de backup é mais seguro.',
    backupNotice3: 'Fazer os backups e guardar os arquivos fica sob sua responsabilidade. Não podemos recuperar registros perdidos sem backup e pedimos, gentilmente, sua compreensão de que essa responsabilidade é sua.',
    reminderNever: 'Alguns dos seus registros ainda não têm backup. Faça um backup para não perdê-los.',
    reminderDays: (n) => `Já se passaram ${n} dias desde o seu último backup. Faça um backup para não perder seus registros.`,
    reminderBackup: 'Fazer backup',
    reminderLater: 'Mais tarde',
    restoreTitle: 'Restaurar dados', // menu_db_restore
    restoreHint: 'Restaura um backup. Você também pode escolher um arquivo de backup do aplicativo Android (lifovebible_backup_….db ou lifovebible_autobackup.db em Download/LifoveBible, ou lifovebible de versões antigas).', // text_pref_db_restore_summary에 웹 설명을 붙임
    restoreRun: 'Restaurar', // menu_db_restore_run
    restoreMerge: ['Mesclar (recomendado)', 'Mantém seus dados atuais e acrescenta o que só está no backup ou foi alterado depois nele. Você escolhe as notas que forem diferentes.'], // restore_mode_merge
    restoreReplace: ['Substituir', 'Apaga seus dados atuais e usa o backup no lugar. Seus marcadores ficam se o backup não tiver nenhum.'], // restore_mode_replace에서 위젯 문장을 뺌
    restoreInProgress: 'Restaurando dados...', // text_restore_in_progress
    restoreDone: 'Restauração de dados concluída', // text_restore_successfully
    restoreFailed: 'Falha na restauração dos dados!', // text_restore_failed
    restoreNotBackup: 'Este não é um arquivo de backup do Lifove Bible. Seus dados atuais não foram alterados.',
    restoreNewer: 'Este backup foi feito por uma versão mais nova do Lifove Bible. Tente novamente depois que a versão web for atualizada. Seus dados atuais não foram alterados.', // text_restore_newer_backup을 웹에 맞게
    mergeDone: (u, m, r, b) => `Backup mesclado.\nTrazido do backup: ${u} destaque(s), ${m} nota(s), ${r} marca(s) de leitura, ${b} marcador(es).`, // restore_merge_done
    mergeNothing: 'Não há nada novo no backup. Seus dados atuais já estão em dia.', // restore_merge_nothing
    mergeConflicts: (n) => `${n} nota(s) estão diferentes entre este dispositivo e o backup. Escolha cada uma.`, // restore_merge_conflicts(celular → dispositivo)
    conflictTitle: (i, n) => `Escolher nota (${i}/${n})`, // memo_conflict_title
    conflictLocal: 'Este dispositivo', // memo_conflict_local(Este celular)
    conflictBackup: 'Backup', // memo_conflict_backup
    conflictOther: 'Outro dispositivo', // sync memo conflict (web first)
    conflictDeleted: '(excluída)', // memo_conflict_deleted(앱 7.7)
    conflictStoppedSync: 'As notas que você não escolheu ficam por enquanto com a versão deste aparelho. Vamos perguntar de novo na próxima sincronização.', // memo_conflict_stopped_sync
    syncOtherBooks: (list) => `Chegaram notas novas em outros cadernos de notas: ${list}. Troque o caderno na lista de notas para vê-las.`, // text_sync_other_books
    dmDownloadHint: 'Baixe, atualize ou exclua Bíblias, comentários e dados interlineares.', // text_pref_data_manage_summary
    importRowHint: 'Adicione arquivos de Bíblia que você tem (.lfa, .bdf) ou arquivos .lifove enviados de outro dispositivo e gerencie as Bíblias adicionadas',
    syncTitle: 'Sincronização com o Google Drive',
    syncRowOff: 'Desativada',
    syncRowOn: (email) => `Ativada · ${email}`,
    syncRowOnNoEmail: 'Ativada',
    syncAbout: 'Salva seus destaques, notas, cadernos de notas, marcadores, registros de leitura e a ordem das traduções no seu Google Drive e os mantém iguais nos seus outros dispositivos. Ative com a mesma conta do Google no app para Android (7.7 ou posterior) e na versão web em outros navegadores para continuar de onde parou. No Drive, é usada apenas uma pasta própria deste app; os outros arquivos do seu Drive não são lidos.',
    syncOn: 'Usar sincronização',
    syncOnHint: 'Ao ativar, escolha uma conta do Google. Os registros deste navegador e os do seu Drive são combinados.',
    syncAccount: (email) => `Conta: ${email}`,
    syncLast: (when) => `Última sincronização: ${when}`,
    syncNever: 'Ainda não sincronizado.',
    syncNow: 'Sincronizar agora',
    syncRunning: 'Sincronizando…',
    syncDone: 'Sincronização concluída.',
    syncNewer: 'Não foi possível ler alguns registros de outro dispositivo porque o app dele é uma versão mais nova. Eles serão sincronizados depois que a versão web for atualizada.',
    syncLeft: (n) => `Ainda há ${n} nota(s) para escolher. Os registros deste dispositivo só são enviados depois que você escolher todas.`,
    syncFailed: (msg) => `Não foi possível sincronizar. Verifique sua conexão com a internet. (${msg})`,
    syncSignInFailed: 'Não foi possível entrar no Google. Verifique se os pop-ups não estão bloqueados.',
    syncOffDone: 'Sincronização desativada. Os registros no seu Drive e neste dispositivo continuam como estão.',
    syncWebNote: 'Na versão web, o login do Google dura só uma hora. Ao abrir a versão web e depois de uma hora, toque uma vez em [Sincronizar] no alto da tela. Depois disso, as alterações são sincronizadas automaticamente.',
    syncLogTitle: 'Detalhes (registro da sincronização)',
    syncPaused: 'A sincronização com o Google Drive está pausada.',
    syncResume: 'Sincronizar',
    syncConflicts: (n) => `${n} nota(s) sincronizada(s) estão diferentes.`,
    syncChoose: 'Escolher',
    syncFilesTitle: 'Arquivos de traduções no seu Drive',
    syncFilesHint: 'As traduções que não podem ser baixadas do servidor (as que você adicionou, as pagas) são enviadas ao seu Drive como arquivos para que seus outros dispositivos também possam baixá-las. Elas ocupam espaço no seu Drive. Excluir uma tradução neste dispositivo não exclui o arquivo dela no seu Drive.',
    syncFilesSummary: (n, mb) => `${n} tradução(ões), ${mb} MB`,
    syncFilesNone: 'Não há arquivos de traduções no seu Drive.',
    syncFilesUnknown: 'Aparece depois de sincronizar.',
    syncFileDeleteAsk: (name) => `${name}: arquivos excluídos do seu Drive não poderão ser baixados de novo nos seus outros dispositivos. Excluir?`,
    syncFileDeleteAskPlain: (name) => `Excluir o arquivo ${name} do seu Drive?`,
    syncFileDeleted: (name) => `O arquivo ${name} foi excluído do seu Drive.`,
    syncFilesAsk: (names) => `Baixar também neste dispositivo os arquivos de traduções enviados dos seus outros dispositivos?\n${names}`,
    syncFileReplaceAsk: (name) => `Seu Drive tem um arquivo ${name} adicionado depois em outro dispositivo. Substituir o arquivo deste dispositivo por ele?`,
    syncGet: 'Baixar',
    syncReplace: 'Substituir',
    syncFilesFailed: (msg) => `Não foi possível sincronizar os arquivos de traduções. (${msg})`,
    syncFilesWaiting: (n) => `${n} tradução(ões) ainda não enviada(s) será(ão) enviada(s) em uma rede sem cobrança de dados, como Wi-Fi. No celular, tocar em [Sincronizar agora] envia na hora (exceto quando se sabe que você está usando dados móveis).`,
    syncFileReplaceConfirm: (name) => `${name} já está neste dispositivo. Ao baixar, ele será substituído pelo do seu Drive. Baixar?`,
    syncFileIncomplete: '(ainda não enviado por completo)',
    syncUpload: 'Enviar ao Drive', // 동기화 창 역본 파일: 이 기기에만 있는 것을 다시 올리기(앱 9zx)
    syncFileLocal: '(só neste dispositivo)',
    syncFilesNotReady: (names) => `Não baixado porque outro dispositivo ainda está enviando: ${names}`,
    syncPositionAsk: (device, ref) => `Em ${device} você estava lendo ${ref}. Ir para lá?`,
    syncAskPos: 'Perguntar se você quer ir para onde estava lendo em outro aparelho',
    syncGo: 'Ir',
    syncVersionsAsk: (names) => `Baixar neste dispositivo as traduções que você tem em outros dispositivos?
${names}`,
    conflictBoth: 'Ambas', // memo_conflict_both
    conflictApplyRest: (n) => `Fazer o mesmo com as ${n} restantes`, // memo_conflict_apply_rest
    conflictDone: 'Escolha das notas concluída.', // memo_conflict_done
    conflictStopped: 'As notas que você não escolheu ficaram com a versão deste dispositivo.', // memo_conflict_stopped
  },
  // 프랑스어: 앱에 values-fr가 없어 위 en 블록을 새로 번역했다(2026-11-27). 키 주석의 앱 이름은 en 블록 참고.
  // ? ! : 앞은 프랑스어 띄어쓰기대로 줄바꿈 없는 공백( )이라 그 앞에서 줄이 끊기지 않는다. 존댓말(vous)
  fr: {
    listLoading: 'Chargement de la liste…',
    ilMenu: 'Interlinéaire', // menu_interlinear
    ilButton: 'Interlinéaire', // 절 동작 바 단추(좁아 짧게)
    ilText: 'Autres versions', // menu_interlinear_text
    ilLayers: 'Éléments d’analyse', // menu_interlinear_layers
    ilMoveUp: 'Monter', // interlinear_move_up
    ilMoveDown: 'Descendre', // interlinear_move_down
    ilParallel: 'Bibles et commentaires parallèles', // menu_interlinear_parallel
    ilEmpty: 'Aucune donnée interlinéaire pour le moment. Touchez ici pour la télécharger.', // text_interlinear_empty
    ilNoMemo: 'Ce verset est numéroté différemment de l’écran de lecture ; impossible d’y écrire un mémo ici.', // text_interlinear_no_memo
    ilNoDict: 'Dictionnaire non installé. Téléchargez-le dans « Télécharger textes et éléments d’analyse ».', // text_interlinear_no_dict
    ilFullscreen: 'Plein écran', // text_interlinear_fullscreen
    cmtMenu: 'Commentaire', // menu_commentary
    cmtButton: 'Commentaire', // text_interlinear_commentary_button(동작 바는 자리가 좁아 짧은 것)
    cmtNone: 'Aucun commentaire pour ce verset.', // text_commentary_none
    cmtChapter: 'Introduction du chapitre', // text_commentary_chapter_intro
    cmtBook: 'Notes sur le livre', // text_commentary_book_intro
    cmtPref: 'Commentaires', // text_pref_commentary
    cmtPrefNone: 'Aucun sélectionné', // text_pref_commentary_none
    cmtPrefDialog: 'Commentaires dans la fenêtre (celui du haut en premier)', // text_pref_commentary_dialog
    groupCmt: 'Réglages des fenêtres de commentaire et d’interlinéaire', // text_title_pref_commentary
    popupBg: 'Fond des fenêtres de commentaire, interlinéaire et dictionnaire', // text_pref_popup_bg
    popupBgSame: 'Identique à la lecture', // text_popup_bg_same
    popupBgSlight: 'Légèrement différent', // text_popup_bg_slight
    popupBgStrong: 'Nettement différent', // text_popup_bg_strong
    dictPos: 'Position du dictionnaire interlinéaire', // text_pref_dict_position
    dictPosTop: 'Haut de l’écran de lecture', // text_dict_pos_top
    dictPosPopup: 'Juste au-dessus de la fenêtre', // text_dict_pos_popup
    dictPosBottom: 'Bas de l’écran de lecture', // text_dict_pos_bottom
    popupHeight: 'Hauteur maximale de la fenêtre', // text_pref_commentary_height
    popupFixed: 'Hauteur fixe de la fenêtre', // text_pref_commentary_fixed
    popupFixedHint: 'Activé : s’ouvre toujours à la hauteur choisie, quelle que soit la longueur. Désactivé : seulement la hauteur du texte, jusqu’à la hauteur choisie.', // text_pref_commentary_fixed_summary
    popupCross: 'Passer au chapitre suivant ou précédent', // text_pref_commentary_cross
    popupCrossHint: 'Quand ◀ ▶ n’a plus de notes dans ce chapitre, l’écran de lecture passe au chapitre précédent ou suivant qui en a.', // text_pref_commentary_cross_summary
    popupPlace: 'Garder le verset juste au-dessus de la fenêtre', // text_pref_commentary_place
    popupPlaceHint: 'En changeant de verset avec ◀ ▶ ou un lien, fait défiler le texte pour que ce verset reste juste au-dessus de la fenêtre.', // text_pref_commentary_place_summary
    cmtNoMoreChapter: 'Plus aucun commentaire dans les autres chapitres.', // text_commentary_no_more_chapter
    ilNoMoreChapter: 'Plus de texte original dans les autres chapitres.', // text_interlinear_no_more_chapter
    cmtGoVerse: 'Aller au verset', // text_commentary_go_verse
    cmtOriginal: 'Original', // text_commentary_original_tab
    ilDownload: 'Télécharger textes et éléments d’analyse', // text_interlinear_download
    ilCommons: 'Commun (dictionnaires)', // text_interlinear_commons
    ilSecInterlinear: 'Interlinéaire', // text_dl_tab_interlinear(받기 창의 묶음 제목, 앱은 데이터 관리 탭)
    ilSecOther: 'Autres (recherche)', // text_dl_tab_other(외경·번호가 다른 본문 등 연구용 본문)
    dlTabBible: 'Bibles',
    dlTabCommentary: 'Commentaires',
    dlEmpty: 'Aucun résultat',
    dlSearchHint: 'Rechercher par nom ou code',
    dlStates: ['Tout', 'Téléchargés', 'Mise à jour disponible', 'Non téléchargés'],
    dlUpdates: (n) => `${n} mises à jour`,
    dlUpdateAll: 'Tout mettre à jour',
    dlAllLangs: 'Toutes les langues', // text_dl_all_languages
    dlLangOther: 'Autres', // text_dl_lang_other
    dlGet: (n, s) => `Télécharger ${n} (${s})`, // text_dl_get
    dlGetNone: 'Choisissez quoi télécharger', // text_dl_get_none
    dlLongPress: 'Appuyez longuement (ou faites un clic droit) sur un élément téléchargé pour en sélectionner plusieurs et les supprimer', // text_dl_long_press_delete
    dlDeleteN: (n, s) => `Supprimer ${n} (${s})`, // text_dl_delete_n
    dlDeleteNone: 'Choisissez les éléments à supprimer', // text_dl_delete_none
    dlDeleteMany: (n) => `Supprimer ${n} éléments de cet appareil ?`, // text_dl_delete_many_confirm
    dlDeletedN: (n) => `${n} supprimés`, // text_dl_deleted_n
    ilGet: (n) => `Télécharger (${n})`, // text_interlinear_get
    ilOtOriginal: 'Original de l’Ancien Testament', // text_interlinear_ot_original
    ilNtOriginal: 'Original du Nouveau Testament', // text_interlinear_nt_original
    ilGetOriginal: (s) => `Téléchargez les données de l’${s}.`, // text_original_get
    ilInstalled: 'Installé', // text_interlinear_installed
    ilDeleteConfirm: (name) => `Supprimer « ${name} » de cet appareil ?`, // text_interlinear_delete_confirm
    ilDeleteWith: (n) => `${n} élément(s) d’analyse basé(s) dessus sera/seront aussi supprimé(s).`, // text_interlinear_delete_with
    ilDeleted: 'Supprimé', // text_interlinear_deleted
    ilUpdate: 'Mise à jour disponible', // text_interlinear_update
    dlUpdate: 'Mise à jour disponible', // 성경다운로드의 받아 둔 역본 업데이트(원문분해 ilUpdate와 같은 문구)
    ilNeedText: 'Sélectionnez aussi le texte original', // text_interlinear_need_text
    ilListFailed: (msg) => `Impossible de charger la liste : ${msg}`, // text_interlinear_list_failed
    ilDone: (n) => `${n} fichier(s) téléchargé(s)`, // text_interlinear_done
    ilFailed: (msg) => `Échec du téléchargement : ${msg}`, // text_interlinear_failed
    ilLoading: 'Chargement de la liste…', // text_interlinear_loading
    ilDownloading: (i, n) => `Téléchargement ${i}/${n}`, // text_interlinear_downloading
    ilBack: 'Retour au texte biblique',
    ilNoVerse: 'Aucune donnée d’analyse du texte original pour ce verset',
    ilStorage: 'Les fichiers ne peuvent pas être conservés à cette adresse, donc le téléchargement est impossible (https uniquement).',
    listFailed: 'Impossible de charger la liste des Bibles',
    downloading: 'Téléchargement...',
    missingVerse: '(Aucun)',
    ot: 'Ancien Testament',
    nt: 'Nouveau Testament',
    textSize: 'Taille du texte',
    smaller: 'Plus petit',
    larger: 'Plus grand',
    prev: 'Chapitre précédent',
    next: 'Chapitre suivant',
    pickBook: 'Choisir un livre',
    pickChapter: 'Choisir un chapitre',
    pickVerse: 'Choisir un verset',
    versePos: (now, last) => `Verset ${now} sur ${last}`,
    readCheck: 'Marquer ce chapitre comme lu',
    checkedAsRead: 'Marqué comme lu.',
    uncheckedRead: 'Marque de lecture retirée.',
    checkedAllTrans: 'Marquer comme lu dans les versions choisies',
    uncheckedAllTrans: 'Retirer la marque de lecture des versions choisies',
    readCheckFailed: "Impossible d'enregistrer la marque de lecture",
    readStats: 'Statistiques de lecture',
    statsTotal: 'Tout',
    statsValue: (read, total, pct) => `${read} / ${total} · ${pct} %`,
    statsReset: 'Réinitialiser les lectures',
    statsResetConfirm: (name) => `Effacer toutes les marques de lecture de ${name} ?`,
    statsResetDone: 'Statistiques de lecture réinitialisées',
    backToBooks: 'Livres',
    close: 'Fermer',
    version: 'Version',
    pickVersions: 'Bibles et commentaires parallèles', // menu_interlinear_parallel(앱 통합 보기와 같은 이름, 2026-12-19 JC)
    pickOneVersion: 'Bible principale', // menu_interlinear_text(앱 통합 보기와 같은 이름, 2026-12-19 JC)
    mainBibleIs: (name) => `Bible principale : ${name}`, // text_main_bible_is(함께 읽을 성경 창 맨 위 고정 줄)
    parallelClearAll: 'Tout désélectionner', // text_parallel_clear_all
    colorTitle: 'Couleur du texte de la version', // color_dialog_ver_text_color(함께 읽을 성경 창의 색 점)
    colorDefault: 'Par défaut', // alert_dialog_basic
    colorSaveAsk: 'Enregistrer les modifications de couleur et de style du texte ?', // text_color_save_changes
    colorDiscard: 'Ne pas enregistrer', // memo_discard_changes
    styleShortName: 'Nom court', // text_style_short_name
    styleShortHelp: 'Affiché devant les lignes de cette Bible. Laissez vide pour utiliser le nom complet.', // text_style_short_name_help(웹 화면 이름이 없는 '통합 보기에서'는 뺌)
    styleBold: 'Gras', // text_style_bold
    styleItalic: 'Italique', // text_style_italic
    styleSize: (n) => `Taille ${n} %`, // text_style_size
    styleBox: (n) => `Hauteur max. du cadre ${n} %`, // text_style_box_height
    fontDefault: 'Par défaut (police de l’appareil)', // text_style_font_default(웹은 기기)
    fontLabel: 'Police', // text_style_font
    fontTitle: 'Choisir une police', // text_font_title
    fontImport: 'Charger depuis un fichier (.ttf, .otf)', // text_font_import
    fontImportFailed: 'Ce n\'est pas un fichier de police ou il est illisible.', // text_font_import_failed
    fontDeleteConfirm: (name) => `Supprimer le fichier de la police ${name} de cet appareil ? Les Bibles qui l'utilisent reviendront à la police par défaut.`, // text_font_delete_confirm
    fontKindSerif: 'Avec empattement', // text_font_kind_serif
    fontKindSans: 'Sans empattement', // text_font_kind_sans
    fontKindHand: 'Manuscrite', // text_font_kind_hand
    fontGroupLatin: 'Alphabet latin (anglais, langues européennes, etc.)', // text_font_group_latin
    fontGroupCyrillic: 'Alphabet cyrillique (russe, etc.)', // text_font_group_cyrillic
    fontOther: 'Polices d\'autres langues', // text_font_other_languages
    fontShowOther: 'Afficher les polices d\'autres langues', // text_font_show_other_languages
    parNames: 'Noms des Bibles parallèles', // text_pref_parallel_names(앱 parallel_names_preference)
    parNamesPos: 'Position du nom', // text_pref_parallel_names_pos
    parNamesHelp: 'Dans l’écran de lecture et la vue interlinéaire, indique à quelle version appartient chaque ligne, de la Bible principale et des Bibles parallèles. Affiché seulement quand une Bible parallèle est ouverte.', // text_pref_parallel_names_summary('통합 보기' 자리를 본문 화면과 원문분해보기로, 2026-12-21 역본명 보이기를 대신함)
    parNamesLink: (v) => `Noms des Bibles : ${v}`, // text_parallel_names_link
    parNamesWhens: { 0: 'Ne pas afficher', 1: 'Premier verset du chapitre seulement', 3: 'Une fois par écran', 2: 'Chaque verset' }, // entries_parallel_names(값 0·1·3·2)
    parNamesWheres: { inline: 'Devant le texte', line: 'Sur une ligne au-dessus' }, // entries_parallel_names_pos
    barBottom: 'Barre livre/chapitre en bas',
    viewerSettings: 'Réglages de lecture',
    groupScreen: "Disposition de l'écran",
    settingsMenu: 'Réglages',
    prefThemeText: 'Thème et texte',
    prefMemo: 'Réglages des notes',
    prefList: 'Gestion des listes',
    groupReading: 'Historique de lecture',
    back: 'Retour',
    prefMenu: 'Réglages du menu',
    menuMain: 'Menu principal',
    menuAlwaysShown: '(toujours affiché)',
    menuReset: 'Par défaut',
    menuMainHint: 'Choisissez les éléments affichés dans le menu ☰ et faites glisser = à droite pour les ordonner. Les éléments (toujours affiché) ne peuvent pas être masqués.',
    menuReverse: 'Inverser le menu principal si la barre est en bas', // 앱 text_pref_menu_reverse
    menuReverseHint: 'Quand la barre livre/chapitre est en bas, le menu ☰ s’affiche dans l’ordre inverse, son premier élément juste au-dessus de la barre.', // 앱 text_pref_menu_reverse_summary
    menuIcons: 'Afficher en icônes', // 앱 text_pref_menu_icons
    quickMenu: 'Menu rapide', // 웹에만(2026-12-19 JC)
    quickMenuHint: 'Choisissez ce qui va dans la barre livre/chapitre. Avec une seule fonction, son bouton est directement dans la barre ; avec deux ou plus, le bouton ⚡\uFE0E les affiche sur une ligne. Faites glisser = à droite dans la liste Utilisés pour changer l’ordre. Ce que vous cochez dans les groupes ci-dessous passe à la fin de Utilisés quand vous touchez Regrouper les cochés. Sans aucune, le bouton est masqué.',
    quickSettings: 'Réglages du menu rapide',
    quickDrag: 'Changer l’ordre',
    quickHelp: "Aide du menu rapide",
    dataInfo: "Description des données",
    // 퀵 메뉴 설정 줄마다 ? 설명(2026-12-20 JC, 앱 quick_menu_descriptions와 같은 뜻, 웹 기능에 맞춤)
    quickAbout: {
      search: "Ouvre la recherche dans la Bible.",
      text: "Ouvre la fenêtre pour choisir la Bible que vous lisez comme texte principal.",
      parallel: "Ouvre la fenêtre pour choisir les Bibles parallèles et les commentaires.",
      parallel_on: "Masque les Bibles parallèles, commentaires et textes interlinéaires choisis sans les désélectionner, ou les affiche de nouveau. Un œil indique qu’ils sont masqués ; un œil barré, qu’ils sont affichés.",
      original: "Ouvre ce chapitre en interlinéaire.",
      font: "Ouvre un curseur de taille du texte. Faites-le glisser ou touchez + / − pour la changer.",
      memo: "Active ou désactive le mode mémo. Tant qu’il est actif, touchez un verset pour écrire un mémo tout de suite. Une icône barrée indique qu’il est actif.",
      bookmark: "Ajoute le verset actuel aux signets. S'il a déjà un signet, l'icône est colorée et un toucher retire le signet.",
      layers: "Ouvre la fenêtre pour choisir les éléments d’analyse du texte interlinéaire. N’apparaît que si vous avez des données interlinéaires.",
      line_gap: "Change l'interligne dans l'ordre : serré → normal → un peu large → large → très large.",
      verse_gap: "Change l'espace entre les versets dans l'ordre, d'aucun à très large.",
      memo_mark: "Quand les notes sont masquées, affiche un crayon à côté du numéro des versets qui ont une note. Une icône barrée indique que c'est actif.",
      night: "Passe aux couleurs de nuit (fond sombre, texte plus doux, couleurs des notes et du surlignage atténuées) et les boutons les suivent ; en le désactivant, vous retrouvez vos couleurs. Tant qu’il est activé, le bouton de la barre affiche une lune. Une icône barrée signifie qu’il est activé.",
      theme_next: "Passe au thème suivant, dans l'ordre. L'icône montre les couleurs de fond et de texte du thème suivant.",
      bookmarks: "Ouvre la liste des signets.",
      highlights: "Ouvre la liste de vos surlignages.",
      memos: "Ouvre la liste de vos notes.",
      read_table: "Ouvre les statistiques de lecture de la Bible.",
      download: "Ouvre la fenêtre de téléchargement sur le dernier onglet utilisé, où vous pouvez télécharger, mettre à jour et supprimer Bibles, commentaires, textes originaux et d’étude.",
      fullscreen: "Passe le navigateur en plein écran en masquant la barre d’adresse et les barres système. Touchez de nouveau ou revenez en arrière pour quitter. Une icône barrée indique que c’est actif.",
      keep_on: "Empêche l'écran de s'éteindre pendant la lecture. Une icône barrée indique que c'est actif.",
      nav: "Change dans l'ordre les boutons de déplacement affichés (écran, chapitre, historique).",
      swipe: "Faites glisser le texte sur le côté pour aller au chapitre précédent ou suivant. Une icône barrée indique que c'est actif.",
      swipe_anim: "Active ou désactive l'animation quand vous balayez pour changer de chapitre. Une icône barrée indique que c'est actif.",
      audio_read: "Quand la Bible audio ou la lecture vocale termine un chapitre, il est marqué comme lu. Une icône barrée indique que c'est actif.",
      divider: "Trace une fine ligne entre les versets. Une icône barrée indique que c'est actif.",
      words_ltr: "Active ou désactive le placement depuis la gauche des mots originaux de droite à gauche, comme l'hébreu. Une icône barrée indique que c'est actif. Activé par défaut si la langue de l'appareil (navigateur) se lit de gauche à droite.",
      scroll_handle: "Active ou désactive le cercle (poignée de défilement) qui fait défiler tout l’écran quand des cadres de commentaire ou d’interlinéaire sont affichés. Une icône barrée indique que c’est actif.",
      ruby: 'Fait tourner la taille de la prononciation (pinyin, furigana) : désactivé, 50 %, 60 %, 70 %, 80 %, puis de nouveau désactivé. Apparaît si vous avez téléchargé 和合本简体拼音 ou 口語訳(ふりがな).',
      app_font: 'Fait défiler la police de l’app : Désactivé → Textes de l’app (menus, listes et fenêtres dans la police de la Bible principale) → Toutes les versions aussi (Bibles parallèles, textes interlinéaires et commentaires aussi). Comme Thème et texte › Police de l’app.',
      bar_bottom: "Place la barre livre/chapitre en bas ou en haut de l’écran. La flèche montre où elle ira.",
      verse_after_book: "Choisit si la fenêtre des versets s’ouvre juste après le choix du livre et du chapitre avec le bouton du livre. Une icône barrée indique que c’est actif.",
      one_column: "Avec plusieurs versions, passe d’une colonne (l’une sous l’autre) à plusieurs colonnes (côte à côte). Une icône à deux colonnes indique une colonne maintenant ; touchez-la pour plusieurs.",
      par_names: "Passe au choix suivant pour l’affichage des noms des Bibles parallèles (jamais, premier verset du chapitre, une fois par écran, chaque verset) et vous l’indique.",
      par_names_pos: "Place les noms des Bibles parallèles avant le texte ou sur une ligne au-dessus du verset, et vous l’indique.",
      settings: "Ouvre les Réglages.",
      quick: "Ouvre ces réglages du menu rapide, pour le modifier directement depuis la barre.",
    },
    quickMemo: 'Mode notes activé/désactivé', // 웹에만(퀵 메뉴)
    quickOnOff: (n, on) => `${n} : ${on ? 'activé' : 'désactivé'}`, // 앱 text_quick_on/off(퀵 메뉴 설정 단추 안내)
    nightMode: "Mode nuit", // 앱 퀵 메뉴 이름(quick_menu_entries)
    themeNext: "Thème suivant",
    keepOn: "Garder l'écran allumé",
    quickKeepOpen: 'Garder le menu rapide ouvert après avoir touché un bouton', // text_quick_keep_open
    quickInUse: 'Utilisés', // text_quick_in_use
    quickGroups: ['Bibles et originaux', 'Texte et couleurs', 'Notes', 'Aides à la lecture', 'Écran et commandes', 'Listes et écrans'], // text_quick_group_*
    quickRemoveUnchecked: 'Retirer les décochés', // text_quick_remove_unchecked
    quickGather: 'Regrouper les cochés', // text_quick_checked_first
    quickFullscreen: "Lecture plein écran",
    bookmarkRemoved: (ref) => `Signet retiré : ${ref}`, // text_bookmark_removed
    keepOnFailed: "Ce navigateur ne peut pas garder l’écran allumé.", // 웹에만(Screen Wake Lock이 안 될 때)
    parallelToggle: 'Afficher/masquer les Bibles parallèles', // 앱 menu_parallel_toggle(퀵 메뉴)
    quickNone: 'Aucune (bouton masqué)', // 아무것도 고르지 않았을 때 메뉴 설정 줄 아래
    menuDragItem: (name) => `Déplacer ${name} (glisser ou touches ↑ ↓)`,
    oneColumnHint: "Désactivé, les versions sont placées côte à côte sur deux colonnes ou plus selon la largeur de l'écran.",
    versionBookNames: 'Noms de la Bible elle-même',
    versionBookNamesHint: "Utiliser les noms des livres enregistrés dans le fichier de la Bible, s'il en contient. Avec plusieurs versions, la première décide.",
    fontColor: 'Couleur du texte',
    bgColor: 'Couleur du fond',
    theme: 'Thème',
    themeCustom: 'Personnalisé',
    themeExtra: 'Changer aussi les couleurs des notes et du surlignage',
    readerThemes: { black: 'Noir', darkgray: 'Gris foncé', navy: 'Bleu nuit', white: 'Blanc', sepia: 'Sépia', lightgray: 'Gris clair', green: 'Vert apaisant' },
    memoColor: 'Couleur des notes',
    colorSample: 'Au commencement, Dieu créa les cieux et la terre.',
    colorReset: 'Couleurs par défaut',
    groupHighlight: 'Réglages du surlignage',
    hlStyle: 'Style du surlignage',
    hlStyleHint: "Choisissez l'apparence des versets surlignés. Vous pouvez en choisir plusieurs.",
    hlStyles: ['Fond surligné', 'Souligné', 'Couleur du texte', 'Gras'],
    hlColor: 'Couleur du surligneur',
    hlTextColor: 'Couleur du soulignement/texte',
    hlNeedOne: 'Choisissez au moins un style de surlignage.',
    groupNav: 'Navigation et toucher',
    navBar: 'Afficher les boutons de navigation',
    navBarHint: 'Afficher des boutons de déplacement sur le texte.',
    navPos: 'Position des boutons de navigation',
    navPositions: {
      'right-middle': 'Milieu à droite',
      'right-bottom': 'En bas à droite',
      'left-middle': 'Milieu à gauche',
      'left-bottom': 'En bas à gauche',
    },
    lineSpacing: 'Interligne', // text_pref_linespacing_preferences(앱 entries_line_spacing)
    lineSpacings: ['Serré', 'Normal', 'Un peu large', 'Large', 'Double'],
    verseSpacing: 'Espace entre les versets', // text_pref_versespacing_preferences
    verseSpacings: ['Aucun (comme l’interligne)', 'Serré', 'Normal', 'Un peu large', 'Large', 'Très large'],
    verseDivider: 'Séparateur de versets', // text_pref_versedivider
    verseDividerHint: 'Affiche une ligne entre les versets.',
    wordsLtr: 'Mots originaux de gauche à droite',
    wordsLtrHint: 'Place aussi les mots de l\'original écrits de droite à gauche, comme l\'hébreu, avec le premier à gauche (les lettres de chaque mot ne changent pas). La valeur initiale suit la langue de l\'appareil (navigateur). En mode automatique, la position du numéro et l\'alignement suivent ce réglage.',
    rubySize: 'Afficher la prononciation', // 앱 text_pref_ruby(설정 '발음 표시' 크기)
    rubySizeHint: 'Si vous avez téléchargé 和合本简体拼音 ou 口語訳(ふりがな), le texte affiche le pinyin au-dessus de la Version de l\'Union chinoise (simplifiée) et les furigana au-dessus de la Bible japonaise en langue courante. Choisissez la taille par rapport au texte, ou Désactivé.', // 앱 text_pref_ruby_summary
    rubyOff: 'Désactivé', // 앱 text_ruby_off
    appFont: 'Police de l’app', // 앱 text_pref_app_font(2027-01-01 JC)
    appFontHint: 'Utilise la police définie pour la Bible principale (dans la fenêtre de son point de couleur) pour les menus, listes et fenêtres. Avec « Toutes les versions aussi », les Bibles parallèles, les textes interlinéaires et les commentaires l’utilisent aussi. Si la Bible principale n’a pas de police, la police par défaut reste.',
    appFontOptions: ['Désactivé', 'Textes de l’app', 'Toutes les versions aussi'], // off · ui · all
    appFontNone: (n) => `La Bible principale (${n}) n’a pas de police. Touchez son point de couleur pour en choisir une.`,
    scrollHandle: "Poignée de défilement", // text_scroll_handle
    scrollHandleHint: "Quand des cadres de commentaire ou d’interlinéaire sont à l’écran, un petit cercle apparaît. Faites-le glisser pour faire défiler tout l’écran au lieu du cadre. Appuyez longuement pour le déplacer, ou déposez-le sur la corbeille en bas pour le désactiver.", // text_scroll_handle_summary
    scrollHandleRemoved: "Poignée de défilement désactivée. Vous pouvez la réactiver dans le menu rapide ou les Réglages.", // text_scroll_handle_removed
    numSide: 'Position du numéro de verset',
    numSides: { auto: 'Automatique (à droite pour les Bibles de droite à gauche)', left: 'Gauche', right: 'Droite' },
    verseAlign: 'Alignement des versets',
    verseAligns: {
      auto: 'Automatique (à droite pour les Bibles de droite à gauche)', left: 'À gauche', right: 'À droite',
      center: 'Centré',
    },
    navBarOptions: {
      1: 'Masquer la barre de navigation',
      2: 'Versets seulement',
      3: 'Chapitres seulement',
      5: 'Historique seulement',
      4: 'Versets, chapitres',
      6: 'Versets, historique',
      7: 'Chapitres, historique',
      8: 'Versets, chapitres, historique',
    },
    navUnit: 'Déplacement avec haut/bas',
    navUnits: { verse: "D'un verset", page: "D'un écran (versets)", chapter: "D'un chapitre" },
    swipeChapter: 'Balayer pour changer de chapitre',
    swipeChapterHint: "Balayez le texte vers la gauche ou la droite pour aller au chapitre suivant ou précédent. Désactivez si le chapitre change alors que vous vouliez seulement faire défiler.",
    swipeAnim: 'Animation du changement de chapitre', // text_pref_swipe_anim(앱 8.0.9). 웹은 옆 장을 미리 그리지 않아 '손을 떼면 들어옵니다'
    swipeAnimHint: 'Quand vous balayez pour changer de chapitre, le chapitre suit votre doigt et le suivant arrive quand vous relâchez. Un geste rapide change de chapitre même avec un court balayage. Désactivez si l’animation saccade sur un appareil lent.',
    verseAfterBook: 'Choisir le verset après le livre', // text_pref_verse_after_book
    verseAfterBookHint: 'Après avoir choisi un livre et un chapitre avec le bouton du livre, ouvre aussi la sélection du verset', // text_pref_verse_after_book_summary
    newsUpdateTitle: 'Mises à jour des données', // text_news_update_title
    noticeTitle: 'Avis',
    fullNotice: 'Voir tous les avis',
    newsBibleUpdates: (n) => `Mises à jour des Bibles et commentaires : ${n}`, // text_news_bible_updates
    newsLayerUpdates: (n) => `Mises à jour des données interlinéaires : ${n}`, // text_news_layer_updates
    updateNotice: 'Avis de mise à jour des données', // text_pref_update_notice
    updateNoticeHint: 'Vérifie une fois par semaine à l’ouverture de l’application et vous prévient dans l’écran de lecture s’il y a des données bibliques ou interlinéaires à mettre à jour', // text_pref_update_notice_summary
    ttsPlay: 'Lire un chapitre (TTS)',
    ttsPlayVerse: 'Lire à partir du verset choisi (TTS)',
    ttsSpeed: (rate) => `Vitesse de lecture ${rate}`,
    ttsPause: 'Pause',
    ttsResume: 'Reprendre',
    ttsStop: 'Arrêter',
    ttsNoVoice: "Aucune voix pour cette langue. Veuillez installer des données vocales.",
    ttsFailed: 'Impossible de lire ce chapitre à voix haute.',
    groupTts: 'Réglages de la lecture (TTS)',
    ttsButton: 'Afficher le bouton audio',
    ttsButtonHint: "Afficher le bouton audio (▶) dans l'écran de lecture. Désactivez-le si vous n'utilisez pas l'audio.",
    ttsReadCheck: 'Marquer comme lu après écoute',
    ttsReadCheckHint: "Marquer automatiquement le chapitre comme lu quand sa lecture audio est terminée",
    ttsVoice: 'Voix',
    ttsVoiceSummary: (lang, voice) => `Langue de la Bible actuelle : ${lang} / ${voice}`,
    ttsVoiceDefault: "Voix par défaut de l'appareil",
    ttsVoiceNetwork: 'Internet requis',
    ttsVoiceItem: (n) => `Voix ${n}`,
    ttsInstall: 'Installer/gérer les voix',
    ttsInstallHint: 'Voir comment ajouter des voix à votre appareil.',
    ttsNoLanguage: "Aucune voix de synthèse pour cette langue sur votre appareil. Installer des données vocales ?",
    ttsOpenSettings: 'Installer une voix',
    navUp: 'Haut',
    navDown: 'Bas',
    navBack: 'Historique précédent',
    navForward: 'Historique suivant',
    downAgain: 'Appuyez encore sur Bas pour passer au chapitre suivant.',
    pickOneHint: 'Choisissez une des versions téléchargées ou ajoutées pour la lire.',
    mainBibleOnly: 'Cette Bible seulement', // text_main_bible_only
    readTogether: 'Avec parallèles', // text_parallel_read_together
    pickVersionsHint: "Versions téléchargées et ajoutées. Choisissez-en plusieurs pour les lire côte à côte, dans l'ordre où vous les choisissez.",
    oneColumn: 'Comparer les versions sur une colonne',
    ok: 'OK',
    cancel: 'Annuler',
    delete: 'Supprimer',
    downloaded: 'Téléchargée',
    deleteConfirm: (name) => `Supprimer « ${name} » téléchargée ? Pour la relire, il faudra la télécharger de nouveau.`,
    menu: 'Menu',
    help: 'Aide',
    helpFailed: "Impossible de charger l'aide",
    download: 'Télécharger',
    downloadHint: 'Choisissez des versions et touchez Télécharger. Les versions téléchargées se lisent sans Internet et se choisissent dans la Lecture parallèle.',
    downloadAll: (i, n) => `Téléchargement... (${i}/${n})`,
    downloadDone: 'Téléchargement terminé !',
    downloadFailed: (names) => `Échec du téléchargement : ${names}. Vérifiez votre connexion Internet et réessayez.`,
    noCache: 'Cette adresse ne peut pas conserver les fichiers de la Bible ; ils sont téléchargés à chaque lecture.',
    moreVersions: "Obtenir d'autres versions (Télécharger) ›",
    noVersions: 'Aucune Bible téléchargée. Téléchargez une version pour lire.',
    importTitle: 'Ajouter et gérer des fichiers de Bible',
    noLocal: 'Aucune version ajoutée par vous.',
    listOld: "Impossible de charger la dernière liste. Voici la liste précédente",
    updateReady: 'Une nouvelle version est disponible',
    updateApply: 'Recharger',
    dbBlocked: "Fermez Lifove Bible dans les autres onglets ou fenêtres pour utiliser les notes et le surlignage.",
    noChapter: "Ce chapitre n'existe pas dans cette version",
    loadFailed: 'Impossible de charger le texte',
    ref: (book, chapter) => `${book} ${chapter}`,
    importFiles: 'Ajouter des fichiers',
    importFolder: 'Ajouter un dossier',
    importHint: "Ajoutez les fichiers de Bible que vous avez (.lfa, .bdf), ou glissez-les sur la page. Vous pouvez aussi ajouter le dossier Download/LifoveBible/bible exporté de l'application. Vous pouvez aussi ajouter un fichier de version (.lifove) envoyé depuis l'application Lifove Bible d'un autre appareil.",
    importing: 'Ajout...',
    imported: (names) => `Ajouté : ${names}`,
    importFailed: (items) => `Impossible d'ajouter : ${items}`,
    importNone: 'Aucun fichier de Bible (.lfa, .bdf, .lifove) trouvé',
    reasons: {
      notZip: "impossible d'ouvrir le fichier",
      noChapters: 'aucun fichier de chapitre',
      badText: 'format de texte inconnu',
      storeFailed: "impossible d'enregistrer",
      notLifove: 'pas un fichier de version Lifove Bible (.lifove)',
      newerLifove: 'créé par une version plus récente ; veuillez recharger la page',
      badLifove: 'le fichier est endommagé ou son contenu est inattendu',
    },
    localGroup: 'Ajoutées par vous',
    localBadge: 'Ajoutée',
    deleteLocalConfirm: (names) => `Supprimer « ${[].concat(names).join(' », « ')} » que vous avez ajoutée ? Pour la relire, il faudra ajouter le fichier de nouveau.`,
    localRename: (name) => `Renommer ${name}`,
    localRenamePrompt: (name, code) => `Saisissez un nom pour cette version de la Bible (${code}). Laissez vide pour afficher le nom d'origine (${name}).`,
    localMissing: "Le fichier ajouté n'est plus là. Veuillez l'ajouter de nouveau",
    dropHere: 'Déposez ici pour ajouter des fichiers de Bible (.lfa, .bdf, .lifove)',
    lifoveConfirm: (list) => `Ajouter ces Bibles ?\n\n${list}`,
    lifoveReplace: '(remplace celle de cet appareil)',
    search: 'Rechercher',
    keywordA: 'Mot-clé A',
    keywordB: 'Mot-clé B',
    searchRange: 'Étendue',
    searchVersion: 'Version à rechercher',
    themes: 'Groupes',
    rangeAll: 'Tout',
    themeNames: {
      moses: 'Pentateuque',
      hist: 'Livres historiques',
      poet: 'Livres poétiques',
      majProphet: 'Grands prophètes',
      mnrProphet: 'Petits prophètes',
      gospel: 'Évangiles',
      ntHist: 'Histoire du NT (Actes)',
      paulLetter: 'Épîtres de Paul',
      genLetter: '-Épîtres générales de Paul',
      prisonLetter: '-Épîtres de la captivité',
      pastorLetter: '-Épîtres pastorales',
      comLetter: 'Épîtres générales',
      rev: 'Apocalyptique (Ap.)',
    },
    keywordRequired: 'Saisissez un mot dans Mot-clé A.',
    keywordTooShort: 'Saisissez au moins deux lettres dans Mot-clé A.',
    searching: (book) => `Recherche... ${book}`,
    noResult: 'Aucun résultat !',
    found: (n) => (n === 1 ? '1 verset trouvé.' : `${n} versets trouvés.`),
    searchKinds: ['Bible', 'Notes', 'Commentaire'], // text_search_bible_check·memo_check·commentary_check (성경·메모·주석 찾기 체크)
    searchRowMemo: 'Note', // text_search_row_memo
    searchRowCmt: 'Commentaire', // text_search_row_commentary
    foundItems: (n) => `Résultats trouvés : ${n}`, // text_search_found_items
    searchCanceled: (n) => `Recherche annulée. ${n} verset(s) trouvé(s).`,
    searchFailed: 'Impossible de rechercher',
    stop: 'Arrêter',
    more: (n) => `Afficher plus (encore ${n})`,
    verseRef: (book, chapter, verse) => `${book} ${chapter}:${verse}`,
    selCount: (n) => (n === 1 ? '1 verset' : `${n} versets`),
    copy: 'Copier',
    share: 'Partager',
    copyVerses: 'Copier le(s) verset(s) choisi(s)',
    shareVerses: 'Envoyer le(s) verset(s) choisi(s)',
    clearSelection: 'Désélectionner le(s) verset(s)',
    copied: 'Verset(s) choisi(s) copié(s)',
    copyFailed: 'Impossible de copier',
    shareFailed: 'Impossible de partager',
    highlight: 'Surligner',
    highlightOff: 'Retirer',
    highlightVerses: 'Surligner le(s) verset(s) choisi(s)',
    removeHighlight: 'Retirer le surlignage',
    highlightFailed: "Impossible d'enregistrer le surlignage",
    myHighlights: 'Mes surlignages',
    orderRecent: 'Par date d’ajout',
    orderEdited: 'Par date de modification',
    orderBook: 'Par livre',
    hlEmpty: "Aucun verset surligné.\nTouchez des versets dans l'écran de lecture pour les choisir, puis appuyez sur [Surligner].",
    hlSend: 'Envoyer les surlignages',
    hlCopiedAll: 'Liste des surlignages copiée',
    deleteAll: 'Tout supprimer',
    hlDeleteAllConfirm: 'Voulez-vous vraiment supprimer tous vos surlignages ?',
    hlDeletedAll: 'Tous vos surlignages ont été supprimés !',
    hlDelete: (ref) => `Retirer le surlignage de ${ref}`,
    hlDeleteConfirm: (ref) => `Retirer le surlignage de ${ref} ?`,
    hlLoadFailed: 'Impossible de lire les surlignages',
    noSuchVersion: (name) => `${name} n'est pas disponible. Téléchargez-la ou ajoutez-la de nouveau.`,
    addBookmark: 'Ajouter un signet',
    copyChapter: 'Copier le chapitre',
    sendChapter: 'Envoyer le chapitre',
    copiedChapter: 'Chapitre copié',
    reportVerseError: 'Signaler une erreur de texte',
    verseErrorSubject: '[Erreur de texte] Lifove Bible',
    verseErrorGuide: "Décrivez ci-dessous quelle partie du verset est fausse et ce qu'elle devrait être. Si possible, indiquez aussi votre source (par exemple une Bible imprimée et sa page).",
    reportMailHint: "Si aucune application de messagerie ne s'ouvre, envoyez votre signalement à bible@lifove.net.",
    bookmarks: 'Signets',
    bookmarkAdded: (ref) => `Signet enregistré ! (${ref})`,
    bookmarkFailed: "Impossible d'enregistrer le signet",
    bmEmpty: "Aucun signet\nPendant la lecture, appuyez sur ☰ → [Ajouter un signet] pour enregistrer le verset en haut de l'écran.",
    bmDelete: (ref) => `Supprimer le signet ${ref}`,
    bmDeleteConfirm: (ref) => `Supprimer le signet ${ref} ?`,
    bmLoadFailed: 'Impossible de lire les signets',
    memo: 'Note',
    memoVerse: 'Écrire/afficher une note',
    memoOpen: (ref) => `Afficher la note de ${ref}`,
    rmMenu: 'Note sur plusieurs versets', // menu_range_memo
    rmToRange: 'Plusieurs versets', // range_memo_to_range
    rmChooserTitle: (ref) => `Notes de ${ref}`, // range_memo_chooser_title
    rmThisVerse: 'Note de ce verset', // range_memo_this_verse
    rmAddVerse: '+ Écrire une note pour ce verset', // range_memo_add_verse
    rmAddRange: '+ Écrire une note sur plusieurs versets', // range_memo_add_range
    rmRange: 'Plage', // range_memo_range
    rmTitleHint: 'Titre (vide : date et plage)', // range_memo_title_hint
    rmTitleAuto: (t) => `Titre\u00a0: ${t}`, // range_memo_title_auto
    rmNoTime: 'Sans heure', // range_memo_no_time
    rmMemoHint: 'Note', // range_memo_memo_hint
    memoStyleBold: 'Gras', // memo_style_bold
    memoStyleItalic: 'Italique', // memo_style_italic
    rmLink: 'Afficher aussi les notes des versets de la plage', // range_memo_link
    rmLinkedDivider: '── Notes des versets ──', // range_memo_linked_divider
    rmLinkBook: (name) => `Carnet affiché : ${name} ▾`, // range_memo_link_book
    rmListName: 'Notes sur plusieurs versets', // range_memo_list_name
    rmDeleteAllConfirm: 'Supprimer toutes les notes sur plusieurs versets ?', // range_memo_delete_all_confirm
    rmGapConfirm: (range) => `Les versets choisis ne se suivent pas. Écrire une note pour toute la plage ${range} ?`, // range_memo_gap_confirm
    rmGapOk: 'Utiliser la plage', // range_memo_gap_ok
    rmGather: 'Rassembler les notes', // menu_gather_memo
    rmGatherTitle: (n) => `Rassembler ${n} notes de versets`, // range_memo_gather_title
    rmGatherHint: 'Choisissez comment les rassembler', // range_memo_gather_hint
    rmGatherCopy: 'Copier dans une nouvelle note\nVous la modifiez à part des notes d’origine', // range_memo_gather_copy
    rmGatherLink: 'Lier dans une nouvelle note\nLes changements des notes d’origine s’y affichent', // range_memo_gather_link
    rmGatherAppend: (title) => `Copier et ajouter à « ${title} »`, // range_memo_gather_append
    rmVerseLabel: (v) => `[v. ${v}]`, // range_memo_verse_label
    rmVerseLabelCh: (c, v) => `[${c}:${v}]`, // range_memo_verse_label_chapter
    rmDeleteOriginals: 'Supprimer les notes d’origine des versets ?', // range_memo_delete_originals
    rmKeepOriginals: 'Les garder', // range_memo_keep_originals
    rmBadRange: 'Vérifiez la plage.', // range_memo_bad_range
    rmDeleteConfirm: 'Supprimer cette note sur plusieurs versets ?', // range_memo_delete_confirm
    rmPickFirst: 'Choisissez d’abord au moins deux versets pour la note sur plusieurs versets.', // range_memo_pick_first
    rmGatherPickFirst: 'Choisissez d’abord au moins deux versets qui ont des notes.', // range_memo_gather_pick_first
    rmDate: (y, m, d, w) => `${String(d).padStart(2, '0')}/${String(m).padStart(2, '0')}/${y} (${w})`, // range_memo_date_format
    rmDateShort: (m, d, w) => `${d}/${m} (${w})`, // 창 제목 줄, 올해 날짜(앱 RangeMemo.yearlessFormat)
    rmWeekdays: ['Dim', 'Lun', 'Mar', 'Mer', 'Jeu', 'Ven', 'Sam'], // range_memo_weekdays
    rmPeriods: ['Aube', 'Matin', 'Après-midi', 'Soir'], // range_memo_periods
    save: 'Enregistrer',
    del: 'Supprimer',
    memoSaveChanges: 'Enregistrer les modifications de cette note ?',
    memoDiscard: 'Ne pas enregistrer',
    memoDeleteConfirm: 'Supprimer cette note ?',
    memoShow: 'Afficher les notes',
    memoHide: 'Masquer les notes',
    memoModeOn: 'Activer le mode notes',
    memoModeOff: 'Désactiver le mode notes',
    memoModeOnToast: 'Mode notes activé. Touchez un verset pour écrire sa note.',
    memoModeOffToast: 'Mode notes désactivé.',
    memoFailed: "Impossible d'enregistrer la note",
    memoLoadFailed: 'Impossible de lire la note',
    myMemos: 'Mes notes',
    myMemoList: 'Mes notes',
    mlEmpty: "Aucune note.\nTouchez un verset dans l'écran de lecture pour le choisir, puis appuyez sur [Note] pour ajouter une note.",
    mlSearchHint: 'Rechercher dans les notes',
    mlSearchNone: 'Aucune note ne correspond à votre recherche.',
    mlSearchClear: 'Effacer la recherche',
    mlSend: 'Envoyer les notes',
    mlCopiedAll: 'Liste des notes copiée',
    mlDeleteAllConfirm: 'Voulez-vous vraiment supprimer toutes vos notes ?',
    mlDeletedAll: 'Toutes vos notes ont été supprimées !',
    mlDelete: (ref) => `Supprimer la note de ${ref}`,
    mlEdit: (ref) => `Modifier la note de ${ref}`,
    mlDeleteConfirm: (ref) => `Supprimer la note de ${ref} ?`,
    memoBooks: 'Carnets de notes',
    memoBooksHint: "Ajoutez des carnets, ou changez leur nom, leur ordre et la façon d'y écrire",
    memoMarkHidden: 'Crayon pour les notes masquées', // text_pref_memo_mark_hidden
    memoMarkHiddenHint: 'Quand les notes sont masquées, affiche un crayon (✎) sur les versets qui ont une note.', // text_pref_memo_mark_hidden_summary
    memoOptions: ["Passer au verset suivant après l'enregistrement", 'Sauter les versets qui ont déjà une note', 'À la fin du chapitre, passer au chapitre suivant', 'Enregistrer avec la touche Entrée'],
    memoOptionOn: (name) => `${name} : activé`,
    memoOptionOff: (name) => `${name} : désactivé`,
    memoNoNextVerse: 'Plus de verset où écrire dans ce chapitre',
    memoBookDefault: 'Carnet par défaut',
    memoBookAdd: '+ Ajouter un carnet',
    memoBookNew: 'Nouveau carnet',
    memoBookName: 'Nom',
    memoBookManage: 'Gérer les carnets',
    memoBookCount: (n) => `Notes : ${n}`,
    memoBookMoveUp: (name) => `Monter ${name}`,
    memoBookMoveDown: (name) => `Descendre ${name}`,
    memoBookDelete: (name) => `Supprimer ${name}`,
    memoBookDeleteConfirm: (name, n) => `Supprimer le carnet « ${name} » ? Ses ${n} notes seront aussi supprimées.`,
    memoBookDeleteConfirmEmpty: (name) => `Supprimer le carnet « ${name} » ?`,
    memoBookPick: 'Changer de carnet',
    memoBookFailed: "Impossible d'enregistrer le carnet",
    backupMenu: 'Gestion des données', // text_title_pref_3(앱 설정의 데이터 관리 묶음). 동기화·백업·복구를 한 창에(2026-11-28)
    backupSaveTitle: 'Sauvegarde des données',
    backupSaveHint: "Sauvegarde Mes surlignages, Mes notes et les Statistiques de lecture. Les signets et les carnets sont inclus. C'est le même fichier de sauvegarde (.db) que l'application Android : vous pouvez l'ouvrir dans l'application sous Réglages > Restaurer les données.",
    backupRun: 'Lancer la sauvegarde',
    backupInProgress: 'Sauvegarde en cours...',
    backupSaved: (name) => `Sauvegarde terminée.\nFichier : ${name} (dossier de téléchargement du navigateur)`,
    backupFailed: 'Échec de la sauvegarde !',
    backupLast: (when) => `Dernière sauvegarde : ${when}`,
    backupNever: "Vous n'avez encore fait aucune sauvegarde.",
    backupMoveHint: "Le fichier de sauvegarde s'utilise aussi sur d'autres appareils. Transférez-le par e-mail, messagerie, stockage en ligne ou autre, puis choisissez-le dans l'application Lifove Bible sur un téléphone ou une tablette Android (Réglages > Restaurer les données), ou dans la version web sur un autre appareil ou navigateur (Gestion des données > Restaurer les données > [Lancer la restauration]), pour continuer à utiliser vos surlignages, vos notes et le reste.",
    backupNoticeTitle: 'À lire : conservation de vos données',
    backupNotice1: "Vos surlignages, notes, signets et lectures sont enregistrés uniquement dans ce navigateur, sur cet appareil ; ils ne sont pas conservés sur notre serveur. Ils peuvent être perdus si vous effacez les données du site dans le navigateur, si l'appareil manque d'espace, ou si vous changez d'appareil ou de navigateur, et les données perdues ne peuvent pas être récupérées. Sur iPhone et iPad, Safari peut aussi les supprimer si le site n'est pas ajouté à l'écran d'accueil et n'est pas ouvert pendant plus de 7 jours.",
    backupNotice2: "Pour protéger vos données, veuillez faire des sauvegardes régulièrement et garder les fichiers en lieu sûr, par exemple sur un ordinateur ou un stockage en ligne. Si 7 jours passent depuis votre dernière sauvegarde, un rappel apparaît en haut de l'écran.",
    backupNoticeSync: 'Si vous activez la synchronisation Google Drive (en haut de Réglages → Gestion des données), vos données sont aussi enregistrées dans votre propre Google Drive et vous pouvez continuer sur vos autres appareils. Tant que la synchronisation est activée et a eu lieu au cours des 7 derniers jours, le rappel de sauvegarde ne s\'affiche pas. Conserver aussi des fichiers de sauvegarde reste toutefois plus sûr.',
    backupNotice3: "La sauvegarde et la conservation des fichiers relèvent de votre responsabilité. Nous ne pouvons pas restaurer des données perdues sans sauvegarde, et nous vous remercions de bien vouloir comprendre que cette responsabilité vous incombe.",
    reminderNever: "Certaines de vos données n'ont pas encore été sauvegardées. Veuillez faire une sauvegarde pour ne pas les perdre.",
    reminderDays: (n) => `${n} jours se sont écoulés depuis votre dernière sauvegarde. Veuillez faire une sauvegarde pour ne pas perdre vos données.`,
    reminderBackup: 'Sauvegarder',
    reminderLater: 'Plus tard',
    restoreTitle: 'Restaurer les données',
    restoreHint: "Restaurer une sauvegarde. Vous pouvez aussi choisir un fichier de sauvegarde de l'application Android (lifovebible_backup_….db ou lifovebible_autobackup.db dans Download/LifoveBible, ou lifovebible des anciennes versions).",
    restoreRun: 'Lancer la restauration',
    restoreMerge: ['Fusionner (recommandé)', "Garder vos données actuelles et ajouter ce qui n'existe que dans la sauvegarde ou y a été modifié plus tard. Vous choisissez pour les notes qui diffèrent."],
    restoreReplace: ['Remplacer', "Supprimer vos données actuelles et utiliser la sauvegarde à la place. Vos signets sont gardés si la sauvegarde n'en contient pas."],
    restoreInProgress: 'Restauration des données en cours...',
    restoreDone: 'Restauration des données terminée',
    restoreFailed: 'Échec de la restauration des données !',
    restoreNotBackup: "Ce n'est pas un fichier de sauvegarde Lifove Bible. Vos données actuelles n'ont pas été modifiées.",
    restoreNewer: "Cette sauvegarde a été faite par une version plus récente de Lifove Bible. Réessayez après la mise à jour de la version web. Vos données actuelles n'ont pas été modifiées.",
    mergeDone: (u, m, r, b) => `Sauvegarde fusionnée.\nRepris de la sauvegarde : ${u} surlignage(s), ${m} note(s), ${r} lecture(s), ${b} signet(s).`,
    mergeNothing: 'Rien de nouveau dans la sauvegarde. Vos données actuelles sont déjà à jour.',
    mergeConflicts: (n) => `${n} note(s) diffèrent entre cet appareil et la sauvegarde. Choisissez pour chacune.`,
    conflictTitle: (i, n) => `Choisir une note (${i}/${n})`,
    conflictLocal: 'Cet appareil',
    conflictBackup: 'Sauvegarde',
    conflictOther: 'Autre appareil', // sync memo conflict (web first)
    conflictDeleted: '(supprimée)', // memo_conflict_deleted(앱 7.7)
    conflictStoppedSync: 'Les notes que vous n\'avez pas choisies gardent pour l\'instant la version de cet appareil. La question vous sera reposée à la prochaine synchronisation.', // memo_conflict_stopped_sync
    syncOtherBooks: (list) => `De nouvelles notes sont arrivées dans d'autres carnets de notes : ${list}. Changez de carnet dans la liste des notes pour les voir.`, // text_sync_other_books
    dmDownloadHint: 'Téléchargez, mettez à jour ou supprimez des Bibles, des commentaires et des données interlinéaires.',
    importRowHint: 'Ajoutez vos fichiers de Bible (.lfa, .bdf) ou des fichiers .lifove envoyés depuis un autre appareil, et gérez les Bibles ajoutées',
    syncTitle: 'Synchronisation Google Drive',
    syncRowOff: 'Désactivée',
    syncRowOn: (email) => `Activée · ${email}`,
    syncRowOnNoEmail: 'Activée',
    syncAbout: 'Enregistre vos surlignages, notes, carnets de notes, signets, lectures et l\'ordre des versions dans votre Google Drive et les garde identiques sur vos autres appareils. Activez-la avec le même compte Google dans l\'application Android (7.7 ou ultérieure) et dans la version web sur d\'autres navigateurs pour reprendre là où vous vous êtes arrêté. Seul un dossier réservé à cette application est utilisé dans votre Drive ; les autres fichiers de votre Drive ne sont pas lus.',
    syncOn: 'Utiliser la synchronisation',
    syncOnHint: 'En l\'activant, choisissez un compte Google. Les données de ce navigateur et celles de votre Drive sont fusionnées.',
    syncAccount: (email) => `Compte : ${email}`,
    syncLast: (when) => `Dernière synchronisation : ${when}`,
    syncNever: 'Pas encore synchronisé.',
    syncNow: 'Synchroniser maintenant',
    syncRunning: 'Synchronisation…',
    syncDone: 'Synchronisation terminée.',
    syncNewer: 'Certaines données d\'un autre appareil n\'ont pas pu être lues, car son application est plus récente. Elles seront synchronisées après la mise à jour de la version web.',
    syncLeft: (n) => `Il reste ${n} note(s) à choisir. Les données de cet appareil ne sont pas envoyées tant que vous ne les avez pas toutes choisies.`,
    syncFailed: (msg) => `Échec de la synchronisation. Vérifiez votre connexion Internet. (${msg})`,
    syncSignInFailed: 'Impossible de se connecter à Google. Vérifiez que les fenêtres pop-up ne sont pas bloquées.',
    syncOffDone: 'Synchronisation désactivée. Les données de votre Drive et de cet appareil restent telles quelles.',
    syncWebNote: 'Dans la version web, la connexion Google ne dure qu\'une heure. À l\'ouverture de la version web et au bout d\'une heure, touchez une fois [Synchroniser] en haut de l\'écran. Ensuite, les modifications sont synchronisées automatiquement.',
    syncLogTitle: 'Détails (journal de synchronisation)',
    syncPaused: 'La synchronisation Google Drive est en pause.',
    syncResume: 'Synchroniser',
    syncConflicts: (n) => `${n} note(s) synchronisée(s) diffèrent.`,
    syncChoose: 'Choisir',
    syncFilesTitle: 'Fichiers de versions dans votre Drive',
    syncFilesHint: 'Les versions qui ne peuvent pas être téléchargées depuis le serveur (celles que vous avez ajoutées vous-même, les versions payantes) sont envoyées dans votre Drive sous forme de fichiers pour que vos autres appareils puissent aussi les télécharger. Elles occupent de l\'espace dans votre Drive. Supprimer une version sur cet appareil ne supprime pas son fichier dans votre Drive.',
    syncFilesSummary: (n, mb) => `${n} version(s), ${mb} Mo`,
    syncFilesNone: 'Aucun fichier de version dans votre Drive.',
    syncFilesUnknown: 'Affiché après la synchronisation.',
    syncFileDeleteAsk: (name) => `${name} : les fichiers supprimés de votre Drive ne pourront plus être téléchargés sur vos autres appareils. Supprimer ?`,
    syncFileDeleteAskPlain: (name) => `Supprimer le fichier ${name} de votre Drive ?`,
    syncFileDeleted: (name) => `Le fichier ${name} a été supprimé de votre Drive.`,
    syncFilesAsk: (names) => `Télécharger aussi sur cet appareil les fichiers de versions envoyés depuis vos autres appareils ?\n${names}`,
    syncFileReplaceAsk: (name) => `Votre Drive contient un fichier ${name} ajouté plus tard sur un autre appareil. Remplacer le fichier de cet appareil par celui-ci ?`,
    syncGet: 'Télécharger',
    syncReplace: 'Remplacer',
    syncFilesFailed: (msg) => `Impossible de synchroniser les fichiers de versions. (${msg})`,
    syncFilesWaiting: (n) => `${n} version(s) pas encore envoyée(s) le sera/seront sur un réseau sans frais de données, comme le Wi-Fi. Sur un téléphone, toucher [Synchroniser maintenant] les envoie tout de suite (sauf si l'on sait que vous utilisez les données mobiles).`,
    syncFileReplaceConfirm: (name) => `${name} est déjà sur cet appareil. Le télécharger le remplace par celui de votre Drive. Le télécharger ?`,
    syncFileIncomplete: '(pas encore entièrement envoyé)',
    syncUpload: 'Envoyer sur Drive', // 동기화 창 역본 파일: 이 기기에만 있는 것을 다시 올리기(앱 9zx)
    syncFileLocal: '(seulement sur cet appareil)',
    syncFilesNotReady: (names) => `Non téléchargé, car un autre appareil est encore en train de l'envoyer : ${names}`,
    syncPositionAsk: (device, ref) => `Sur ${device}, vous lisiez ${ref}. Y aller ?`,
    syncAskPos: 'Proposer d\'aller là où vous lisiez sur un autre appareil',
    syncGo: 'Y aller',
    syncVersionsAsk: (names) => `Télécharger sur cet appareil les versions présentes sur vos autres appareils ?
${names}`,
    conflictBoth: 'Les deux',
    conflictApplyRest: (n) => `Faire de même pour les ${n} restantes`,
    conflictDone: 'Choix des notes terminé.',
    conflictStopped: "Les notes que vous n'avez pas choisies gardent la version de cet appareil.",
  },
};

/** 문구가 있는 언어 코드들 */
export const LANGS = Object.keys(STRINGS);

/** 브라우저 언어 하나를 우리 언어 코드로. 중국어는 번체(zh: 대만·홍콩·마카오·Hant)와 간체(zh-CN: 나머지)로 나눈다 */
function langCode(tag) {
  const t = String(tag || '').toLowerCase().replace(/_/g, '-');
  const base = t.split('-')[0];
  if (base === 'zh') return /-(hant|tw|hk|mo)\b/.test(t) ? 'zh' : 'zh-CN';
  return base;
}

/** 브라우저 언어 차례대로 문구가 있는 첫 언어를 고른다. 없으면 영어 */
export function pickLang(languages) {
  for (const l of languages || []) {
    const code = langCode(l);
    if (STRINGS[code]) return code;
  }
  return 'en';
}

export function stringsFor(lang) {
  return STRINGS[lang] || STRINGS.en;
}
