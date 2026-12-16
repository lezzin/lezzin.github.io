import type { ContactLink } from '../constants/contacts'
import type { Experience } from './experience'
import type { Profile } from './profile'
import type { Section } from './section'
import type { SkillCategory } from './skill'

export type Locale = 'pt' | 'en'

export interface UiText {
  skipToContent: string
  home: string
  mainNav: string
  openMenu: string
  closeMenu: string
  toggleTheme: string
  enableDark: string
  enableLight: string
  footer: string
  /** Link para a versão do site no outro idioma */
  otherLanguage: { label: string; ariaLabel: string; href: string; lang: string }
  /** Prefixo do link de cada estudo de caso; o slug vem do nome do projeto neste idioma */
  caseStudyHash: string
  hero: { viewProjects: string; contact: string; stack: string; photoAlt: (name: string) => string }
  experience: { freelance: string; projects: string; returned: string }
  projects: {
    intro: string
    challenge: string
    technologies: string
    readCaseStudy: (name: string) => string
    openSite: (name: string, host: string) => string
  }
  modal: {
    caseStudy: string
    close: string
    context: string
    challenge: string
    solution: string
    result: string
    technologies: string
    visit: (host: string) => string
  }
  contact: {
    intro: string
    email: string
    copy: string
    copied: string
    copiedAnnouncement: string
    otherContacts: string
  }
  contactLinks: {
    email: string
    emailAria: (email: string) => string
    linkedinAria: string
    githubAria: string
    whatsappAria: string
    whatsappMessage: string
    cv: string
    cvAria: string
    cvHref: string
  }
}

/** Metadados do <head> de cada página, aplicados por scripts/prerender.mjs */
export interface PageMeta {
  lang: string
  ogLocale: string
  url: string
  title: string
  description: string
  ogDescription: string
  ogImage: string
  ogImageAlt: string
}

export interface Content {
  locale: Locale
  meta: PageMeta
  ui: UiText
  profile: Profile
  sections: Section[]
  experiences: Experience[]
  skills: SkillCategory[]
  contacts: ContactLink[]
}
