import type { BlogPost, Locale, PublicGame } from '#/lib/ggemu'
import { isEditorialBlogPost } from '#/lib/editorial-blog/meta'
import { getCanonicalPlatformName } from '#/lib/platform-aliases'
import { getPlatformDisplayName } from '#/lib/platform-names'
import { getLocaleBundle } from './i18n/registry'

export function normalizeLocale(value: unknown): Locale {
  return value === 'es' || value === 'pt' || value === 'fr' || value === 'de' || value === 'it' || value === 'en' || value === 'ja' || value === 'ko' || value === 'zh-TW' ? value : 'zh-CN'
}

export function isSupportedLocale(value: unknown): value is Locale {
  return value === 'zh-CN' || value === 'zh-TW' || value === 'es' || value === 'pt' || value === 'fr' || value === 'de' || value === 'it' || value === 'en' || value === 'ja' || value === 'ko'
}

export function formatCopy(
  template: string,
  values: Record<string, string | number>,
) {
  return template.replace(/\{(\w+)\}/g, (_, key: string) =>
    String(values[key] ?? ''),
  )
}

function requireLocaleBundle(locale: Locale) {
  const bundle = getLocaleBundle(locale)

  if (!bundle) {
    throw new Error(`Missing i18n bundle for locale "${locale}"`)
  }

  return bundle
}

export function getI18n(locale: Locale) {
  return requireLocaleBundle(locale).messages
}

export function getHomeFaqs(locale: Locale) {
  return requireLocaleBundle(locale).homeFaqs
}

export function getBlogFaqs(locale: Locale) {
  return requireLocaleBundle(locale).blogFaqs
}

export function getLocalizedBlogPostExcerpt(
  blogPost: BlogPost,
  locale: Locale,
) {
  const excerpt = sanitizeBlogExcerpt(blogPost.excerpt)

  // The editorial posts ship their own translated summary, so the generic
  // sentence below never replaces it.
  if (isEditorialBlogPost(blogPost.slug ?? '') && excerpt) {
    return excerpt
  }

  if (locale === 'fr') return `Découvrez ${blogPost.title || 'POKOPIE'} : guides et conseils pour jouer dans le navigateur.`
  if (locale === 'de') return `Entdecke ${blogPost.title || 'POKOPIE'}: Anleitungen und Tipps zum Spielen im Browser.`
  if (locale === 'it') return `Scopri ${blogPost.title || 'POKOPIE'}: guide e consigli per giocare nel browser.`
  if (locale === 'es') return `Lee la guía de ${blogPost.title || 'POKOPIE'} para descubrir juegos retro y consejos para jugar en el navegador.`
  if (locale === 'pt') return `Leia o guia de ${blogPost.title || 'POKOPIE'} para descobrir jogos retrô e dicas para jogar no navegador.`
  if (locale === 'ko') return excerpt && /[가-힣]/.test(excerpt) ? excerpt : `${blogPost.title || 'POKOPIE'}의 게임 가이드와 브라우저 플레이 팁을 읽어보세요.`

  if (locale === 'en') {
    return excerpt && !/[\u3400-\u9fff]/.test(excerpt)
      ? excerpt
      : getEnglishBlogPostFallback(blogPost)
  }

  if (excerpt && isLocalizedText(excerpt, locale)) {
    return excerpt
  }

  const title = blogPost.title?.trim() || getI18n(locale).home.blogPostFallback

  if (locale === 'ja') {
    return `POKOPIEの「${title}」を読み、ブラウザーで遊べるレトロゲーム、エミュレーター体験、関連タイトルをチェックしましょう。`
  }

  return `阅读 POKOPIE 的《${title}》，了解浏览器复古游戏、模拟器体验和相关经典作品。`
}

