import type { PlatformCollectionPageCopy } from '#/lib/collections/types'

export const zhCN = {
  title: '在线玩 Game Boy 游戏 | 免下载 | POKOPIE',
  description:
    '在 POKOPIE 浏览 Game Boy 与 Game Boy Color 游戏，从《宝可梦 金／银》《俄罗斯方块 DX》到《密特罗德 II》《恶魔城》等掌机经典。详情页可查版本、语言和按键说明，并标注键盘、手柄和触屏支持。支持的作品直接在浏览器里启动，无需装模拟器；想玩长流程角色扮演游戏，先测试存档与读取。',
  schemaName: '在线玩 Game Boy 游戏',
  breadcrumbName: 'Game Boy 游戏',
  heroTitle: '在线玩 Game Boy 游戏',
  heroDescription:
    '在浏览器里重温 Game Boy 与 Game Boy Color 的 8 位经典，从《宝可梦 金／银》《俄罗斯方块 DX》到《星之卡比》和《洛克人》。',
  ctaLabel: '浏览 Game Boy 游戏',
  libraryTitle: 'Game Boy 游戏库',
  libraryDescription: '浏览 POKOPIE 目录中的 {total} 款 Game Boy 与 Game Boy Color 游戏。',
  unavailableMessage: 'Game Boy 游戏暂时不可用，请稍后再试。',
  featuredLabel: '精选 Game Boy 游戏',
  coverAlt: 'Game Boy 游戏封面',
  articleTitle: '8 位掌机经典，如今在浏览器里依然玩得动',
  articleParagraphs: [
    '初代 Game Boy 只有四阶灰度，Game Boy Color 后来给同一台掌机配上了自己的调色板。两代作品画面不同，玩法却一样朴素：跳跃、收集、战斗、思考。目录里既有几分钟就能通关的益智游戏，也有能玩上几个星期的角色扮演作品，还有画面简单却关卡耐玩的横版动作。',
    '本页把目录中的 Game Boy 与 Game Boy Color 作品集中到一处，每个游戏都有自己的详情页：封面、游戏内语言、当前设备支持的按键，以及读者常常接着玩的相邻作品都写在同一页里，不必再在搜索框里反复试各种译名。',
    '开局前有两件事值得先确认：这个游戏能不能保存进度，以及方向键与 A、B 键是否按你的习惯映射。想短时间体验，从益智或平台跳跃类开始最省事；打算玩长篇角色扮演游戏，则建议先测一次存档再往下走。',
  ],
  benefits: [
    { icon: 'bolt', title: '免安装直接开玩', body: '支持的作品在浏览器里启动，不需要单独配置模拟器。' },
    { icon: 'grid', title: '两代掌机一个入口', body: '在同一个页面浏览 Game Boy 与 Game Boy Color 的目录。' },
    { icon: 'gamepad', title: '适合碎片时间', body: '益智和平台跳跃类作品，通勤路上也能玩上一段。' },
    { icon: 'monitor', title: '键盘、手柄或触屏', body: '多数作品接受键盘与游戏手柄，也可以用手机触屏操作。' },
  ],
  genresTitle: 'Game Boy 常见类型',
  genres: [
    { name: '动作', description: '短关卡的跳跃、射击与格斗', icon: 'swords', matchTerms: ['Action'] },
    { name: '角色扮演', description: '收集怪兽、养成长线的冒险', icon: 'wand', matchTerms: ['RPG', 'Role'] },
    { name: '益智', description: '解谜、卡牌与棋盘类短局', icon: 'puzzle', matchTerms: ['Puzzle', 'Card', 'Cards'] },
    { name: '平台', description: '横版跳跃与躲避', icon: 'platform', matchTerms: ['Platform', 'Platformer'] },
    { name: '冒险', description: '带地图与秘密的探索', icon: 'compass', matchTerms: ['Adventure'] },
    { name: '体育', description: '街机风格的球类与竞速', icon: 'ball', matchTerms: ['Sports', 'Sport'] },
  ],
  faqs: [
    {
      question: 'Game Boy 游戏可以免下载在线玩吗？',
      answer:
        '可以。目录中支持的作品会直接在浏览器里加载，不需要另外安装模拟器；能否运行取决于具体作品和你使用的设备。',
    },
    {
      question: 'Game Boy 和 Game Boy Color 有什么区别？',
      answer:
        'Game Boy Color 在同样的硬件上加了彩色画面和更多内存，色彩表现与音效都比初代丰富。两代作品的按键相同，所以本页把它们放在一起，方便按类型挑选。',
    },
    {
      question: '手机可以玩这些掌机游戏吗？',
      answer:
        '不少作品支持触屏操作，小屏幕和少量按键也正好符合掌机习惯。不过部分游戏依赖键盘或手柄，开始前请先看详情页里的设备说明。',
    },
    {
      question: '这些游戏能保存进度吗？',
      answer:
        '要看具体作品。有些游戏自带存档系统，有些只保留当前这一局，播放器的即时存档也可能是另一套功能。玩长流程作品之前，先测试存档与读取是否正常。',
    },
  ],
} satisfies PlatformCollectionPageCopy
