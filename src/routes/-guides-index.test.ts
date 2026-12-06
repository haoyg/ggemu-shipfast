import { describe, expect, it } from 'vitest'
import { Route } from './$locale.guides'

const head = Route.options.head as unknown as (context: {
  loaderData: { guides: Array<{ description: string; id: string; title: string }>; origin: string }
  matches: Array<{ routeId: string }>
  params: { locale: string }
}) => {
  links?: Array<{ rel: string; href: string }>
  scripts?: Array<{ children?: string }>
}

describe('guides index structured data', () => {
  it('lists every guide as an item of the collection page', () => {
    const result = head({
      loaderData: {
        origin: 'https://pokopie.com',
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
      'https://pokopie.com/en/guides',
      'https://pokopie.com/en/guides',
    ])

    const schema = JSON.parse(result.scripts?.[0]?.children ?? '{}')

    expect(schema['@type']).toBe('CollectionPage')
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

  it('leaves the guide detail page to its own schema', () => {
    const result = head({
      loaderData: { origin: 'https://pokopie.com', guides: [] },
      matches: [{ routeId: '/$locale/guides/$guideId' }],
      params: { locale: 'en' },
    })

    expect(result.scripts).toBeUndefined()
    expect(result.links).toBeUndefined()
  })
})
