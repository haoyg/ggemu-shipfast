import type { Guide, GuidesUiCopy } from '#/lib/guides/types'

export const zhCnGuides: Record<string, Guide> = {
  'browser-retro-gaming-guide': {
    title: '浏览器复古游戏指南：几分钟内开始游玩',
    description: '在浏览器里开始玩复古游戏：按你可支配的时间选择平台，选定键盘或手柄操作，并了解如何保存进度。',
    publishedAt: '2026-09-06', updatedAt: '2026-09-06',
    facts: ['NES 是一系列 8 位家用主机；SNES 则升级到了 16 位设计。', 'Game Boy Advance 于 2001 年推出，围绕短时间的掌上游玩体验而设计。', '浏览器兼容性取决于内置播放器和具体游戏，因此不同作品的适配情况会有差别。'],
    faqs: [
      { question: '我需要下载模拟器吗？', answer: '不需要。支持的作品可以直接在浏览器中打开。具体的播放器、操作方式和设备支持情况会因游戏而异。' },
      { question: '短时间游玩选哪个平台最好？', answer: 'NES、街机和许多 GBA 游戏通常更容易快速上手；而体量更大的 PS1 和 N64 游戏往往更适合用手柄，并留出更多时间。' },
    ],
    sources: [
      { label: '任天堂主机历史', href: 'https://www.nintendo.com/en-gb/Hardware/Nintendo-History/' },
      { label: 'Game Boy Advance 历史', href: 'https://www.nintendo.com/en-gb/Hardware/Nintendo-History/Game-Boy-Advance/Game-Boy-Advance-627139.html' },
    ],
    sections: [
      { heading: '选择合适的平台', paragraphs: ['想短时间玩一局时，可以从 NES、SNES、Game Boy Advance 或街机游戏入手。PlayStation 1 和 Nintendo 64 的游戏通常需要更长的加载时间，在稳定网络下体验更好。', '先用平台合集对比操作方式、游戏时长和可玩的风格，再决定打开哪一款作品。'] },
      { heading: '让浏览器游玩更稳定', paragraphs: ['使用较新版本的 Chrome、Edge、Safari 或 Firefox。游戏占用内存较多时，关掉不用的标签页；启动过程中让播放器标签页保持可见。', '动作类游戏接上蓝牙或 USB 手柄会方便很多。解谜、卡牌和回合制游戏用键盘通常就够了。'] },
      { heading: '保存你的进度', paragraphs: ['许多播放器都自带存档菜单。离开页面前先存档，如果你希望浏览器存档继续可用，就不要清除站点存储。'] },
    ],
    links: [{ label: '浏览 NES 游戏', href: '/$locale/nes-games' }, { label: '浏览 GBA 游戏', href: '/$locale/gba-games' }, { label: '阅读手柄指南', href: '/$locale/guides/retro-game-controller-guide' }],
  },
  'retro-game-controller-guide': {
    title: '浏览器游玩的复古游戏手柄指南',
    description: '为浏览器复古游戏选择键盘、触屏或手柄操作，了解摇杆与肩键何时派上用场，以及输入失灵时该排查什么。',
    publishedAt: '2026-09-06', updatedAt: '2026-09-06',
    facts: ['NES 和 Game Boy 的按键布局需要一个方向键加少量正面按键。', 'SNES 增加了 X、Y、L、R 键，这让实体手柄更实用。', 'PlayStation 和 N64 的游戏更依赖模拟摇杆，用手柄体验更好。'],
    faqs: [
      { question: '我的手柄为什么没有反应？', answer: '先点击游戏播放器内部，再重新连接手柄，然后查看播放器的操作菜单。如果手柄在游戏启动前就已连接，浏览器通常能更稳定地识别它。' },
      { question: '必须用手柄才能玩吗？', answer: '不必。很多游戏用键盘就能玩，但对手柄肩键、模拟移动或需要快速方向输入的游戏来说，手柄更舒服。' },
    ],
    sources: [{ label: '任天堂手柄发展历史', href: 'https://www.nintendo.com/en-gb/Hardware/Nintendo-History/' }],
    sections: [
      { heading: '键盘与触屏操作', paragraphs: ['键盘操作适合快速开局。当游戏需要肩键或多个按键同时按下时，建议使用全尺寸键盘。在移动设备上，触屏操作更适合节奏较慢的游戏和菜单界面。', '开始挑战难度较高的关卡前，先打开播放器菜单确认按键布局。不同平台之间的小差异，会改变 Start、Select 或肩键分别对应哪个按键。'] },
      { heading: '挑选手柄', paragraphs: ['标准 XInput 或蓝牙手柄已经能覆盖大多数现代浏览器。对于 NES、SNES 和 Game Boy 的作品，十字方向键通常比模拟摇杆更舒服。', '如果你在意输入延迟，优先选择有线连接。打开播放器前先保持手柄连接，让浏览器稳定识别到它。'] },
      { heading: '排查输入问题', paragraphs: ['如果按键毫无反应，先点击播放器内部，检查浏览器的权限提示，并重新连接手柄。再测试另一款作品，判断问题是否只出现在某个平台上。'] },
    ],
    links: [{ label: '玩 SNES 游戏', href: '/$locale/snes-games' }, { label: '玩街机游戏', href: '/$locale/arcade-games' }, { label: '了解浏览器游玩的原理', href: '/$locale/guides/browser-retro-gaming-guide' }],
  },
  'nes-vs-snes-games': {
    title: 'NES 与 SNES 游戏对比：哪套经典游戏库更适合你？',
    description: '从手柄布局、画面风格和单局时长比较 NES 与 SNES 游戏，看看哪套游戏库更适合快速挑战或更长的冒险。',
    publishedAt: '2026-09-06', updatedAt: '2026-09-06',
    facts: ['任天堂于 1990 年在日本推出 Super Famicom，SNES 这个名称随后才在其他市场使用。', 'SNES 的 Game Pak 卡带可以内置 Super FX 等增强芯片，让部分作品呈现出多边形效果。', '两套游戏库在手柄布局、音画表现和游戏体量上都有明显差异。'],
    faqs: [
      { question: 'SNES 游戏一定比 NES 游戏更长吗？', answer: '不一定。两边都有短小精悍的街机式作品和长线冒险，只是 SNES 库中有更多围绕额外按键和更大音画规模设计的游戏。' },
      { question: '同一只手柄能兼顾两者吗？', answer: '可以。现代手柄能为两者映射按键，不过 SNES 游戏常用到的正面键和肩键通常比 NES 更多。' },
    ],
    sources: [{ label: '任天堂 Super Nintendo 历史', href: 'https://www.nintendo.com/en-gb/Hardware/Nintendo-History/Super-Nintendo/Super-Nintendo-627040.html' }],
    sections: [
      { heading: 'NES 有什么不同？', paragraphs: ['NES 游戏强调简单的操作、清晰的目标和紧凑的关卡。想快速来一局，或者想让别人初次接触 8 位游戏设计时，它都是一个不错的选择。', '较小的按键布局让键盘游玩很直接，不过平台跳跃类游戏用手柄仍然更舒服。'] },
      { heading: '什么时候该选 SNES', paragraphs: ['SNES 带来更丰富的色彩、更细腻的音效，以及围绕四个正面键和肩键设计的游戏。它的游戏库很适合更长的游玩时间和经典双人合作作品。', '当你想体验更多探索、更深的战斗系统，或是想玩更丰富的角色扮演和竞速游戏时，就选择 SNES。'] },
      { heading: '一个简单的判断方法', paragraphs: ['想快速挑战就先用 NES，想探索更大世界或更复杂操作时再转向 SNES。两个合集都可以按类型和名称轻松浏览。'] },
    ],
    links: [{ label: '探索 NES 游戏', href: '/$locale/nes-games' }, { label: '探索 SNES 游戏', href: '/$locale/snes-games' }, { label: '比较其他平台', href: '/$locale/guides/retro-platform-comparison' }],
  },
  'retro-platform-comparison': {
    title: '复古平台对比：NES、GBA、PS1 与 N64',
    description: '比较 NES、SNES、GBA、PS1 与 N64 在浏览器中的游玩体验，看看操作方式、单局时长和设备兼容性如何帮你选定下一款游戏。',
    publishedAt: '2026-09-06', updatedAt: '2026-09-06',
    facts: ['Game Boy Advance 于 2001 年推出，是任天堂的下一代掌上主机系统。', '初代 PlayStation 于 1994 年 12 月 3 日在日本上市，采用 CD-ROM 软件。', 'Nintendo 64 是基于卡带的 3D 主机，其模拟摇杆是许多游戏的核心操作。'],
    faqs: [
      { question: '哪个平台用键盘最容易玩？', answer: 'NES 和 GBA 游戏通常需要的组合按键更少。N64 以及许多 PlayStation 游戏因为有模拟移动和更多按键，用手柄会更舒服。' },
      { question: '平台能决定浏览器兼容性吗？', answer: '单看平台并不能。兼容性取决于具体作品和内置播放器，所以别想当然地认为同一平台的表现完全一致，动手前先看看每个游戏的页面。' },
    ],
    sources: [
      { label: 'Game Boy Advance 历史', href: 'https://www.nintendo.com/en-gb/Hardware/Nintendo-History/Game-Boy-Advance/Game-Boy-Advance-627139.html' },
      { label: 'PlayStation 1994 年历史', href: 'https://www.playstation.com/en-us/playstation-history/1994-ps-one/' },
    ],
    sections: [
      { heading: 'NES 与 SNES', paragraphs: ['NES 适合简洁的 8 位动作和街机式挑战。SNES 则带来更多按键、更丰富的音画设计和更长的冒险流程。'] },
      { heading: 'Game Boy Advance', paragraphs: ['GBA 是一个多面手的中庸之选：掌机大小的单局时长、出色的平台跳跃作品以及庞大的角色扮演游戏库。它的游戏在手机和笔记本上都很容易上手。'] },
      { heading: 'PlayStation 1 与 Nintendo 64', paragraphs: ['PS1 和 N64 带来更大的 3D 世界和更复杂的操作，更适合在桌面端、稳定网络下手柄游玩。如果某款作品需要特殊处理，记得查看兼容性页面。'] },
    ],
    links: [{ label: '浏览 GBA 游戏', href: '/$locale/gba-games' }, { label: '浏览 PS1 游戏', href: '/$locale/ps1-games' }, { label: '浏览 N64 游戏', href: '/$locale/n64-games' }],
  },
  'game-boy-browser-guide': {
    title: '在浏览器里玩 Game Boy 游戏：一份实用指南',
    seoTitle: '在浏览器里在线玩 Game Boy 游戏：实用指南',
    description: '在浏览器里玩 Game Boy 与 Game Boy Color 的经典作品。了解两代掌机的差别、按键如何对应，以及在投入长篇冒险前如何确认存档。',
    publishedAt: '2026-12-25', updatedAt: '2026-12-25',
    facts: ['Game Boy 于 1989 年上市，160×144 的点阵屏幕只有四阶灰度。', 'Game Boy Color 于 1998 年推出，加入彩色与背光屏幕，按键仍是原来那八个。', 'Game Boy Color 可以运行初代 Game Boy 卡带，所以两代作品共用一套操作方式。'],
    faqs: [
      { question: '在浏览器里玩 Game Boy 游戏需要先装模拟器吗？', answer: '不需要。收录的作品会直接在各自的游戏页面里打开，不用下载安装，也不用注册账号。' },
      { question: '初代 Game Boy 和 Game Boy Color 的游戏在同一个列表里吗？', answer: '在同一个列表里。Game Boy 集合页把两代作品放在一起，因为彩色掌机能跑初代卡带，两代的操作方式也完全一致。' },
      { question: 'Game Boy 游戏能在手机上玩吗？', answer: '很多都能。掌机屏幕小、按键少，触屏操作刚好够用；但有些作品需要键盘或手柄，开始前先看游戏页面上的设备说明。' },
      { question: 'Game Boy 游戏可以存档吗？', answer: '要看作品。有的会自己存档，有的只保留当前这一局，浏览器播放器有时还会另外提供一个快速存档。投入长篇冒险前，先存一次再读一次试试。' },
    ],
    sources: [
      { label: '任天堂硬件历史', href: 'https://www.nintendo.com/en-gb/Hardware/Nintendo-History/' },
    ],
    sections: [
      { heading: '两代掌机到底差在哪里', paragraphs: ['1989 年的 Game Boy 从设计上就很克制：160×144 的点阵屏幕、四阶灰度，方向键加 A、B 两个按钮就足够撑起大多数游戏。也正因为这样，它的目录里既有几分钟能玩完的益智小品，也有能玩上好几个星期的角色扮演作品。', '1998 年的 Game Boy Color 保留了机器的外形和那八个按键，改的是画面。彩色与背光让平台跳跃和怪兽对战更容易看清，而初代卡带在它上面照样能跑。'] },
      { heading: '在浏览器里怎么玩', paragraphs: ['在 Game Boy 集合页里打开一款游戏，播放器会直接嵌在页面里运行。没有模拟器要下载，没有安装程序要跑，也不用注册账号，Game Boy Color 的作品同样在浏览器里启动。', '这些游戏的操作比硬件本身更重要。方向键加 A、B 两键几乎就是全部输入，所以带十字键的手柄或键盘上手就会很顺。先从短篇益智或平台跳跃开始，几分钟内就能确认按键映射是否合手。'] },
      { heading: '第一款玩什么，要玩多久', paragraphs: ['俄罗斯方块 DX 适合作为短局的第一站：规则几秒就懂，一局很快结束，正好用来确认旋转和下落在你的设备上是否顺手。', '宝可梦 金 则是另一种选择。这是一款长线角色扮演游戏，路还很长，所以在离开第一个城镇前先把存档和读取测一遍。等确认操作没问题，集合页按类型和热度排序，两种第一局很快就近在手边。'] },
      { heading: '存档、手机与手柄', paragraphs: ['长局能不能继续，全看存档。这些作品里有的会自己存，有的只保留当前这一局，播放器有时还会额外提供一个快速存档。花十分钟做一次存档与读取的测试很划算，能省下一整个晚上。', '手机上，触屏足以应付方向键和两个按键，因为原机本来就只要求这么多。笔记本上，动作类游戏用带十字键的手柄比方向键更舒服，长篇角色扮演则建议用有线手柄，输入更稳定。'] },
    ],
    links: [{ label: '浏览 Game Boy 游戏', href: '/$locale/game-boy-games' }, { label: '玩俄罗斯方块 DX', href: '/$locale/games/tetris-dx-gb-1998' }, { label: '玩宝可梦 金', href: '/$locale/games/pokemon-gold-gbc-1999' }, { label: '读手柄指南', href: '/$locale/guides/retro-game-controller-guide' }],
  },
  'how-browser-game-saves-work': {
    title: '浏览器游戏存档是如何运作的',
    description: '了解游戏内存档与模拟器存档状态的区别，弄清浏览器配置文件和清除站点数据为何重要，以及何时可以导出备份。',
    publishedAt: '2026-09-06', updatedAt: '2026-09-06',
    facts: ['游戏内存档由游戏自带的存档系统写入；存档状态则把某一时刻的模拟器内存整体记录下来。', '浏览器存储按站点和浏览器配置文件隔离，所以无痕浏览或清除站点数据都可能让本地进度消失。', '当内置模拟器或游戏核心更新时，存档状态的兼容性也可能随之改变。'],
    faqs: [
      { question: '我的存档能跟着我换到另一个浏览器吗？', answer: '通常不能。浏览器存储一般按浏览器配置文件和站点分别隔离。如果播放器提供了导出功能，建议用它来备份。' },
      { question: '存档状态和游戏内存档是一回事吗？', answer: '不是。游戏内存档使用原版游戏的存档系统；存档状态则是在某个精确瞬间对模拟器做的快照，在不同播放器版本之间可移植性较差。' },
    ],
    sections: [
      { heading: '游戏内存档与存档状态', paragraphs: ['游戏内存档由原版游戏创建，通常出现在检查点、菜单或存档点。存档状态记录的是当前模拟器会话，在挑战困难段落之前保存很有用。', '长期进度尽量用游戏内存档来保存，而存档状态更适合单次游玩期间的便利操作。'] },
      { heading: '让存档保持可用', paragraphs: ['浏览器存档通常保存在站点存储中。如果你想继续同一份进度，就不要使用无痕浏览、不要清除站点数据，也不要更换浏览器。', '如果播放器提供导出选项，请把备份文件保存在安全的位置，并且只通过播放器菜单导入。'] },
      { heading: '存档不见了怎么办', paragraphs: ['先确认你使用的是同一个浏览器和同一个域名，然后重新加载游戏并查看存档菜单。如果上游播放器有变更，旧版存档格式可能已经不再兼容。'] },
    ],
    links: [{ label: '玩 GBA 游戏', href: '/$locale/gba-games' }, { label: '玩 PS1 游戏', href: '/$locale/ps1-games' }, { label: '返回复古游戏指南', href: '/$locale/guides/browser-retro-gaming-guide' }],
  },
  'wasm-arcade-review': {
    title: 'WASM Arcade 评测：游戏、兼容性与替代选择',
    seoTitle: 'WASM Arcade 评测：游戏、兼容性与替代选择 | POKOPIE',
    description: '独立评测 WASM Arcade，涵盖其游戏目录、浏览器兼容性、本地存档、广告、局限，以及 POKOPIE 上的替代选择。',
    publishedAt: '2026-10-13', updatedAt: '2026-10-13',
    heroImage: {
      alt: '原创插画：WebAssembly 游戏运行在桌面浏览器中',
      src: '/guide-art/wasm-arcade-review.webp',
    },
    notice: '独立编辑页面。POKOPIE 与 WASM Arcade 无隶属关系，也未获得其认可或赞助。本页面不托管也不嵌入其游戏。',
    externalLink: { href: 'https://wasmarcade.com/', label: '访问 WASM Arcade 官网' },
    facts: [
      'WASM Arcade 自称是一个免费、非官方的浏览器游戏档案库，而不是商店或官方发行服务。',
      '2026 年 10 月 13 日，其公开目录显示共有 1,082 个条目，涵盖 PC、Neo Geo、Capcom 街机、经典街机和 Flash 等合集。',
      '目录总数、单个构建版本、广告行为和浏览器支持都可能变化；在依赖某款具体游戏之前，请先查看官方页面。',
    ],
    comparison: [
      { item: 'PC 游戏', officialDescription: '共列出五个条目：GTA V、GTA: Vice City、GTA III、The Simpsons: Hit & Run 和 Minecraft。', practicalNote: '这些条目的要求最高，主要面向当前的桌面浏览器。' },
      { item: 'Neo Geo', officialDescription: '目录显示有 90 款游戏。', practicalNote: '该分区以模拟运行的街机合集形式组织，并不是一批原生 PC 移植版。' },
      { item: 'Capcom 街机', officialDescription: '目录显示有 62 款 CPS1、CPS2 和 CPS3 作品。', practicalNote: '操作手感和性能取决于浏览器、设备以及模拟器的配置。' },
      { item: '经典街机', officialDescription: '目录显示包含来自多个街机硬件家族的 75 款游戏。', practicalNote: '键盘可能够用，但很多街机游戏用手柄会更舒服。' },
      { item: 'Flash 游戏', officialDescription: '目录显示有 850 款通过 Ruffle 运行的游戏。', practicalNote: 'Ruffle 的兼容性会有差异，因为部分原版 Flash 特性并未在每款游戏中都得到实现。' },
    ],
    sections: [
      {
        heading: 'WASM Arcade 是什么？',
        paragraphs: [
          'WASM Arcade 是一个第三方网站，把多类可在浏览器中游玩的游戏归拢在同一个目录里。这个名字指的是 WebAssembly——一种能在网页中运行编译代码的浏览器技术。网站称其合集包含原生或重新实现的游戏引擎、街机模拟，以及通过 Ruffle 运行的 Flash 游戏。',
          '这个区分很重要。并不是每个条目都采用同一种技术路线：PC 分区列出了 re3、reVC、EaglercraftX 等 WebAssembly 构建项目，街机目录使用 EmulatorJS 与 FinalBurn Neo，而 Flash 分区则使用 Ruffle。因此，“WASM Arcade”是这个网站的名称，而不是某个通用的模拟器或游戏引擎。',
        ],
      },
      {
        heading: 'WASM Arcade 上收录了哪些游戏？',
        paragraphs: [
          '本页评测于 2026 年 10 月 13 日，届时官方目录显示共有 1,082 个条目。其中大部分是 Flash 游戏，其次是 Neo Geo、Capcom 以及其他街机作品。体量较小的 PC 分区因为列出了一些知名的 3D 和沙盒游戏而格外引人关注。',
          '请把这些数字当作带日期的快照，而不是永久承诺。评测期间网站仍在变动：不同的官方页面一度显示过不同总数，目录也可能新增、移除或重新分类游戏。请以官方合集页面查看当前列表，不要假定这里提到的每款作品都会一直提供。',
        ],
      },
      {
        heading: '浏览器兼容性与设备要求',
        paragraphs: [
          '官方 PC 合集建议使用较新版本的 Chrome、Edge 或 Firefox，在台式机或笔记本电脑上配键盘鼠标或手柄游玩。其关于页面也提到通用 WebAssembly 与 WebGL 2 支持需要 Safari 15.4 及以上版本，但同时指出桌面版 Chrome、Edge 和 Firefox 更适合运行 GTA 系列的构建版本。',
          '实际性能无法仅凭浏览器支持情况来判断。一个页面可能通过了 WebAssembly 检测，却因为 CPU 速度、显卡驱动、可用内存、温度限制、扩展程序或游戏数据体积而运行缓慢。POKOPIE 未对 WASM Arcade 的构建版本做独立性能测试，因此本评测不给出帧率或加载速度的评分。',
        ],
      },
      {
        heading: '加载、缓存与本地存档行为',
        paragraphs: [
          'WASM Arcade 表示游戏数据可以在浏览器中流式传输并缓存，这意味着首次访问等待的数据量会多于再次访问。加载时间没有单一可靠的参考数值，因为游戏体积、服务器状况、连接速度、缓存状态和设备性能都会影响结果。',
          '据网站的隐私政策和关于页面说明，存档保存在浏览器存储中，部分游戏页面提供 Save Manager 用于导出和导入。清除站点数据、换用其他浏览器配置文件或更换设备都可能让你无法访问本地进度。在提供导出选项时，请及时导出重要存档，而不要把浏览器存储当成永久备份。',
        ],
      },
      {
        heading: '广告与隐私的取舍',
        paragraphs: [
          '据网站说明，浏览和游玩都不需要注册账号。它的隐私政策称通过广告支持托管成本，并列出了 Google AdSense 和 Monetag 作为合作伙伴。政策还指出，点击 Play 可能会在新标签页中打开赞助商页面，浏览页面后也可能打开广告标签页。',
          '在打开游戏之前，这一点值得留意，尤其是在共用设备时。请查阅当前的隐私政策，保持浏览器的弹窗控制处于开启状态，遇到意外的赞助商标签页请直接关闭，不要在其中输入任何信息。POKOPIE 无法核实或控制第三方网站展示的广告。',
        ],
      },
      {
        heading: '所有权、移植版与可用性',
        paragraphs: [
          'WASM Arcade 声明自己是非官方站点，不拥有所列游戏，也与其发行商或权利方无关联，同时公布了版权与下架处理流程。开源引擎的工作并不会自动让某款游戏的原画、音频、地图或其他数据变得可以自由再分发。',
          '对访客来说，实用原则很简单：不要认为能在浏览器里玩就等于解决了所有权或授权问题。请遵守各个构建版本所列出的要求，只在你有权使用这些文件时使用它们，并预期当维护者或权利方改变可用性时，相关条目会下架。',
        ],
      },
      {
        heading: 'POKOPIE 上 WASM Arcade 的替代选择',
        paragraphs: [
          'POKOPIE 并不镜像 WASM Arcade 的游戏库。它提供的是另一条浏览器游戏路径：NES、SNES、GBA、PS1、N64、Genesis 和街机作品的平台合集，另有关于 LibreQuake 和 Surfd 的独立验证链接，以及一款原创的 Word Ladder 游戏。',
          '如果你特别想查看它当前的 PC、街机或 Flash 目录，就选择 WASM Arcade；如果你想要按平台发现游戏、查看单个游戏的详细信息、兼容性建议和相关复古游戏推荐，就选择 POKOPIE。当某个作品必须通过官方商业发行获得时，两者都不应被视为替代方案。',
        ],
      },
    ],
    faqs: [
      { question: 'WASM Arcade 是 POKOPIE 的一部分吗？', answer: '不是。WASM Arcade 是一个独立的第三方网站。POKOPIE 不运营它、不托管它的目录，也无法控制它的可用性和广告。' },
      { question: '我能在手机上玩 WASM Arcade 的游戏吗？', answer: '支持情况因游戏而异。网站建议 PC 合集使用桌面版 Chrome、Edge 或 Firefox，不过它也提到部分 GTA 构建版本提供触屏操作。手机支持 WebAssembly 并不等于就能流畅运行。' },
      { question: 'WASM Arcade 需要下载吗？', answer: '网站把游戏呈现为无需传统安装程序即可在浏览器中游玩。但游戏数据仍然需要传输到浏览器，并可能在本地缓存，所以“不下载”并不等于完全没有网络流量或存储占用。' },
      { question: 'WASM Arcade 的存档保存在哪里？', answer: '网站说明存档保存在浏览器中，主要通过 IndexedDB 实现，部分设置则使用本地存储。清除站点数据会移除存档，因此请在可用时使用它提供的导出功能。' },
      { question: 'WASM Arcade 上的每款游戏都是原生 WebAssembly 移植版吗？', answer: '不是。该目录混合了多种路线，包括引擎移植或重新实现、通过 EmulatorJS 与 FinalBurn Neo 进行的街机模拟，以及通过 Ruffle 实现的 Flash 播放。' },
      { question: 'POKOPIE 测试了每一款 WASM Arcade 游戏吗？', answer: '没有。本页评测基于截至 2026 年 10 月 13 日的公开目录与官方文档，并不声称对每个游戏构建版本做过独立性能测试。' },
    ],
    sources: [
      { label: 'WASM Arcade 官方首页与当前目录', href: 'https://wasmarcade.com/' },
      { label: 'WASM Arcade PC 游戏合集', href: 'https://wasmarcade.com/pc-games' },
      { label: 'WASM Arcade 关于页面与技术概览', href: 'https://wasmarcade.com/about' },
      { label: 'WASM Arcade 隐私政策', href: 'https://wasmarcade.com/privacy' },
      { label: 'WASM Arcade 服务条款', href: 'https://wasmarcade.com/terms' },
      { label: 'Google 以人为本的内容指南', href: 'https://developers.google.com/search/docs/fundamentals/creating-helpful-content' },
    ],
    links: [
      { label: '在线玩 Freedoom', href: '/en/games/freedoom-online' },
      { label: '浏览 POKOPIE 街机游戏', href: '/$locale/arcade-games' },
      { label: '阅读浏览器复古游戏指南', href: '/$locale/guides/browser-retro-gaming-guide' },
      { label: '查看浏览器兼容性', href: '/$locale/ps1-compatibility' },
    ],
  },
  'gta-games-browser-guide': {
    title: '如何在浏览器里玩 GTA：操作、存档与性能',
    seoTitle: '如何在浏览器中在线玩 GTA 游戏 | POKOPIE',
    description: '放心地在浏览器里玩 GTA：设置好操作、保存进度、了解加载时间，并为自己的设备挑选合适的 Grand Theft Auto 作品。',
    publishedAt: '2026-12-06', updatedAt: '2026-12-06',
    notice: 'POKOPIE 托管原版作品的浏览器移植版与模拟版本。Grand Theft Auto 及本文涉及的游戏名称均归 Rockstar Games 所有。本指南为独立内容，与 Rockstar Games 无隶属关系，也未获得其认可。',
    facts: [
      'GTA: Vice City 在 POKOPIE 上以基于 revcDOS 代码库的 HTML5 移植版运行，打开浏览器标签页即可游玩，地图会随你开车边走边加载，而不是先下载整份主机游戏。',
      '这个移植版保留了 2002 年原版的全部任务，并加入了存档管理器，既能上传来自 PC 或 PS2 的既有 .b 存档文件，也能下载备份。',
      'Grand Theft Auto、Grand Theft Auto 2 和 London 1969 是系列中俯视角的 PlayStation 作品，而 Chinatown Wars 是 Nintendo DS 平台的作品。',
      '浏览器游玩依赖 WebAssembly 和 WebGL 2。IndexedDB、共享内存、手柄输入和全屏支持能让存档、性能和操作更顺畅，但并非启动游戏的必要条件。',
    ],
    sections: [
      {
        heading: '为你的浏览器选对 GTA',
        paragraphs: [
          'GTA: Vice City 是网页上最顺滑的入门选择。它是原生浏览器移植版而非主机模拟，地图随你开车边走边加载，原版的每一个任务都完整保留。如果你想要开放世界又不想等很久的首次加载，就从这里开始。',
          '另外四款作品更早、规模也更小，但各有个性。Grand Theft Auto 和 Grand Theft Auto 2 是俯视角的 PlayStation 游戏，城市本身就是谜题：你在电话亭接活、开着车穿行街道，还要甩掉警察的追踪。London 1969 把同样的玩法搬到 1960 年代的伦敦，随后把你送到郊外。Chinatown Wars 是围绕 Liberty City 短任务展开的掌机作品，最初就是为触屏设计的。',
          '这五款今天都能在浏览器里玩。差别在于准备成本，而非能否游玩：主机作品需要多一点加载时间和更大的屏幕，而 HTML5 移植版几乎立刻就能开始。',
        ],
      },
      {
        heading: '在第一个任务前先设置好操作',
        paragraphs: [
          '在 GTA: Vice City 中，方向盘、油门和手刹都绑定在键盘上。用方向键或 A、D 键转向，用 W 键或上方向键加速，按空格键拉手刹。先点击游戏画面内部，因为如果焦点落在搜索框或地址栏上，页面就会吃掉按键而不是车辆响应。',
          '手柄同样可用，但映射方式取决于具体作品和浏览器。请在游戏启动前连接手柄，好让播放器识别到它，并在出发前于播放器操作菜单中确认方向键、确认键、取消键、Start 和 Select 的对应关系。PlayStation 系列作品是围绕肩键和正面键设计的，所以手柄比键盘更接近原版手感。',
          '俯视角游戏需要的输入比看上去要少。移动靠方向键，一个按键即可确认电话亭任务，通缉等级也只要求你换辆车或者甩掉巡逻。先用键盘熟悉城市，之后长时间自由探索时再换手柄。',
        ],
      },
      {
        heading: '保存进度并留好备份',
        paragraphs: [
          'Vice City 移植版保留了 2002 年原版的存档系统，并在游戏菜单中加入存档管理器。你可以在这个菜单里上传来自 PC 或 PS2 的既有 .b 存档文件，也能下载当前进度的备份，所以进度丢失并不等于故事结束。',
          '在长时间游玩前，先测试一次存档和一次读档。读档成功说明存储状态良好，你可以放心继续；如果不行，立刻导出备份，因为下次访问时可能已经找不到本地存档了。',
          '主机作品的进度则保存在模拟层里，所以请像对待任何浏览器游戏那样处理：存档位于你所用浏览器配置文件的站点存储中。清除站点数据、更换浏览器或打开无痕窗口都会让你无法访问它。播放器提供导出功能时请导出备份，并把文件放在安全的地方。',
        ],
      },
      {
        heading: '了解加载时间',
        paragraphs: [
          '浏览器游戏照样需要获取数据。Vice City 移植版几秒钟就能加载出 WebAssembly 引擎，并随你开车流式加载地图，所以第一个任务远早于整座城市就绪。PlayStation 作品需要在首帧之前载入更多素材，因此网络较慢时出现短暂停顿很正常，并不代表游戏加载失败。',
          '游戏出现卡顿时，原因通常在浏览器而不是游戏本身。关掉不用的标签页，启动过程中让播放器标签页保持前台显示，并在浏览器设置中开启硬件加速。会改写页面的扩展程序和省电模式都会白白消耗帧数。',
          '本站的 PS1 兼容性检测会报告你的浏览器实际支持哪些特性，这样你就能把“缺少 WebAssembly 或 WebGL 2 实现”和“磁盘太慢”区分开来。开始长时间游玩之前先跑一次检测，而不是等第一次卡顿之后再说。',
        ],
      },
      {
        heading: '把早期 PlayStation 与 DS 作品玩好',
        paragraphs: [
          '前三款游戏是俯视角的，这会改变你的玩法。你不是跟在车后追着摄像机走，而是整条街一眼看尽，这也正是地图布局比速度更重要的原因。先摸清电话亭与喷漆车库之间的捷径，再去接更难的活。',
          'London 1969 把贿赂物品藏在城市各处。它们能降低通缉等级而无需追逐，是“两分钟完成一单”和“五分钟才能逃脱”之间的差别。在 Chinatown Wars 中，同样的功能交给喷漆店来完成——它会改变你车身的颜色，相当于掌机版的车库。',
          'Chinatown Wars 还大量依赖触屏来完成撬车和投掷燃烧瓶等操作。在桌面设备上，这些动作对应键盘或鼠标输入，所以在开始帮派任务前先查看播放器的操作菜单。这游戏以短任务为核心，适合作为第二次游玩的安排，而不是通宵达旦的打卡。',
        ],
      },
      {
        heading: '了解浏览器版本舍弃了什么',
        paragraphs: [
          'Vice City 的 HTML5 移植版保留了原版的任务和开放世界。它无法复刻的是游戏周围的硬件：PlayStation 时代的记忆卡、原声 CD 配乐，以及 Nintendo DS 的第二块屏幕和触控笔。',
          '这是浏览器游玩的常见限制，而不是移植版的缺陷。这也意味着本指南中关于存档、操作和性能的建议比在主机上更重要，因为浏览器是你唯一真正能调整的环节。更新浏览器、让播放器保持前台、长时间游玩前先存档并导出备份，剩下的体验就会相当贴近原始设计。',
        ],
      },
    ],
    faqs: [
      { question: '我能在浏览器里玩 GTA 游戏吗？', answer: '可以。GTA: Vice City 以 HTML5 移植版的形式在浏览器标签页中运行，Grand Theft Auto、Grand Theft Auto 2、London 1969 和 Chinatown Wars 则通过 POKOPIE 播放器打开。无需主机，也无需下载，不过主机作品需要片刻时间加载素材才能出现首帧。' },
      { question: '我应该先玩哪一款 GTA？', answer: '从 GTA: Vice City 开始。它是这一组中现代感最强的开放世界，几乎立刻就能开玩，还自带存档管理器。之后再玩 Grand Theft Auto 或 Grand Theft Auto 2，看看系列的开端是什么样子：俯视角城市，以及后来每款作品都在模仿的通缉星系统。' },
      { question: '如何在浏览器里保存 GTA: Vice City？', answer: '这个移植版保留了 2002 年原版的存档菜单，并在游戏菜单中加入存档管理器。它可以上传来自 PC 或 PS2 的既有 .b 存档文件，也能下载进度备份。长时间游玩前先存一次、读一次，并且记住清除浏览器数据会移除本地存档。' },
      { question: 'PlayStation 版 GTA 在手机上能玩吗？', answer: '可以玩，但需要更大的屏幕和稳定的连接。俯视角的 PlayStation 作品和 Chinatown Wars 都围绕显示设备与手柄设计，用键盘或手柄的桌面设备体验更好。Vice City 移植版在移动端提供触屏操作。' },
      { question: '为什么 GTA 在我的浏览器里运行很慢？', answer: '多数卡顿来自浏览器而不是游戏。关掉不用的标签页，启动过程中让播放器标签页保持前台，开启硬件加速，并检查那些会修改页面的浏览器扩展。本站的 PS1 兼容性检测会显示 WebAssembly、WebGL 2 以及浏览器支持的其他特性是否真的可用。' },
    ],
    sources: [
      { label: 'Rockstar Games 官方 Grand Theft Auto 中心', href: 'https://www.rockstargames.com/gta' },
      { label: 'Grand Theft Auto（1997 年电子游戏）介绍', href: 'https://en.wikipedia.org/wiki/Grand_Theft_Auto_(video_game)' },
      { label: 'Grand Theft Auto 2 介绍', href: 'https://en.wikipedia.org/wiki/Grand_Theft_Auto_2' },
      { label: 'Grand Theft Auto: London 1969 介绍', href: 'https://en.wikipedia.org/wiki/Grand_Theft_Auto:_London_1969' },
      { label: 'Grand Theft Auto: Vice City 介绍', href: 'https://en.wikipedia.org/wiki/Grand_Theft_Auto:_Vice_City' },
      { label: 'Grand Theft Auto: Chinatown Wars 介绍', href: 'https://en.wikipedia.org/wiki/Grand_Theft_Auto:_Chinatown_Wars' },
    ],
    links: [
      { label: '浏览全部 GTA 游戏', href: '/$locale/gta-games' },
      { label: '在线玩 GTA: Vice City', href: '/$locale/games/vice-city-html5-2002' },
      { label: '浏览 PS1 游戏', href: '/$locale/ps1-games' },
      { label: '浏览器游戏存档如何运作', href: '/$locale/guides/how-browser-game-saves-work' },
      { label: '复古游戏手柄指南', href: '/$locale/guides/retro-game-controller-guide' },
    ],
  },
  'flash-games-guide': {
    title: 'Flash 游戏在浏览器里：还能玩什么，玩起来是什么感觉',
    description: '在浏览器里玩 Flash 游戏：了解 Flash 运行时做了什么、画面为什么发虚，以及哪些经典适合用键盘、鼠标或手机来玩。',
    publishedAt: '2026-12-25', updatedAt: '2026-12-25',
    facts: [
      'Flash 原本是 Macromedia 开发、后由 Adobe 推出的浏览器插件，从 2000 年代初到 2020 年正式停止支持，绝大部分浏览器游戏都建立在它之上。',
      '这个合集里的作品由 POKOPIE 播放器内置的 Flash 兼容运行时提供，你不需要也不会被要求安装任何插件。',
      'Flash 游戏当年按很小的窗口绘制，所以放大之后边缘多是发虚的像素，而不是清晰的画面。',
    ],
    faqs: [
      { question: '还需要安装当年的 Flash Player 吗？', answer: '不需要。POKOPIE 用自带的浏览器播放器提供这些作品，那个已经退役的插件并不参与其中。别的网站如果提示你安装 Flash Player，那是那个网站的要求，不是本站的。' },
      { question: '为什么 Flash 游戏在窗口变大之后显得发虚？', answer: '原作是按现代屏幕一小块分辨率绘制的，播放器把它拉伸铺满页面。把浏览器缩放调小一点，原始的像素颗粒反而更清楚。' },
      { question: '手机上能玩 Flash 游戏吗？', answer: '很多可以。靠鼠标操作或同时要按多个键的作品，需要触屏键盘或实体键盘，开始之前先看游戏页上的设备说明。' },
      { question: 'Flash 游戏会记住我的进度吗？', answer: '要看具体作品。很多老游戏把进度存在浏览器的存储里，清除站点数据就会消失；最短的那一批游戏干脆不做存档。' },
    ],
    sources: [
      { label: 'Flash（软件）', href: 'https://en.wikipedia.org/wiki/Flash_(software)' },
      { label: 'Adobe Flash', href: 'https://en.wikipedia.org/wiki/Adobe_Flash' },
    ],
    sections: [
      { heading: 'Flash 运行时到底做了什么', paragraphs: ['Flash 原本是插件：浏览器加载一小段程序，由它自己来绘制动画、声音和游戏。2000 年代初到 2020 年正式停止支持，它是发布网页游戏的标准做法，一整代平台跳跃、堆塔、卡牌和单键小游戏都建立在它上面。', '这个合集里的作品不需要你把插件请回来。它们由能读懂同样 Flash 文件的运行时提供，直接画在 POKOPIE 的播放器里，所以 2005 年的游戏今天依然能从自己的页面打开。运行时做不到的是把插件的一切都复原，依赖 3D 场景、内嵌视频或特殊脚本功能的作品可能起不来，或者画面不对。'] },
      { heading: '操作、分辨率，以及它们玩起来的感觉', paragraphs: ['Flash 游戏的性格主要由两件事决定。一是窗口大小：多数作品当年按现代屏幕一小块分辨率绘制，画面被拉伸，边缘发虚，把页面缩放调小，粗糙的像素反而看得清楚。', '二是操作方式。合集里很大一部分只靠一个键或者鼠标指针来完成，比如堆塔游戏、卡牌游戏和单键格斗。真正需要同时按多个键的，通常是平台跳跃或射击，这类游戏在手机上会很别扭，也更值得配一个键盘或手柄。'] },
      { heading: '第一款 Flash 游戏怎么选', paragraphs: ['先挑一款十秒之内就能告诉你设备行不行的。Tower Bloxx 只要用鼠标放方块，立刻就有反应；Governor of Poker 是卡牌游戏，点一下就算下注。', 'Grow Cube 和 Sword and Sandals 系列需要不止一种输入，更适合放到第二次玩。开始之前先读游戏页上列出的操作方式，也看一眼预期时长——这些作品大多被设计成一次坐下来就能打完。'] },
      { heading: '时长、存档，以及该说实话的部分', paragraphs: ['Flash 游戏很少带存档系统，因为多数本来就短到不需要。那几个会存的作品通常把进度存在浏览器里，也就跟着浏览器配置和设备走：清除站点数据就没了，无痕窗口则从零开始。', '合集里有一部分原本是给中文用户做的，界面仍是中文，开始前看一下游戏页标注的语言。至于某个作品打不开，老实的说法是运行时没有覆盖它需要的功能，而不是这个游戏暂时坏了。'] },
    ],
    links: [
      { label: '浏览 Flash 游戏', href: '/$locale/flash-games' },
      { label: '玩 Governor of Poker', href: '/$locale/games/governor-of-poker-flash-2005' },
      { label: '玩 Neighbours From Hell', href: '/$locale/games/neighbours-from-hell-flash-2003' },
      { label: '阅读浏览器复古游戏指南', href: '/$locale/guides/browser-retro-gaming-guide' },
    ],
  },
  'nds-games-guide': {
    title: 'NDS 游戏在浏览器里：两块屏幕是怎么处理的',
    description: '在浏览器里玩 NDS 游戏：看懂上下两块屏幕、触控操作和载入时间，以及长篇冒险之前该先试什么。',
    publishedAt: '2026-12-25', updatedAt: '2026-12-25',
    facts: [
      '任天堂 DS 于 2004 年上市，带着两块屏幕：下屏负责触控，上屏显示地图、对手或状态栏。',
      '浏览器播放器把两块屏幕上下叠放，所以 DS 游戏比单屏游戏更占垂直空间。',
      '把菜单放在下屏的作品需要触摸屏、手写笔或鼠标，只有一把键盘的电脑是最难办的情况。',
    ],
    faqs: [
      { question: '玩这些游戏需要一台 NDS 或单独下载模拟器吗？', answer: '两样都不需要。支持的作品从各自的 POKOPIE 页面打开，直接在浏览器播放器里运行，既不用主机也不用下载。' },
      { question: 'DS 的两块屏幕在浏览器里怎么显示？', answer: '播放器把它们上下叠放，触控屏仍占原来下方那个位置。手机上这样最自然；电脑上则需要窗口够高，或者把手机横过来。' },
      { question: 'DS 游戏比 Game Boy、GBA 载入更慢吗？', answer: '通常更慢。DS 作品要带两块屏幕、触控和更多的声音数据，首次载入更久，设备偏弱时帧率也会掉。' },
      { question: 'DS 游戏能存档吗？', answer: '不一定可靠。很多 DS 卡带本身没有电池，长篇冒险只能停在最后一次记录，浏览器额外保存多少要看作品和播放器。' },
    ],
    sources: [
      { label: '任天堂硬件历史', href: 'https://www.nintendo.com/en-gb/Hardware/Nintendo-History/' },
      { label: 'Nintendo DS', href: 'https://en.wikipedia.org/wiki/Nintendo_DS' },
    ],
    sections: [
      { heading: 'DS 和其他掌机有什么不同', paragraphs: ['Game Boy 只要方向键和两个按键。2004 年的 DS 多了一块屏幕和一块可触控的下屏，硬件上的这次改动催生了一整批短流程、菜单驱动和需要指尖操作的小游戏。', '第二块屏幕不是装饰。很多作品把地图、状态栏或对手放在上屏，把要点的内容放在下屏。正是这个分工，让浏览器里的 DS 游戏和同时代的 Game Boy 游戏感觉不同，也让它比单屏作品更占注意力。'] },
      { heading: '在浏览器里玩双屏游戏', paragraphs: ['播放器把两块屏幕上下叠起，页面因此变得很高。手机上这就是常规玩法，下屏直接响应指尖。电脑端则需要鼠标、手写板或触摸屏才能点到下屏，把菜单放在下面的游戏没有这些会很别扭。', '方向键和按键仍然由键盘承担，所以不要求点击的动作游戏用键盘或手柄都能玩。开始之前先在播放器的操作菜单里确认映射，因为上下屏的分工在头一分钟很容易看错。'] },
      { heading: '载入时间与运行表现', paragraphs: ['DS 作品的文件比 Game Boy 作品大，浏览器要先起好机器、声音和两块屏幕才画出第一帧。第一次访问时的短暂等待是正常的，不代表游戏失败；第二次访问通常更快，因为数据已经缓存。', '画面卡顿多半是浏览器的责任：开了太多标签页、系统省电模式，或者设备同时处理触控和声音。让播放器标签页在启动时保持前台，把用不到的标签页关掉，会好很多。'] },
      { heading: '第一款 DS 游戏怎么选', paragraphs: ['Rhythm Heaven 是最容易上手的入口。它的迷你游戏很短，教程直接在画面上教触屏动作，一轮大约一分钟就结束，很快能看出你的设备输入是否正常。', 'Taiko no Tatsujin DS 和 Grand Theft Auto: Chinatown Wars 则真正用下屏做事：敲鼓，或者用划动手势去接线开锁。这两款适合放在第二、第三次玩，等你摸清触控映射再说。开始长篇冒险前，先读游戏页的设备说明，并试一次存档和读档。'] },
    ],
    links: [
      { label: '浏览 NDS 游戏', href: '/$locale/nds-games' },
      { label: '玩 Rhythm Heaven', href: '/$locale/games/rhythm-heaven-nds-2008' },
      { label: '玩 Taiko no Tatsujin DS', href: '/$locale/games/taiko-no-tatsujin-ds-touch-de-dokodon-nds-2005' },
      { label: '阅读浏览器复古游戏指南', href: '/$locale/guides/browser-retro-gaming-guide' },
    ],
  },
  'sega-genesis-games-guide': {
    title: '世嘉 Genesis 游戏在浏览器里：一份实用指南',
    description: '在浏览器里玩世嘉 Genesis 游戏：了解三键与六键手柄的差别、画面为什么是 4:3，以及哪些作品适合一次短时间玩完。',
    publishedAt: '2026-12-25', updatedAt: '2026-12-25',
    facts: [
      '世嘉 Genesis 于 1989 年在北美推出，在欧洲和日本同一台机器叫 Mega Drive，它把 16 位画面和立体声带进了家用主机。',
      '原配手柄只有三个按键；后来推出的六键手柄在上面又加了三个，一些街机移植作品正是为它设计的。',
      'Genesis 游戏按 4:3 的画面绘制，所以在现代宽屏上两侧常常是空的。',
    ],
    faqs: [
      { question: '玩这些游戏需要世嘉主机或模拟器吗？', answer: '不需要。支持的作品从各自的页面打开，在浏览器播放器里运行，不用找主机，也不用安装任何东西。' },
      { question: '一定要六键手柄吗？', answer: '一开始不需要。多数游戏是按三个按键设计的，键盘就能玩；多出来的按键只对用得上额外输入的街机移植作品有影响。' },
      { question: '为什么画面显得窄，或者两侧有黑边？', answer: '原始画面是 4:3。播放器保留这个比例，而不是把画面拉宽，所以宽屏显示器上游戏区域两边会空出来。' },
      { question: 'Genesis 游戏会存进度吗？', answer: '多数不会。那个年代的游戏卡带不带电池，长篇游戏只能停在最近的检查点，浏览器额外保存多少要看作品和播放器。' },
    ],
    sources: [
      { label: 'Sega Genesis', href: 'https://en.wikipedia.org/wiki/Sega_Genesis' },
      { label: 'Mega Drive', href: 'https://en.wikipedia.org/wiki/Mega_Drive' },
      { label: '第六世代电子游戏主机', href: 'https://en.wikipedia.org/wiki/Sixth_generation_of_video_game_consoles' },
    ],
    sections: [
      { heading: 'Genesis 改变了什么', paragraphs: ['世嘉是拿街机主板做这台机器的：16 位角色画面、能同时响多个声道的立体声音响芯片，以及一批偏向快速横版动作和街机移植的作品。Streets of Rage 这样的游戏玩起来像带配乐的清版动作，而街机版在家用机上发售在当时是常规操作，不是例外。', '名字也常让人困惑。同一台机器在日本和欧洲叫 Mega Drive，在北美叫 Genesis，所以目录和合集里两个名字都会出现。'] },
      { heading: '手柄、按键与街机移植', paragraphs: ['起点是三键手柄：方向键加三个动作键。后来世嘉推出的六键手柄在上面加了 Y、Z、X 三个键，有少数作品（大多是街机移植）用它们做特殊招式或者第二玩家的输入。', '键盘映射很好用，因为三个键一只手就够按。有真实十字键的手柄更接近当年的手感；开街机移植作品（例如 Contra - Hard Corps）时，值得找一副六键手柄。'] },
      { heading: '画面与屏幕比例', paragraphs: ['Genesis 游戏按 320×224 像素绘制，显示在 4:3 的电视上。浏览器播放器保留这个比例，画面不会被拉伸，宽屏两侧则留空。把页面放大一点，比看被拉宽的图像更舒服。', '声音是这些作品今天依然好玩的第二个原因。Genesis 的声音芯片能同时处理多个声道，街机移植听起来比前面的 8 位机更饱满，一副好耳机仍然能听出差别。'] },
      { heading: '从合集里挑哪一款开始', paragraphs: ['喜欢打斗的话，Streets of Rage 系列是最好的入口：横版清版动作，节奏清楚，关卡短，后两代还带简易难度。', 'Urban Strike 和 Contra - Hard Corps 属于街机移植，难度更高，也更适合用手柄。The Lion King 和 Tiny Toon Adventures - Buster\'s Hidden Treasure 相对温和，都是一局之内能打完的横版跳跃。开始前读一下游戏页的设备说明，并先确认操作方式。'] },
    ],
    links: [
      { label: '浏览世嘉 Genesis 游戏', href: '/$locale/sega-genesis-games' },
      { label: '玩 Streets of Rage', href: '/$locale/games/streets-of-rage-genesis-1991' },
      { label: '玩 Urban Strike', href: '/$locale/games/urban-strike-genesis-1994' },
      { label: '阅读浏览器复古游戏指南', href: '/$locale/guides/browser-retro-gaming-guide' },
    ],
  },
}

export const zhCnUi: GuidesUiCopy = {
  indexTitle: '复古游戏指南',
  indexDescription:
    '阅读 POKOPIE 关于复古游戏平台、键盘与手柄设置、浏览器存档和兼容性的指南，在选择下一款游戏之前先做比较。',
  indexIntro: '清晰、实用的参考资料，帮你直接在浏览器里玩经典游戏。',
  readGuide: '阅读指南',
  breadcrumbHome: '首页',
  breadcrumbGuides: '指南',
  byline: 'POKOPIE 编辑团队 · 更新于 {date}',
  catalogTitle: '目录快照',
  catalogNote: '官方公开目录核对于 {date}，数量与可用性可能变化。',
  columnCollection: '合集',
  columnOfficial: '官方列表',
  columnPractical: '实用提示',
  faqTitle: '常见问题',
  relatedTitle: '浏览相关页面',
  sourcesTitle: '来源',
  disclaimer:
    '浏览器的实际表现、操作方式与存档支持情况，取决于当前内置播放器和具体游戏。',
}
