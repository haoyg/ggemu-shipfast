import { describe, expect, it } from 'vitest'

import { getGuideCopy } from '#/lib/guides/locales'
import { Route } from './$locale.guides'

const head = Route.options.head as unknown as (context: {
  loaderData: {
    guides: Array<{ description: string; id: string; title: string }>
    locale: string
    origin: string
    ui: ReturnType<typeof getGuideCopy>['ui']
  }
  matches: Array<{ routeId: string }>
  params: { locale: string }
}) => {
  links?: Array<{ rel: string; href: string }>
  scripts?: Array<{ children?: string }>
}

const englishUi = getGuideCopy('en').ui

describe('guides index structured data', () => {
  it('lists every guide as an item of the collection page', () => {
    const result = head({
      loaderData: {
        origin: 'https://pokopie.com',
        locale: 'en',
        ui: englishUi,
        guides: [
          { id: 'browser-retro-gaming-guide', title: 'Browser Retro Gaming Guide', description: 'Start in minutes.' },
          { id: 'retro-game-controller-guide', title: 'Retro Game Controller Guide', description: 'Pick a pad.' },
        ],
      },
      matches: [{ routeId: '/$locale/guides' }],
      params: { locale: 'en' },
    })

    expect(result.links?.[0]?.href).toBe('https://pokopie.com/en/guides')
    expect(result.links?.map((link) => link.href)).toEqual([
      'https://pokopie.com/en/guides',
      'https://pokopie.com/zh-CN/guides',
      'https://pokopie.com/zh-TW/guides',
      'https://pokopie.com/en/guides',
      'https://pokopie.com/ja/guides',
      'https://pokopie.com/ko/guides',
      'https://pokopie.com/es/guides',
      'https://pokopie.com/pt/guides',
      'https://pokopie.com/fr/guides',
      'https://pokopie.com/de/guides',
      'https://pokopie.com/it/guides',
      'https://pokopie.com/en/guides',
    ])

    const schema = JSON.parse(result.scripts?.[0]?.children ?? '{}')

    expect(schema['@type']).toBe('CollectionPage')
    expect(schema.inLanguage).toBe('en')
    expect(schema.mainEntity['@type']).toBe('ItemList')
    expect(schema.mainEntity.numberOfItems).toBe(2)
    expect(schema.mainEntity.itemListElement).toEqual([
      {
        '@type': 'ListItem',
        position: 1,
        name: 'Browser Retro Gaming Guide',
        url: 'https://pokopie.com/en/guides/browser-retro-gaming-guide',
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: 'Retro Game Controller Guide',
        url: 'https://pokopie.com/en/guides/retro-game-controller-guide',
      },
    ])
  })

  it('describes the index in the language of the page', () => {
    const result = head({
      loaderData: {
        origin: 'https://pokopie.com',
        locale: 'de',
        ui: getGuideCopy('de').ui,
        guides: [],
      },
      matches: [{ routeId: '/$locale/guides' }],
      params: { locale: 'de' },
    })

    const schema = JSON.parse(result.scripts?.[0]?.children ?? '{}')

    expect(schema.inLanguage).toBe('de')
    expect(schema.name).toBe(getGuideCopy('de').ui.indexTitle)
    expect(result.links?.[0]?.href).toBe('https://pokopie.com/de/guides')
  })

  it('leaves the guide detail page to its own schema', () => {
    const result = head({
      loaderData: { origin: 'https://pokopie.com', locale: 'en', ui: englishUi, guides: [] },
      matches: [{ routeId: '/$locale/guides/$guideId' }],
      params: { locale: 'en' },
    })

    expect(result.scripts).toBeUndefined()
    expect(result.links).toBeUndefined()
  })
})
