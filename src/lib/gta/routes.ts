import type { Locale } from '#/lib/ggemu'

// The GTA collection exists in the languages the series is searched in. The
// list lives in its own module so a page that only links the collection does
// not have to ship the copy of every language.
export const gtaHubPath = '/gta-games'
export const gtaHubLocales = [
  'en',
  'zh-CN',
  'zh-TW',
  'ja',
  'ko',
  'es',
  'pt',
  'fr',
  'de',
  'it',
] as const satisfies ReadonlyArray<Locale>

export type GtaHubLocale = (typeof gtaHubLocales)[number]

export function isGtaHubLocale(locale: Locale): locale is GtaHubLocale {
  return gtaHubLocales.includes(locale as GtaHubLocale)
}

export function getGtaHubPath(locale: Locale) {
  return `/${locale}${gtaHubPath}`
}

export function getGtaHubLabel(locale: Locale) {
  if (locale === 'zh-CN') return 'GTA 游戏合集'
  if (locale === 'zh-TW') return 'GTA 遊戲合集'
  if (locale === 'ja') return 'GTA ゲーム'
  if (locale === 'ko') return 'GTA 게임'
  if (locale === 'es') return 'Juegos de GTA'
  if (locale === 'pt') return 'Jogos de GTA'
  if (locale === 'fr') return 'Jeux GTA'
  if (locale === 'de') return 'GTA-Spiele'
  if (locale === 'it') return 'Giochi GTA'

  return 'GTA Games'
}

// The PlayStation collection the CTA points at, named in the language of the page.
export function getGtaPs1Label(locale: Locale) {
  if (locale === 'zh-CN') return 'PS1 游戏'
  if (locale === 'zh-TW') return 'PS1 遊戲'
  if (locale === 'ja') return 'PS1 ゲーム'
  if (locale === 'ko') return 'PS1 게임'
  if (locale === 'es') return 'Juegos de PS1'
  if (locale === 'pt') return 'Jogos de PS1'
  if (locale === 'fr') return 'Jeux PS1'
  if (locale === 'de') return 'PS1-Spiele'
  if (locale === 'it') return 'Giochi PS1'

  return 'PS1 games'
}

// The home page sentence around the collection link, split around the link.
export function getGtaHomeIntro(locale: Locale) {
  if (locale === 'zh-CN') {
    return { before: '想直接玩开放世界？', after: '：罪恶都市与历代侠盗猎车手作品都能在浏览器里直接运行。' }
  }
  if (locale === 'zh-TW') {
    return { before: '想直接玩開放世界？', after: '：罪惡都市與歷代俠盜獵車手作品都能在瀏覽器裡直接執行。' }
  }
  if (locale === 'ja') {
    return { before: 'オープンワールドゲームをお探しのですか？', after: 'GTA: Vice City と歴代の Grand Theft Auto タイトルは、ブラウザーでそのまま動きます。' }
  }
  if (locale === 'ko') {
    return { before: '오픈 월드 게임을 찾으시나요?', after: 'GTA: Vice City와 클래식 Grand Theft Auto 타이틀을 브라우저에서 바로 플레이할 수 있습니다.' }
  }
  if (locale === 'es') {
    return { before: '¿Buscas un juego de mundo abierto?', after: 'GTA: Vice City y los clásicos de Grand Theft Auto se ejecutan directamente en el navegador.' }
  }
  if (locale === 'pt') {
    return { before: 'Procura um jogo de mundo aberto?', after: 'GTA: Vice City e os clássicos de Grand Theft Auto rodam direto no navegador.' }
  }
  if (locale === 'fr') {
    return { before: 'Vous cherchez un jeu en monde ouvert ?', after: 'GTA: Vice City et les classiques de Grand Theft Auto tournent directement dans le navigateur.' }
  }
  if (locale === 'de') {
    return { before: 'Du suchst ein Open-World-Spiel?', after: 'GTA: Vice City und die klassischen Grand-Theft-Auto-Titel laufen direkt im Browser.' }
  }
  if (locale === 'it') {
    return { before: 'Cerchi un gioco open world?', after: 'GTA: Vice City e i classici di Grand Theft Auto girano direttamente nel browser.' }
  }

  return {
    before: 'Looking for an open world?',
    after: ': GTA: Vice City and the classic Grand Theft Auto titles all run in the browser.',
  }
}
