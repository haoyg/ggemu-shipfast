import { getGgemuLocale } from '#/lib/game-embed'
import { createFileRoute } from '@tanstack/react-router'
import { useEffect, useState } from 'react'

import { SiteLayout } from '#/components/site-layout'
import { normalizeLocale } from '#/lib/i18n'
import { buildWebPageSchema } from '#/lib/page-schema'
import { getLocalizedSeoLinks, getSeoOrigin } from '#/lib/seo'
import { buildBrandedTitle } from '#/lib/home-seo'
import { buildSeoMeta } from '#/lib/seo-meta'
import { siteConfig } from '#/lib/site-config'
import { useCurrentSiteTheme } from '#/lib/use-site-theme'
import type { Locale } from '#/lib/ggemu'

const GGEMU_ORIGIN = 'https://ggemu.com'

const crossOriginIsolationHeaders = {
  'Cross-Origin-Opener-Policy': 'same-origin',
  'Cross-Origin-Embedder-Policy': 'require-corp',
  'Permissions-Policy': 'cross-origin-isolated=(self "https://ggemu.com")',
} as const

type PlayMyRomSearch = {
  isolated?: 1
}

const playMyRomCopies: Record<Locale, { title: string; description: string }> = {
  it: { title: 'Gioca la mia ROM', description: 'Carica e gioca il tuo file ROM nel giocatore integrato di POKOPIE.' },
  fr: { title: 'Jouer à ma ROM', description: 'Ouvrez votre propre fichier ROM dans le lecteur intégré de POKOPIE.' },
  de: { title: 'Meine ROM spielen', description: 'Öffne deine eigene ROM-Datei im integrierten Spieler von POKOPIE.' },
  es: {
  "title": "Jugar mi ROM",
  "description": "Carga y juega tu propio archivo ROM en el reproductor integrado de POKOPIE."
},
  pt: {
  "title": "Jogar minha ROM",
  "description": "Carregue e jogue seu arquivo ROM no player integrado do POKOPIE."
},
  'zh-TW': {
    title: '玩本地 ROM',
    description: '使用 POKOPIE 內嵌的 GGEMU 瀏覽器播放器，從目前裝置選取自己的 ROM 檔案，載入並執行受支援的遊戲。可以切換全螢幕，或使用相容的遊戲手柄進行操作。遊戲能否啟動及可用控制方式取決於檔案格式、播放器和目前裝置；請在載入後確認畫面與按鍵是否正常，再開始遊玩，並以播放器實際提供的功能為準。',
  },
  ko: {
    title: '내 ROM 실행',
    description: 'POKOPIE의 내장 플레이어로 자신의 ROM 파일을 불러와 실행하세요.',
  },
  'zh-CN': {
    title: '玩本地 ROM',
    description: '在 POKOPIE 打开 GGEMU 浏览器播放器，从当前设备选择自己的 ROM 文件，运行播放器支持的游戏。加载后可切换全屏，也可以尝试连接兼容的游戏手柄。开玩前先确认文件能正常启动，并测试方向键和动作键。可用功能取决于游戏格式、浏览器和设备，具体操作以播放器当前显示的控制菜单为准；载入前请确认文件来源与权限。',
  },
  en: {
    title: 'Play My ROM',
    description: 'Open your own ROM file in POKOPIE’s embedded GGEMU player. Run supported games in your browser, switch to fullscreen, or use a compatible gamepad.',
  },
  ja: {
    title: '自分の ROM で遊ぶ',
    description: 'POKOPIEの埋め込みプレイヤーで自分の ROM を読み込んで遊べます。',
  },
}

function validatePlayMyRomSearch(search: Record<string, unknown>): PlayMyRomSearch {
  return {
    isolated: isIsolatedSearchValue(search.isolated) ? 1 : undefined,
  }
}

function isIsolatedSearch(search: unknown) {
  return (
    Boolean(search) &&
    typeof search === 'object' &&
    isIsolatedSearchValue((search as Record<string, unknown>).isolated)
  )
}