function sanitizeBlogExcerpt(value: string | undefined) {
  return value
    ?.replace(/!\[[^\]]*]\([^)]+\)/g, '')
    .replace(/!\[[^\]]*]\([^)]*$/g, '')
    .replace(/\[([^\]]+)]\([^)]+\)/g, '$1')
    .replace(/^#{1,6}\s*/gm, '')
    .replace(/(^|\s)#{1,6}\s+/g, '$1')
    .replace(/\*\*([^*]+)\*\*/g, '$1')
    .replace(/__(.*?)__/g, '$1')
    .replace(/`([^`]+)`/g, '$1')
    .replace(/https?:\/\/\S+/g, '')
    .replace(/\bGGEMU(?:\.com)?\b/gi, 'POKOPIE')
    .replace(/\s+/g, ' ')
    .trim()
}

function getEnglishBlogPostFallback(blogPost: BlogPost) {
  const title = blogPost.title?.trim() || 'this POKOPIE guide'

  return `Read ${title} on POKOPIE for browser retro games, emulator tips, and related classic titles.`
}

function isLocalizedText(value: string, locale: Locale) {
  if (locale === 'zh-TW') {
    return /[一-鿿]/.test(value)
  }

  if (locale === 'zh-CN') {
    return /[\u4e00-\u9fff]/.test(value)
  }

  if (locale === 'ja') {
    return /[\u3040-\u30ff\u4e00-\u9fff]/.test(value)
  }

  return true
}

const localizedPlatformLabels: Record<Locale, Record<string, string>> = {
  es: { Arcade: 'Arcade', Famicom: 'NES', 'Game Boy Advance': 'GBA', 'Game Boy': 'GB', 'Game Boy Color': 'GBC', Genesis: 'Sega Genesis', 'Nintendo 64': 'N64', 'PlayStation 1': 'PS1', 'Super Famicom': 'SNES' },
  pt: { Arcade: 'Arcade', Famicom: 'NES', 'Game Boy Advance': 'GBA', 'Game Boy': 'GB', 'Game Boy Color': 'GBC', Genesis: 'Sega Genesis', 'Nintendo 64': 'N64', 'PlayStation 1': 'PS1', 'Super Famicom': 'SNES' },
  fr: { Arcade: 'Arcade', Famicom: 'NES', 'Game Boy Advance': 'GBA', 'Game Boy': 'GB', 'Game Boy Color': 'GBC', Genesis: 'Sega Genesis', 'Nintendo 64': 'N64', 'PlayStation 1': 'PS1', 'Super Famicom': 'SNES' },
  de: { Arcade: 'Arcade', Famicom: 'NES', 'Game Boy Advance': 'GBA', 'Game Boy': 'GB', 'Game Boy Color': 'GBC', Genesis: 'Sega Genesis', 'Nintendo 64': 'N64', 'PlayStation 1': 'PS1', 'Super Famicom': 'SNES' },
  it: { Arcade: 'Arcade', Famicom: 'NES', 'Game Boy Advance': 'GBA', 'Game Boy': 'GB', 'Game Boy Color': 'GBC', Genesis: 'Sega Genesis', 'Nintendo 64': 'N64', 'PlayStation 1': 'PS1', 'Super Famicom': 'SNES' },
  en: {},
  'zh-TW': {
    Arcade: '街機',
    Famicom: '紅白機',
    'Game Boy': 'Game Boy',
    'Game Boy Advance': 'GBA',
    'Game Boy Color': 'GBC',
    Genesis: '世嘉 Genesis',
    'Master System': 'Master System',
    NES: 'NES',
    'Nintendo 64': 'N64',
    'Nintendo DS': 'Nintendo DS',
    'PlayStation 1': 'PS1',
    'PlayStation Portable': 'PSP',
    'Sega Genesis': 'Sega Genesis',
    'Super Famicom': 'SNES',
  },
  ko: { Arcade: '아케이드', Action: '액션', Adventure: '어드벤처', Cards: '카드', Educational: '교육', Famicom: 'NES', Fighting: '격투', 'Game Boy Advance': 'GBA', 'Game Boy': 'GB', 'Game Boy Color': 'GBC', Genesis: 'Sega Genesis', 'Nintendo 64': 'N64', Platform: '플랫포머', 'PlayStation 1': 'PS1', Puzzle: '퍼즐', Racing: '레이싱', Role: '롤플레잉', RPG: '롤플레잉', Shooter: '슈팅', Simulation: '시뮬레이션', Sports: '스포츠', Strategy: '전략', 'Super Famicom': 'SNES' },
  'zh-CN': {
    Arcade: '街机',
    Famicom: '红白机',
    'Game Boy': 'Game Boy',
    'Game Boy Advance': 'GBA',
    'Game Boy Color': 'GBC',
    Genesis: '世嘉 Genesis',
    'Master System': 'Master System',
    NES: 'NES',
    'Nintendo 64': 'N64',
    'Nintendo DS': 'Nintendo DS',
    'PlayStation 1': 'PS1',
    'PlayStation Portable': 'PSP',
    'Sega Genesis': 'Sega Genesis',
    'Super Famicom': 'SNES',
  },
  ja: {
    Arcade: 'アーケード',
    Famicom: 'ファミコン',
    'Game Boy': 'ゲームボーイ',
    'Game Boy Advance': 'GBA',
    'Game Boy Color': 'ゲームボーイカラー',
    Genesis: 'メガドライブ',
    'Master System': 'マスターシステム',
    NES: 'NES',
    'Nintendo 64': 'NINTENDO 64',
    'Nintendo DS': 'ニンテンドーDS',
    'PlayStation 1': 'PS1',
    'PlayStation Portable': 'PSP',
    'Sega Genesis': 'メガドライブ',
    'Super Famicom': 'スーパーファミコン',
  },
}

// The upstream catalogue uses a fixed set of genre names. Every locale spells
// all of them, otherwise a page falls back to the English label and the reader
// sees a half-translated sentence.
const localizedCategoryLabels: Record<Locale, Record<string, string>> = {
  it: { Action: 'Azione', Adventure: 'Avventura', 'Beat ’em up': 'Picchiaduro', Board: 'Da tavolo', Card: 'Carte', Cards: 'Carte', Casino: 'Casino', Casual: 'Casual', Educational: 'Educativo', Fighting: 'Combattimento', Hypercasual: 'Ipercasual', Kids: 'Bambini', Music: 'Musica', Platform: 'Piattaforme', Platformer: 'Piattaforme', Puzzle: 'Rompicapo', Racing: 'Corse', Role: 'Gioco di ruolo', Roleplaying: 'Gioco di ruolo', RPG: 'GDR', Shooter: 'Sparatutto', Simulation: 'Simulazione', Sports: 'Sport', Strategy: 'Strategia', Trivia: 'Quiz', Word: 'Parole' },
  es: { Action: 'Acción', Adventure: 'Aventura', 'Beat ’em up': 'Golpes y peleas', Board: 'Tablero', Card: 'Cartas', Cards: 'Cartas', Casino: 'Casino', Casual: 'Casual', Educational: 'Educativos', Fighting: 'Lucha', Hypercasual: 'Hipercasual', Kids: 'Niños', Music: 'Música', Platform: 'Plataformas', Platformer: 'Plataformas', Puzzle: 'Puzles', Racing: 'Carreras', Role: 'Rol', Roleplaying: 'Rol', RPG: 'Rol', Shooter: 'Disparos', Simulation: 'Simulación', Sports: 'Deportes', Strategy: 'Estrategia', Trivia: 'Trivia', Word: 'Palabras' },
  pt: { Action: 'Ação', Adventure: 'Aventura', 'Beat ’em up': 'Briga', Board: 'Tabuleiro', Card: 'Cartas', Cards: 'Cartas', Casino: 'Cassino', Casual: 'Casual', Educational: 'Educativos', Fighting: 'Luta', Hypercasual: 'Hipercasual', Kids: 'Infantil', Music: 'Música', Platform: 'Plataforma', Platformer: 'Plataforma', Puzzle: 'Quebra-cabeças', Racing: 'Corrida', Role: 'RPG', Roleplaying: 'RPG', RPG: 'RPG', Shooter: 'Tiro', Simulation: 'Simulação', Sports: 'Esportes', Strategy: 'Estratégia', Trivia: 'Trivia', Word: 'Palavras' },
  fr: { Action: 'Action', Adventure: 'Aventure', 'Beat ’em up': 'Beurk', Board: 'Plateau de jeu', Card: 'Cartes', Cards: 'Cartes', Casino: 'Casino', Casual: 'Décontracté', Educational: 'Éducatif', Fighting: 'Combat', Hypercasual: 'Hypercasual', Kids: 'Enfants', Music: 'Musique', Platform: 'Plateforme', Platformer: 'Plateforme', Puzzle: 'Réflexion', Racing: 'Course', Role: 'Jeu de rôle', Roleplaying: 'Jeu de rôle', RPG: 'Jeu de rôle', Shooter: 'Tir', Simulation: 'Simulation', Sports: 'Sport', Strategy: 'Stratégie', Trivia: 'Quiz', Word: 'Mots' },
  de: { Action: 'Action', Adventure: 'Abenteuer', 'Beat ’em up': 'Beat ’em up', Board: 'Brettspiel', Card: 'Karten', Cards: 'Karten', Casino: 'Casino', Casual: 'Casual', Educational: 'Lernspiele', Fighting: 'Kampf', Hypercasual: 'Hypercasual', Kids: 'Kinder', Music: 'Musik', Platform: 'Jump-and-Run', Platformer: 'Jump-and-Run', Puzzle: 'Rätsel', Racing: 'Rennen', Role: 'Rollenspiel', Roleplaying: 'Rollenspiel', RPG: 'Rollenspiel', Shooter: 'Shooter', Simulation: 'Simulation', Sports: 'Sport', Strategy: 'Strategie', Trivia: 'Quiz', Word: 'Wörter' },
  en: {},
  'zh-TW': {
    Action: '動作',
    Adventure: '冒險',
    Arcade: '街機',
    'Beat ’em up': '清版動作',
    Board: '棋盤',
    Card: '卡牌',
    Cards: '卡牌',
    Casino: '博彩',
    Casual: '休閒',
    Educational: '教育',
    Fighting: '格鬥',
    Hypercasual: '極簡休閒',
    Kids: '兒童',
    Music: '音樂',
    Platform: '平臺跳躍',
    Platformer: '平臺跳躍',
    Puzzle: '益智',
    Racing: '競速',
    Role: '角色扮演',
    Roleplaying: '角色扮演',
    RPG: '角色扮演',
    Shooter: '射擊',
    Simulation: '模擬',
    Sports: '體育',
    Strategy: '策略',
    Trivia: '問答',
    Word: '文字',
  },
  ko: { Arcade: '아케이드', Action: '액션', Adventure: '어드벤처', 'Beat ’em up': '벨트 액션', Board: '보드', Card: '카드', Cards: '카드', Casino: '카지노', Casual: '캐주얼', Educational: '교육', Famicom: 'NES', Fighting: '격투', 'Game Boy Advance': 'GBA', Genesis: 'Sega Genesis', Hypercasual: '하이퍼캐주얼', Kids: '키즈', Music: '음악', 'Nintendo 64': 'N64', Platform: '플랫포머', Platformer: '플랫포머', 'PlayStation 1': 'PS1', Puzzle: '퍼즐', Racing: '레이싱', Role: '롤플레잉', Roleplaying: '롤플레잉', RPG: '롤플레잉', Shooter: '슈팅', Simulation: '시뮬레이션', Sports: '스포츠', Strategy: '전략', 'Super Famicom': 'SNES', Trivia: '퀴즈', Word: '워드' },
  'zh-CN': {
    Action: '动作',
    Adventure: '冒险',
    Arcade: '街机',
    'Beat ’em up': '清版动作',
    Board: '棋盘',
    Cards: '卡牌',
    Card: '卡牌',
    Casino: '棋牌',
    Casual: '休闲',
    Roleplaying: '角色扮演',
    Trivia: '问答',
    Educational: '教育',
    Hypercasual: '极简休闲',
    Kids: '儿童',
    Fighting: '格斗',
    Music: '音乐',
    Platform: '平台跳跃',
    Platformer: '平台跳跃',
    Puzzle: '益智',
    Racing: '竞速',
    Role: '角色扮演',
    RPG: '角色扮演',
    Shooter: '射击',
    Simulation: '模拟',
    Sports: '体育',
    Strategy: '策略',
    Word: '文字',
  },
  ja: {
    Action: 'アクション',
    Adventure: 'アドベンチャー',
    Arcade: 'アーケード',
    'Beat ’em up': 'ベルトスクロールアクション',
    Board: 'ボードゲーム',
    Card: 'カード',
    Cards: 'カード',
    Casino: 'カジノ',
    Casual: 'カジュアル',
    Educational: '教育',
    Fighting: '格闘',
    Hypercasual: 'ハイパーカジュアル',
    Kids: 'キッズ',
    Music: '音楽',
    Platform: 'プラットフォーム',
    Platformer: '横スクロールアクション',
    Puzzle: 'パズル',
    Racing: 'レース',
    Role: 'ロールプレイング',
    Roleplaying: 'ロールプレイング',
    RPG: 'ロールプレイング',
    Shooter: 'シューティング',
    Simulation: 'シミュレーション',
    Sports: 'スポーツ',
    Strategy: 'ストラテジー',
    Trivia: 'クイズ',
    Word: 'ワードゲーム',
  },
}

export function getLocalizedPlatformLabel(value: string | undefined, locale: Locale) {
  const name = value?.trim()

  if (!name) {
    return ''
  }

  const labels = localizedPlatformLabels[locale]
  const canonical = getCanonicalPlatformName(name)

  // Local games spell a platform the local way, so fall back to the canonical
  // upstream name to find the same translation, then to the site display name.
  return labels[name] ?? labels[canonical] ?? getPlatformDisplayName(canonical)
}

export function getLocalizedCategoryLabel(value: string | undefined, locale: Locale) {
  const name = value?.trim()

  if (!name) {
    return ''
  }

  return localizedCategoryLabels[locale][name] ?? name
}

export function getLocalizedCategoryLabels(
  values: Array<string> | undefined,
  locale: Locale,
) {
  return (
    values
      ?.map((value) => getLocalizedCategoryLabel(value, locale))
      .filter(Boolean) ?? []
  )
}

export function getGameDetailFaqs(game: PublicGame, locale: Locale) {
  const name = game.name?.trim() || getFallbackGameName(locale)
  const platform = getLocalizedPlatformLabel(game.platform, locale)
  const developer = game.developer?.trim()
  const category = getLocalizedCategoryLabels(game.categories, locale)[0]

  // The answers carry the title of the page, so a reader who lands on one
  // question from the search results still sees which game it is about.
  if (locale === 'fr') return [
    { question: `Peut-on jouer à ${name} en ligne ?`, answer: `Oui : ouvrez la page de ${name}, puis sélectionnez Jouer pour lancer la version prise en charge dans votre navigateur.` },
    { question: `Faut-il télécharger ${name} ?`, answer: `Non : ${name} se lance sans émulateur séparé, le lecteur charge le jeu directement dans le navigateur.` },
    { question: `Sur quelle plateforme et dans quel genre se classe ${name} ?`, answer: `${name}${platform ? ` est un jeu ${platform}` : ' est un jeu jouable dans le navigateur'}${category ? ` classé dans la catégorie ${category}` : ''}. La section Détails de la page ${name} reprend les autres informations disponibles.` },
    { question: `Peut-on jouer à ${name} sur mobile ?`, answer: getGameDeviceFaqAnswer(game, locale, name) },
  ]
  if (locale === 'de') return [
    { question: `Kann ich ${name} online spielen?`, answer: `Ja: öffne die Seite von ${name} und wähle Spielen, um die unterstützte Version im Browser zu starten.` },
    { question: `Muss ich ${name} herunterladen?`, answer: `Nein: ${name} braucht keinen separaten Emulator, der Player lädt das Spiel direkt im Browser.` },
    { question: `Für welche Plattform und welches Genre ist ${name}?`, answer: `${name}${platform ? ` ist ein ${platform}-Spiel` : ' ist ein Browser-Spiel'}${category ? ` aus der Kategorie ${category}` : ''}. Weitere Angaben zu ${name} stehen im Bereich Details.` },
    { question: `Kann ich ${name} auf einem Mobilgerät spielen?`, answer: getGameDeviceFaqAnswer(game, locale, name) },
  ]
  if (locale === 'it') return [
    { question: `Posso giocare a ${name} online?`, answer: `Sì: apri la pagina di ${name} e seleziona Gioca per avviare nel browser la versione supportata.` },
    { question: `Devo scaricare ${name}?`, answer: `No: per ${name} non serve installare un emulatore separato, il player carica il gioco direttamente nel browser.` },
    { question: `Qual è la piattaforma o il genere di ${name}?`, answer: `${name}${platform ? ` è un gioco per ${platform}` : ' è un gioco eseguibile nel browser'}${category ? ` della categoria ${category}` : ''}. Gli altri dati disponibili su ${name} sono indicati nella sezione Dettagli.` },
    { question: `Posso giocare a ${name} su un dispositivo mobile?`, answer: getGameDeviceFaqAnswer(game, locale, name) },
  ]
  if (locale === 'es') return [
    { question: `¿Puedo jugar a ${name} online?`, answer: `Sí: abre la página de ${name} y pulsa Jugar para iniciar en el navegador la versión compatible.` },
    { question: `¿Tengo que descargar ${name}?`, answer: `No: para ${name} no necesitas instalar un emulador aparte, el reproductor carga el juego directamente en el navegador.` },
    { question: `¿De qué plataforma o género es ${name}?`, answer: `${name}${platform ? ` es un juego de ${platform}` : ' es un juego para navegador'}${category ? ` de la categoría ${category}` : ''}. La sección de detalles de ${name} muestra los demás datos disponibles.` },
    { question: `¿Puedo jugar a ${name} en un móvil?`, answer: getGameDeviceFaqAnswer(game, locale, name) },
  ]
  if (locale === 'pt') return [
    { question: `Posso jogar ${name} online?`, answer: `Sim: abra a página de ${name} e pressione Jogar para iniciar no navegador a versão compatível.` },
    { question: `Preciso baixar ${name}?`, answer: `Não: para ${name} você não precisa instalar um emulador separado, o player carrega o jogo diretamente no navegador.` },
    { question: `Qual é a plataforma ou o gênero de ${name}?`, answer: `${name}${platform ? ` é um jogo de ${platform}` : ' é um jogo para navegador'}${category ? ` da categoria ${category}` : ''}. A seção de detalhes de ${name} mostra as outras informações disponíveis.` },
    { question: `Posso jogar ${name} no celular?`, answer: getGameDeviceFaqAnswer(game, locale, name) },
  ]
  if (locale === 'ko') return [
    { question: `${name}을 온라인으로 플레이할 수 있나요?`, answer: `${name}은 게임 페이지의 플레이 버튼을 누르면 브라우저에서 바로 시작할 수 있고, 게임 내 언어는 웹사이트 언어와 다를 수 있습니다.` },
    { question: `${name}을 위한 별도 설치가 필요한가요?`, answer: `${name}은 별도 에뮬레이터 설치 없이 브라우저가 게임 데이터를 불러옵니다.` },
    { question: `${name}은 어떤 플랫폼의 게임인가요?`, answer: `${name}은 ${platform ? `${platform} 플랫폼` : '클래식'} 게임입니다${category ? ` · ${category}` : ''}. ${name}과 비슷한 작품은 관련 게임 목록에서 찾아보세요.` },
    { question: `${name}은 모바일에서도 플레이할 수 있나요?`, answer: getGameDeviceFaqAnswer(game, locale, name) },
  ]

  if (locale === 'zh-TW') {
    return [
      {
        question: `${name} 可以在線玩嗎？`,
        answer: `可以，${name} 可以直接在瀏覽器中在線遊玩，打開頁面後點擊開始遊戲即可，不需要先安裝模擬器。`,
      },
      {
        question: `玩 ${name} 需要下載文件嗎？`,
        answer: `不需要下載任何檔案，${name} 支援免下載遊玩，遊戲會在瀏覽器中啟動，適合快速體驗經典復古遊戲。`,
      },
      {
        question: `${name} 屬於什麼平臺或類型？`,
        answer: `${name}${platform ? ` 是 ${platform} 平臺遊戲` : ' 是一款復古遊戲'}${category ? `，類型包含 ${category}` : ''}。你也可以從 ${name} 的頁面通過平臺、類型和相關遊戲繼續查找類似作品。`,
      },
      {
        question: `${name} 適合在哪些設備上游玩？`,
        answer: getGameDeviceFaqAnswer(game, locale, name),
      },
      ...(developer
        ? [
            {
              question: `${name} 的開發商是誰？`,
              answer: `${name} 的開發商信息為 ${developer}。如果你喜歡 ${name}，可以繼續瀏覽同開發商或同類型的相關遊戲。`,
            },
          ]
        : []),
    ]
  }

  if (locale === 'zh-CN') {
    return [
      {
        question: `${name} 可以在线玩吗？`,
        answer: `可以，${name} 可以直接在浏览器中在线游玩，打开页面后点击开始游戏即可，不需要先安装模拟器。`,
      },
      {
        question: `玩 ${name} 需要下载文件吗？`,
        answer: `不需要下载任何文件，${name} 支持免下载游玩，游戏会在浏览器中启动，适合快速体验经典复古游戏。`,
      },
      {
        question: `${name} 属于什么平台或类型？`,
        answer: `${name}${platform ? ` 是 ${platform} 平台游戏` : ' 是一款复古游戏'}${category ? `，类型包含 ${category}` : ''}。你也可以从 ${name} 的页面通过平台、类型和相关游戏继续查找类似作品。`,
      },
      {
        question: `${name} 适合在哪些设备上游玩？`,
        answer: getGameDeviceFaqAnswer(game, locale, name),
      },
      ...(developer
        ? [
            {
              question: `${name} 的开发商是谁？`,
              answer: `${name} 的开发商信息为 ${developer}。如果你喜欢 ${name}，可以继续浏览同开发商或同类型的相关游戏。`,
            },
          ]
        : []),
    ]
  }

  if (locale === 'ja') {
    return [
      {
        question: `${name} はオンラインで遊べますか？`,
        answer: `はい、${name} はブラウザーで直接プレイでき、ゲームページを開いてプレイボタンを押すだけで始められます。`,
      },
      {
        question: `${name} を遊ぶためにダウンロードは必要ですか？`,
        answer: `${name} のダウンロードは不要で、ブラウザー内でそのまま起動できます。`,
      },
      {
        question: `${name} はどのプラットフォームまたはジャンルのゲームですか？`,
        answer: `${name}${platform ? ` は ${platform} のゲームで` : ' はレトロゲームで'}${category ? `、ジャンルには ${category} が含まれます` : ''}。${name} と似た作品は、関連ゲーム一覧から探せます。`,
      },
      {
        question: `${name} はどの端末で遊べますか？`,
        answer: getGameDeviceFaqAnswer(game, locale, name),
      },
      ...(developer
        ? [
            {
              question: `${name} の開発元はどこですか？`,
              answer: `${name} の開発元情報は ${developer} です。${name} と同じ開発元や同じジャンルの関連ゲームも確認できます。`,
            },
          ]
        : []),
    ]
  }

  return [
    {
      question: `Can I play ${name} online?`,
      answer: `Yes: you can play ${name} directly in your browser by opening the game page and clicking play, without setting up an emulator first.`,
    },
    {
      question: `Do I need to download anything to play ${name}?`,
      answer: `No: ${name} is available as a no-download browser game, so you can start playing without installing extra software or downloading files.`,
    },
    {
      question: `What platform or genre is ${name}?`,
      answer: `${name}${platform ? ` is a ${platform} game` : ' is a retro game'}${category ? ` in the ${category} category` : ''}. The platform, genre, and related games sections of the ${name} page lead you to similar titles.`,
    },
    {
      question: `What devices can run ${name}?`,
      answer: getGameDeviceFaqAnswer(game, locale, name),
    },
    ...(developer
      ? [
          {
            question: `Who developed ${name}?`,
            answer: `${name} is listed with developer information for ${developer}. The ${name} page also links to related games from the same developer or genre.`,
          },
        ]
      : []),
  ]
}

function getGameDeviceFaqAnswer(game: PublicGame, locale: Locale, name: string) {
  const desktopOnly = game.play_device === 1

  if (locale === 'fr') return desktopOnly
    ? `La version intégrée de ${name} est indiquée comme compatible avec les ordinateurs. Le lecteur de ${name} n'annonce donc pas de prise en charge des commandes tactiles.`
    : `Pour ${name}, la compatibilité mobile et les commandes tactiles dépendent du jeu et du lecteur ; vérifiez les commandes affichées après le lancement de ${name}.`
  if (locale === 'de') return desktopOnly
    ? `Die eingebettete Version von ${name} ist für Desktop-Computer ausgewiesen. Der Player von ${name} sichert deshalb keine Touch-Steuerung zu.`
    : `Bei ${name} hängen mobile Kompatibilität und Touch-Steuerung vom Spiel und Player ab ; prüfe nach dem Start von ${name} die angezeigten Bedienelemente.`
  if (locale === 'it') return desktopOnly
    ? `La versione integrata di ${name} è indicata per computer desktop. Per ${name} i controlli touch non sono garantiti.`
    : `Per ${name} la compatibilità mobile e i controlli touch dipendono dal gioco e dal player ; controlla i comandi mostrati dopo aver avviato ${name}.`
  if (locale === 'es') return desktopOnly
    ? `La versión integrada de ${name} está indicada para ordenadores. En ${name} no se garantiza la disponibilidad de controles táctiles.`
    : `En ${name} la compatibilidad móvil y los controles táctiles dependen del juego y del reproductor ; comprueba los controles visibles después de iniciar ${name}.`
  if (locale === 'pt') return desktopOnly
    ? `A versão integrada de ${name} é indicada para computadores. Em ${name} a disponibilidade de controles por toque não é garantida.`
    : `Em ${name} a compatibilidade com celular e os controles por toque dependem do jogo e do player ; confira os controles exibidos depois de iniciar ${name}.`
  if (locale === 'zh-TW') return desktopOnly
    ? `${name} 的站內嵌入版本標記為僅支持電腦，請勿假設手機上提供觸控按鍵。`
    : `${name} 是否支持手機和觸控操作取決於遊戲與播放器，請在啟動後查看實際顯示的控制按鍵。`
  if (locale === 'zh-CN') return desktopOnly
    ? `${name} 的站内嵌入版本标记为仅支持电脑，请不要假设手机上提供触控按键。`
    : `${name} 是否支持手机和触控操作取决于游戏与播放器，请在启动后查看实际显示的控制按键。`
  if (locale === 'ja') return desktopOnly
    ? `${name} の埋め込み版はデスクトップ向けと表示されており、タッチ操作には対応しているとは限りません。`
    : `${name} のモバイル対応とタッチ操作はゲームとプレイヤーによって異なります。${name} を起動した後に表示される操作ボタンも確認してください。`
  if (locale === 'ko') return desktopOnly
    ? `${name}의 임베드 버전은 데스크톱용으로 표시되며, 터치 조작은 지원된다고 보장할 수 없습니다.`
    : `${name}의 모바일 호환성과 터치 조작은 게임과 플레이어에 따라 다릅니다. ${name}을 실행한 뒤 표시되는 조작 버튼을 확인하세요.`

  return desktopOnly
    ? `The embedded version of ${name} is marked for desktop computers, and touch controls are not guaranteed.`
    : `For ${name}, mobile compatibility and touch controls depend on the game and the player, so check the controls shown after it starts.`
}

