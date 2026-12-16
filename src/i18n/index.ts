import type { Content, Locale } from '../types/i18n'
import { ptContent } from './pt'
import { enContent } from './en'

const contents: Record<Locale, Content> = { pt: ptContent, en: enContent }

/** Cada idioma é uma página estática própria, pré-renderizada em `path` */
export const pages: { locale: Locale; path: string }[] = [
  { locale: 'pt', path: '/' },
  { locale: 'en', path: '/en/' },
]

// Definido antes de criar o app (main.ts no navegador, render() no pré-render) e fixo durante
// a página: trocar de idioma recarrega outra página, então não precisa ser reativo.
let current: Locale = 'pt'

export function setLocale(locale: Locale) {
  current = locale
}

export function localeFromPath(pathname: string): Locale {
  return pathname.startsWith('/en') ? 'en' : 'pt'
}

export function useContent(): Content {
  return contents[current]
}

export function getContent(locale: Locale): Content {
  return contents[locale]
}
