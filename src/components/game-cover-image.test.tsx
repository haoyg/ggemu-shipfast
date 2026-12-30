import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, expect, it } from 'vitest'

import { GameCoverImage } from './game-cover-image'

afterEach(cleanup)

it('fits the whole artwork into the slot instead of cropping it', () => {
  render(<GameCoverImage alt="Paperboy" cover="https://example.com/game_cover.jpg" />)

  const image = screen.getByAltText('Paperboy') as HTMLImageElement

  expect(image.className).toContain('object-contain')
  expect(image.className).not.toContain('object-cover')
  expect(image.getAttribute('src')).toBe('https://example.com/game_cover.jpg')
})

it('paints above the placeholder that sits behind the artwork', () => {
  render(<GameCoverImage alt="Paperboy" cover="https://example.com/game_cover.jpg" />)

  expect((screen.getByAltText('Paperboy') as HTMLImageElement).className).toContain(
    'relative',
  )
})

it('fills the space around artwork that has a different ratio', () => {
  render(
    <GameCoverImage
      alt="Paperboy"
      cover="https://example.com/game_cover.jpg"
      matClassName="bg-base-200"
    />,
  )

  expect((screen.getByAltText('Paperboy') as HTMLImageElement).className).toContain(
    'bg-base-200',
  )
})

it('hides a broken image so the placeholder behind it shows', () => {
  render(<GameCoverImage alt="Paperboy" cover="https://example.com/missing.jpg" />)

  const image = screen.getByAltText('Paperboy') as HTMLImageElement
  fireEvent.error(image)

  expect(image.hidden).toBe(true)
})

it('renders nothing without a cover', () => {
  const { container } = render(<GameCoverImage alt="Paperboy" cover="  " />)

  expect(container.innerHTML).toBe('')
})
