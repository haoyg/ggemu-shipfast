import type { GameEditorial } from './game-editorial'
import { getGameLocaleBodyDescription } from './game-locale-body-descriptions'
import { getGameLocaleSection } from './game-locale-sections'
import { getChanceGameNotice } from './game-chance-notices'
import { getCanonicalGameRouteId } from './game-route-id'
import { isBrowserNativePlatform } from './platform-aliases'
import type { Locale, PublicGame } from '#/lib/ggemu'
import {
  getGameDetailFaqs,
  getGameDetailHowToPlay,
  getGameDetailSummary,
  getLocalizedCategoryLabels,
  getLocalizedPlatformLabel,
} from '#/lib/i18n'

export function getGameFaqs(game: PublicGame, locale: Locale, editorial?: GameEditorial) {
  if (editorial) return editorial.faq

  // A Chinese page has no usable upstream guide, so the questions written for
  // that page take the place of the shared template set.
  return getLocaleSection(game, locale)?.faq ?? getGameDetailFaqs(game, locale)
}

// The steps, the questions and the tips written for the page of a game in a
// local language.
function getLocaleSection(game: PublicGame, locale: Locale) {
  return getGameLocaleSection(getCanonicalGameRouteId(game), locale)
}

export function getGameDescriptionParagraphs(game: PublicGame, locale: Locale, editorial?: GameEditorial) {
  const paragraphs = getBaseDescriptionParagraphs(game, locale, editorial)
  const notice = getChanceGameNotice(getCanonicalGameRouteId(game), locale)

  return notice ? [...paragraphs, notice] : paragraphs
}

function getBaseDescriptionParagraphs(game: PublicGame, locale: Locale, editorial?: GameEditorial) {
  if (editorial) return [editorial.summary, ...editorial.description]
  // A Chinese page has no usable upstream description, so the reviewed body
  // copy of the game takes its place instead of the shared template line.
  const body = getGameLocaleBodyDescription(getCanonicalGameRouteId(game), locale)
  const description = body || normalizeText(game.description) || getGameDetailSummary(game, locale)

  // A Spanish page shows the reviewed paragraph and the browser line here.
  // The facts of the game belong to the sidebar, so repeating them in the
  // panel would print the same sentence twice on one page.
  if (locale === 'es') return uniqueTexts([description, getBrowserPlayText(game, locale)])

  // A French page keeps the same layout. The reviewed paragraph and the
  // browser line fill the overview, and the facts of the game stay in the
  // sidebar so that the panel does not print the same line twice.
  if (locale === 'fr') return uniqueTexts([description, getBrowserPlayText(game, locale)])

  // A German page follows the same layout as the French one.
  if (locale === 'de') return uniqueTexts([description, getBrowserPlayText(game, locale)])

  // An Italian page follows the same layout as the German one.
  if (locale === 'it') return uniqueTexts([description, getBrowserPlayText(game, locale)])

  // A Portuguese page follows the Spanish layout: the reviewed paragraph and
  // the browser line, while the facts of the game stay in the sidebar.
  if (locale === 'pt') return uniqueTexts([description, getBrowserPlayText(game, locale)])

  // A Japanese page keeps that layout as well. The reviewed paragraph and the
  // browser line fill the overview, and the facts of the game stay in the
  // sidebar so that the panel does not print the same line twice.
  if (locale === 'ja') return uniqueTexts([description, getBrowserPlayText(game, locale)])

  // A Korean page keeps the same layout. The reviewed paragraph and the
  // browser line fill the overview, and the facts of the game stay in the
  // sidebar so that the panel does not print the same line twice.
  if (locale === 'ko') return uniqueTexts([description, getBrowserPlayText(game, locale)])

  return uniqueTexts([
    description,
    getGameBackgroundText(game, locale),
    getBrowserPlayText(game, locale),
  ])
}

export function getGameHowToPlayParagraphs(game: PublicGame, locale: Locale, editorial?: GameEditorial) {
  if (editorial) return editorial.howToPlay
  const section = getLocaleSection(game, locale)
  if (section) return section.howToPlay
  const guide = normalizeText(stripUpstreamFiller(game.how_to_play)) || getGameDetailHowToPlay(game, locale)
  const explicitParagraphs = game.how_to_play
    ?.split(/\r?\n\s*\r?\n/)
    .map(normalizeText)
    .map(stripUpstreamFiller)
    .filter(Boolean)

  if (explicitParagraphs && explicitParagraphs.length > 1) {
    return explicitParagraphs
  }

  return groupSentences(guide)
}

