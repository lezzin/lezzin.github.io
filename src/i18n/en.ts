import type { Content, UiText } from '../types/i18n'
import { profile } from '../constants/en/profile'
import { sections } from '../constants/en/sections'
import { experiences } from '../constants/en/experiences'
import { skillCategories } from '../constants/en/skills'
import { buildContactLinks } from '../constants/contacts'

const ui: UiText = {
  skipToContent: 'Skip to content',
  home: 'Home',
  mainNav: 'Main navigation',
  openMenu: 'Open menu',
  closeMenu: 'Close menu',
  toggleTheme: 'Toggle theme',
  enableDark: 'Switch to dark mode',
  enableLight: 'Switch to light mode',
  footer: 'Built with Vue.js and Tailwind CSS',
  otherLanguage: { label: 'PT', ariaLabel: 'Ler em português', href: '/', lang: 'pt-BR' },
  caseStudyHash: '#project/',
  hero: {
    viewProjects: 'View projects',
    contact: 'Get in touch',
    stack: 'Stack',
    photoAlt: (name) => `Photo of ${name}`,
  },
  experience: { freelance: 'Freelance', projects: 'Projects', returned: 'rehired' },
  projects: {
    intro:
      'Case studies with the problem, the technical decisions and the outcome of each project.',
    challenge: 'Challenge:',
    technologies: 'Technologies:',
    readCaseStudy: (name) => `Read case study: ${name}`,
    openSite: (name, host) => `Open the ${name} website (${host})`,
  },
  modal: {
    caseStudy: 'Case study',
    close: 'Close',
    context: 'Context',
    challenge: 'Challenge',
    solution: 'Solution',
    result: 'Outcome',
    technologies: 'Technologies',
    visit: (host) => `Visit ${host}`,
  },
  contact: {
    intro:
      "I'm open to conversations about backend, projects and opportunities. If you need fast, reliable systems, get in touch.",
    email: 'Email',
    copy: 'Copy',
    copied: 'Copied',
    copiedAnnouncement: 'Email copied',
    otherContacts: 'Other contacts',
  },
  contactLinks: {
    email: 'Email',
    emailAria: (email) => `Send an email to ${email}`,
    linkedinAria: 'Open LinkedIn profile',
    githubAria: 'Open GitHub profile',
    whatsappAria: 'Send a WhatsApp message',
    whatsappMessage: 'Hi Leandro! I saw your portfolio and would like to talk.',
    cv: 'Resume (in Portuguese)',
    cvAria: 'Open resume, a PDF in Portuguese',
  },
}

export const enContent: Content = {
  locale: 'en',
  meta: {
    lang: 'en',
    ogLocale: 'en_US',
    url: 'https://lezzin.github.io/en/',
    title: 'Backend Portfolio — Leandro Adrian da Silva',
    description:
      'Leandro Adrian da Silva. I build fast, reliable backend systems with NestJS, Laravel and messaging.',
    ogDescription: 'I build fast, reliable backend systems with NestJS, Laravel and messaging.',
    ogImage: 'https://lezzin.github.io/og-image-en.png',
    ogImageAlt: 'Leandro Adrian da Silva — Backend Developer, NestJS and Laravel',
  },
  ui,
  profile,
  sections,
  experiences,
  skills: skillCategories,
  contacts: buildContactLinks(profile.email, ui.contactLinks),
}
