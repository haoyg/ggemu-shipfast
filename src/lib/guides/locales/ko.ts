import type { Guide, GuidesUiCopy } from '#/lib/guides/types'

export const koGuides: Record<string, Guide> = {
  'browser-retro-gaming-guide': {
    title: '브라우저 레트로 게임 가이드: 몇 분 만에 시작하기',
    description: '브라우저에서 레트로 게임을 시작하는 법을 알려 드립니다. 시간에 맞는 플랫폼 고르기, 키보드·게임패드 조작 선택, 세이브 방법 확인까지 다룹니다.',
    publishedAt: '2026-09-06', updatedAt: '2026-09-06',
    facts: ['NES는 8비트 홈 콘솔 제품군이고, SNES는 16비트 설계로 출시됐습니다.', 'Game Boy Advance는 2001년 출시되어 짧은 휴대용 플레이를 중심으로 설계됐습니다.', '브라우저 지원 여부는 내장 플레이어와 게임마다 달라 호환성이 제목마다 다를 수 있습니다.'],
    faqs: [
      { question: '에뮬레이터를 다운로드해야 하나요?', answer: '아니요. 지원되는 게임은 브라우저에서 바로 실행됩니다. 사용되는 플레이어와 조작 방식, 기기 지원 범위는 게임마다 다를 수 있습니다.' },
      { question: '짧게 플레이하기에 가장 알맞은 플랫폼은 무엇인가요?', answer: 'NES, 아케이드 게임, 그리고 많은 GBA 게임은 짧은 세션으로 시작하기 쉽습니다. 규모가 큰 PS1과 N64 게임은 게임패드와 조금 더 많은 시간이 필요할 때가 많습니다.' },
    ],
    sources: [
      { label: 'Nintendo 하드웨어 역사와 사양', href: 'https://www.nintendo.com/en-gb/Hardware/Nintendo-History/' },
      { label: 'Game Boy Advance의 역사와 사양', href: 'https://www.nintendo.com/en-gb/Hardware/Nintendo-History/Game-Boy-Advance/Game-Boy-Advance-627139.html' },
    ],
    sections: [
      { heading: '알맞은 플랫폼 고르기', paragraphs: ['짧은 세션으로 즐기려면 NES, SNES, Game Boy Advance, 아케이드 게임부터 시작하세요. PlayStation 1과 Nintendo 64 게임은 로딩 시간이 더 걸리고 안정적인 연결 환경에서 잘 동작합니다.', '게임 제목에 들어가기 전에 플랫폼 컬렉션에서 조작 방식, 게임 길이, 어떤 장르의 게임이 있는지를 미리 비교해 보세요.'] },
      { heading: '브라우저 플레이를 안정적으로 만들기', paragraphs: ['최신 버전의 Chrome, Edge, Safari, Firefox를 사용하세요. 게임이 메모리를 더 필요로 할 때는 사용하지 않는 탭을 닫고, 플레이어가 시작되는 동안 그 탭을 화면에 띄워 두세요.', '액션 게임에는 블루투스나 USB 게임패드가 유용합니다. 퍼즐, 카드, 턴제 게임은 키보드 조작만으로도 충분합니다.'] },
      { heading: '진행 상황 저장하기', paragraphs: ['많은 플레이어는 자체 세이브 메뉴를 제공합니다. 페이지를 떠나기 전에 저장하고, 브라우저 세이브를 계속 사용하려면 사이트 저장 데이터를 지우지 마세요.'] },
    ],
    links: [{ label: 'NES 게임 둘러보기', href: '/$locale/nes-games' }, { label: 'GBA 게임 둘러보기', href: '/$locale/gba-games' }, { label: '게임패드 가이드 읽기', href: '/$locale/guides/retro-game-controller-guide' }],
  },
  'retro-game-controller-guide': {
    title: '브라우저 플레이를 위한 레트로 게임패드 가이드',
    description: '브라우저 레트로 게임의 키보드·터치·게임패드 조작을 비교합니다. 아날로그 스틱과 숄더 버튼이 언제 도움이 되는지, 입력이 먹통일 때 확인할 점을 알려 드립니다.',
    publishedAt: '2026-09-06', updatedAt: '2026-09-06',
    facts: ['NES와 Game Boy 계열은 방향 버튼에 더해 적은 수의 정면 버튼만 필요합니다.', 'SNES는 X, Y, L, R 입력이 추가돼 실제 게임패드를 쓰면 훨씬 편합니다.', 'PlayStation과 N64 게임은 아날로그 이동에 더 크게 의존해 게임패드가 유리합니다.'],
    faqs: [
      { question: '게임패드가 반응하지 않는 이유는 무엇인가요?', answer: '먼저 게임 플레이어 안쪽을 클릭하고, 게임패드를 다시 연결한 다음 플레이어의 조작 설정 메뉴를 확인하세요. 게임을 시작하기 전에 연결하면 브라우저가 게임패드를 더 안정적으로 인식합니다.' },
      { question: '게임패드가 꼭 필요한가요?', answer: '아니요. 많은 게임은 키보드로도 플레이할 수 있지만, 숄더 버튼, 아날로그 이동, 빠른 방향 입력을 쓰는 게임은 게임패드가 훨씬 편안합니다.' },
    ],
    sources: [{ label: 'Nintendo 게임패드의 역사와 사양', href: 'https://www.nintendo.com/en-gb/Hardware/Nintendo-History/' }],
    sections: [
      { heading: '키보드와 터치 조작', paragraphs: ['키보드 조작은 짧게 플레이하기에 편리합니다. 게임에서 숄더 버튼이나 여러 키를 동시에 눌러야 한다면 풀사이즈 배치를 쓰는 편이 좋습니다. 모바일에서는 터치 조작이 느린 게임과 메뉴에 가장 잘 맞습니다.', '어려운 레벨을 시작하기 전에 플레이어 메뉴를 열어 버튼 배치를 확인하세요. 플랫폼마다 조금씩 다른 부분 때문에 Start, Select 같은 버튼에 어떤 키가 연결되는지가 달라질 수 있습니다.'] },
      { heading: '게임패드 고르기', paragraphs: ['표준 XInput 또는 블루투스 게임패드면 대부분의 최신 브라우저를 사용할 수 있습니다. NES, SNES, Game Boy 타이틀은 아날로그 스틱보다 방향 버튼이 더 편한 경우가 많습니다.', '입력 지연이 중요하게 느껴진다면 유선 연결을 선택하세요. 플레이어를 열기 전에 게임패드를 연결해 두면 브라우저가 일관되게 인식합니다.'] },
      { heading: '입력 문제 해결하기', paragraphs: ['버튼이 전혀 동작하지 않으면 먼저 플레이어 안쪽을 클릭하고, 브라우저 권한 알림을 확인한 뒤 게임패드를 다시 연결하세요. 다른 게임 하나를 실행해 보아 문제가 특정 플랫폼에만 있는지 확인합니다.'] },
    ],
    links: [{ label: 'SNES 게임 플레이하기', href: '/$locale/snes-games' }, { label: '아케이드 게임 플레이하기', href: '/$locale/arcade-games' }, { label: '브라우저 플레이 방식 알아보기', href: '/$locale/guides/browser-retro-gaming-guide' }],
  },
  'nes-vs-snes-games': {
    title: 'NES와 SNES 게임: 어떤 클래식 라이브러리가 어울릴까?',
    description: 'NES와 SNES 게임을 게임패드 배치, 화면 스타일, 플레이 길이로 비교합니다. 짧은 도전과 긴 모험 중 어느 쪽이 나에게 맞는지 확인해 보세요.',
    publishedAt: '2026-09-06', updatedAt: '2026-09-06',
    facts: ['Nintendo는 1990년 일본에서 Super Famicom을 발표했고, 다른 시장에서는 SNES라는 이름으로 알려졌습니다.', 'SNES 카트리지에는 Super FX 같은 강화 칩이 들어간 경우가 있어 일부 타이틀에서 다각형 효과를 지원했습니다.', '두 라이브러리는 게임패드 배치, 음향과 화면 표현력, 대표적 게임의 규모가 서로 다릅니다.'],
    faqs: [
      { question: 'SNES 게임이 항상 NES 게임보다 긴가요?', answer: '항상 그렇지는 않습니다. 두 시스템 모두 짧은 아케이드형 게임과 긴 모험이 있지만, SNES는 추가 조작 버튼과 더 큰 화면·사운드 규모를 기준으로 설계된 게임이 더 많습니다.' },
      { question: '같은 게임패드로 두 게임 모두 할 수 있나요?', answer: '네. 최신 게임패드로 양쪽 조작을 모두 연결할 수 있지만, SNES 게임은 NES 게임보다 정면 버튼과 숄더 버튼을 더 많이 쓰는 경우가 많습니다.' },
    ],
    sources: [{ label: 'Nintendo Super Nintendo의 역사와 사양', href: 'https://www.nintendo.com/en-gb/Hardware/Nintendo-History/Super-Nintendo/Super-Nintendo-627040.html' }],
    sections: [
      { heading: 'NES의 특징은 무엇인가요?', paragraphs: ['NES 게임은 단순한 조작, 읽기 쉬운 목표, 짧고 집중된 레벨을 강조합니다. 브라우저에서 짧게 플레이하고 싶거나 누군가에게 8비트 디자인을 처음 보여줄 때 좋은 선택입니다.', '버튼 구성이 작아 키보드 플레이는 간단하지만, 플랫폼 게임은 그래도 게임패드가 유리합니다.'] },
      { heading: 'SNES가 더 나은 선택인 때', paragraphs: ['SNES는 더 풍부한 색감, 더 세밀한 음향, 네 개의 정면 버튼과 숄더 조작을 전제로 설계된 게임을 제공합니다. 긴 세션과 함께 플레이하는 클래식에도 잘 맞습니다.', '탐험 요소가 많거나, 더 깊은 전투 시스템, 롤플레이와 레이싱 게임의 폭이 넓은 경우 SNES를 선택하세요.'] },
      { heading: '간단한 선택 기준', paragraphs: ['짧고 집중된 도전은 NES부터 시작하세요. 더 넓은 세계나 더 복잡한 조작을 원할 때 SNES로 넘어가면 됩니다. 두 컬렉션 모두 장르와 제목별로 쉽게 살펴볼 수 있습니다.'] },
    ],
    links: [{ label: 'NES 게임 살펴보기', href: '/$locale/nes-games' }, { label: 'SNES 게임 살펴보기', href: '/$locale/snes-games' }, { label: '다른 플랫폼 비교하기', href: '/$locale/guides/retro-platform-comparison' }],
  },
  'retro-platform-comparison': {
    title: '레트로 플랫폼 비교: NES, GBA, PS1, N64',
    description: '브라우저 플레이 기준으로 NES, SNES, GBA, PS1, N64를 비교합니다. 조작 방식, 플레이 길이, 기기 호환성이 다음 게임 고르기에 어떻게 도움이 되는지 확인하세요.',
    publishedAt: '2026-09-06', updatedAt: '2026-09-06',
    facts: ['Game Boy Advance는 2001년 Nintendo의 차세대 휴대용 시스템으로 출시됐습니다.', '최초의 PlayStation은 1994년 12월 3일 일본에서 출시됐으며 CD-ROM 소프트웨어를 사용했습니다.', 'Nintendo 64는 카트리지 기반 3D 플랫폼으로, 많은 게임에서 아날로그 스틱이 핵심 역할합니다.'],
    faqs: [
      { question: '키보드로 플레이하기 가장 쉬운 플랫폼은 무엇인가요?', answer: 'NES와 GBA 게임은 동시에 눌러야 하는 버튼이 적은 경우가 많습니다. N64와 많은 PlayStation 게임은 아날로그 이동과 추가 버튼이 필요해 게임패드가 더 편합니다.' },
      { question: '플랫폼만으로 브라우저 호환성이 정해지나요?', answer: '그렇지 않습니다. 호환성은 개별 타이틀과 내장 플레이어에 따라 달라지므로, 같은 플랫폼이라고 동작도 같을 거라 가정하기 전에 각 게임 페이지를 확인하세요.' },
    ],
    sources: [
      { label: 'Game Boy Advance의 역사와 사양', href: 'https://www.nintendo.com/en-gb/Hardware/Nintendo-History/Game-Boy-Advance/Game-Boy-Advance-627139.html' },
      { label: 'PlayStation 1994년 역사와 사양', href: 'https://www.playstation.com/en-us/playstation-history/1994-ps-one/' },
    ],
    sections: [
      { heading: 'NES와 SNES', paragraphs: ['NES는 간결한 8비트 액션과 아케이드형 도전이 가장 좋습니다. SNES는 버튼이 더 많고, 화면과 사운드 표현이 더 풍부하며, 모험의 길이도 깁니다.'] },
      { heading: 'Game Boy Advance', paragraphs: ['GBA는 활용도 높은 중간 지점입니다. 휴대용 크기의 세션, 탄탄한 플랫폼 게임, 넉넉한 롤플레이 라이브러리를 갖췄습니다. 전화나 노트북에서도 부담 없이 시작하기 좋습니다.'] },
      { heading: 'PlayStation 1과 Nintendo 64', paragraphs: ['PS1과 N64는 더 넓은 3D 세계와 더 까다로운 조작을 요구합니다. 데스크톱 플레이, 안정적인 연결, 게임패드가 더 잘 맞습니다. 특정 타이틀에 특수한 처리가 필요하면 호환성 페이지를 확인하세요.'] },
    ],
    links: [{ label: 'GBA 게임 둘러보기', href: '/$locale/gba-games' }, { label: 'PS1 게임 둘러보기', href: '/$locale/ps1-games' }, { label: 'N64 게임 둘러보기', href: '/$locale/n64-games' }],
  },
  'game-boy-browser-guide': {
    title: '브라우저에서 즐기는 게임보이 게임: 실전 가이드',
    seoTitle: '브라우저로 게임보이 게임 즐기기: 실전 가이드',
    description: '게임보이와 게임보이 컬러 클래식을 브라우저에서 실행하는 방법을 정리했습니다. 두 기기의 차이, 조작 배치, 그리고 긴 여정 전에 확인할 세이브 방법까지 다룹니다.',
    publishedAt: '2026-12-25', updatedAt: '2026-12-25',
    facts: [
      '1989년 출시된 게임보는 160×144 픽셀 화면에 모든 화면을 회색 4단계로 그렸습니다.',
      '게임보이 컬러는 1998년 색상 표현과 백라이트 화면을 더해 출시됐지만, 버튼 구성은 기존의 여덟 개를 그대로 유지했습니다.',
      '게임보이 컬러는 원본 게임보이 카트리지를 그대로 읽기 때문에 두 라이브러리가 같은 조작 배치로 움직입니다.',
    ],
    faqs: [
      { question: '브라우저로 게임보이 게임을 하려면 에뮬레이터를 설치해야 하나요?', answer: '아니요. 지원되는 타이틀은 각 게임 페이지 안에서 브라우저 플레이어가 열립니다. 설치할 프로그램도, 가입할 계정도, 넣을 돈도 없습니다.' },
      { question: '원본 게임보이 게임과 게임보이 컬러 게임이 같은 목록에 들어 있나요?', answer: '네. 게임보이 컬렉션은 두 라이브러리를 나란히 담고 있습니다. 컬러 기기가 원본 카트리지를 그대로 읽고, 두 기기의 버튼 배치도 같기 때문입니다.' },
      { question: '게임보이 게임은 휴대폰에서도 잘 되나요?', answer: '대부분은 잘 맞습니다. 작은 화면과 적은 버튼 수는 터치스크린에 적합하지만, 일부 타이틀은 키보드나 게임패드를 전제로 합니다. 시작하기 전에 게임 페이지의 기기 안내를 확인하세요.' },
      { question: '게임보이 게임에서 진행 상황을 저장할 수 있나요?', answer: '제목마다 다릅니다. 스스로 세이브하는 게임도 있고, 지금 열려 있는 세션만 유지하는 게임도 있으며, 플레이어가 별도의 빠른 저장을 제공하기도 합니다. 긴 여정을 시작하기 전에 저장과 불러오기를 시험해 보세요.' },
    ],
    sources: [
      { label: 'Nintendo 하드웨어 연대', href: 'https://www.nintendo.com/en-gb/Hardware/Nintendo-History/' },
    ],
    sections: [
      { heading: '두 휴대용 기기가 실제로 바꾼 것', paragraphs: ['1989년의 게임보는 절제된 설계였습니다. 160×144 픽셀 도트 매트릭스 화면, 회색 4단계, 그리고 방향 버튼과 두 개의 액션 버튼이면 충분했습니다. 그 신사가 커피 한 잔 사이에 끝나는 퍼즐과 몇 주가 걸리는 롤플레이가 한 목록에 함께 놓일 수 있었던 이유입니다.', '1998년의 게임보이 컬러는 본체 모양과 여덟 개 버튼을 그대로 둔 채 화면만 바꿨습니다. 색상과 백라이트 덕분에 플랫폼 액션과 몬스터 전투가 훨씬 잘 읽혔고, 원본 카트리지는 여전히 아무 문제 없이 동작했습니다.'] },
      { heading: '브라우저에서 게임보이 게임 실행하기', paragraphs: ['게임보이 컬렉션에서 게임을 열면 플레이어가 페이지 안에서 바로 구동됩니다. 에뮬레이터를 내려받거나 설치 파일을 실행하거나 계정을 만들 필요는 없고, 같은 목록에 있는 게임보이 컬러 타이틀도 마찬가지입니다.', '기체 사양보다 버튼 배치가 더 중요합니다. 대부분의 게임은 방향 버튼과 A, B 버튼으로 이루어져 있어 D-pad가 있는 게임패드나 키보드를 쓰면 손이 바로 익습니다. 짧은 퍼즐이나 플랫폼 게임으로 먼저 감을 잡아 보세요.'] },
      { heading: '첫 게임 고르기, 그리고 어느 정도 걸리나', paragraphs: ['테트리스 DX는 짧은 세션의 첫 선택으로 좋습니다. 규칙이 몇 초 안에 이해되고 한 판이 빨리 끝나기 때문에, 회전과 낙하가 내 환경에서 어떤지 확인하기 편합니다.', '포켓몬 골드는 정반대 선택입니다. 여정이 긴 롤플레이 게임이라 첫 마을을 떠나기 전에 세이브와 불러오기를 반드시 시험해 보세요. 조작이 맞는지 확인하고 나면 컬렉션은 장르와 인기도 순으로 정리돼 있어 두 가지 첫 게임을 한 번에 고를 수 있습니다.'] },
      { heading: '세이브, 휴대폰, 게임패드', paragraphs: ['긴 플레이의 생명은 세이브가 결정합니다. 일부는 스스로 저장하고, 일부는 지금 열려 있는 세션만 남기며, 플레이어가 자체 빠른 저장을 덧붙이기도 합니다. 처음 10분 안에 저장과 불러오기를 한 번 확인해 두면 저녁 시간을 아낄 수 있습니다.', '휴대폰에서는 터치스크린이 방향 버튼과 두 버튼을 어느 정도 대신해 줍니다. 원래 하드웨어가 요구한 것이 적기 때문입니다. 노트북에서는 D-pad가 있는 게임패드가 화살표 키보다 편하고, 긴 롤플레이에는 유선 컨트롤러가 입력 흔들림을 덜게 해 줍니다.'] },
    ],
    links: [{ label: '게임보이 게임 둘러보기', href: '/$locale/game-boy-games' }, { label: '테트리스 DX 플레이하기', href: '/$locale/games/tetris-dx-gb-1998' }, { label: '포켓몬 골드 플레이하기', href: '/$locale/games/pokemon-gold-gbc-1999' }, { label: '컨트롤러 가이드 읽기', href: '/$locale/guides/retro-game-controller-guide' }],
  },
  'how-browser-game-saves-work': {
    title: '브라우저 게임의 세이브는 어떻게 동작할까',
    description: '게임 안의 세이브와 에뮬레이터 세이브 스테이트의 차이를 설명합니다. 브라우저 프로필과 사이트 데이터 삭제의 영향, 백업을 내보낼 수 있는 시점을 다룹니다.',
    publishedAt: '2026-09-06', updatedAt: '2026-09-06',
    facts: ['게임 안의 세이브는 게임 자체의 세이브 시스템이 기록하고, 세이브 스테이트는 특정 시점의 에뮬레이터 메모리를 그대로 저장합니다.', '브라우저 저장 공간은 사이트와 브라우저 프로필 단위로 나뉘므로, 시크릿 모드나 사이트 데이터 삭제로 로컬 진행 상황이 사라질 수 있습니다.', '내장 에뮬레이터나 게임 코어가 바뀌면 세이브 스테이트의 호환성도 달라질 수 있습니다.'],
    faqs: [
      { question: '내 세이브가 다른 브라우저에서도 이어지나요?', answer: '대개 그렇지 않습니다. 브라우저 저장 공간은 보통 브라우저 프로필과 사이트별로 분리됩니다. 플레이어가 내보내기 기능을 제공한다면 그 기능을 사용하세요.' },
      { question: '세이브 스테이트가 게임 안의 세이브와 같은가요?', answer: '아니요. 게임 안의 세이브는 원작 게임의 세이브 시스템을 사용합니다. 세이브 스테이트는 에뮬레이터를 정확한 순간에 그대로 담기 때문에 플레이어 버전이 바뀌면 이식성이 낮아질 수 있습니다.' },
    ],
    sections: [
      { heading: '게임 안의 세이브와 세이브 스테이트', paragraphs: ['게임 안의 세이브는 원작 게임이 만들어낸 것으로 체크포인트나 메뉴, 세이브 지점에서 나타납니다. 세이브 스테이트는 현재 에뮬레이터 세션을 그대로 담기 때문에 어려운 구간 직전에 유용합니다.', '가능하면 장기적인 진행 상황은 게임 안의 세이브로 저장하고, 한 세션 안에서의 편의는 세이브 스테이트로 관리하세요.'] },
      { heading: '세이브를 계속 사용할 수 있게 만들기', paragraphs: ['브라우저 세이브는 보통 사이트 저장 공간에 보관됩니다. 같은 세션을 이어가려면 시크릿 모드를 쓰지 말고, 사이트 데이터를 지우거나 브라우저를 바꾸지 마세요.', '플레이어가 내보내기 옵션을 제공한다면 안전한 곳에 백업 파일을 보관하고, 플레이어 메뉴를 통해서만 불러오세요.'] },
      { heading: '세이브가 없을 때', paragraphs: ['같은 브라우저와 같은 도메인을 쓰고 있는지 확인한 뒤 게임을 새로 고침하고 세이브 메뉴를 살펴보세요. 내장 플레이어가 업데이트되었거나 제공 방식이 바뀌었다면 예전 세이브 형식은 더 이상 호환되지 않을 수 있습니다.'] },
    ],
    links: [{ label: 'GBA 게임 플레이하기', href: '/$locale/gba-games' }, { label: 'PS1 게임 플레이하기', href: '/$locale/ps1-games' }, { label: '레트로 게임 가이드로 돌아가기', href: '/$locale/guides/browser-retro-gaming-guide' }],
  },
  'wasm-arcade-review': {
    title: 'WASM Arcade 리뷰: 게임, 호환성, 대안',
    seoTitle: 'WASM Arcade 리뷰: 게임, 호환성 & 대안 | POKOPIE',
    description: 'WASM Arcade의 게임 목록, 브라우저 호환성, 로컬 세이브, 광고, 제약, POKOPIE의 대안을 독립적으로 살펴본 리뷰입니다.',
    publishedAt: '2026-10-13', updatedAt: '2026-10-13',
    heroImage: {
      alt: '데스크톱 브라우저에서 실행되는 WebAssembly 게임의 오리지널 일러스트',
      src: '/guide-art/wasm-arcade-review.webp',
    },
    notice: '독립적인 편집 페이지입니다. POKOPIE는 WASM Arcade와 제휴하거나 승인을 받았거나 스폰서를 받은 곳이 아닙니다. 이 페이지가 WASM Arcade의 게임을 직접 호스팅하거나 임베드하지는 않습니다.',
    externalLink: { href: 'https://wasmarcade.com/', label: 'WASM Arcade 공식 웹사이트 방문' },
    facts: [
      'WASM Arcade는 상점이나 공식 퍼블리싱 서비스가 아니라, 무료 비공식 브라우저 게임 아카이브라고 스스로 소개합니다.',
      '2026년 10월 13일 기준 공개 카탈로그에는 PC, Neo Geo, Capcom 아케이드, 아케이드 클래식, Flash 컬렉션을 합쳐 1,082개 항목이 보고됐습니다.',
      '카탈로그 총계, 개별 빌드, 광고 동작, 브라우저 지원은 바뀔 수 있으므로, 특정 게임을 기대하기 전에 공식 페이지를 확인하세요.',
    ],
    comparison: [
      { item: 'PC 게임', officialDescription: '5개 항목이 제시돼 있었습니다: GTA V, GTA: Vice City, GTA III, The Simpsons: Hit & Run, Minecraft.', practicalNote: '요구 사양이 가장 까다로운 항목들로, 주로 최신 데스크톱 브라우저를 대상으로 합니다.' },
      { item: 'Neo Geo', officialDescription: '카탈로그에는 90개의 게임이 보고됐습니다.', practicalNote: 'PC 네이티브 포트 모음이 아니라 에뮬레이션된 아케이드 컬렉션 형태로 구성돼 있습니다.' },
      { item: 'Capcom 아케이드', officialDescription: '카탈로그에는 62개의 CPS1, CPS2, CPS3 타이틀이 보고됐습니다.', practicalNote: '조작과 성능은 브라우저, 기기, 에뮬레이터 설정에 따라 달라집니다.' },
      { item: '아케이드 클래식', officialDescription: '여러 아케이드 하드웨어 계열에서 나온 게임 75개가 보고됐습니다.', practicalNote: '키보드로도 할 수 있지만 많은 아케이드 게임은 게임패드가 더 편합니다.' },
      { item: 'Flash 게임', officialDescription: '카탈로그에는 Ruffle로 실행되는 850개의 게임이 보고됐습니다.', practicalNote: '원래 Flash의 일부 기능이 게임마다 구현되지 않아 Ruffle 호환성이 서로 다릅니다.' },
    ],
    sections: [
      {
        heading: 'WASM Arcade란 무엇인가요?',
        paragraphs: [
          'WASM Arcade는 브라우저로 플레이할 수 있는 여러 종류의 게임을 하나의 카탈로그로 묶어 놓은 제3자 웹사이트입니다. 이름에서 알 수 있듯이 웹페이지 안에서 컴파일된 코드를 실행할 수 있는 브라우저 기술인 WebAssembly을 가리킵니다. 이 사이트는 자신의 컬렉션에 네이티브 또는 재구현된 게임 엔진, 아케이드 에뮬레이션, Ruffle로 실행되는 Flash 게임이 포함된다고 설명합니다.',
          '이 구분은 중요합니다. 모든 항목이 같은 기술 방식을 쓰지는 않습니다. PC 섹션은 re3, reVC, EaglercraftX 같은 프로젝트와 기타 WebAssembly 빌드를 밝히고 있고, 아케이드 카탈로그는 EmulatorJS와 FinalBurn Neo를, Flash 섹션은 Ruffle를 사용합니다. 따라서 "WASM Arcade"는 웹사이트의 이름이지, 만능 에뮬레이터나 게임 엔진을 뜻하지 않습니다.',
        ],
      },
      {
        heading: 'WASM Arcade에는 어떤 게임이 있나요?',
        paragraphs: [
          '이 페이지를 검토한 2026년 10월 13일 기준 공식 카탈로그에는 1,082개 항목이 보고됐습니다. 대부분은 Flash 게임이었고, 그 뒤로 Neo Geo, Capcom과 다른 아케이드 타이틀이 이어졌습니다. 규모가 작은 PC 섹션은 유명한 3D 게임과 샌드박스 게임을 담아 화제를 모았습니다.',
          '이 숫자는 고정된 약속이 아니라 특정 시점의 기록으로 이해해야 합니다. 검토 기간에도 사이트는 변하고 있었습니다. 서로 다른 공식 페이지에서 잠시 서로 다른 총계가 보이는 일이 있었고, 카탈로그는 게임을 추가하거나 삭제하거나 분류를 바꿀 수 있습니다. 여기서 언급한 모든 타이틀이 계속 제공된다고 가정하기보다 현재 목록은 공식 컬렉션 페이지에서 확인하세요.',
        ],
      },
      {
        heading: '브라우저 호환성과 필요한 기기',
        paragraphs: [
          '공식 PC 컬렉션은 데스크톱이나 노트북에서 최신 버전의 Chrome, Edge, Firefox를 사용하고 키보드와 마우스 또는 게임패드를 함께 쓰라고 권장합니다. 소개 페이지에서는 일반적인 WebAssembly과 WebGL 2 지원을 위해 Safari 15.4 이상을 언급하기도 하지만, GTA 빌드에는 데스크톱의 Chrome, Edge, Firefox가 더 잘 맞는다고 설명합니다.',
          '실제 성능은 브라우저 지원 여부만으로 예측할 수 없습니다. WebAssembly 점검을 통과했더라도 CPU 속도, 그래픽 드라이버, 사용 가능한 메모리, 발열 제한, 확장 프로그램, 게임 데이터 용량 때문에 느리게 동작할 수 있습니다. POKOPIE는 WASM Arcade 빌드를 직접 벤치마크하지 않았으므로 이 리뷰는 프레임레이트나 로딩 속도 점수를 부여하지 않습니다.',
        ],
      },
      {
        heading: '로딩, 캐싱, 로컬 세이브 동작',
        paragraphs: [
          'WASM Arcade는 게임 데이터가 브라우저에서 스트리밍되고 캐시될 수 있다고 설명합니다. 즉 처음 방문할 때는 재방문보다 더 많은 데이터를 기다려야 할 수 있습니다. 게임 용량, 서버 상태, 연결 속도, 캐시 상태, 기기 성능이 모두 결과에 영향을 주기 때문에 신뢰할 만한 로딩 시간 수치는 없습니다.',
          '사이트의 개인정보 보호 및 소개 페이지에 따르면 세이브는 브라우저 저장 공간에 보관되며, 일부 게임 페이지에는 내보내기와 불러오기가 가능한 세이브 관리자가 제공됩니다. 사이트 데이터를 지우거나 다른 브라우저 프로필을 쓰거나 기기를 바꾸면 로컬 진행 상황에 접근할 수 없게 됩니다. 브라우저 저장 공간을 영구 백업으로 여기지 말고, 내보내기 옵션이 있다면 중요한 세이브를 내보내 두세요.',
        ],
      },
      {
        heading: '광고와 개인정보의 절충점',
        paragraphs: [
          '사이트에 따르면 탐색이나 플레이에 계정은 필요하지 않습니다. 개인정보 정책은 호스팅 비용을 지원하기 위해 광고를 사용하며 Google AdSense와 Monetag를 파트너로 명시하고 있습니다. 또한 Play를 누르면 다른 탭에서 스폰서 페이지가 열릴 수 있고, 페이지를 탐색하다 링크를 누른 뒤 광고 탭이 열릴 수 있다고 밝힙니다.',
          '이 동작은 특히 공유 기기에서 게임을 열기 전에 확인할 만합니다. 현재 개인정보 정책을 살펴보고, 브라우저의 팝업 차단 설정은 켜둔 채 유지하며, 예상치 못한 스폰서 탭이 열리면 정보를 입력하지 말고 바로 닫으세요. POKOPIE는 다른 웹사이트가 표시하는 제3자 광고를 확인할 수도, 통제할 수도 없습니다.',
        ],
      },
      {
        heading: '소유권, 이식, 제공 여부',
        paragraphs: [
          'WASM Arcade는 비공식 사이트이며 목록에 있는 게임의 소유권을 갖지 않지만, 각 게임의 퍼블리셔나 권리자와는 아무런 관계가 없다고 밝힙니다. 저작권과 게재 중단 절차도 공개하고 있습니다. 오픈소스 엔진 작업이 진행된다는 사실만으로 게임의 오리지널 아트워크, 음원, 맵 같은 데이터가 자유롭게 재배포 가능해지지는 않습니다.',
          '방문객에게 실무적으로 적용되는 규칙은 단순합니다. 브라우저에서 제공된다는 사실만으로 소유권이나 라이선스 문제가 해결됐다고 보지 마세요. 각 빌드에 표시된 요구 사항을 지키고, 사용할 권한이 있을 때만 파일을 사용하며, 관리자나 권리자가 제공 여부를 바꾸면 항목이 사라질 수 있다고 받아들이세요.',
        ],
      },
      {
        heading: 'POKOPIE에서 만나는 WASM Arcade의 대안',
        paragraphs: [
          'POKOPIE는 WASM Arcade 라이브러리를 미러링하지 않습니다. 대신 브라우저 게임으로 가는 다른 길을 제공합니다. NES, SNES, GBA, PS1, N64, 제네시스, 아케이드 타이틀의 플랫폼 컬렉션과 함께 LibreQuake와 Surfd의 검증된 링크, 그리고 오리지널 Word Ladder 게임을 따로 담고 있습니다.',
          '현재의 PC, 아케이드, Flash 카탈로그를 직접 살펴보고 싶다면 WASM Arcade를 선택하세요. 플랫폼 기준 탐색, 개별 게임 정보, 호환성 안내, 관련 레트로 게임 추천이 필요한다면 POKOPIE를 선택하세요. 공식 상용 릴리스가 필요한 상황이라면 어느 카탈로그도 그 대체재로 삼아서는 안 됩니다.',
        ],
      },
    ],
    faqs: [
      { question: 'WASM Arcade는 POKOPIE의 일부인가요?', answer: '아니요. WASM Arcade는 별개의 제3자 웹사이트입니다. POKOPIE는 이 사이트를 운영하지도, 카탈로그를 호스팅하지도, 제공 여부와 광고를 통제하지도 않습니다.' },
      { question: '모바일에서 WASM Arcade 게임을 플레이할 수 있나요?', answer: '게임마다 다릅니다. 사이트는 PC 컬렉션에 데스크톱 Chrome, Edge, Firefox를 권장하지만, 일부 GTA 빌드는 터치 조작을 제공한다고 밝힙니다. WebAssembly을 지원하는 휴대전화라는 사실만으로 안정적인 성능이 보장되지는 않습니다.' },
      { question: 'WASM Arcade는 다운로드를 요구하나요?', answer: '사이트는 게임을 전통적인 설치 프로그램 없이 브라우저로 플레이할 수 있는 것으로 제시합니다. 다만 게임 데이터는 결국 브라우저로 전달돼야 하고 로컬에 캐시될 수 있으므로, "다운로드 없음"이 네트워크 데이터나 저장 공간을 전혀 쓰지 않는다는 뜻은 아닙니다.' },
      { question: 'WASM Arcade의 세이브는 어디에 저장되나요?', answer: '사이트에 따르면 세이브는 브라우저에 저장되며 주로 IndexedDB를 쓰고, 일부 설정에는 로컬 저장 공간을 사용합니다. 사이트 데이터를 지우면 세이브가 사라질 수 있으니 내보내기 기능이 있으면 사용하세요.' },
      { question: 'WASM Arcade의 모든 게임이 네이티브 WebAssembly 포트인가요?', answer: '아니요. 카탈로그는 여러 방식을 함께 담고 있습니다. 엔진 포트나 재구현, EmulatorJS와 FinalBurn Neo를 활용한 아케이드 에뮬레이션, Ruffle을 통한 Flash 재생이 모두 섞여 있습니다.' },
      { question: 'POKOPIE는 WASM Arcade의 모든 게임을 테스트했나요?', answer: '아니요. 이 페이지는 2026년 10월 13일 기준 공개 카탈로그와 공식 문서를 검토한 내용입니다. 모든 게임 빌드를 직접 성능 테스트했다고 주장하지는 않습니다.' },
    ],
    sources: [
      { label: 'WASM Arcade 공식 홈페이지와 현재 카탈로그', href: 'https://wasmarcade.com/' },
      { label: 'WASM Arcade PC 게임 컬렉션', href: 'https://wasmarcade.com/pc-games' },
      { label: 'WASM Arcade 소개 및 기술 개요', href: 'https://wasmarcade.com/about' },
      { label: 'WASM Arcade 개인정보 보호 정책', href: 'https://wasmarcade.com/privacy' },
      { label: 'WASM Arcade 서비스 이용약관', href: 'https://wasmarcade.com/terms' },
      { label: 'Google 사람 우선 콘텐츠 가이드', href: 'https://developers.google.com/search/docs/fundamentals/creating-helpful-content' },
    ],
    links: [
      { label: 'Freedoom Online 플레이하기', href: '/en/games/freedoom-online' },
      { label: 'POKOPIE 아케이드 게임 둘러보기', href: '/$locale/arcade-games' },
      { label: '브라우저 레트로 게임 가이드 읽기', href: '/$locale/guides/browser-retro-gaming-guide' },
      { label: '브라우저 호환성 확인하기', href: '/$locale/ps1-compatibility' },
    ],
  },
  'gta-games-browser-guide': {
    title: '브라우저에서 GTA 게임 플레이하기: 조작, 세이브, 성능',
    seoTitle: '브라우저에서 온라인으로 GTA 게임을 플레이하는 방법 | POKOPIE',
    description: '브라우저에서 GTA를 안심하고 플레이하세요. 조작 설정, 진행 상황 저장, 로딩 시간 이해, 기기에 맞는 Grand Theft Auto 타이틀 선택까지 정리했습니다.',
    publishedAt: '2026-12-06', updatedAt: '2026-12-06',
    notice: 'POKOPIE는 원본 게임의 브라우저 포트와 에뮬레이션을 제공합니다. Grand Theft Auto와 여기서 언급하는 게임명은 Rockstar Games에 속합니다. 이 가이드는 독립적인 자료로, Rockstar Games의 제휴나 승인을 받지 않았습니다.',
    facts: [
      'GTA: Vice City는 revcDOS 코드베이스를 기반으로 만든 HTML5 포트로 POKOPIE에서 동작합니다. 브라우저 탭에서 바로 열리고, 콘솔 게임 전체를 먼저 내려받지 않아도 달릴 때마다 지도가 스트리밍됩니다.',
      '이 포트는 2002년 릴리스의 모든 미션과 함께, PC나 PS2에 있는 기존 .b 세이브 파일을 올리고 백업을 내려받을 수 있는 세이브 관리자를 추가했습니다.',
      'Grand Theft Auto, Grand Theft Auto 2, London 1969는 시리즈의 탑다운 방식 PlayStation 항목이고, Chinatown Wars는 Nintendo DS 항목입니다.',
      '브라우저 플레이는 WebAssembly과 WebGL 2에 의존합니다. IndexedDB, 공유 메모리, 게임패드 입력, 전체 화면 지원이 세이브와 성능, 조작을 개선하지만 게임을 시작하는 데는 필수가 아닙니다.',
    ],
    sections: [
      {
        heading: '브라우저에 맞는 GTA 고르기',
        paragraphs: [
          'GTA: Vice City는 웹에서 가장 매끄러운 입구입니다. 콘솔 에뮬레이션이 아니라 네이티브 브라우저 포트이고, 달릴 때 지도가 스트리밍되며, 원본 릴리스의 모든 미션이 들어 있습니다. 긴 첫 로딩 없이 오픈 월드를 원한다면 여기서 시작하세요.',
          '나머지 네 타이틀은 더 오래됐고 규모도 작으며, 각각만의 성격이 있습니다. Grand Theft Auto와 Grand Theft Auto 2는 도시 자체가 퍼즐인 탑다운 방식 PlayStation 게임입니다. 공중전화 부스에서 일을 잡고, 거리를 달리고, 경찰의 추격을 피합니다. London 1969는 같은 아이디어를 1960년대 런던으로 옮긴 뒤 시골로 내보냅니다. Chinatown Wars는 Liberty City에서 짧은 임무를 축으로 하는 휴대용 항목으로 터치 화면을 전제로 설계됐습니다.',
          '다섯 타이틀 모두 지금 브라우저에서 플레이할 수 있습니다. 차이는 제공 여부가 아니라 준비에 필요한 손길 정도입니다. 콘솔 항목은 로딩 시간이 조금 더 걸리고 화면도 더 크면 편한 반면, HTML5 포트는 거의 즉시 시작합니다.',
        ],
      },
      {
        heading: '첫 임무 전에 조작 설정하기',
        paragraphs: [
          'GTA: Vice City에서는 핸들, 가속 페달, 핸드브레이크가 키보드에 연결돼 있습니다. 방향키나 A, D로 방향을 틀고, W나 위쪽 화살표로 가속하고, Space로 핸드브레이크를 밉니다. 먼저 게임 영역 안쪽을 클릭하세요. 검색어나 주소창에 포커스가 남아 있으면 키가 차가 아니라 페이지로 전달됩니다.',
          '게임패드도 작동하지만 연결 방식은 타이틀과 브라우저에 따라 달라집니다. 게임이 시작되기 전에 패드를 연결해 플레이어가 인식하게 하고, 출발하기 전에 플레이어 조작 설정 메뉴에서 방향, 확인, 취소, Start, Select 버튼을 확인하세요. PlayStation 항목은 숄더 버튼과 정면 버튼을 전제로 설계됐기 때문에 게임패드가 키보드보다 원작에 가깝게 느껴집니다.',
          '탑다운 게임은 필요한 입력보다 훨씬 적습니다. 이동은 방향으로 이루어지고, 버튼 하나로 공중전화 부스 임무를 확인하며, wanted 레벨은 차량을 바꾸거나 순찰을 벗어나기만 하면 됩니다. 먼저 키보드로 도시를 익히고, 오래 자유롭게 돌아다닐 세션에서는 패드로 바꿔 보세요.',
        ],
      },
      {
        heading: '진행 상황 저장하고 백업 두기',
        paragraphs: [
          'Vice City 포트는 2002년 릴리스의 세이브 시스템을 그대로 두고 게임 메뉴에 세이브 관리자를 추가했습니다. 이 메뉴에서 PC나 PS2에 있는 기존 .b 세이브 파일을 올리고, 현재 진행 상황의 백업을 내려받을 수 있습니다. 세션이 사라졌다고 스토리까지 사라지는 일은 없습니다.',
          '오래 플레이하기 전에 저장과 불러오기를 한 번씩 시험해 보세요. 불러오기가 되면 저장 공간은 정상이니 안심하고 계속할 수 있습니다. 되지 않는다면 바로 백업을 내보내세요. 다음 방문에서 로컬 세이브를 못 찾을 수 있습니다.',
          '콘솔 항목은 에뮬레이션 계층에 진행 상황을 저장하므로 다른 브라우저 게임과 똑같이 다루면 됩니다. 세이브는 지금 쓰고 있는 브라우저 프로필의 사이트 저장 공간에 있습니다. 사이트 데이터를 지우거나 브라우저를 바꾸거나 시크릿 창을 열면 접근할 수 없게 됩니다. 플레이어가 내보내기를 제공하면 백업을 받아 안전한 곳에 보관하세요.',
        ],
      },
      {
        heading: '로딩 시간 이해하기',
        paragraphs: [
          '브라우저 게임도 결국 데이터를 받아야 합니다. Vice City 포트는 몇 초 만에 WebAssembly 엔진을 불러오고 달릴 때마다 지도를 스트리밍하므로, 도시 전체가 준비되기 훨씬 전에 첫 임무가 시작됩니다. PlayStation 항목은 첫 프레임 전에 더 많은 애셋이 필요하므로, 느린 연결에서 잠깐 멈추는 것은 정상이고 게임이 실패한 게 아닙니다.',
          '게임이 자꾸 끊긴다면 원인은 보통 게임이 아니라 브라우저입니다. 쓰지 않는 탭을 닫고, 플레이어가 시작되는 동안 그 탭을 앞에 띄우고, 브라우저 설정에서 하드웨어 가속을 켜세요. 페이지를 변형하는 확장 프로그램과 절전 모드 모두 프레임을 소모합니다.',
          '이 사이트의 PS1 호환성 점검은 브라우저가 제공하는 정확한 기능을 알려 주므로, WebAssembly이나 WebGL 2 구현이 없는 경우와 단순히 디스크가 느린 경우를 구분할 수 있습니다. 첫 끊김이 난 뒤가 아니라 긴 세션 전에 점검을 돌리세요.',
        ],
      },
      {
        heading: '오래된 PlayStation과 DS 타이틀을 잘 즐기기',
        paragraphs: [
          '처음 세 게임은 탑다운 방식이라 접근 방식이 달라집니다. 차 뒤의 카메라를 따라가는 게 아니라 거리 전체를 한눈에 읽어야 하기 때문에, 속도보다 지도 배치가 중요합니다. 공중전화 부스와 페인트 스프레이 차고 사이의 지름길부터 익히고, 그다음 더 어려운 일을 맡아 보세요.',
          'London 1969에는 도시 곳곳에 뇌물 아이템이 숨어 있습니다. 추격 없이 wanted 레벨을 낮춰 줍니다. 2분짜리 임무로 끝나는 경우와 5분짜인 도주가 필요한 경우를 가릅니다. Chinatown Wars에서 같은 역할은 차 색을 바꿔 주는 스프레이 차고가 맡습니다. 차고의 휴대용 버전이라고 생각하면 됩니다.',
          'Chinatown Wars는 차를 도청 장치로 연결하고 몰로토프 칵테일을 던지는 동작으로도 터치 화면을 많이 씁니다. 데스크톱에서는 이 동작들이 키보드나 마우스 입력으로 바뀌므로, 갱단 임무를 시작하기 전에 플레이어 조작 설정 메뉴를 확인하세요. 짧은 임무를 전제로 만들어진 게임이라 밤새 플레이하기보다 두 번째 세션에 좋습니다.',
        ],
      },
      {
        heading: '브라우저 버전이 남기지 않은 것들',
        paragraphs: [
          'Vice City의 HTML5 포트는 원본 릴리스의 미션과 오픈 월드를 그대로 지킵니다. 그렇게 재현할 수 없는 것은 게임 주변의 하드웨어입니다. PlayStation 시절의 메모리 카드, 원본 사운드트랙의 CD 오디오, Nintendo DS의 두 번째 화면과 스타일러스가 그렇습니다.',
          '이는 브라우저 플레이의 정상적인 한계이며 포트의 결함이 아닙니다. 동시에 이 가이드의 세이브, 조작, 성능 팁이 콘솔보다 더 중요한 이유가 됩니다. 브라우저가 실질적으로 바꿀 수 있는 유일한 계층이기 때문입니다. 브라우저를 업데이트하고, 플레이어를 앞에 띄우고, 긴 세션 전에 저장하고 백업을 내보내면 나머지는 원본 설계에 가깝게 따라옵니다.',
        ],
      },
    ],
    faqs: [
      { question: '브라우저에서 GTA 게임을 플레이할 수 있나요?', answer: '네. GTA: Vice City는 브라우저 탭에서 HTML5 포트로 실행되고, Grand Theft Auto, Grand Theft Auto 2, London 1969, Chinatown Wars는 POKOPIE 플레이어에서 열립니다. 콘솔도 다운로도 필요 없지만, 콘솔 항목은 첫 프레임 전에 애셋을 불러오는 데 시간이 좀 걸립니다.' },
      { question: '어떤 GTA 게임을 먼저 플레이해야 하나요?', answer: 'GTA: Vice City부터 시작하세요. 그룹 중 가장 현대적인 오픈 월드이고 거의 즉시 시작되며 세이브 관리자도 함께 제공됩니다. 그다음 Grand Theft Auto나 Grand Theft Auto 2로 시리즈의 시작을 살펴보세요. 탑다운 방식의 도시와 이후 모든 게임이 답사한 wanted 별표 시스템도 볼 수 있습니다.' },
      { question: '브라우저에서 GTA: Vice City는 어떻게 저장하나요?', answer: '이 포트는 2002년 릴리스의 세이브 메뉴를 그대로 두고 게임 메뉴에 세이브 관리자를 추가했습니다. PC나 PS2에 있는 기존 .b 세이브 파일을 올리고 진행 상황의 백업을 내려받을 수 있습니다. 긴 세션 전에 저장과 불러오기를 한 번씩 해 보고, 브라우저 데이터를 지우면 로컬 세이브가 사라진다는 점을 기억하세요.' },
      { question: 'PlayStation GTA 게임은 휴대전화에서도 작동하나요?', answer: '플레이는 가능하지만 더 큰 화면과 안정적인 연결이 필요합니다. 탑다운 방식 PlayStation 항목과 Chinatown Wars는 화면과 게임패드를 전제로 만들어졌기 때문에 키보드나 게임패드가 있는 데스크톱이 더 적합합니다. Vice City 포트는 모바일에서 터치 조작을 제공합니다.' },
      { question: '브라우저에서 GTA가 느려지는 이유는 무엇인가요?', answer: '대부분의 속도 저하는 게임이 아니라 브라우저에서 옵니다. 쓰지 않는 탭을 닫고, 플레이어가 시작되는 동안 그 탭을 앞에 띄우고, 하드웨어 가속을 켜고, 페이지를 변형하는 브라우저 확장 프로그램을 확인하세요. 이 사이트의 PS1 호환성 점검은 브라우저가 제공하는 WebAssembly, WebGL 2와 그 밖의 기능이 실제로 사용 가능한지 보여 줍니다.' },
    ],
    sources: [
      { label: 'Rockstar Games 공식 Grand Theft Auto 허브', href: 'https://www.rockstargames.com/gta' },
      { label: 'Grand Theft Auto (1997 video game) 개요', href: 'https://en.wikipedia.org/wiki/Grand_Theft_Auto_(video_game)' },
      { label: 'Grand Theft Auto 2 개요', href: 'https://en.wikipedia.org/wiki/Grand_Theft_Auto_2' },
      { label: 'Grand Theft Auto: London 1969 개요', href: 'https://en.wikipedia.org/wiki/Grand_Theft_Auto:_London_1969' },
      { label: 'Grand Theft Auto: Vice City 개요', href: 'https://en.wikipedia.org/wiki/Grand_Theft_Auto:_Vice_City' },
      { label: 'Grand Theft Auto: Chinatown Wars 개요', href: 'https://en.wikipedia.org/wiki/Grand_Theft_Auto:_Chinatown_Wars' },
    ],
    links: [
      { label: '모든 GTA 게임 둘러보기', href: '/$locale/gta-games' },
      { label: 'GTA: Vice City 온라인 플레이하기', href: '/$locale/games/vice-city-html5-2002' },
      { label: 'PS1 게임 둘러보기', href: '/$locale/ps1-games' },
      { label: '브라우저 게임의 세이브 동작 원리', href: '/$locale/guides/how-browser-game-saves-work' },
      { label: '레트로 게임패드 가이드', href: '/$locale/guides/retro-game-controller-guide' },
    ],
  },
}