// The upstream closes many guides with the same paragraph about identifying
// what the game asks from the player. It says nothing about the game, so it
// stays off the page instead of being published on dozens of titles.
const upstreamFillerMarker = 'Start each session by identifying what the game'

function stripUpstreamFiller(value: string | undefined) {
  if (!value) return ''

  const marker = value.indexOf(upstreamFillerMarker)

  return marker < 0 ? value : value.slice(0, marker)
}

// The HowTo schema needs real steps. The generic "press play" line that
// closes most pages is page copy, not a guide, so it stays out of the
// structured data. The reviewed editorial steps and the upstream guide that
// already shows on the page are published.
export function getGameHowToSchemaSteps(game: PublicGame, locale: Locale, editorial?: GameEditorial) {
  if (editorial) return editorial.howToPlay
  const section = getLocaleSection(game, locale)
  if (section) return section.howToPlay
  if (!stripUpstreamFiller(game.how_to_play).trim()) return []

  return getGameHowToPlayParagraphs(game, locale, editorial)
}

// The troubleshooting guide shows on every page of the catalogue, so each
// paragraph names the game it belongs to. Without the name the guide would be
// the same three paragraphs on every page.
export function getBrowserPlayGuide(locale: Locale, game?: PublicGame, _editorial?: GameEditorial) {
  const name = game?.name?.trim() || getFallbackName(locale)

  if (locale === 'fr') return { title: 'Commandes et dépannage', paragraphs: [
    `Si le clavier ne répond pas dans ${name}, cliquez d’abord sur l’écran du jeu et vérifiez les touches réelles dans les commandes du lecteur ; un défilement de la page avec les flèches peut signifier que ${name} n’a pas le focus.`,
    `Sur un téléphone, vérifiez si le lecteur de ${name} propose des boutons tactiles, essayez le mode paysage ou plein écran si les boutons sont trop petits, puis, après avoir branché une manette, appuyez sur une touche avec le jeu actif pour voir si le lecteur la reconnaît.`,
    `Si l’écran de ${name} reste noir ou si le chargement bloque, attendez un instant avant d’utiliser Recharger le lecteur ou Parcourir les jeux, car un rechargement relance le lecteur et peut perdre la progression non enregistrée de ${name}.`,
  ] }
  if (locale === 'de') return { title: 'Steuerung und Fehlerbehebung', paragraphs: [
    `Wenn die Tastatur bei ${name} nicht reagiert, klicke zuerst in das Spielfenster und prüfe die tatsächlichen Tasten in der Steuerung des Players ; ein Scrollen der Seite mit den Pfeiltasten kann bedeuten, dass ${name} keinen Fokus hat.`,
    `Auf dem Smartphone prüfe, ob der Player von ${name} Touch-Buttons anbietet, probiere Querformat oder Vollbild, wenn die Buttons zu klein sind, und drücke nach dem Anschließen eines Gamepads eine Taste mit fokussiertem Spiel, um zu sehen, ob der Player sie erkennt.`,
    `Bei schwarzem Bild oder hängendem Ladevorgang von ${name} warte kurz, bevor du Player neu laden oder Spiele durchsuchen nutzt, denn ein Neuladen startet den Player neu und kann den ungespeicherten Fortschritt von ${name} verlieren.`,
  ] }
  if (locale === 'it') return { title: 'Comandi e risoluzione dei problemi', paragraphs: [
    `Se la tastiera non risponde in ${name}, fai prima clic nell’area del gioco e controlla i tasti reali nei comandi del player ; lo scorrimento della pagina con le frecce può significare che ${name} non ha il focus.`,
    `Su smartphone verifica se il player di ${name} offre pulsanti touch, prova la modalità orizzontale o a schermo intero se i pulsanti sono troppo piccoli e, dopo aver collegato un controller, premi un tasto con il gioco in primo piano per capire se il player lo riconosce.`,
    `Per uno schermo nero o un caricamento bloccato di ${name}, attendi un momento prima di usare Ricarica player o Sfoglia giochi, perché ricaricare riavvia il player e può far perdere i progressi non salvati di ${name}.`,
  ] }

  if (locale === 'es') return { title: 'Controles y solución de problemas', paragraphs: [
    `Si el teclado no responde en ${name}, haz clic en la pantalla del juego y consulta las teclas reales en los controles del reproductor ; que las flechas desplacen la página puede significar que ${name} no tiene el foco.`,
    `En el móvil, comprueba si el reproductor de ${name} ofrece botones táctiles, prueba la orientación horizontal o la pantalla completa si los botones son demasiado pequeños y, tras conectar un mando, pulsa un botón con el juego enfocado para ver si el reproductor lo reconoce.`,
    `Si la pantalla de ${name} se queda en negro o la carga se detiene, espera un momento antes de usar Recargar reproductor o Explorar juegos, porque recargar reinicia el reproductor y puede perder el progreso no guardado de ${name}.`,
  ] }
  if (locale === 'pt') return { title: 'Controles e solução de problemas', paragraphs: [
    `Se o teclado não responder em ${name}, clique na tela do jogo e confira as teclas reais nos controles do player ; a página rolar com as setas pode significar que ${name} não está com o foco.`,
    `No celular, verifique se o player de ${name} oferece botões de toque, experimente a orientação horizontal ou a tela cheia se os botões forem pequenos demais e, depois de conectar um controle, pressione um botão com o jogo em foco para ver se o player reconhece o aparelho.`,
    `Se a tela de ${name} ficar preta ou o carregamento parar, aguarde um momento antes de usar Recarregar player ou Procurar jogos, porque recarregar reinicia o player e pode perder o progresso não salvo de ${name}.`,
  ] }
  if (locale === 'ko') return { title: '브라우저 조작과 문제 해결', paragraphs: [
    `${name}에서 키가 반응하지 않으면 게임 화면을 먼저 클릭하고 플레이어의 조작 설정에서 실제 키를 확인하세요. 방향키로 페이지가 스크롤된다면 ${name}에 입력 포커스가 없는 것입니다.`,
    `스마트폰에서는 ${name}의 플레이어가 터치 버튼을 제공하는지 확인하고, 버튼이 작으면 가로 화면이나 전체 화면을 사용해 보세요. 게임패드를 연결한 뒤에는 ${name}에 포커스를 두고 버튼을 눌러 인식 여부를 확인하세요.`,
    `${name}의 화면이 검게 표시되거나 로딩이 멈추면 잠시 기다린 뒤 플레이어 다시 로드나 게임 목록을 이용하세요. 다시 로드하면 플레이어가 재시작되어 ${name}의 저장하지 않은 진행 상황이 사라질 수 있습니다.`,
  ] }
  if (locale === 'zh-TW') {
    return {
      title: '瀏覽器操作與故障排查',
      paragraphs: [
        `${name} 的鍵盤沒有反應時，先點擊遊戲畫面，並在播放器的控制設置中查看實際按鍵；頁面滾動不代表遊戲已經收到方向鍵輸入。`,
        `手機上先查看 ${name} 的播放器是否提供觸屏按鈕；畫面或按鈕太小時可以嘗試橫屏或全屏。連接手柄後，在 ${name} 的遊戲畫面內按一個按鈕，並檢查播放器是否識別到設備。`,
        `${name} 出現黑屏或一直加載時，先等待片刻。詳情頁內的播放器或獨立播放頁提供「重新加載播放器」和返回遊戲目錄的入口；重載會重新啟動播放器，${name} 未保存的進度可能丟失。`,
      ],
    }
  }

  if (locale === 'zh-CN') {
    return {
      title: '浏览器操作与故障排查',
      paragraphs: [
        `${name} 的键盘没有反应时，先点击游戏画面，并在播放器的控制设置中查看实际按键；页面滚动不代表游戏已经收到方向键输入。`,
        `手机上先查看 ${name} 的播放器是否提供触屏按钮；画面或按钮太小时可以尝试横屏或全屏。连接手柄后，在 ${name} 的游戏画面内按一个按钮，并检查播放器是否识别到设备。`,
        `${name} 出现黑屏或一直加载时，先等待片刻。详情页内的播放器或独立播放页提供“重新加载播放器”和返回游戏目录的入口；重载会重新启动播放器，${name} 未保存的进度可能丢失。`,
      ],
    }
  }
  if (locale === 'ja') {
    return {
      title: 'ブラウザーでの操作とトラブル対処',
      paragraphs: [
        `${name} でキーが反応しない場合はゲーム画面をクリックし、プレーヤーの操作設定で実際のキー割り当てを確認してください。矢印キーでページがスクロールする場合は、${name} に入力が届いていない可能性があります。`,
        `スマートフォンでは ${name} のプレーヤーにタッチ操作ボタンがあるか確認してください。${name} の表示が小さい場合は横向きや全画面表示を試せます。ゲームパッドを接続したら ${name} のゲーム画面でボタンを押し、認識されているか確認してください。`,
        `${name} で黒い画面が続いたり読み込みが止まったりする場合は少し待ってください。${name} の埋め込みプレーヤーやプレイページには再読み込みとゲーム一覧へのリンクがあります。再読み込みすると ${name} の未保存の進行状況が失われる場合があります。`,
      ],
    }
  }
  return {
    title: 'Browser controls and troubleshooting',
    paragraphs: [
      `If the keyboard does not respond in ${name}, click the game screen first and check the actual key mappings in the player controls; arrow keys scrolling the page can mean ${name} does not have input focus.`,
      `On a phone, check whether the player for ${name} provides touch buttons, try landscape or fullscreen if the controls are too small, and after connecting a gamepad press a button with the game focused to check whether the player recognizes it.`,
      `For a black screen or a stalled load of ${name}, wait briefly before using Reload player or Browse games in the embedded player or play page, because reloading restarts the player and may lose the unsaved progress of ${name}.`,
    ],
  }
}

