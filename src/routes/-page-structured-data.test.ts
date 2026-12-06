import { describe, expect, it } from 'vitest'

import { buildPs1CompatibilityHead } from '#/lib/compatibility/head'
import type { Ps1CompatibilityCopy } from '#/lib/compatibility/types'
import { Route as AboutRoute } from './$locale.about'
import { Route as BlogRoute } from './$locale.blog'
import { Route as PrivacyRoute } from './$locale.privacy-policy'

type HeadResult = {
  scripts?: Array<{ children?: string }>
}

function parseSchema(result: HeadResult, index = 0) {
  return JSON.parse(result.scripts?.[index]?.children ?? '{}')
}

const aboutCopy = {
  description: 'POKOPIE explains how the retro game catalog works.',
  keywords: 'about, pokopie',
  title: 'About POKOPIE',
}

describe('about page structured data', () => {
  it('describes the page and the publisher', () => {
    const head = AboutRoute.options.head as unknown as (context: {
      loaderData: { copy: typeof aboutCopy; origin: string }
      params: { locale: string }
    }) => HeadResult
    const result = head({
      loaderData: { copy: aboutCopy, origin: 'https://pokopie.com' },
      params: { locale: 'en' },
    })
    const schema = parseSchema(result)

    expect(schema['@type']).toBe('AboutPage')
    expect(schema.name).toBe('About POKOPIE')
    expect(schema.url).toBe('https://pokopie.com/en/about')
    expect(schema.inLanguage).toBe('en')
    expect(schema.publisher).toEqual({
      '@id': 'https://pokopie.com/#organization',
      '@type': 'Organization',
      logo: {
        '@type': 'ImageObject',
        url: 'https://pokopie.com/logo.png',
      },
      name: 'POKOPIE',
      url: 'https://pokopie.com',
    })
  })
})

describe('legal page structured data', () => {
  it('describes the privacy policy page', () => {
    const head = PrivacyRoute.options.head as unknown as (context: {
      loaderData: { copy: { description: string; title: string }; origin: string }
      params: { locale: string }
    }) => HeadResult
    const result = head({
      loaderData: {
        copy: { description: 'How POKOPIE handles visitor data.', title: 'Privacy Policy' },
        origin: 'https://pokopie.com',
      },
      params: { locale: 'zh-CN' },
    })
    const schema = parseSchema(result)

    expect(schema['@type']).toBe('WebPage')
    expect(schema.url).toBe('https://pokopie.com/zh-CN/privacy-policy')
    expect(schema.inLanguage).toBe('zh-CN')
  })
})

describe('compatibility page structured data', () => {
  it('describes the compatibility page', () => {
    const copy = {
      page: { description: 'PlayStation games in a browser.', title: 'PS1 Compatibility' },
    } as unknown as Ps1CompatibilityCopy
    const result = buildPs1CompatibilityHead('https://pokopie.com', copy, 'en')
    const schema = parseSchema(result)

    expect(schema['@type']).toBe('WebPage')
    expect(schema.url).toBe('https://pokopie.com/en/ps1-compatibility')
    expect(schema.inLanguage).toBe('en')
  })
})

describe('blog index structured data', () => {
  it('lists the posts the visitor sees on the page', () => {
    const head = BlogRoute.options.head as unknown as (context: {
      loaderData: {
        blogPosts: Array<{ slug?: string; title?: string }>
        seoOrigin: string
      }
      matches: Array<{ routeId: string }>
      params: { locale: string }
    }) => HeadResult
    const result = head({
      loaderData: {
        blogPosts: [
          { slug: 'how-to-play-roms-in-browser', title: 'How to play ROMs in a browser' },
          { slug: 'murdoku-beginner-solving-guide', title: 'Murdoku beginner guide' },
        ],
        seoOrigin: 'https://pokopie.com',
      },
      matches: [{ routeId: '/$locale/blog' }],
      params: { locale: 'en' },
    })
    const schema = parseSchema(result, 1)

    expect(schema['@type']).toBe('CollectionPage')
    expect(schema.mainEntity['@type']).toBe('ItemList')
    expect(schema.mainEntity.numberOfItems).toBe(2)
    expect(schema.mainEntity.itemListElement[0]).toEqual({
      '@type': 'ListItem',
      position: 1,
      name: 'How to play ROMs in a browser',
      url: 'https://pokopie.com/en/blog/how-to-play-roms-in-browser',
    })
  })
})