export const koUi: GuidesUiCopy = {
  indexTitle: '레트로 게임 가이드',
  indexDescription:
    'POKOPIE 가이드로 레트로 게임 플랫폼, 키보드와 게임패드 설정, 브라우저 세이브와 호환성을 확인하세요. 다음 게임을 고르기 전에 비교해 보세요.',
  indexIntro: '브라우저에서 클래식 게임을 즐기는 데 필요한 분명하고 실용적인 참고 자료입니다.',
  readGuide: '가이드 읽기',
  breadcrumbHome: '홈',
  breadcrumbGuides: '가이드',
  byline: 'POKOPIE 편집팀 작성 · {date} 업데이트',
  catalogTitle: '카탈로그 현황',
  catalogNote: '{date} 기준 공식 공개 목록을 확인했습니다. 수량과 제공 여부는 바뀔 수 있습니다.',
  columnCollection: '컬렉션',
  columnOfficial: '공식 목록',
  columnPractical: '실무 참고',
  faqTitle: '자주 묻는 질문',
  relatedTitle: '관련 페이지 살펴보기',
  sourcesTitle: '출처',
  disclaimer:
    '브라우저 동작, 조작 방식, 세이브 지원 여부는 현재 내장된 플레이어와 개별 게임에 따라 달라집니다.',
}