// A reviewed page in a local language needs its sidebar headings in that
// language, otherwise the Chinese page shows an English label above Chinese
// copy.
const editorialSidebarTitles: Partial<Record<Locale, { background: string; tips: string }>> = {
  'zh-CN': { background: '游戏背景', tips: '游玩技巧' },
  'zh-TW': { background: '遊戲背景', tips: '遊玩技巧' },
  ja: { background: 'ゲームの背景', tips: 'プレイのヒント' },
}

export function getGameSidebarContent(game: PublicGame, locale: Locale, editorial?: GameEditorial) {
  if (editorial) {
    const titles = editorialSidebarTitles[locale] ?? { background: 'About this version', tips: 'Play tips' }
    return { backgroundTitle: titles.background, background: editorial.description[0], tipsTitle: titles.tips, tips: editorial.tips }
  }
  const name = game.name?.trim() || getFallbackName(locale)
  const playerTip = getPlayerTip(name, game.players, locale)
  // Browser titles have no emulator to configure, so the tip names the game
  // controls instead of a console mapping menu.
  const browserNative = isBrowserNativePlatform(game.platform)
  // The tips written for the page of a game replace the shared list, so the
  // sidebar of a Chinese page reads like the page it belongs to.
  const section = getLocaleSection(game, locale)

  if (locale === 'es') {
    return {
      backgroundTitle: 'Sobre el juego',
      background: getGameBackgroundText(game, locale),
      tipsTitle: 'Consejos de juego',
      tips: section?.tips ?? [
        browserNative
          ? `Antes de empezar ${name}, revisa los controles dentro del juego y ajusta las teclas a tu teclado o a tu mando.`
          : `Antes de empezar ${name}, revisa el mapeo de teclas del emulador y ajústalo a tu teclado o a tu mando.`,
        playerTip,
        `Si el reproductor de ${name} ofrece opciones de guardado o de exportación, prueba a guardar y a cargar una vez y no des por hecho que el progreso sobrevive al cerrar la pestaña.`,
      ],
    }
  }

  if (locale === 'fr') {
    return {
      backgroundTitle: 'À propos du jeu',
      background: getGameBackgroundText(game, locale),
      tipsTitle: 'Conseils de jeu',
      // The tips written for the page of a game replace the shared list, so
      // the sidebar of a French page reads like the page it belongs to.
      tips: section?.tips ?? [
        browserNative
          ? `Avant de lancer ${name}, vérifiez les commandes dans le jeu et adaptez les touches à votre clavier ou à votre manette.`
          : `Avant de lancer ${name}, vérifiez le mapping des touches de l'émulateur et adaptez-le à votre clavier ou à votre manette.`,
        playerTip,
        `Si le lecteur de ${name} propose des options de sauvegarde ou d'export, essayez d'enregistrer et de charger une fois, sans supposer que la progression survit à la fermeture de l'onglet.`,
      ],
    }
  }

  if (locale === 'de') {
    return {
      backgroundTitle: 'Über das Spiel',
      background: getGameBackgroundText(game, locale),
      tipsTitle: 'Spieltipps',
      // The tips written for the page of a game replace the shared list, so
      // the sidebar of a German page reads like the page it belongs to.
      tips: section?.tips ?? [
        browserNative
          ? `Prüfen Sie vor dem Start von ${name} die Steuerung im Spiel und passen Sie die Tasten an Ihre Tastatur oder Ihr Gamepad an.`
          : `Prüfen Sie vor dem Start von ${name} die Tastenbelegung des Emulators und passen Sie sie an Ihre Tastatur oder Ihr Gamepad an.`,
        playerTip,
        `Bietet der Player von ${name} Optionen zum Speichern oder Exportieren an, probieren Sie einmal aus und laden Sie einmal, und gehen Sie nicht davon aus, dass der Fortschritt das Schließen des Tabs übersteht.`,
      ],
    }
  }

  if (locale === 'it') {
    return {
      backgroundTitle: 'Informazioni sul gioco',
      background: getGameBackgroundText(game, locale),
      tipsTitle: 'Consigli di gioco',
      // The tips written for the page of a game replace the shared list, so
      // the sidebar of an Italian page reads like the page it belongs to.
      tips: section?.tips ?? [
        browserNative
          ? `Prima di iniziare ${name}, controlla i comandi dentro il gioco e adattali alla tua tastiera o al tuo controller.`
          : `Prima di iniziare ${name}, controlla la mappatura dei tasti dell'emulatore e adattala alla tua tastiera o al tuo controller.`,
        playerTip,
        `Se il player di ${name} offre opzioni di salvataggio o di esportazione, prova a salvare e a ricaricare una volta e non dare per scontato che i progressi sopravvivano alla chiusura della scheda.`,
      ],
    }
  }

  if (locale === 'ko') {
    return {
      backgroundTitle: '게임 정보',
      background: getGameBackgroundText(game, locale),
      tipsTitle: '플레이 팁',
      // The tips written for the page of a game replace the shared list, so
      // the sidebar of a Korean page reads like the page it belongs to.
      tips: section?.tips ?? [
        browserNative
          ? `${name}을 시작하기 전에 게임 안의 조작 설정을 확인하고 키보드나 게임패드에 맞춰 조정하세요.`
          : `${name}을 시작하기 전에 에뮬레이터의 키 설정을 확인하고 키보드나 게임패드에 맞춰 조정하세요.`,
        playerTip,
        `${name} 플레이어에 저장이나 내보내기 기능이 있다면 한 번 저장하고 불러오는 동작을 시험해 보세요. ${name}의 진행 상황이 탭을 닫아도 남는다고 단정할 수는 없습니다.`,
      ],
    }
  }

  if (locale === 'pt') {
    return {
      backgroundTitle: 'Sobre o jogo',
      background: getGameBackgroundText(game, locale),
      tipsTitle: 'Dicas de jogo',
      tips: section?.tips ?? [
        browserNative
          ? `Antes de começar ${name}, confira os controles dentro do jogo e ajuste as teclas ao seu teclado ou ao seu controle.`
          : `Antes de começar ${name}, confira o mapeamento de teclas do emulador e ajuste-o ao seu teclado ou ao seu controle.`,
        playerTip,
        `Se o player de ${name} oferecer opções de salvar ou exportar, teste salvar e carregar uma vez e não presuma que o progresso sobrevive ao fechar a aba.`,
      ],
    }
  }

  if (locale === 'zh-TW') {
    return {
      backgroundTitle: '遊戲背景',
      background: getGameBackgroundText(game, locale),
      tipsTitle: '遊玩技巧',
      tips: section?.tips ?? [
        browserNative
          ? `開始 ${name} 前，先查看遊戲內的操作設置，並按自己的鍵盤或手柄習慣調整按鍵。`
          : `開始 ${name} 前，先查看模擬器中的按鍵映射，並按自己的鍵盤或手柄習慣調整操作。`,
        playerTip,
        `如果播放器為 ${name} 提供存檔或導出功能，先嚐試保存並恢復一次，不要假定關閉標籤頁後進度仍會保留。`,
      ],
    }
  }

  if (locale === 'zh-CN') {
    return {
      backgroundTitle: '游戏背景',
      background: getGameBackgroundText(game, locale),
      tipsTitle: '游玩技巧',
      tips: section?.tips ?? [
        browserNative
          ? `开始 ${name} 前，先查看游戏内的操作设置，并按自己的键盘或手柄习惯调整按键。`
          : `开始 ${name} 前，先查看模拟器中的按键映射，并按自己的键盘或手柄习惯调整操作。`,
        playerTip,
        `如果播放器为 ${name} 提供存档或导出功能，先尝试保存并恢复一次，不要假定关闭标签页后进度仍会保留。`,
      ],
    }
  }

  if (locale === 'ja') {
    return {
      backgroundTitle: 'ゲームの背景',
      background: getGameBackgroundText(game, locale),
      tipsTitle: 'プレイのヒント',
      // The tips written for the page of a game replace the shared list, so
      // the sidebar of a Japanese page reads like the page it belongs to.
      tips: section?.tips ?? [
        browserNative
          ? `${name} を始める前に、ゲームの操作設定を確認し、キーボードやゲームパッドに合わせて調整してください。`
          : `${name} を始める前に、エミュレーターのキー設定を確認し、キーボードやゲームパッドに合わせて調整してください。`,
        playerTip,
        `${name}のプレーヤーにセーブやエクスポート機能がある場合は、保存と読み込みを一度試してください。${name} の進行状況がタブを閉じても残るとは限りません。`,
      ],
    }
  }

  return {
    backgroundTitle: 'Game Background',
    background: getGameBackgroundText(game, locale),
    tipsTitle: 'Play Tips',
    // The tips written for the page of a game replace the shared list, so the
    // sidebar of an English page reads like the page it belongs to.
    tips: section?.tips ?? [
      browserNative
        ? `Before starting ${name}, check the controls inside the game and adjust the key mapping for your keyboard or controller.`
        : `Before starting ${name}, review the emulator controls and adjust the key mapping for your keyboard or controller.`,
      playerTip,
      `Check whether the player offers save or export controls for ${name}, test saving and restoring once, and do not assume that progress survives closing the tab.`,
    ],
  }
}

