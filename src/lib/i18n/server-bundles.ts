import { registerLocaleBundle } from './registry'
import { deHomeFaqs, deMessages } from './de'
import { enBlogFaqs, enHomeFaqs, enMessages } from './en'
import { esBlogFaqs, esHomeFaqs, esMessages } from './es'
import { frHomeFaqs, frMessages } from './fr'
import { itHomeFaqs, itMessages } from './it'
import { jaBlogFaqs, jaHomeFaqs, jaMessages } from './ja'
import { koBlogFaqs, koHomeFaqs, koMessages } from './ko'
import { ptBlogFaqs, ptHomeFaqs, ptMessages } from './pt'
import { zhCnBlogFaqs, zhCnHomeFaqs, zhCnMessages } from './zh-CN'
import { zhTwBlogFaqs, zhTwHomeFaqs, zhTwMessages } from './zh-TW'

/**
 * Registers the copy of every locale on the server. This module is only
 * imported by the server entry and the test setup, so the locale files stay
 * out of the browser bundle.
 */
export function registerAllLocaleBundles() {
  registerLocaleBundle('en', {
    messages: enMessages,
    homeFaqs: enHomeFaqs,
    blogFaqs: enBlogFaqs,
  })
  registerLocaleBundle('zh-CN', {
    messages: zhCnMessages,
    homeFaqs: zhCnHomeFaqs,
    blogFaqs: zhCnBlogFaqs,
  })
  registerLocaleBundle('zh-TW', {
    messages: zhTwMessages,
    homeFaqs: zhTwHomeFaqs,
    blogFaqs: zhTwBlogFaqs,
  })
  registerLocaleBundle('ja', {
    messages: jaMessages,
    homeFaqs: jaHomeFaqs,
    blogFaqs: jaBlogFaqs,
  })
  registerLocaleBundle('ko', {
    messages: koMessages,
    homeFaqs: koHomeFaqs,
    blogFaqs: koBlogFaqs,
  })
  registerLocaleBundle('es', {
    messages: esMessages,
    homeFaqs: esHomeFaqs,
    blogFaqs: esBlogFaqs,
  })
  registerLocaleBundle('pt', {
    messages: ptMessages,
    homeFaqs: ptHomeFaqs,
    blogFaqs: ptBlogFaqs,
  })
  registerLocaleBundle('fr', {
    messages: frMessages,
    homeFaqs: frHomeFaqs,
    blogFaqs: frHomeFaqs,
  })
  registerLocaleBundle('de', {
    messages: deMessages,
    homeFaqs: deHomeFaqs,
    blogFaqs: deHomeFaqs,
  })
  registerLocaleBundle('it', {
    messages: itMessages,
    homeFaqs: itHomeFaqs,
    blogFaqs: itHomeFaqs,
  })
}
