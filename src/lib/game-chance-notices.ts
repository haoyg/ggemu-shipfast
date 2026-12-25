import type { Locale } from './ggemu'
import { de } from './game-chance-notices/de'
import { en } from './game-chance-notices/en'
import { es } from './game-chance-notices/es'
import { fr } from './game-chance-notices/fr'
import { it } from './game-chance-notices/it'
import { ja } from './game-chance-notices/ja'
import { ko } from './game-chance-notices/ko'
import { pt } from './game-chance-notices/pt'
import { zhCN } from './game-chance-notices/zh-cn'
import { zhTW } from './game-chance-notices/zh-tw'

/**
 * A game that plays for points, chips or a pot needs a plain statement on its
 * page: the outcome that matters is decided by chance, the site takes no money
 * and there is no betting technique to practise. These are the titles of the
 * catalogue that carry such a result, so their pages carry that statement.
 */
export const chanceGameRouteIds = [
  'balatro-gba-2025',
  'balatro-html5-2024',
  'chao-ji-dou-di-zhu-arcade-2007',
  'chinese-mahjong-html5',
  'coin-pusher-html5-2024',
  'doudizhu-gcoin-html5-2013',
  'doudizhu-html5-2013',
  'ex-monopoly-gba-2004',
  'governor-of-poker-2-flash-2010',
  'governor-of-poker-flash-2005',
  'hong-kong-mahjong-html5',
  'long-hu-bang-2-arcade-1996',
  'mahjong-academy-arcade-1989',
  'mahjong-chao-ji-man-guan-2-arcade-2002',
  'mahjong-denshi-kiban-html5-1981',
  'mahjong-g-taste-arcade-2002',
  'monopoly-ds-nds-2010',
  'monopoly-gba-2004',
  'monopoly-genesis-1992',
  'monopoly-nes-1991',
  'poker-battle-html5',
  'richman-2-dos-1993',
  'richman-4-dos-1998',
  'richman-4-java-2005',
  'sanguosha-html5-2011',
  'sichuan-mahjong-html5',
  'taiwan-mahjong-16-tile-html5',
  'tarzan-chuan-tian-guan-2-arcade-1998',
  'vs-mahjong-otome-ryouran-arcade-1998',
] as const

const notices: Partial<Record<Locale, Record<string, string>>> = {
  de,
  en,
  es,
  fr,
  it,
  ja,
  ko,
  pt,
  'zh-CN': zhCN,
  'zh-TW': zhTW,
}

/**
 * The statement a money game needs. A page that already says it in its own
 * copy keeps that copy, so the note only fills the gap.
 */
export function getChanceGameNotice(routeId: string, locale: Locale) {
  return notices[locale]?.[routeId.trim().toLowerCase()]
}

export function getChanceGameNoticeRouteIds(locale?: Locale) {
  const locales = locale ? [locale] : (Object.keys(notices) as Locale[])

  return [...new Set(locales.flatMap((entry) => Object.keys(notices[entry] ?? {})))].sort()
}