function getGameBackgroundText(game: PublicGame, locale: Locale) {
  const name = game.name?.trim() || getFallbackName(locale)
  const platform = getLocalizedPlatformLabel(game.platform, locale)
  const year = game.released_year?.trim()
  const developer = game.developer?.trim()
  const categories = getLocalizedCategoryLabels(game.categories, locale).slice(0, 3)

  if (locale === 'es') {
    const release = year ? `un juego de ${year}` : 'un clásico retro'
    const platformText = platform ? ` para ${platform}` : ''
    const developerText = developer ? `, creado por ${developer}` : ''
    const categoryText = categories.length > 0 ? `, de los géneros ${categories.join(', ')}` : ''
    return `${name} es ${release}${platformText}${developerText}${categoryText}.`
  }

  if (locale === 'fr') {
    const release = year ? `un jeu de ${year}` : 'un classique rétro'
    const platformText = platform ? ` pour ${platform}` : ''
    const developerText = developer ? `, créé par ${developer}` : ''
    const categoryText = categories.length > 0 ? `, du genre ${categories.join(', ')}` : ''
    return `${name} est ${release}${platformText}${developerText}${categoryText}.`
  }

  if (locale === 'de') {
    const release = year ? `ein Spiel von ${year}` : 'ein Retro-Klassiker'
    const platformText = platform ? ` für ${platform}` : ''
    const developerText = developer ? `, entwickelt von ${developer}` : ''
    const categoryText = categories.length > 0 ? `, aus dem Genre ${categories.join(', ')}` : ''
    return `${name} ist ${release}${platformText}${developerText}${categoryText}.`
  }

  if (locale === 'it') {
    const release = year ? `un gioco del ${year}` : 'un classico retrò'
    const platformText = platform ? ` per ${platform}` : ''
    const developerText = developer ? `, creato da ${developer}` : ''
    const categoryText = categories.length > 0 ? `, del genere ${categories.join(', ')}` : ''
    return `${name} è ${release}${platformText}${developerText}${categoryText}.`
  }

  if (locale === 'pt') {
    const release = year ? `um jogo de ${year}` : 'um clássico retrô'
    const platformText = platform ? ` para ${platform}` : ''
    const developerText = developer ? `, criado por ${developer}` : ''
    const categoryText = categories.length > 0 ? `, dos gêneros ${categories.join(', ')}` : ''
    return `${name} é ${release}${platformText}${developerText}${categoryText}.`
  }

  if (locale === 'ko') return `${name}${platform ? ` · ${platform}` : ''}${year ? ` · ${year}` : ''}${developer ? ` · ${developer}` : ''}${categories.length ? ` · ${categories.join(', ')}` : ''}`
  if (locale === 'zh-TW') {
    const release = year ? `${year} 年發行` : '經典復古遊戲'
    const platformText = platform ? `，登陸 ${platform} 平臺` : ''
    const developerText = developer ? `，由 ${developer} 開發` : ''
    const categoryText = categories.length > 0 ? `，遊戲類型包括${categories.join('、')}` : ''
    return `${name} 是一款${release}的作品${platformText}${developerText}${categoryText}。`
  }

  if (locale === 'zh-CN') {
    const release = year ? `${year} 年发行` : '经典复古游戏'
    const platformText = platform ? `，登陆 ${platform} 平台` : ''
    const developerText = developer ? `，由 ${developer} 开发` : ''
    const categoryText = categories.length > 0 ? `，游戏类型包括${categories.join('、')}` : ''
    return `${name} 是一款${release}的作品${platformText}${developerText}${categoryText}。`
  }

  if (locale === 'ja') {
    const release = year ? `${year}年に` : '当時の'
    const platformText = platform ? `${platform}向けとして` : ''
    const developerText = developer ? `${developer}が開発した` : '作られた'
    const categoryText = categories.length > 0 ? `${categories.join('・')}の` : ''
    return `${name}は${release}${platformText}${developerText}${categoryText}ゲームです。`
  }

  const release = year ? `a ${year} release` : 'a classic retro title'
  const platformText = platform ? ` for ${platform}` : ''
  const developerText = developer ? ` by ${developer}` : ''
  const categoryText = categories.length > 0 ? `, and it belongs to the ${categories.join(', ')} genres` : ''
  // A browser title never had a console release, so the page cannot point at
  // a console experience that does not exist.
  const experienceText = isBrowserNativePlatform(game.platform)
    ? 'it plays in the browser, so you can start playing without a console or a separate download'
    : 'it keeps the original console experience'
  // The whole line stays one sentence on purpose. Every page of the catalog
  // gets this block, and a sentence of its own would be the same sentence on
  // every page of the same genre.
  return `${name} is ${release}${platformText}${developerText}; ${experienceText}${categoryText}.`
}

