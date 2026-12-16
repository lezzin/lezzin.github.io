import { createSSRApp } from 'vue'
import { renderToString } from 'vue/server-renderer'
import App from './App.vue'
import { getContent, pages, setLocale } from './i18n'
import type { Locale } from './types/i18n'

export { pages }

export async function render(locale: Locale) {
  setLocale(locale)
  const html = await renderToString(createSSRApp(App))
  return { html, meta: getContent(locale).meta }
}