function getFallbackGameName(locale: Locale) {
  if (locale === 'es') return 'este juego'
  if (locale === 'pt') return 'este jogo'
  if (locale === 'zh-TW') {
    return '這款遊戲'
  }

  if (locale === 'zh-CN') {
    return '这款游戏'
  }

  if (locale === 'ja') {
    return 'このゲーム'
  }

  return 'this game'
}

function compactText(value: string) {
  return value.replace(/\s+/g, ' ').trim()
}

export function truncateText(value: string, maxLength: number) {
  if (value.length <= maxLength) {
    return value
  }

  const clipped = value.slice(0, maxLength - 3)
  // The snippet ends at a word break, so it never stops in the middle of a
  // word. Text without spaces keeps the hard cut.
  const wordBreak = clipped.lastIndexOf(' ')
  const text = wordBreak > 0 ? clipped.slice(0, wordBreak) : clipped

  return `${text.trim()}...`
}

function buildEnglishGameDescription(
  name: string,
  platform: string,
  baseDescription: string,
) {
  const pageContext = `Play ${name}${platform ? ` for ${platform}` : ''} online, review the controls and compatibility, and find related games before opening the browser player.`

  if (!baseDescription) return truncateText(pageContext, 155)
  if (baseDescription.length >= 120) return truncateText(baseDescription, 155)

  const separator = /[.!?]$/.test(baseDescription) ? ' ' : '. '
  return truncateText(`${baseDescription}${separator}${pageContext}`, 155)
}

