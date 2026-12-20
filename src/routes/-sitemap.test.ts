import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { getLocalGames } from '#/lib/local-game-catalog'

const request = (url = 'https://pokopie.com/sitemap.xml') => new Request(url)
let fetchMock: ReturnType<typeof vi.fn>

beforeEach(() => {
  vi.resetModules()
  // The sitemap reads the articles of the upstream feed, and the local list
  // keeps it complete while the upstream does not answer.
  fetchMock = vi.fn().mockRejectedValue(new Error('The upstream does not answer'))
  vi.stubGlobal('fetch', fetchMock)
})

afterEach(() => {
  vi.unstubAllGlobals()
})

describe('sitemap availability', () => {
  it('builds a focused sitemap while the upstream does not answer', async () => {
    const { getSitemapResponse } = await import('./sitemap[.]xml')
    const response = await getSitemapResponse(request())
    const xml = await response.text()

    expect(response.status).toBe(200)
    expect(response.headers.get('Cache-Control')).toContain('s-maxage=86400')
    expect(response.headers.get('Cloudflare-CDN-Cache-Control')).toContain('max-age=3600')
    expect(response.headers.get('Content-Type')).toContain('application/xml')
    expect(xml).toContain('/en/games/contra-nes-1988')
    expect(xml).toContain('/zh-CN/games/roadster-rush-html5-2020')
    expect(xml).toContain('<loc>https://pokopie.com/zh-CN/games/initial-d-ps1-1998</loc>')
    expect(xml).toContain('/en/games/xiangqi-traveler-html5-2026')
    expect(xml).toContain('<loc>https://pokopie.com/en/games/the-king-of-fighters-2002-arcade-2002</loc>')
    expect(xml).toContain('<loc>https://pokopie.com/zh-CN/games/the-killing-blade-arcade-1998</loc>')
    expect(xml).not.toContain('/games/the-king-of-fighters-2002-arcade-2002/play')
    expect(xml).toContain('<loc>https://pokopie.com/en/games/crash-bandicoot-ps1-1996</loc>')
    expect(xml).toContain('<loc>https://pokopie.com/fr/games/onet-master-html5</loc>')
    expect(xml).toContain('<loc>https://pokopie.com/zh-CN/games/cadillacs-and-dinosaurs-arcade-1993</loc>')
    expect(xml).toContain('<loc>https://pokopie.com/zh-CN/games/grand-theft-auto-2-ps1-1999</loc>')
    expect(xml).toContain('<loc>https://pokopie.com/ja/games/mother-2-deluxe-snes-1994</loc>')
    expect(xml).toContain('<loc>https://pokopie.com/zh-CN/games/mahjong-chao-ji-man-guan-2-arcade-2002</loc>')
    expect(xml).toContain('<loc>https://pokopie.com/zh-CN/games/saiyuuki-world-nes-1991</loc>')
    expect(xml).toContain('<loc>https://pokopie.com/zh-CN/games/the-legend-of-the-condor-heroes-ps1-2000</loc>')
    expect(xml).toContain('<loc>https://pokopie.com/zh-CN/games/warriors-of-fate-ii-arcade-1992</loc>')
    expect(xml).toContain('<loc>https://pokopie.com/zh-CN/games/warriors-of-fate-ii-sanjiansheng-arcade-1993</loc>')
    expect(xml).toContain('<loc>https://pokopie.com/en/games/roadster-rush-html5-2020</loc>')
    expect(xml).toContain('<loc>https://pokopie.com/ja/games/onet-master-html5</loc>')
    expect(xml).toContain('<loc>https://pokopie.com/fr/games/taiko-no-tatsujin-taiko-web-html5-2011</loc>')
    expect(xml).toContain('<loc>https://pokopie.com/de/privacy-policy</loc>')
    expect(xml).toContain('<loc>https://pokopie.com/fr/terms-of-service</loc>')
    expect(xml).toContain('<loc>https://pokopie.com/it/copyright-removal</loc>')
    expect(xml).toContain('<loc>https://pokopie.com/it/ps1-compatibility</loc>')
    for (const game of getLocalGames()) {
      for (const locale of ['en', 'zh-CN']) {
        expect(xml.includes(`<loc>https://pokopie.com/${locale}/games/${game.url_slug}</loc>`), game.url_slug).toBe(true)
      }
    }
    expect(xml).toContain('/zh-CN/games/contra-nes-1988')
    expect(xml).toContain('/en/games/geometry-dash-advance-gba-2025')
    expect(xml).not.toContain('/games/naruto-rpg-gba-2003')
    expect(xml).toContain('/en/games/naruto-rpg-cn-gba-2003')
    expect(xml).not.toContain('/en/games/unreviewed-game-nes-1990')
    expect(xml).not.toMatch(/\/games\/[a-f0-9]{24}</)
  })

  it('submits the reviewed game pages in every language that has copy', async () => {
    const { getSitemapResponse } = await import('./sitemap[.]xml')
    const xml = await (await getSitemapResponse(request())).text()

    for (const locale of ['ja', 'ko', 'es', 'pt', 'fr', 'de', 'it']) {
      expect(xml, locale).toContain(`<loc>https://pokopie.com/${locale}/games/contra-nes-1988</loc>`)
      expect(xml, locale).toContain(`<loc>https://pokopie.com/${locale}/games/rhythm-heaven-nds-2008</loc>`)
    }
  })

  it('submits the catalog games in English only', async () => {
    const { getSitemapResponse } = await import('./sitemap[.]xml')
    const xml = await (await getSitemapResponse(request())).text()
    const entry = xml.split('<url>').find((item) => item.includes('<loc>https://pokopie.com/en/games/007-golden-eye-n64-1997</loc>'))

    expect(entry).toBeTruthy()
    expect(entry).toContain('<xhtml:link rel="alternate" hreflang="en" href="https://pokopie.com/en/games/007-golden-eye-n64-1997" />')
    expect(entry).toContain('<xhtml:link rel="alternate" hreflang="x-default" href="https://pokopie.com/en/games/007-golden-eye-n64-1997" />')
    expect(xml).not.toContain('/zh-CN/games/007-golden-eye-n64-1997')
    expect(xml).not.toContain('/ja/games/007-golden-eye-n64-1997')
  })

  it('submits the Mother 2 Deluxe page in every language that has copy', async () => {
    const { getSitemapResponse } = await import('./sitemap[.]xml')
    const xml = await (await getSitemapResponse(request())).text()

    for (const locale of ['zh-CN', 'zh-TW', 'en', 'ja', 'ko', 'es', 'pt', 'fr', 'de', 'it']) {
      expect(xml, locale).toContain(`<loc>https://pokopie.com/${locale}/games/mother-2-deluxe-snes-1994</loc>`)
    }
  })

  it('submits the original editorial blogs in every language', async () => {
    const { getSitemapResponse } = await import('./sitemap[.]xml')
    const xml = await (await getSitemapResponse(request())).text()

    for (const locale of ['zh-CN', 'zh-TW', 'en', 'ja', 'ko', 'es', 'pt', 'fr', 'de', 'it']) {
      expect(xml, locale).toContain(`<loc>https://pokopie.com/${locale}/blog/how-to-play-roms-in-browser</loc>`)
      expect(xml, locale).toContain(`<loc>https://pokopie.com/${locale}/blog/murdoku-beginner-solving-guide</loc>`)
      expect(xml, locale).toContain(`<loc>https://pokopie.com/${locale}/blog/geometry-dash-advance-controls-levels-practice-guide</loc>`)
    }
  })

  it('links the editorial blogs of every language to each other', async () => {
    const { getSitemapResponse } = await import('./sitemap[.]xml')
    const xml = await (await getSitemapResponse(request())).text()
    const entry = xml.split('<url>').find((item) => item.includes('<loc>https://pokopie.com/en/blog/how-to-play-roms-in-browser</loc>'))

    for (const locale of ['zh-CN', 'zh-TW', 'en', 'ja', 'ko', 'es', 'pt', 'fr', 'de', 'it']) {
      expect(entry, locale).toContain(`<xhtml:link rel="alternate" hreflang="${locale}" href="https://pokopie.com/${locale}/blog/how-to-play-roms-in-browser" />`)
    }
    expect(entry).toContain('<xhtml:link rel="alternate" hreflang="x-default" href="https://pokopie.com/en/blog/how-to-play-roms-in-browser" />')
  })

  it('submits the upstream articles in the language they are written in', async () => {
    const { getSitemapResponse } = await import('./sitemap[.]xml')
    const xml = await (await getSitemapResponse(request())).text()

    expect(xml).toContain('<loc>https://pokopie.com/en/blog/play-minecraft-in-browser</loc>')
    expect(xml).toContain('<loc>https://pokopie.com/en/blog/play-cadillacs-and-dinosaurs-online-with-friends</loc>')
    expect(xml).toContain('<loc>https://pokopie.com/en/blog/retro-horror-games-play-in-browser</loc>')
    expect(xml).toContain('<loc>https://pokopie.com/en/blog/ported2browser-games-play-classic-games-in-browser</loc>')
    // The body of an upstream article stays in the language of the article, so
    // the other languages keep their address out of the index and out of here.
    expect(xml).not.toContain('/fr/blog/play-minecraft-in-browser')
  })

  it('leaves the articles that the upstream dropped out of the sitemap', async () => {
    const { getSitemapResponse } = await import('./sitemap[.]xml')
    const xml = await (await getSitemapResponse(request())).text()

    expect(xml).not.toContain('/blog/free-online-nes-classic-games')
    expect(xml).not.toContain('/blog/classic-arcade-games-recommendations')
    expect(xml).not.toContain('/blog/top-5-nes-games-that-maxed-out-the-hardware')
  })

  it('submits the articles that the upstream publishes right away', async () => {
    fetchMock.mockResolvedValue({
      ok: true,
      json: async () => ({
        success: true,
        blogPosts: [
          {
            slug: 'a-new-upstream-article',
            title: 'A New Upstream Article',
            excerpt: 'A short summary in English.',
            created_at: '2026-12-11T04:06:57.595Z',
            updated_at: '2026-12-11T04:06:57.597Z',
          },
          {
            slug: '上游新文章',
            title: '上游新文章',
            excerpt: '一篇新的中文文章。',
            created_at: '2026-12-11T05:06:57.595Z',
            updated_at: '2026-12-11T05:06:57.597Z',
          },
          {
            slug: 'how-to-play-roms-in-browser',
            title: 'How to Play ROMs Online in Your Browser',
            excerpt: 'The article that this site publishes on its own.',
            created_at: '2026-12-11T06:06:57.595Z',
            updated_at: '2026-12-11T06:06:57.597Z',
          },
        ],
      }),
    })

    const { getSitemapResponse } = await import('./sitemap[.]xml')
    const xml = await (await getSitemapResponse(request())).text()

    expect(xml).toContain('<loc>https://pokopie.com/en/blog/a-new-upstream-article</loc>')
    expect(xml).toContain('<loc>https://pokopie.com/zh-CN/blog/%E4%B8%8A%E6%B8%B8%E6%96%B0%E6%96%87%E7%AB%A0</loc>')
    // The article that this site publishes on its own stays in its own list.
    expect(
      xml.split('<loc>https://pokopie.com/en/blog/how-to-play-roms-in-browser</loc>').length - 1,
    ).toBe(1)
  })

  it('declares one language for the upstream articles', async () => {
    const { getSitemapResponse } = await import('./sitemap[.]xml')
    const xml = await (await getSitemapResponse(request())).text()
    const entry = xml.split('<url>').find((item) => item.includes('<loc>https://pokopie.com/en/blog/play-minecraft-in-browser</loc>'))

    expect(entry).toContain('<xhtml:link rel="alternate" hreflang="en" href="https://pokopie.com/en/blog/play-minecraft-in-browser" />')
    expect(entry).toContain('<xhtml:link rel="alternate" hreflang="x-default" href="https://pokopie.com/en/blog/play-minecraft-in-browser" />')
    expect(entry).not.toContain('hreflang="zh-CN"')
  })

  it('keeps every address in the sitemap once', async () => {
    const { getSitemapResponse } = await import('./sitemap[.]xml')
    const xml = await (await getSitemapResponse(request())).text()
    const locations = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => match[1])

    expect(new Set(locations).size).toBe(locations.length)
  })

  it('keeps curated collection and guide routes', async () => {
    const { getSitemapResponse } = await import('./sitemap[.]xml')
    const xml = await (await getSitemapResponse(request())).text()

    expect(xml).toContain('/en/arcade-games')
    expect(xml).toContain('/zh-CN/nes-games')
    expect(xml).toContain('/en/guides/browser-retro-gaming-guide')
    expect(xml).toContain('/guides/brawl-stars/creator-codes')
    expect(xml).toContain('hreflang="zh-CN"')
  })

  it('submits the GTA collection in the languages it exists in', async () => {
    const { getSitemapResponse } = await import('./sitemap[.]xml')
    const xml = await (await getSitemapResponse(request())).text()

    expect(xml).toContain('<loc>https://pokopie.com/en/gta-games</loc>')
    expect(xml).toContain('<loc>https://pokopie.com/zh-CN/gta-games</loc>')
    expect(xml).toContain('<loc>https://pokopie.com/zh-TW/gta-games</loc>')
    expect(xml).toContain('<loc>https://pokopie.com/ja/gta-games</loc>')
    expect(xml).toContain('<loc>https://pokopie.com/de/gta-games</loc>')
    expect(xml).toContain('<loc>https://pokopie.com/it/gta-games</loc>')
  })

  it('submits the GTA browser guide with its own last change', async () => {
    const { getSitemapResponse } = await import('./sitemap[.]xml')
    const xml = await (await getSitemapResponse(request())).text()
    const entry = xml.split('<url>').find((item) => item.includes('<loc>https://pokopie.com/en/guides/gta-games-browser-guide</loc>'))
    const localizedEntry = xml.split('<url>').find((item) => item.includes('<loc>https://pokopie.com/zh-CN/guides/gta-games-browser-guide</loc>'))

    expect(entry).toBeTruthy()
    expect(entry).toContain('<lastmod>2026-12-06</lastmod>')
    expect(localizedEntry).toBeTruthy()
    expect(localizedEntry).toContain('<lastmod>2026-12-06</lastmod>')
  })

  it('submits the guides index and every guide in every language', async () => {
    const { getSitemapResponse } = await import('./sitemap[.]xml')
    const xml = await (await getSitemapResponse(request())).text()

    for (const locale of ['zh-CN', 'zh-TW', 'en', 'ja', 'ko', 'es', 'pt', 'fr', 'de', 'it']) {
      expect(xml, locale).toContain(`<loc>https://pokopie.com/${locale}/guides</loc>`)
      expect(xml, locale).toContain(`<loc>https://pokopie.com/${locale}/guides/browser-retro-gaming-guide</loc>`)
      expect(xml, locale).toContain(`<loc>https://pokopie.com/${locale}/guides/wasm-arcade-review</loc>`)
    }
  })

  it('lists the indexable live and rom pages for every locale', async () => {
    const { getSitemapResponse } = await import('./sitemap[.]xml')
    const xml = await (await getSitemapResponse(request())).text()

    expect(xml).toContain('<loc>https://pokopie.com/en/live</loc>')
    expect(xml).toContain('<loc>https://pokopie.com/zh-CN/live</loc>')
    expect(xml).toContain('<loc>https://pokopie.com/en/play-my-rom</loc>')
    expect(xml).toContain('<loc>https://pokopie.com/ja/play-my-rom</loc>')
  })

  it('reports the last change of the pages that carry reviewed copy', async () => {
    const { getSitemapResponse } = await import('./sitemap[.]xml')
    const xml = await (await getSitemapResponse(request())).text()
    const entryFor = (loc: string) => {
      return xml.split('<url>').find((entry) => entry.includes(`<loc>https://pokopie.com${loc}</loc>`))
    }

    expect(entryFor('/ja/games/metal-slug-arcade-1996')).toContain('<lastmod>2026-12-20</lastmod>')
    expect(entryFor('/en/games/metal-slug-arcade-1996')).toContain('<lastmod>2026-12-20</lastmod>')
    // A page that carries no reviewed copy of its own reports no change.
    expect(entryFor('/en/games/007-golden-eye-n64-1997')).not.toContain('<lastmod>')
  })

  it('declares the language of the english only pages', async () => {
    const { getSitemapResponse } = await import('./sitemap[.]xml')
    const xml = await (await getSitemapResponse(request())).text()
    const entryFor = (loc: string) => {
      return xml.split('<url>').find((entry) => entry.includes(`<loc>https://pokopie.com${loc}</loc>`))
    }

    for (const loc of [
      '/en/games/word-ladder',
      '/en/card-games-that-start-with-m',
    ]) {
      expect(entryFor(loc), loc).toContain(`<xhtml:link rel="alternate" hreflang="en" href="https://pokopie.com${loc}" />`)
      expect(entryFor(loc), loc).toContain(`<xhtml:link rel="alternate" hreflang="x-default" href="https://pokopie.com${loc}" />`)
    }
  })

  it('links the guides of every language to each other', async () => {
    const { getSitemapResponse } = await import('./sitemap[.]xml')
    const xml = await (await getSitemapResponse(request())).text()
    const entry = xml.split('<url>').find((item) => item.includes('<loc>https://pokopie.com/en/guides/browser-retro-gaming-guide</loc>'))

    for (const locale of ['zh-CN', 'zh-TW', 'en', 'ja', 'ko', 'es', 'pt', 'fr', 'de', 'it']) {
      expect(entry, locale).toContain(`<xhtml:link rel="alternate" hreflang="${locale}" href="https://pokopie.com/${locale}/guides/browser-retro-gaming-guide" />`)
    }
    expect(entry).toContain('<xhtml:link rel="alternate" hreflang="x-default" href="https://pokopie.com/en/guides/browser-retro-gaming-guide" />')
  })

  it('keeps the address of the pages that live outside the locale folders', async () => {
    const { getSitemapResponse } = await import('./sitemap[.]xml')
    const xml = await (await getSitemapResponse(request())).text()

    expect(xml).toContain('<loc>https://pokopie.com/guides/brawl-stars</loc>')
    expect(xml).toContain('<xhtml:link rel="alternate" hreflang="en" href="https://pokopie.com/guides/brawl-stars" />')
    expect(xml).not.toContain('https://pokopie.com/en/guides/brawl-stars')
  })

  it('isolates preview origins and canonicalizes production hosts', async () => {
    const { getSitemapResponse } = await import('./sitemap[.]xml')
    const canonical = await getSitemapResponse(request('http://www.pokopie.com/sitemap.xml'))
    expect(await canonical.text()).toContain('https://pokopie.com/en/games/contra-nes-1988')

    const preview = await getSitemapResponse(request('https://preview.example/sitemap.xml'))
    const xml = await preview.text()
    expect(xml).toContain('https://preview.example/en/games/contra-nes-1988')
    expect(xml).not.toContain('https://pokopie.com')
  })
})
