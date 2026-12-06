import type { ComponentProps } from 'react'
import { cleanup, render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'

import { HomeSeoContentSection } from './shared'
import { SiteFooter } from '#/components/site-layout'
import { gtaHubLocales } from '#/lib/gta/routes'

vi.mock('@tanstack/react-router', () => ({
  Link: ({ children, to, ...props }: ComponentProps<'a'> & { to?: string }) => (
    <a href={to ?? '#'} {...props}>{children}</a>
  ),
}))

afterEach(cleanup)

describe('GTA collection entry points', () => {
  it('links the collection from the home page in every language it exists in', () => {
    for (const locale of gtaHubLocales) {
      const { container, unmount } = render(<HomeSeoContentSection lang={locale} />)
      const link = container.querySelector(`a[href="/${locale}/gta-games"]`)

      expect(link, locale).not.toBeNull()
      expect(link?.textContent, locale).toContain('GTA')
      unmount()
    }
  })

  it('names the collection in the language of the page', () => {
    render(<HomeSeoContentSection lang="zh-CN" />)

    expect(screen.getByRole('link', { name: 'GTA 游戏合集' })).not.toBeNull()
  })
})

describe('GTA collection footer entry', () => {
  it('links the collection from the footer of every page', () => {
    for (const locale of gtaHubLocales) {
      const { container, unmount } = render(<SiteFooter locale={locale} />)

      expect(container.querySelector(`a[href="/${locale}/gta-games"]`), locale).not.toBeNull()
      unmount()
    }
  })
})