export function buildGameDetailSeo(game: PublicGame, locale: Locale) {
  const name = game.name?.trim() || 'Retro Game'
  const platform = getLocalizedPlatformLabel(game.platform, locale)
  const year = game.released_year?.trim()
  const categoryText = getLocalizedCategoryLabels(game.categories, locale)
    .slice(0, 3)
    .join(', ')
  const baseDescription = game.description ? compactText(game.description) : ''
  const localizedDescription = getGameDetailSummary(game, locale)

  if (locale === 'fr' || locale === 'de' || locale === 'it') return { title: `${name} ${locale === 'fr' ? 'en ligne' : 'online'} | POKOPIE`, description: truncateText(localizedDescription, 155), keywords: [name, platform, categoryText].filter(Boolean).join(', ') }
  if (locale === 'es' || locale === 'pt') return { title: `${name} online | POKOPIE`, description: truncateText(localizedDescription, 155), keywords: [name, platform, getI18n(locale).homeSeo.keywords].filter(Boolean).join(', ') }
  if (locale === 'ko') return { title: `${name} 온라인 게임 | ${platform || 'POKOPIE'}`, description: truncateText(localizedDescription, 155), keywords: [name, platform, '레트로 게임', '브라우저 게임'].filter(Boolean).join(', ') }

  if (locale === 'zh-TW') {
    return {
      title: [`${name} 在線玩`, platform, year, '瀏覽器免下載']
        .filter(Boolean)
        .join(' | '),
      description: truncateText(localizedDescription, 155),
      keywords: [
        `${name} 在線玩`,
        `${name} online`,
        platform ? `${platform} 遊戲在線玩` : '',
        categoryText,
        '復古遊戲',
        '瀏覽器遊戲',
        '免下載遊戲',
      ]
        .filter(Boolean)
        .join(', '),
    }
  }

  if (locale === 'zh-CN') {
    return {
      title: [`${name} 在线玩`, platform, year, '浏览器免下载']
        .filter(Boolean)
        .join(' | '),
      description: truncateText(localizedDescription, 155),
      keywords: [
        `${name} 在线玩`,
        `${name} online`,
        platform ? `${platform} 游戏在线玩` : '',
        categoryText,
        '复古游戏',
        '浏览器游戏',
        '免下载游戏',
      ]
        .filter(Boolean)
        .join(', '),
    }
  }

  if (locale === 'ja') {
    return {
      title: [`${name} をオンラインでプレイ`, platform, year, 'ダウンロード不要']
        .filter(Boolean)
        .join(' | '),
      description: truncateText(localizedDescription, 155),
      keywords: [
        `${name} オンライン`,
        `${name} play online`,
        platform ? `${platform} ゲーム` : '',
        categoryText,
        'レトロゲーム',
        'ブラウザーゲーム',
        'ダウンロード不要',
      ]
        .filter(Boolean)
        .join(', '),
    }
  }

  return {
    title: [`Play ${name} Online`, platform, year, 'No Download']
      .filter(Boolean)
      .join(' | '),
    description: buildEnglishGameDescription(name, platform, baseDescription),
    keywords: [
      `play ${name} online`,
      `${name} browser game`,
      platform ? `${platform} games online` : '',
      categoryText,
      'retro games online',
      'no download games',
      'browser emulator games',
    ]
      .filter(Boolean)
      .join(', '),
  }
}