function getBrowserPlayText(game: PublicGame, locale: Locale) {
  const name = game.name?.trim() || getFallbackName(locale)

  if (locale === 'es') {
    return `Puedes abrir ${name} directamente en el navegador sin instalar nada más, y la guía de abajo explica los controles que puedes ajustar antes de empezar la partida.`
  }

  if (locale === 'fr') {
    return `Vous pouvez ouvrir ${name} directement dans le navigateur sans rien installer, et le guide ci-dessous explique les commandes que vous pouvez ajuster avant de commencer la partie.`
  }

  if (locale === 'de') {
    return `Sie können ${name} direkt im Browser öffnen, ohne etwas zu installieren, und die Anleitung unten erklärt die Tasten, die Sie vor dem Spiel einstellen können.`
  }

  if (locale === 'it') {
    return `Puoi aprire ${name} direttamente nel browser senza installare nient'altro, e la guida qui sotto spiega i comandi che puoi regolare prima di iniziare la partita.`
  }

  if (locale === 'pt') {
    return `Você abre ${name} direto no navegador, sem instalar nada, e o guia abaixo explica os controles que dá para ajustar antes de começar a partida.`
  }

  if (locale === 'ko') return `${name}은 브라우저에서 바로 시작할 수 있고, 실제 조작과 저장 옵션은 플레이어 메뉴에서 확인할 수 있습니다.`
  if (locale === 'zh-TW') {
    return `本頁面可直接在瀏覽器中啟動 ${name}，無需單獨下載遊戲客戶端，開始前可閱讀下方玩法指南，並根據設備調整鍵盤或手柄設置。`
  }

  if (locale === 'zh-CN') {
    return `本页面可直接在浏览器中启动 ${name}，无需单独下载游戏客户端，开始前可阅读下方玩法指南，并根据设备调整键盘或手柄设置。`
  }

  if (locale === 'ja') {
    return `このページでは ${name} をブラウザーから直接起動でき、ゲームクライアントのダウンロードは不要で、開始前に下の遊び方を読んで端末に合わせてキー設定を調整できます。`
  }

  return `You can launch ${name} directly in your browser without downloading a separate game client, and the guide below explains the controls you can adjust for your device before you start playing.`
}