export const Route = createFileRoute('/$locale/play-my-rom')({
  validateSearch: validatePlayMyRomSearch,
  loader: () => getSeoOrigin(),
  headers: ({ match }) =>
    isIsolatedSearch(match.search) ? crossOriginIsolationHeaders : undefined,
  head: ({ loaderData, params }) => {
    const locale = normalizeLocale(params.locale)
    const copy = playMyRomCopies[locale]

    return {
      links: loaderData
        ? getLocalizedSeoLinks({
            locale,
            origin: loaderData,
            path: '/play-my-rom',
          })
        : undefined,
      meta: buildSeoMeta({
        title: buildBrandedTitle(copy.title, siteConfig.SITE_NAME),
        description: copy.description,
        locale,
      }),
      scripts: loaderData
        ? [
            {
              type: 'application/ld+json',
              children: JSON.stringify(
                buildWebPageSchema({
                  description: copy.description,
                  locale,
                  name: copy.title,
                  origin: loaderData,
                  path: `/${locale}/play-my-rom`,
                }),
              ),
            },
          ]
        : undefined,
    }
  },
  component: PlayMyRomPage,
})

function PlayMyRomPage() {
  const { locale } = Route.useParams()
  const { isolated } = Route.useSearch()
  const lang = normalizeLocale(locale)
  const copy = playMyRomCopies[lang]
  const theme = useCurrentSiteTheme()
  const [loadedFrameSrc, setLoadedFrameSrc] = useState<string | null>(null)
  const iframeSrc = `${GGEMU_ORIGIN}/${getGgemuLocale(lang)}/play-my-rom?${buildIframeSearch(isolated === 1, theme)}`
  const isFrameLoading = loadedFrameSrc !== iframeSrc

  useEffect(() => {
    function handleMessage(event: MessageEvent) {
      if (event.origin !== GGEMU_ORIGIN || !isIsolatedMessage(event.data)) {
        return
      }

      const url = new URL(window.location.href)

      if (url.searchParams.get('isolated') === '1') {
        return
      }

      url.searchParams.set('isolated', '1')
      const nextUrl = url.toString()

      window.location.href = nextUrl
    }

    window.addEventListener('message', handleMessage)

    return () => {
      window.removeEventListener('message', handleMessage)
    }
  }, [])

  useEffect(() => {
    return () => {
      if (!window.crossOriginIsolated) {
        return
      }

      window.setTimeout(() => {
        const url = new URL(window.location.href)

        url.searchParams.delete('isolated')
        window.location.href = url.toString()
      }, 0)
    }
  }, [])

  return (
    <SiteLayout locale={lang}>
      <section className="mx-auto flex min-h-[calc(100svh-7rem)] max-w-7xl flex-col gap-5 bg-neutral px-4 py-6 text-neutral-content sm:px-6 lg:min-h-[calc(100svh-4rem)] lg:px-8">
        <header className="max-w-3xl">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-primary">POKOPIE Player</p>
          <h1 className="mt-3 text-3xl font-black leading-tight text-white sm:text-4xl">
            {copy.title}
          </h1>
          <p className="mt-2 text-sm leading-6 text-white/65 sm:text-base">
            {copy.description}
          </p>
        </header>

        <div className="relative min-h-[32rem] flex-1 overflow-hidden rounded-xl border border-white/10 bg-black shadow-2xl">
          <iframe
            allow={
              isolated === 1
                ? 'fullscreen; gamepad; autoplay; cross-origin-isolated'
                : 'fullscreen; gamepad; autoplay'
            }
            allowFullScreen
            className="absolute inset-0 h-full w-full border-0 bg-black"
            onLoad={() => setLoadedFrameSrc(iframeSrc)}
            src={iframeSrc}
            title={copy.title}
          />
          {isFrameLoading ? (
            <div
              aria-live="polite"
              className="absolute inset-0 z-10 grid place-items-center bg-neutral"
              role="status"
            >
              <span className="loading loading-spinner loading-lg text-primary" />
            </div>
          ) : null}
        </div>
      </section>
    </SiteLayout>
  )
}

function buildIframeSearch(isIsolated: boolean, theme: string) {
  const params = new URLSearchParams({
    embed: '1',
    theme,
  })

  if (isIsolated) {
    params.set('isolated', '1')
  }

  return params.toString()
}

function isIsolatedSearchValue(value: unknown) {
  return value === 1 || value === '1'
}

function isIsolatedMessage(data: unknown) {
  return (
    Boolean(data) &&
    typeof data === 'object' &&
    (data as Record<string, unknown>).type === 'isolated'
  )
}