export function getGameDetailSummary(game: PublicGame, locale: Locale) {
  const name = game.name?.trim() || getFallbackGameName(locale)
  const platform = getLocalizedPlatformLabel(game.platform, locale)
  const baseDescription = game.description ? compactText(game.description) : ''
  const categories = getLocalizedCategoryLabels(game.categories, locale).slice(0, 2)
  const year = game.released_year?.trim()

  // Every sentence of the summary names the game. The summary is the first
  // thing a reader sees, and a sentence without the title would be the same
  // line on every page of the catalogue.
  if (locale === 'fr') return `Jouez à ${name}${platform ? ` (${platform})` : ''} dans votre navigateur. La page de ${name} présente ${categories.length ? `son genre (${categories.join(', ')})` : 'la présentation du jeu'}, les commandes et des titres similaires, et la compatibilité dépend du lecteur et de votre appareil.`
  if (locale === 'de') return `Spiele ${name}${platform ? ` (${platform})` : ''} im Browser. Auf der Seite zu ${name} stehen ${categories.length ? `das Genre (${categories.join(', ')})` : 'die Beschreibung des Spiels'}, die Steuerung und ähnliche Titel, und die Kompatibilität hängt vom Spieler und deinem Gerät ab.`
  if (locale === 'it') return `Gioca a ${name}${platform ? ` (${platform})` : ''} nel browser. Nella pagina di ${name} trovi ${categories.length ? `il genere (${categories.join(', ')})` : 'la descrizione del gioco'}, i comandi e titoli simili, mentre la compatibilità dipende dal giocatore e dal dispositivo.`
  if (locale === 'es') return `Juega a ${name}${platform ? ` (${platform})` : ''} en tu navegador sin instalar un emulador. En la página de ${name} encontrarás ${categories.length ? `su género (${categories.join(', ')})` : 'la descripción del juego'}, los controles y otros juegos relacionados, además de la compatibilidad con tu dispositivo.`
  if (locale === 'pt') return `Jogue ${name}${platform ? ` (${platform})` : ''} no navegador sem instalar um emulador. Na página de ${name} você confere ${categories.length ? `o gênero (${categories.join(', ')})` : 'a descrição do jogo'}, os controles e outros jogos relacionados, além da compatibilidade do dispositivo.`
  if (locale === 'ko') return `${name}${platform ? ` (${platform})` : ''}을 브라우저에서 즐기세요. ${name} 페이지에서 ${categories.length ? `장르(${categories.join(', ')})` : '게임 설명'}와 조작법, 기기 호환성 및 관련 게임을 확인할 수 있습니다.`

  if (locale === 'zh-TW') {
    return compactText(
      `在線遊玩 ${name}${platform ? `（${platform}）` : ''}。${name} 的頁面提供${categories.length ? `${categories.join('、')} 類型介紹` : '遊戲介紹'}、操作說明與相關作品，裝置與功能支援以實際播放器為準。`,
    )
  }

  if (locale === 'zh-CN') {
    return compactText(
      `在线游玩 ${name}${platform ? `（${platform}）` : ''}${year && /^\d{4}$/.test(year) ? `（${year} 年发行）` : ''}。${name} 的页面提供${categories.length ? `${categories.join('、')} 类型介绍` : '游戏介绍'}、操作说明与相关作品，设备与功能支持以实际播放器为准。`,
    )
  }

  if (locale === 'ja') {
    return compactText(
      `${name}${platform ? `（${platform}）` : ''}のゲーム紹介と操作方法を確認できます。${name} のページでは${categories.length ? `ジャンル（${categories.join('・')}）` : 'ゲームの概要'}や関連タイトルも確認でき、端末や機能への対応は実際のプレイヤーで確認してください。`,
    )
  }

  return (
    baseDescription ||
    `Play ${name}${platform ? ` for ${platform}` : ''} online in your browser, with no download required.`
  )
}