function getPlayerTip(name: string, players: number | undefined, locale: Locale) {
  if ((players ?? 1) > 1) {
    if (locale === 'es') {
      return `Los datos originales de ${name} indican ${players} jugadores, así que comprueba si este reproductor ofrece multijugador y si la partida es simultánea o por turnos.`
    }

    if (locale === 'pt') {
      return `Os dados originais de ${name} indicam ${players} jogadores, então confira se este player oferece multijogador e se a partida é simultânea ou por turnos.`
    }

    if (locale === 'fr') {
      return `Les données d'origine de ${name} indiquent ${players} joueurs, alors vérifiez si ce lecteur propose le multijoueur et si la partie est simultanée ou au tour par tour.`
    }

    if (locale === 'de') {
      return `Die Originaldaten von ${name} nennen ${players} Spieler, prüfen Sie also, ob dieser Player Mehrspieler anbietet und ob die Partie gleichzeitig oder im Wechsel gespielt wird.`
    }

    if (locale === 'it') {
      return `I dati originali di ${name} indicano ${players} giocatori, quindi controlla se questo player offre il multiplayer e se la partita è simultanea o a turni.`
    }

    if (locale === 'zh-TW') {
      return `${name} 的原作資料標註為 ${players} 人遊戲；瀏覽器版本能否多人遊玩、是否輪流操作，以播放器實際提供的選項為準。`
    }

  if (locale === 'zh-CN') {
      return `${name} 的原作资料标注为 ${players} 人游戏；浏览器版本能否多人游玩、是否轮流操作，以播放器实际提供的选项为准。`
    }

    if (locale === 'ja') {
      return `${name} の元の作品は ${players} 人用と記載されています。${name} のブラウザー版で複数人プレイや交代プレイができるかは、プレーヤーの対応状況を確認してください。`
    }

    if (locale === 'ko') {
      return `${name}의 원작 자료에는 ${players}인 게임으로 표기되어 있습니다. ${name}의 브라우저 버전에서 여러 명이 함께 플레이하거나 번갈아 조작할 수 있는지는 플레이어의 지원 여부를 확인하세요.`
    }

    return `${name} lists ${players} players in its original game data, so check whether this browser player offers multiplayer and whether play is simultaneous or turn-based.`
  }

  if (locale === 'es') {
    return `Practica los controles de movimiento, acción y pausa de ${name} antes de una partida completa, así una pulsación de más te cuesta menos.`
  }

  if (locale === 'pt') {
    return `Pratique os controles de movimento, ação e pausa de ${name} antes de uma partida completa, assim um comando a mais custa menos.`
  }

  if (locale === 'fr') {
    return `Entraînez-vous aux commandes de déplacement, d'action et de pause de ${name} avant une partie complète, une commande de trop vous coûtera moins cher.`
  }

  if (locale === 'de') {
    return `Üben Sie vor einer ganzen Runde die Bewegung, die Aktion und die Pause von ${name}, damit sich ein Tastendruck weniger auszahlt.`
  }

  if (locale === 'it') {
    return `Prova i comandi di movimento, azione e pausa di ${name} prima di una partita completa, così una pressione in più costa meno.`
  }

  if (locale === 'zh-TW') {
    return `開始 ${name} 前先熟悉移動、攻擊和暫停等基礎操作，再進入完整關卡，可以減少誤操作。`
  }

  if (locale === 'zh-CN') {
    return `开始 ${name} 前先熟悉移动、攻击和暂停等基础操作，再进入完整关卡，可以减少误操作。`
  }

  if (locale === 'ja') {
    return `${name} 本編を始める前に、移動、攻撃、ポーズなどの基本操作を確認すると誤操作を減らせます。`
  }

  if (locale === 'ko') {
    return `${name} 본편을 시작하기 전에 이동, 공격, 일시정지 같은 기본 조작을 익혀 두면 실수가 줄어듭니다.`
  }

  return `Practise the movement, action and pause controls of ${name} before a full run, so a stray input costs you less.`
}

