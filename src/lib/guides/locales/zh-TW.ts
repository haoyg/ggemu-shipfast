import type { Guide, GuidesUiCopy } from '#/lib/guides/types'

export const zhTwGuides: Record<string, Guide> = {
  'browser-retro-gaming-guide': {
    title: '瀏覽器復古遊戲指南：幾分鐘內就能開始玩',
    description: '在瀏覽器裡開始玩復古遊戲。依手上的時間挑選平台，選擇鍵盤或手把操作，並了解該如何保存進度。',
    publishedAt: '2026-09-06', updatedAt: '2026-09-06',
    facts: ['NES 是 8 位元的家用主機系列；SNES 則採用 16 位元設計。', 'Game Boy Advance 於 2001 年推出，設計上就以短時間的掌上遊玩為主。', '瀏覽器支援狀況取決於內嵌播放器與遊戲本身，因此相容性可能因遊戲而異。'],
    faqs: [
      { question: '需要下載模擬器嗎？', answer: '不需要。支援的遊戲可以直接在瀏覽器中開啟。不過實際的播放器、操作方式與裝置支援，會因遊戲而有所不同。' },
      { question: '哪個平台最適合短時間玩一局？', answer: 'NES、街機與多數 GBA 遊戲通常比較容易快速上手；規模較大的 PS1 與 N64 遊戲則更需要一支手把與較充裕的時間。' },
    ],
    sources: [
      { label: 'Nintendo 主機發展史', href: 'https://www.nintendo.com/en-gb/Hardware/Nintendo-History/' },
      { label: 'Game Boy Advance 發展史', href: 'https://www.nintendo.com/en-gb/Hardware/Nintendo-History/Game-Boy-Advance/Game-Boy-Advance-627139.html' },
    ],
    sections: [
      { heading: '挑對適合的平台', paragraphs: ['想短時間玩一局時，可以先從 NES、SNES、Game Boy Advance 或街機遊戲開始。PlayStation 1 與 Nintendo 64 的遊戲通常需要較長的載入時間，也更適合在穩定的網路連線下遊玩。', '善用各平台的分頁收藏，在開啟遊戲之前先比較操作方式、遊戲長度以及可玩的風格。'] },
      { heading: '讓瀏覽器遊玩更穩定', paragraphs: ['請使用最新版 Chrome、Edge、Safari 或 Firefox。遊戲需要較多記憶體時，請關閉沒在使用的分頁；載入時也讓播放器分頁保持可見狀態。', '藍牙或 USB 手把對動作遊戲很有幫助。益智、卡片與回合制遊戲則通常只用鍵盤就夠了。'] },
      { heading: '保存你的進度', paragraphs: ['許多播放器都內建自己的存檔選單。離開頁面前先存檔，若希望瀏覽器存檔持續可用，也不要清除網站資料。'] },
    ],
    links: [{ label: '瀏覽 NES 遊戲', href: '/$locale/nes-games' }, { label: '瀏覽 GBA 遊戲', href: '/$locale/gba-games' }, { label: '閱讀手把操作指南', href: '/$locale/guides/retro-game-controller-guide' }],
  },
  'retro-game-controller-guide': {
    title: '瀏覽器遊戲手把操作指南',
    description: '為瀏覽器復古遊戲選擇鍵盤、觸控或手把操作。了解搖桿與肩鍵何時有幫助，以及操作失靈時該檢查哪些地方。',
    publishedAt: '2026-09-06', updatedAt: '2026-09-06',
    facts: ['NES 與 Game Boy 的配置需要方向鍵加上少量面鍵。', 'SNES 多了 X、Y、L、R 按鍵，因此實體手把會更實用。', 'PlayStation 與 N64 遊戲更依賴類比操作，使用手把會更得心應手。'],
    faqs: [
      { question: '為什麼我的手把沒有反應？', answer: '請先點一下遊戲播放器內部，再重新連接手把，並檢查播放器的操作選單。一般來說，在遊戲開始前就先接好手把，瀏覽器會更容易偵測到。' },
      { question: '一定要用手把嗎？', answer: '不用。許多遊戲用鍵盤就能玩，但需要肩鍵、類比移動或快速方向輸入的遊戲，用手把會更舒服。' },
    ],
    sources: [{ label: 'Nintendo 手把發展史', href: 'https://www.nintendo.com/en-gb/Hardware/Nintendo-History/' }],
    sections: [
      { heading: '鍵盤與觸控操作', paragraphs: ['鍵盤操作適合快速玩一局。當遊戲需要肩鍵或同時按下多個鍵時，建議使用全尺寸鍵盤。在行動裝置上，觸控操作比較適合節奏較慢的遊戲與選單。', '開始困難關卡之前，先打開播放器選單確認按鍵配置。各平台之間的些微差異，可能會改變 Start、Select 或肩鍵對應的按鍵。'] },
      { heading: '挑選手把', paragraphs: ['一般的 XInput 或藍牙手把就能涵蓋多數現代瀏覽器。遊玩 NES、SNES 與 Game Boy 作品時，方向鍵通常比搖桿更順手。', '如果在意操作延遲，建議使用有線連線。開啟播放器之前先把手把接好，瀏覽器就能穩定偵測到。'] },
      { heading: '排除操作問題', paragraphs: ['如果按鍵完全沒反應，請先點一下播放器內部、確認瀏覽器的權限提示，並重新連接手把。再試玩另一款遊戲，判斷問題是否只出現在特定平台。'] },
    ],
    links: [{ label: '玩 SNES 遊戲', href: '/$locale/snes-games' }, { label: '玩街機遊戲', href: '/$locale/arcade-games' }, { label: '了解瀏覽器遊玩原理', href: '/$locale/guides/browser-retro-gaming-guide' }],
  },
  'nes-vs-snes-games': {
    title: 'NES 與 SNES 遊戲：哪個經典遊戲庫更適合你？',
    description: '從手把配置、視覺風格與遊玩時長比較 NES 與 SNES 遊戲。找出哪個經典遊戲庫適合你偏好的短挑戰或長篇冒險。',
    publishedAt: '2026-09-06', updatedAt: '2026-09-06',
    facts: ['Nintendo 於 1990 年在日本推出 Super Famicom，SNES 這個名稱則在後來的其他市場使用。', 'SNES 的 Game Pak 可以內建 Super FX 等擴充晶片，讓部分作品能呈現多邊形效果。', '兩個遊戲庫在手把配置、影音規格與遊戲規模上都有差異。'],
    faqs: [
      { question: 'SNES 遊戲都比 NES 遊戲長嗎？', answer: '不一定。兩套系統都有短篇的街機風格遊戲與較長的冒險作品，不過 SNES 遊戲庫中有更多作品是圍繞額外按鍵與更大的影音規模來設計的。' },
      { question: '同一支手把可以同時操作兩者嗎？', answer: '可以。現代手把能同時設定兩者的按鍵對應，但 SNES 遊戲常用的面鍵與肩鍵數量通常比 NES 遊戲多。' },
    ],
    sources: [{ label: 'Nintendo Super Nintendo 發展史', href: 'https://www.nintendo.com/en-gb/Hardware/Nintendo-History/Super-Nintendo/Super-Nintendo-627040.html' }],
    sections: [
      { heading: 'NES 的特色是什麼？', paragraphs: ['NES 遊戲強調簡單的操作、易懂的目標與精簡的關卡。當你想快速玩一局，或想讓別人接觸 8 位元設計時，這是很合適的選擇。', '較少的按鍵配置讓鍵盤操作很直觀，不過平台動作遊戲仍然用手把會更好玩。'] },
      { heading: '什麼時候 SNES 是更好的選擇', paragraphs: ['SNES 帶來更豐富的色彩、更細膩的音效，以及圍繞四顆面鍵與肩鍵設計的遊戲。它的遊戲庫很適合較長的遊玩時光與雙人協作經典作品。', '想探索更廣的世界、體驗更深入的戰鬥系統，或想玩更多角色扮演與競速遊戲時，就選 SNES。'] },
      { heading: '簡單的決定方式', paragraphs: ['想短時間專注挑戰，就從 NES 開始；想玩更大的世界或更複雜的操作，再轉向 SNES。兩個收藏頁都可以依類型與名稱輕鬆瀏覽。'] },
    ],
    links: [{ label: '探索 NES 遊戲', href: '/$locale/nes-games' }, { label: '探索 SNES 遊戲', href: '/$locale/snes-games' }, { label: '比較其他平台', href: '/$locale/guides/retro-platform-comparison' }],
  },
  'retro-platform-comparison': {
    title: '復古平台比較：NES、GBA、PS1 與 N64',
    description: '比較 NES、SNES、GBA、PS1 與 N64 在瀏覽器中的遊玩體驗。從操作方式、遊玩時長與裝置相容性，協助你挑選下一款遊戲。',
    publishedAt: '2026-09-06', updatedAt: '2026-09-06',
    facts: ['Game Boy Advance 於 2001 年推出，是 Nintendo 的次世代掌上主機。', '初代 PlayStation 於 1994 年 12 月 3 日在日本推出，採用 CD-ROM 軟體。', 'Nintendo 64 是卡帶式的 3D 主機，許多遊戲都以搖桿操作為核心。'],
    faqs: [
      { question: '哪個平台用鍵盤玩最輕鬆？', answer: 'NES 與 GBA 遊戲通常需要同時按下的按鍵較少。N64 與多數 PlayStation 遊戲因為有類比移動與額外按鍵，用手把會更舒適。' },
      { question: '平台就決定瀏覽器相容性嗎？', answer: '並非如此。相容性取決於個別遊戲與內嵌播放器，所以別想當然認為同一個平台一定表現相同，動手前先看看各遊戲頁面。' },
    ],
    sources: [
      { label: 'Game Boy Advance 發展史', href: 'https://www.nintendo.com/en-gb/Hardware/Nintendo-History/Game-Boy-Advance/Game-Boy-Advance-627139.html' },
      { label: 'PlayStation 1994 年發展史', href: 'https://www.playstation.com/en-us/playstation-history/1994-ps-one/' },
    ],
    sections: [
      { heading: 'NES 與 SNES', paragraphs: ['NES 適合簡潔的 8 位元動作與街機風格挑戰。SNES 則多了按鍵、更精緻的影音設計，以及篇幅更長的冒險作品。'] },
      { heading: 'Game Boy Advance', paragraphs: ['GBA 是個用途廣泛的折衷選擇：掌機尺寸的遊玩時光、出色的平台動作遊戲，以及龐大的角色扮演遊戲庫。它的作品在手機或筆電上都很容易上手。'] },
      { heading: 'PlayStation 1 與 Nintendo 64', paragraphs: ['PS1 與 N64 提供規模更大的 3D 世界，操作要求也更高。它們更適合在桌面電腦、穩定連線與手把的環境下遊玩。遇到需要特殊處理的遊戲時，請先查看相容性說明頁。'] },
    ],
    links: [{ label: '瀏覽 GBA 遊戲', href: '/$locale/gba-games' }, { label: '瀏覽 PS1 遊戲', href: '/$locale/ps1-games' }, { label: '瀏覽 N64 遊戲', href: '/$locale/n64-games' }],
  },
  'game-boy-browser-guide': {
    title: '在瀏覽器裡玩 Game Boy 遊戲：一份實用指南',
    seoTitle: '在瀏覽器裡線上玩 Game Boy 遊戲：實用指南',
    description: '在瀏覽器裡玩 Game Boy 與 Game Boy Color 的經典作品。看看兩代掌機差在哪裡、按鍵怎麼對應，以及投入長篇冒險前該怎麼確認存檔。',
    publishedAt: '2026-12-25', updatedAt: '2026-12-25',
    facts: ['Game Boy 在 1989 年上市，160×144 的點陣螢幕只有四階灰階。', 'Game Boy Color 於 1998 年登場，加進彩色與背光螢幕，按鍵數量仍是原本的八顆。', 'Game Boy Color 能跑初代 Game Boy 的卡帶，兩代作品的按鍵因此完全一致。'],
    faqs: [
      { question: '在瀏覽器裡玩 Game Boy 遊戲要先裝模擬器嗎？', answer: '不用。站上收錄的遊戲會直接在各自的遊戲頁面開啟，既不用下載安裝，也不用先註冊會員。' },
      { question: '初代 Game Boy 與 Game Boy Color 的遊戲放在同一份清單裡嗎？', answer: '是同一份。Game Boy 集合頁把兩代作品排在一起，因為彩色掌機能執行初代卡帶，操作方式也沒有分別。' },
      { question: 'Game Boy 遊戲能用手機玩嗎？', answer: '很多可以。掌機螢幕小、按鍵少，觸控操作剛好夠用；但部分作品需要鍵盤或手把，開始前先讀遊戲頁面上的裝置說明。' },
      { question: 'Game Boy 遊戲能存檔嗎？', answer: '要看作品。有的會自行存檔，有的只保留當下這一次遊玩，瀏覽器播放器有時還會另外提供快速存檔。準備走長路之前，先存一次再讀一次試試。' },
    ],
    sources: [
      { label: '任天堂硬體歷史', href: 'https://www.nintendo.com/en-gb/Hardware/Nintendo-History/' },
    ],
    sections: [
      { heading: '兩代掌機究竟差在哪', paragraphs: ['1989 年的 Game Boy 從設計上就相當克制：160×144 的點陣螢幕、四階灰階，方向鍵加 A、B 兩顆按鍵就足以撐起多數遊戲。也正因如此，它的目錄裡既有幾分鐘就玩完的益智小品，也有能玩上數週的角色扮演作品。', '1998 年的 Game Boy Color 外型與那八顆按鍵都留了下來，改動的是畫面。彩色與背光讓橫版關卡與怪獸對戰更容易辨識，而初代卡帶放到它上面照樣能跑。'] },
      { heading: '在瀏覽器裡怎麼玩', paragraphs: ['在 Game Boy 集合頁打開一款遊戲，播放器就嵌在頁面裡直接跑起來。沒有模擬器要下載，沒有安裝程式要執行，也不必先申請帳號，Game Boy Color 的作品同樣在瀏覽器裡啟動。', '這批遊戲的關鍵在操作，而不在硬體。方向鍵加 A、B 兩鍵幾乎就是全部輸入，所以拿有十字鍵的手把或鍵盤很快就上手。先挑短篇益智或橫版跳躍試試，幾分鐘內就能確認按鍵對應是否合手。'] },
      { heading: '第一款玩什麼，打算玩多久', paragraphs: ['俄羅方塊 DX 適合作為短局的第一站：規則幾秒就懂，一回合也收得快，正好用來確認旋轉與落下在你的裝置上順不順手。', '寶可夢 金 則是另一種選擇。這是一段走很遠的角色扮演旅程，所以在離開第一座城鎮之前，先把存檔與讀檔測過一遍。確認操作沒問題之後，集合頁可以依類型與人氣排序，兩種第一局很快就近在手邊。'] },
      { heading: '存檔、手機與手把', paragraphs: ['長局能不能接續，全看存檔。這些作品有的會自己存，有的只保留當前這一局，播放器有時還多提供一個快速存檔。花十分鐘做一次存檔與讀檔的測試很划算，可以省下一整晚。', '手機上，觸控足以應付方向鍵與兩顆按鍵，因為原機本來就只要求這麼多。筆記型電腦上，動作類遊戲用有十字鍵的手把比方向鍵更舒適，長篇角色扮演則建議使用有線手把，輸入比較穩定。'] },
    ],
    links: [{ label: '瀏覽 Game Boy 遊戲', href: '/$locale/game-boy-games' }, { label: '玩俄羅方塊 DX', href: '/$locale/games/tetris-dx-gb-1998' }, { label: '玩寶可夢 金', href: '/$locale/games/pokemon-gold-gbc-1999' }, { label: '讀手把指南', href: '/$locale/guides/retro-game-controller-guide' }],
  },
  'how-browser-game-saves-work': {
    title: '瀏覽器遊戲的存檔是如何運作的',
    description: '了解遊戲內存檔與模擬器存檔狀態（save state）有何不同。看看瀏覽器個人檔案與清除網站資料為何重要，以及何時能匯出備份。',
    publishedAt: '2026-09-06', updatedAt: '2026-09-06',
    facts: ['遊戲內存檔由遊戲自己的存檔系統寫入；存檔狀態則是把模擬器的記憶體定格在某個時間點。', '瀏覽器的儲存空間依網站與瀏覽器個人檔案區分，因此無痕瀏覽或清除網站資料都可能讓本機進度消失。', '當內嵌的模擬器或遊戲核心更新時，存檔狀態的相容性也可能改變。'],
    faqs: [
      { question: '我的存檔會跟著我換瀏覽器嗎？', answer: '通常不會。瀏覽器的儲存空間多半只限於原本的瀏覽器個人檔案與網站。如果播放器提供匯出功能，請善加利用。' },
      { question: '存檔狀態與遊戲內存檔相同嗎？', answer: '不相同。遊戲內存檔使用的是遊戲原本的存檔系統；存檔狀態則是把模擬器定格在精確的一刻，跨播放器版本的可用性也比較低。' },
    ],
    sections: [
      { heading: '遊戲內存檔與存檔狀態', paragraphs: ['遊戲內存檔由原始遊戲建立，通常出現在檢查點、選單或存檔地點。存檔狀態則會記錄模擬器當下的狀態，在進入困難關卡前特別好用。', '長期進度盡量使用遊戲內存檔，存檔狀態則用於同一次遊玩中的便利操作。'] },
      { heading: '讓存檔持續可用', paragraphs: ['瀏覽器存檔通常存放在網站儲存空間中。如果想接續同一次遊玩進度，請不要使用無痕瀏覽、不要清除網站資料，也不要更換瀏覽器。', '如果播放器提供匯出選項，請把備份檔案放在安全的位置，並且只透過播放器選單匯入。'] },
      { heading: '當存檔不見了', paragraphs: ['先確認你使用的是同一個瀏覽器與網域，接著重新載入遊戲並檢查它的存檔選單。如果上游播放器已經改版，較舊的存檔格式可能就不再相容。'] },
    ],
    links: [{ label: '玩 GBA 遊戲', href: '/$locale/gba-games' }, { label: '玩 PS1 遊戲', href: '/$locale/ps1-games' }, { label: '回到復古遊戲指南', href: '/$locale/guides/browser-retro-gaming-guide' }],
  },
  'wasm-arcade-review': {
    title: 'WASM Arcade 評測：遊戲、相容性與替代方案',
    seoTitle: 'WASM Arcade 評測：遊戲、相容性與替代方案 | POKOPIE',
    description: '獨立的 WASM Arcade 評測，涵蓋遊戲目錄、瀏覽器相容性、本機存檔、廣告、限制，以及 POKOPIE 的替代方案。',
    publishedAt: '2026-10-13', updatedAt: '2026-10-13',
    heroImage: {
      alt: 'WebAssembly 遊戲在桌面瀏覽器中運作的原創插畫',
      src: '/guide-art/wasm-arcade-review.webp',
    },
    notice: '獨立編輯頁面。POKOPIE 與 WASM Arcade 並無關聯，也未獲其背書或贊助。本頁面不托管也不嵌入其遊戲。',
    externalLink: { href: 'https://wasmarcade.com/', label: '前往 WASM Arcade 官方網站' },
    facts: [
      'WASM Arcade 將自己描述為免費、非官方的瀏覽器遊戲典藏，而不是商店或官方發行服務。',
      '在 2026 年 10 月 13 日，其公開目錄回報共有 1,082 筆項目，涵蓋 PC、Neo Geo、Capcom 街機、經典街機與 Flash 等系列。',
      '目錄總數、個別版本、廣告行為與瀏覽器支援都可能變動；依賴特定遊戲之前，請先查看官方頁面。',
    ],
    comparison: [
      { item: 'PC 遊戲', officialDescription: '列出五筆項目：GTA V、GTA: Vice City、GTA III、The Simpsons: Hit & Run 與 Minecraft。', practicalNote: '這些是需求最高的項目，主要面向當下的桌面瀏覽器。' },
      { item: 'Neo Geo', officialDescription: '目錄回報共有 90 款遊戲。', practicalNote: '這個分類是以模擬的街機系列方式整理，而不是一組原生 PC 移植版。' },
      { item: 'Capcom 街機', officialDescription: '目錄回報共有 62 款 CPS1、CPS2 與 CPS3 作品。', practicalNote: '操作與效能取決於瀏覽器、裝置以及模擬器設定。' },
      { item: '經典街機', officialDescription: '目錄回報共有 75 款來自數種街機硬體家族的遊戲。', practicalNote: '鍵盤可能就能玩，但多數街機遊戲用手把會更舒服。' },
      { item: 'Flash 遊戲', officialDescription: '目錄回報共有 850 款透過 Ruffle 運作的遊戲。', practicalNote: 'Ruffle 的相容性因遊戲而異，因為部分原生 Flash 功能並未在每款遊戲中實作。' },
    ],
    sections: [
      {
        heading: 'WASM Arcade 是什麼？',
        paragraphs: [
          'WASM Arcade 是一個第三方網站，把多種可以在瀏覽器中遊玩的遊戲整合在同一份目錄裡。這個名稱指的是 WebAssembly，一種能在網頁內執行編譯程式碼的瀏覽器技術。該網站表示，其收藏包含原生或重新實作的遊戲引擎、街機模擬，以及透過 Ruffle 運作的 Flash 遊戲。',
          '這個差別很重要。並非每筆項目都採用相同的技術路線：PC 區塊列出 re3、reVC、EaglercraftX 等專案以及其他 WebAssembly 版本，街機目錄則使用 EmulatorJS 搭配 FinalBurn Neo，Flash 區塊則使用 Ruffle。因此「WASM Arcade」是網站的名稱，而不是單一通用的模擬器或遊戲引擎。',
        ],
      },
      {
        heading: 'WASM Arcade 上有哪些遊戲？',
        paragraphs: [
          '本頁在 2026 年 10 月 13 日查閱時，官方目錄回報共有 1,082 筆項目。其中多數是 Flash 遊戲，其次是 Neo Geo、Capcom 與其他街機作品。規模較小的 PC 區塊因為列出知名 3D 與沙盒遊戲而受到關注。',
          '請把這些數字視為有時效性的快照，而不是永久的承諾。評測期間該網站仍在變動：不同官方頁面一度顯示不同的總數，目錄也可能新增、移除或重新分類遊戲。請以官方收藏頁所列的當前清單為準，不要假設這裡提到的每款遊戲都會一直保留。',
        ],
      },
      {
        heading: '瀏覽器相容性與裝置需求',
        paragraphs: [
          '官方 PC 收藏頁建議使用桌機或筆電上的最新版 Chrome、Edge 或 Firefox，搭配鍵盤滑鼠或手把。它的關於頁面也提到，Safari 15.4 以上可支援一般的 WebAssembly 與 WebGL 2，但它同時指出，桌機版的 Chrome、Edge 與 Firefox 更適合執行 GTA 系列版本。',
          '實際效能無法只靠瀏覽器支援狀況推估。頁面可能通過 WebAssembly 檢測，卻仍因 CPU 速度、顯示驅動程式、可用記憶體、熱量限制、擴充套件或遊戲資料大小而運作遲緩。POKOPIE 並未對 WASM Arcade 的各版本進行獨立效能測試，因此本評測不提供 FPS 或載入速度的評分。',
        ],
      },
      {
        heading: '載入、快取與本機存檔行為',
        paragraphs: [
          'WASM Arcade 表示遊戲資料可以在瀏覽器中串流並快取，因此第一次造訪可能需要下載比再次造訪更多的資料。沒有單一可靠的載入時間數字，因為遊戲大小、伺服器狀況、連線速度、快取狀態與裝置效能都會影響結果。',
          '依該網站的隱私權與關於頁面說明，存檔會保存在瀏覽器儲存空間中，部分遊戲頁面則提供 Save Manager 供匯出與匯入。清除網站資料、使用不同的瀏覽器個人檔案或更換裝置，都可能讓本機進度無法存取。請在有匯出選項時匯出重要存檔，不要把瀏覽器儲存空間當成永久備份。',
        ],
      },
      {
        heading: '廣告與隱私的取捨',
        paragraphs: [
          '依該網站說明，瀏覽與遊玩都不需要註冊帳號。其隱私權政策指出，網站透過廣告支應主機費用，並列出 Google AdSense 與 Monetag 為合作夥伴。政策也說明，按下 Play 可能會在另一個分頁開啟贊助商頁面，瀏覽頁面時也可能因為點擊而開啟廣告分頁。',
          '這種行為在開啟遊戲前值得留意，尤其在共用裝置上。請先閱讀目前的隱私權政策，維持瀏覽器的彈出視窗控制開啟，並關閉任何非預期的贊助商分頁，不要在其中輸入任何資料。POKOPIE 無法驗證或控制其他網站顯示的第三方廣告。',
        ],
      },
      {
        heading: '所有權、移植與上架狀況',
        paragraphs: [
          'WASM Arcade 聲明其為非官方網站，不擁有所列遊戲，也與其發行商或權利持有人沒有關聯，並公開了著作權與下架流程。開源引擎的成果並不會自動讓遊戲原版的美術、音訊、關卡地圖或其他資料可以自由散布。',
          '對訪客而言，實際原則很簡單：不要認為能在瀏覽器遊玩就代表權屬或授權問題已經解決。請遵守各版本所標示的要求，只在確有使用權利時使用這些檔案，並預期在維護者或權利持有人改變上架狀況時，相關項目就會消失。',
        ],
      },
      {
        heading: 'POKOPIE 上的 WASM Arcade 替代方案',
        paragraphs: [
          'POKOPIE 並不鏡像 WASM Arcade 的遊戲庫。它提供的是另一條通往瀏覽器遊戲的路徑：NES、SNES、GBA、PS1、N64、Genesis 與街機等平台收藏，另外還有 LibreQuake 與 Surfd 的獨立驗證連結，以及一款原創的 Word Ladder 遊戲。',
          '想研究 WASM Arcade 當前的 PC、街機或 Flash 目錄，就選 WASM Arcade；想要依平台探索、單款遊戲資訊、相容性建議與相關復古遊戲推薦，就選 POKOPIE。當情境需要正式商業版時，兩份目錄都不該被當成替代品。',
        ],
      },
    ],
    faqs: [
      { question: 'WASM Arcade 是 POKOPIE 的一部分嗎？', answer: '不是。WASM Arcade 是另一個獨立的第三方網站。POKOPIE 不經營它、不托管它的目錄，也不控制其上架狀況與廣告。' },
      { question: '我可以在手機上玩 WASM Arcade 的遊戲嗎？', answer: '支援狀況因遊戲而異。該網站建議 PC 收藏使用桌機版的 Chrome、Edge 或 Firefox，不過也表示部分 GTA 版本提供觸控操作。手機支援 WebAssembly 並不保證能順暢執行。' },
      { question: 'WASM Arcade 需要下載嗎？', answer: '該網站以不需要傳統安裝程式、可直接在瀏覽器遊玩的方式呈現其遊戲。不過遊戲資料仍必須傳輸到瀏覽器，也可能快取在本機，因此「免下載」不等於完全不佔用網路流量或儲存空間。' },
      { question: 'WASM Arcade 的存檔存在哪裡？', answer: '該網站說明存檔保存在瀏覽器中，主要透過 IndexedDB，部分設定則使用本機儲存空間。清除網站資料可能會移除存檔，因此有提供匯出功能時請善加利用。' },
      { question: 'WASM Arcade 上的每款遊戲都是原生 WebAssembly 移植版嗎？', answer: '不是。目錄結合了多種做法，包括引擎移植或重新實作、透過 EmulatorJS 與 FinalBurn Neo 進行的街機模擬，以及透過 Ruffle 播放的 Flash 遊戲。' },
      { question: 'POKOPIE 測試過每一款 WASM Arcade 遊戲嗎？', answer: '沒有。本頁評的是截至 2026 年 10 月 13 日的公開目錄與官方文件，並未聲稱對每個遊戲版本做過獨立效能測試。' },
    ],
    sources: [
      { label: 'WASM Arcade 官方首頁與當前目錄', href: 'https://wasmarcade.com/' },
      { label: 'WASM Arcade PC 遊戲收藏', href: 'https://wasmarcade.com/pc-games' },
      { label: 'WASM Arcade 關於頁面與技術概觀', href: 'https://wasmarcade.com/about' },
      { label: 'WASM Arcade 隱私權政策', href: 'https://wasmarcade.com/privacy' },
      { label: 'WASM Arcade 服務條款', href: 'https://wasmarcade.com/terms' },
      { label: 'Google 以人為先的內容指引', href: 'https://developers.google.com/search/docs/fundamentals/creating-helpful-content' },
    ],
    links: [
      { label: '玩 Freedoom Online', href: '/en/games/freedoom-online' },
      { label: '瀏覽 POKOPIE 街機遊戲', href: '/$locale/arcade-games' },
      { label: '閱讀瀏覽器復古遊戲指南', href: '/$locale/guides/browser-retro-gaming-guide' },
      { label: '檢查瀏覽器相容性', href: '/$locale/ps1-compatibility' },
    ],
  },
  'gta-games-browser-guide': {
    title: '如何在瀏覽器玩 GTA 遊戲：操作、存檔與效能',
    seoTitle: '如何在瀏覽器線上玩 GTA 遊戲 | POKOPIE',
    description: '安心在瀏覽器玩 GTA。設定操作方式、保存進度、了解載入時間，並為你的裝置挑選合適的 Grand Theft Auto 作品。',
    publishedAt: '2026-12-06', updatedAt: '2026-12-06',
    notice: 'POKOPIE 托管的是原始版本的瀏覽器移植版與模擬版本。Grand Theft Auto 及本文使用的遊戲名稱皆屬 Rockstar Games 所有。本指南為獨立內容，與 Rockstar Games 並無關聯，也未獲其背書。',
    facts: [
      'GTA: Vice City 在 POKOPIE 上是以 revcDOS 程式碼為基礎打造的 HTML5 移植版，開啟瀏覽器分頁即可遊玩，地圖會隨著你駕車邊跑邊串流，而不是先下載整份主機遊戲。',
      '這個移植版保留了 2002 年版本的每一個任務，並新增了存檔管理器，可上傳電腦或 PS2 上既有的 .b 存檔，也能下載備份。',
      'Grand Theft Auto、Grand Theft Auto 2 與 London 1969 是系列中的俯視視角 PlayStation 作品，而 Chinatown Wars 則是 Nintendo DS 版本。',
      '瀏覽器遊玩依賴 WebAssembly 與 WebGL 2。IndexedDB、共用記憶體、手把輸入與全螢幕支援能改善存檔、效能與操作手感，但並非開始遊戲的必要條件。',
    ],
    sections: [
      {
        heading: '為你的瀏覽器挑對 GTA 作品',
        paragraphs: [
          'GTA: Vice City 是網路上最順暢的入門選擇。它是原生瀏覽器移植版而非主機模擬，地圖會隨著駕車過程串流載入，而且原始版本的每個任務都在遊戲中。如果你想要開放世界，卻不想等很久的首次載入，就從這款開始。',
          '另外四款作品年代更早、規模也更小，但各有各的特色。Grand Theft Auto 與 Grand Theft Auto 2 是俯視視角的 PlayStation 遊戲，城市本身就是謎題：你在電話亭接工作、開著車穿梭街道，還得甩掉警察。London 1969 把同樣的玩法搬到 1960 年代的倫敦，接著還要開往郊區。Chinatown Wars 則是掌機版本，圍繞自由城的短任務設計，本來就是為觸控螢幕而生。',
          '這五款今天都能在瀏覽器中遊玩。差別在於設定成本，而不是能不能玩：主機作品需要多一點載入時間與較大的螢幕，HTML5 移植版則幾乎立刻就能開始。',
        ],
      },
      {
        heading: '第一個任務前先設定好操作',
        paragraphs: [
          '在 GTA: Vice City 中，方向盤、油門與手煞車都綁在鍵盤上。用方向鍵或 A、D 轉向，用 W 或上鍵加速，按空白鍵拉手煞車。請先點一下遊戲區域內部，因為焦點還留在搜尋欄或網址列時，鍵盤輸入會被頁面搶走，而不是控制車輛。',
          '手把同樣可以使用，但按鍵對應取決於作品與瀏覽器。請在遊戲開始前接好手把，讓播放器偵測到它，並先在播放器操作選單中確認方向、確定、取消、Start 與 Select 鍵的配置再上路。PlayStation 作品原本就是圍繞肩鍵與面鍵設計的，因此手把比鍵盤更接近原始手感。',
          '俯視視角遊戲需要的輸入比想像中少。移動只有方向，一顆按鍵就能確認電話亭任務，通緝等級則只要求你換車或甩掉巡邏。先用鍵盤熟悉城市，再轉用手把進行長時間的自由探索。',
        ],
      },
      {
        heading: '保存進度並留一份備份',
        paragraphs: [
          'Vice City 移植版沿用 2002 年版本的存檔系統，並在遊戲選單中新增了存檔管理器。你可以在那裡上傳電腦或 PS2 上既有的 .b 存檔，也能下載目前進度的備份，所以進度掉了不代表故事就沒了。',
          '長時間遊玩前，先測一次存檔與讀檔。如果讀檔正常，代表儲存狀況良好，你可以放心繼續玩。如果不正常，馬上匯出備份，因為下次造訪可能就找不到本機存檔了。',
          '主機作品的進度則是存放在模擬層之中，所以請把它們當成任何瀏覽器遊戲來看待：存檔會留在你正在使用的瀏覽器個人檔案的網站儲存空間裡。清除網站資料、更換瀏覽器或開啟無痕視窗，都會讓它無法存取。播放器有提供匯出功能時，請匯出備份並妥善保管檔案。',
        ],
      },
      {
        heading: '了解載入時間',
        paragraphs: [
          '瀏覽器遊戲仍然得下載自己的資料。Vice City 移植版在幾秒內就會載入 WebAssembly 引擎，地圖隨著駕車串流，所以第一個任務遠在整座城市還沒載完時就能開始。PlayStation 作品則需要更多素材才能畫出第一格，因此在慢速連線下短暫停頓是正常現象，不代表遊戲失敗。',
          '遊戲 lag 時，原因通常在瀏覽器而不是遊戲本身。關閉用不到的分頁，在載入時讓播放器分頁保持在前景，並在瀏覽器設定中開啟硬體加速。重寫頁面的擴充套件與省電模式都會吃掉畫面格數。',
          '本站的 PS1 相容性檢測會回報你的瀏覽器實際支援哪些功能，因此你可以分辨是缺少 WebAssembly 或 WebGL 2 實作，還是單純磁碟速度慢。請在長時間遊玩前執行檢測，而不是等到第一次卡頓才處理。',
        ],
      },
      {
        heading: '把舊一代的 PlayStation 與 DS 作品玩好',
        paragraphs: [
          '前三款是俯視視角作品，遊玩方式也因此不同。你不是從車後方跟隨攝影機，而是同時看見整條街道，所以地圖配置比速度更重要。先記熟電話亭與付費噴漆維修站之間的捷徑，再去接更難的工作。',
          'London 1969 把行賄用的道具藏在城裡各處。它們不用追逐就能降低通緝等級，也是兩分鐘完成工作與花五分鐘逃脫的差別。在 Chinatown Wars 裡，同樣的功能則交給會改變車身顏色的噴漆店，對掌機來說，這就是維修站的對應設計。',
          'Chinatown Wars 也大量使用觸控螢幕來撥線啟車與投擲莫洛托夫燃燒瓶。在桌機上，這些動作對應到鍵盤或滑鼠，因此開始幫派任務前請先查看播放器操作選單。這款遊戲由短任務組成，很適合作為第二段遊玩時光，而不是熬夜整晚的目標。',
        ],
      },
      {
        heading: '了解瀏覽器版本省略了哪些內容',
        paragraphs: [
          'Vice City 的 HTML5 移植版保留了原始版本的任務與開放世界。它無法重現的是遊戲周邊的硬體：PlayStation 時代的記憶卡、原始配樂的 CD 音效，以及 Nintendo DS 的第二螢幕與觸控筆。',
          '這是瀏覽器遊玩正常的限制，不是移植版的瑕疵。也因此，本指南中的存檔、操作與效能建議，在瀏覽器上比在主機上更重要，因為瀏覽器是你唯一真正能改變的那一層。更新瀏覽器、讓播放器保持在前景、長時間遊玩前先存檔並匯出備份，其餘的體驗就會非常貼近原始設計。',
        ],
      },
    ],
    faqs: [
      { question: '我可以在瀏覽器中玩 GTA 遊戲嗎？', answer: '可以。GTA: Vice City 以 HTML5 移植版的形式在瀏覽器分頁中執行，而 Grand Theft Auto、Grand Theft Auto 2、London 1969 與 Chinatown Wars 則在 POKOPIE 播放器中開啟。不需要主機，也不需要下載，不過主機作品在畫出第一格前需要一點時間載入素材。' },
      { question: '我應該先玩哪一款 GTA？', answer: '先從 GTA: Vice City 開始。它是這組作品中最現代的開放世界，幾乎立刻就能開始，而且附有存檔管理器。之後再玩 Grand Theft Auto 或 Grand Theft Auto 2，看看系列最初的樣貌——俯視視角的城市，以及後來每款作品都沿用的通緝星系統。' },
      { question: '如何在瀏覽器中保存 GTA: Vice City 的進度？', answer: '這個移植版沿用 2002 年版本的存檔選單，並在遊戲選單中新增存檔管理器。它可以上傳電腦或 PS2 上既有的 .b 存檔，也能下載進度備份。長時間遊玩前請先存檔與讀檔各一次，並記住清除瀏覽器資料會移除本機存檔。' },
      { question: 'PlayStation 版的 GTA 遊戲在手機上可行嗎？', answer: '可以玩，但需要較大的螢幕與穩定的連線。俯視視角的 PlayStation 作品與 Chinatown Wars 都是圍繞螢幕與手把設計的，因此桌機搭配鍵盤或手把會更合適。Vice City 移植版則在行動裝置上提供觸控操作。' },
      { question: '為什麼 GTA 在我的瀏覽器中跑得很慢？', answer: '多數卡頓來自瀏覽器而不是遊戲。請關閉用不到的分頁，在載入時讓播放器分頁保持前景，開啟硬體加速，並檢查會修改頁面的瀏覽器擴充套件。本站的 PS1 相容性檢測會顯示 WebAssembly、WebGL 2 與瀏覽器提供的其他功能是否真的可用。' },
    ],
    sources: [
      { label: 'Rockstar Games 官方 Grand Theft Auto 專區', href: 'https://www.rockstargames.com/gta' },
      { label: 'Grand Theft Auto（1997 年遊戲）介紹', href: 'https://en.wikipedia.org/wiki/Grand_Theft_Auto_(video_game)' },
      { label: 'Grand Theft Auto 2 介紹', href: 'https://en.wikipedia.org/wiki/Grand_Theft_Auto_2' },
      { label: 'Grand Theft Auto: London 1969 介紹', href: 'https://en.wikipedia.org/wiki/Grand_Theft_Auto:_London_1969' },
      { label: 'Grand Theft Auto: Vice City 介紹', href: 'https://en.wikipedia.org/wiki/Grand_Theft_Auto:_Vice_City' },
      { label: 'Grand Theft Auto: Chinatown Wars 介紹', href: 'https://en.wikipedia.org/wiki/Grand_Theft_Auto:_Chinatown_Wars' },
    ],
    links: [
      { label: '瀏覽所有 GTA 遊戲', href: '/$locale/gta-games' },
      { label: '線上玩 GTA: Vice City', href: '/$locale/games/vice-city-html5-2002' },
      { label: '瀏覽 PS1 遊戲', href: '/$locale/ps1-games' },
      { label: '瀏覽器遊戲存檔是如何運作的', href: '/$locale/guides/how-browser-game-saves-work' },
      { label: '復古遊戲手把操作指南', href: '/$locale/guides/retro-game-controller-guide' },
    ],
  },
}

export const zhTwUi: GuidesUiCopy = {
  indexTitle: '復古遊戲指南',
  indexDescription:
    '閱讀 POKOPIE 指南，了解復古遊戲平台、鍵盤與手把設定、瀏覽器存檔與相容性。挑選下一款遊戲之前先比較一番。',
  indexIntro: '在瀏覽器玩經典遊戲的清楚實用參考。',
  readGuide: '閱讀指南',
  breadcrumbHome: '首頁',
  breadcrumbGuides: '指南',
  byline: 'POKOPIE 編輯團隊 · 更新於 {date}',
  catalogTitle: '目錄快照',
  catalogNote: '官方公開列表檢視於 {date}。數量與上架狀況可能變動。',
  columnCollection: '收藏系列',
  columnOfficial: '官方列表',
  columnPractical: '實用備註',
  faqTitle: '常見問題',
  relatedTitle: '延伸閱讀',
  sourcesTitle: '資料來源',
  disclaimer:
    '瀏覽器的行為、操作方式與存檔支援，取決於目前的內嵌播放器與個別遊戲。',
}
