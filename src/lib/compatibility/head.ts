import type { Ps1CompatibilityCopy } from '#/lib/compatibility/types'
import type { Locale } from '#/lib/ggemu'

import { getSeoLinksFromCanonical } from '#/lib/seo'
import { buildSeoMeta } from '#/lib/seo-meta'
import { buildWebPageSchema } from '#/lib/page-schema'

export function buildPs1CompatibilityHead(
  origin: string | undefined,
  copy: Ps1CompatibilityCopy,
  locale: Locale,
) {
  const path = `/${locale}/ps1-compatibility`
  const canonicalUrl = origin ? `${origin}${path}` : path

  return {
    links: getSeoLinksFromCanonical(canonicalUrl, ['zh-CN', 'zh-TW', 'en', 'ja', 'ko', 'es', 'pt', 'fr', 'de']),
    meta: buildSeoMeta({
      title: copy.page.title,
      description: copy.page.description,
      keywords:
        'PS1 browser compatibility, browser emulator test, WebAssembly emulator, WebGL 2 test, online PS1 emulator requirements',
      url: canonicalUrl,
      locale,
    }),
    scripts: origin
      ? [
          {
            type: 'application/ld+json',
            children: JSON.stringify(
              buildWebPageSchema({
                description: copy.page.description,
                locale,
                name: copy.page.title,
                origin,
                path,
              }),
            ),
          },
        ]
      : undefined,
  }
}