function groupSentences(value: string) {
  const sentences = value.match(/[^.!?。！？]+[.!?。！？]+|[^.!?。！？]+$/g)?.map(normalizeText).filter(Boolean) ?? []

  if (sentences.length < 2) {
    return value ? [value] : []
  }

  const paragraphs: Array<string> = []
  for (let index = 0; index < sentences.length; index += 2) {
    paragraphs.push(sentences.slice(index, index + 2).join(' '))
  }

  return paragraphs
}

function normalizeText(value: string | undefined) {
  return value?.replace(/\s+/g, ' ').trim() || ''
}

function uniqueTexts(values: Array<string>) {
  return [...new Set(values.map(normalizeText).filter(Boolean))]
}

function getFallbackName(locale: Locale) {
  if (locale === 'zh-TW') {
    return '這款遊戲'
  }

  if (locale === 'zh-CN') {
    return '这款游戏'
  }

  if (locale === 'ja') {
    return 'このゲーム'
  }

  if (locale === 'ko') {
    return '이 게임'
  }

  if (locale === 'es') {
    return 'este juego'
  }

  if (locale === 'pt') {
    return 'este jogo'
  }

  if (locale === 'fr') {
    return 'ce jeu'
  }

  if (locale === 'de') {
    return 'dieses Spiel'
  }

  if (locale === 'it') {
    return 'questo gioco'
  }

  return 'this game'
}