export function getGameDetailKeywordText(game: PublicGame, locale: Locale) {
  const name = game.name?.trim() || getFallbackGameName(locale)
  const platform = getLocalizedPlatformLabel(game.platform, locale)

  if (locale === 'ko') return [name, platform, '레트로 게임', '브라우저 게임', 'POKOPIE'].filter(Boolean).join(', ')

  if (locale === 'zh-TW') {
    return [
      `${name} 在線玩`,
      platform ? `${platform} 復古遊戲` : '',
      '瀏覽器遊戲',
      '免下載',
      'POKOPIE',
    ]
      .filter(Boolean)
      .join(', ')
  }

  if (locale === 'zh-CN') {
    return [
      `${name} 在线玩`,
      platform ? `${platform} 复古游戏` : '',
      '浏览器游戏',
      '免下载',
      'POKOPIE',
    ]
      .filter(Boolean)
      .join(', ')
  }

  if (locale === 'ja') {
    return [
      `${name} オンライン`,
      platform ? `${platform} レトロゲーム` : '',
      'ブラウザーゲーム',
      'ダウンロード不要',
      'POKOPIE',
    ]
      .filter(Boolean)
      .join(', ')
  }

  return game.keywords?.trim() || buildGameDetailSeo(game, locale).keywords
}

