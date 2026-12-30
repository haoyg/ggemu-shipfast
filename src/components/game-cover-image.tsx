import type { ImgHTMLAttributes } from 'react'

type GameCoverImageProps = Omit<
  ImgHTMLAttributes<HTMLImageElement>,
  'alt' | 'className' | 'onError' | 'src'
> & {
  alt: string
  /** Extra classes for the image element itself. */
  className?: string
  /** The artwork of the game. */
  cover?: string
  /** The surface that fills the space around artwork with a different ratio. */
  matClassName?: string
}

/**
 * Upstream artwork is not all 4:3, so a cropping `object-cover` cuts the box
 * art logo off on square and portrait renders. Fitting the whole artwork into
 * the slot keeps every cover readable, and the space around it is filled with
 * the surface of the card instead of a cropped edge.
 *
 * The image is positioned so that it paints above the placeholder that sits
 * behind it.
 */
export function GameCoverImage({
  alt,
  className = '',
  cover,
  matClassName,
  ...props
}: GameCoverImageProps) {
  if (!cover?.trim()) {
    return null
  }

  return (
    <img
      alt={alt}
      className={`relative h-full w-full object-contain${matClassName ? ` ${matClassName}` : ''}${className ? ` ${className}` : ''}`}
      decoding="async"
      loading="lazy"
      onError={(event) => {
        event.currentTarget.hidden = true
      }}
      src={cover}
      {...props}
    />
  )
}
