import type { PlatformCollectionPageCopy } from '#/lib/collections/types'

export const zhTW = {
  title: '在線玩 Game Boy 遊戲 | 免下載 | POKOPIE',
  description:
    '在 POKOPIE 瀏覽 Game Boy 與 Game Boy Color 遊戲，從《寶可夢 金／銀》《俄羅方塊 DX》到《密特羅 II》《惡魔城》等掌機經典。詳情頁可查版本、語言與按鍵設定，並標註鍵盤、手把與觸控支援。支援的作品直接在瀏覽器啟動，不必另外裝模擬器；想玩長篇角色扮演遊戲，先測試存檔與讀檔。',
  schemaName: '在線玩 Game Boy 遊戲',
  breadcrumbName: 'Game Boy 遊戲',
  heroTitle: '在線玩 Game Boy 遊戲',
  heroDescription:
    '在瀏覽器裡回味 Game Boy 與 Game Boy Color 的 8 位元經典，從《寶可夢 金／銀》《俄羅方塊 DX》到《星之卡比》與《洛克人》。',
  ctaLabel: '瀏覽 Game Boy 遊戲',
  libraryTitle: 'Game Boy 遊戲庫',
  libraryDescription: '瀏覽 POKOPIE 目錄中的 {total} 款 Game Boy 與 Game Boy Color 遊戲。',
  unavailableMessage: 'Game Boy 遊戲暫時無法使用，請稍後再試。',
  featuredLabel: '精選 Game Boy 遊戲',
  coverAlt: 'Game Boy 遊戲封面',
  articleTitle: '8 位元掌機經典，如今在瀏覽器裡照樣玩得動',
  articleParagraphs: [
    '初代 Game Boy 只有四階灰階，Game Boy Color 後來替同一台掌機配上了專屬調色盤。兩代作品畫面不同，玩法卻一樣樸實：跳躍、收集、戰鬥、思考。目錄裡有幾分鐘就能破關的益智遊戲，也有能玩上數週的角色扮演作品，還有畫面簡單卻關卡耐玩的橫向動作遊戲。',
    '本頁把目錄中的 Game Boy 與 Game Boy Color 作品集中在一處，每款遊戲都有自己的詳情頁：封面、遊戲內語言、當前裝置支援的按鍵，以及讀者常接著玩的相鄰作品都寫在同一頁裡，不必再在搜尋欄反覆試各種譯名。',
    '開局前有兩件事值得先確認：這款遊戲能不能保存進度，以及方向鍵與 A、B 鍵是否照你的習慣對應。想短時間體驗，從益智或平台跳躍類開始最省事；打算玩長篇角色扮演遊戲，建議先測一次存檔再往下走。',
  ],
  benefits: [
    { icon: 'bolt', title: '免安裝直接開玩', body: '支援的作品在瀏覽器裡啟動，不必單獨設定模擬器。' },
    { icon: 'grid', title: '兩代掌機同一入口', body: '在同一個頁面瀏覽 Game Boy 與 Game Boy Color 目錄。' },
    { icon: 'gamepad', title: '適合零碎時間', body: '益智與平台跳躍類作品，通勤路上也能玩上一段。' },
    { icon: 'monitor', title: '鍵盤、手把或觸控', body: '多數作品接受鍵盤與遊戲手把，也能用手機觸控操作。' },
  ],
  genresTitle: 'Game Boy 常見類型',
  genres: [
    { name: '動作', description: '短關卡的跳躍、射擊與格鬥', icon: 'swords', matchTerms: ['Action'] },
    { name: '角色扮演', description: '收集怪獸、養成長線的冒險', icon: 'wand', matchTerms: ['RPG', 'Role'] },
    { name: '益智', description: '解謎、卡牌與棋盤類短局', icon: 'puzzle', matchTerms: ['Puzzle', 'Card', 'Cards'] },
    { name: '平台', description: '橫向跳躍與躲避', icon: 'platform', matchTerms: ['Platform', 'Platformer'] },
    { name: '冒險', description: '帶地圖與秘密的探索', icon: 'compass', matchTerms: ['Adventure'] },
    { name: '體育', description: '街機風格的球類與競速', icon: 'ball', matchTerms: ['Sports', 'Sport'] },
  ],
  faqs: [
    {
      question: 'Game Boy 遊戲可以免下載線上玩嗎？',
      answer:
        '可以。目錄中支援的作品會直接在瀏覽器裡載入，不必另外安裝模擬器；能否執行取決於具體作品與你使用的裝置。',
    },
    {
      question: 'Game Boy 和 Game Boy Color 有什麼差別？',
      answer:
        'Game Boy Color 在相同硬體上加入彩色畫面與更多記憶體，色彩表現與音效都比初代豐富。兩代作品按鍵相同，所以本頁把它們放在一起，方便依類型挑選。',
    },
    {
      question: '手機可以玩這些掌機遊戲嗎？',
      answer:
        '不少作品支援觸控操作，小螢幕與少數按鍵也正好符合掌機習慣。不過部分遊戲依賴鍵盤或手把，開始前請先看詳情頁的裝置說明。',
    },
    {
      question: '這些遊戲可以保存進度嗎？',
      answer:
        '要看具體作品。有些遊戲自帶存檔系統，有些只保留目前這一局，播放器的即時存檔也可能是另一套功能。玩長篇作品之前，先測試存檔與讀檔是否正常。',
    },
  ],
} satisfies PlatformCollectionPageCopy