export function getGameDetailHowToPlay(game: PublicGame, locale: Locale) {
  const name = game.name?.trim() || getFallbackGameName(locale)
  const platform = getLocalizedPlatformLabel(game.platform, locale)
  const baseHowToPlay = game.how_to_play ? compactText(game.how_to_play) : ''

  // The guide names the game in every sentence, because the same guide shape
  // would otherwise appear unchanged on every page of the catalogue.
  if (locale === 'fr') return `Pour jouer à ${name}, cliquez sur Jouer puis sur la zone de jeu ; les commandes se règlent dans le menu du lecteur, et les fonctions disponibles dépendent du jeu.`
  if (locale === 'de') return `Klicke bei ${name} auf Jetzt spielen und dann in das Spielfenster ; die Steuerung prüfst du im Spielermenü, und die verfügbaren Funktionen hängen vom Spiel ab.`
  if (locale === 'it') return `Per giocare a ${name} premi Gioca e poi fai clic nell’area del gioco ; i comandi si controllano nel menu del giocatore, e le funzioni disponibili dipendono dal gioco.`
  if (locale === 'es') return `Para jugar a ${name}, pulsa Jugar ahora, selecciona Iniciar en el reproductor y haz clic en la pantalla del juego ; consulta los botones, el mando y las opciones de guardado en el menú del reproductor.`
  if (locale === 'pt') return `Para jogar ${name}, pressione Jogar agora, selecione Iniciar no player e clique na tela do jogo ; confira os botões, o controle e as opções de salvamento no menu do player.`

  if (locale === 'ko') return `${name}의 플레이 버튼을 누르고 플레이어에 Start가 표시되면 선택하세요. ${name}은 키보드나 지원되는 터치 버튼으로 조작하며, 실제 키 설정과 저장 옵션은 플레이어 메뉴에서 확인하세요.`

  if (locale === 'zh-TW') {
    return compactText(
      `點擊“開始遊戲”即可在瀏覽器中啟動 ${name}${platform ? `（${platform}）` : ''}。${name} 可用鍵盤或手柄依照頁面內模擬器的提示操作；如需調整按鍵、保存進度或切換全屏，請在進入 ${name} 後使用模擬器菜單。`,
    )
  }

  if (locale === 'zh-CN') {
    return compactText(
      `点击“开始游戏”即可在浏览器中启动 ${name}${platform ? `（${platform}）` : ''}。${name} 可用键盘或手柄按照页面内模拟器的提示操作；如需调整按键、保存进度或切换全屏，请在进入 ${name} 后使用模拟器菜单。`,
    )
  }

  if (locale === 'ja') {
    return compactText(
      `「プレイ」を押すと、${name}${platform ? `（${platform}）` : ''} がブラウザーで起動します。キーボードまたはゲームパッドで ${name} を操作し、キー設定、セーブ、全画面表示はゲーム画面内のエミュレーターメニューから調整できます。`,
    )
  }

  return (
    baseHowToPlay ||
    `Select Play to launch ${name}${platform ? ` for ${platform}` : ''} in your browser, then use the emulator menu to adjust the controls, save progress, or enter fullscreen mode.`
  )
}
