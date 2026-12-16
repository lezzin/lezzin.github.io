import type { Content, UiText } from '../types/i18n'
import { profile } from '../constants/profile'
import { sections } from '../constants/sections'
import { experiences } from '../constants/experiences'
import { skillCategories } from '../constants/skills'
import { buildContactLinks } from '../constants/contacts'

const ui: UiText = {
  skipToContent: 'Pular para o conteúdo',
  home: 'Início',
  mainNav: 'Navegação principal',
  openMenu: 'Abrir menu',
  closeMenu: 'Fechar menu',
  toggleTheme: 'Alternar tema',
  enableDark: 'Ativar modo escuro',
  enableLight: 'Ativar modo claro',
  footer: 'Feito com Vue.js e Tailwind CSS',
  otherLanguage: { label: 'EN', ariaLabel: 'Read in English', href: '/en/', lang: 'en' },
  caseStudyHash: '#projeto/',
  hero: {
    viewProjects: 'Ver projetos',
    contact: 'Entrar em contato',
    stack: 'Stack',
    photoAlt: (name) => `Foto de ${name}`,
  },
  experience: { freelance: 'Freelance', projects: 'Projetos', returned: 'retorno' },
  projects: {
    intro: 'Estudos de caso com o problema, as decisões técnicas e o resultado de cada projeto.',
    challenge: 'Desafio:',
    technologies: 'Tecnologias:',
    readCaseStudy: (name) => `Ler estudo de caso: ${name}`,
    openSite: (name, host) => `Abrir site do projeto ${name} (${host})`,
  },
  modal: {
    caseStudy: 'Estudo de caso',
    close: 'Fechar',
    context: 'Contexto',
    challenge: 'Desafio',
    solution: 'Solução',
    result: 'Resultado',
    technologies: 'Tecnologias',
    visit: (host) => `Visitar ${host}`,
  },
  contact: {
    intro:
      'Estou aberto a conversas sobre backend, projetos e oportunidades. Se você precisa de sistemas rápidos e confiáveis, fale comigo.',
    email: 'E-mail',
    copy: 'Copiar',
    copied: 'Copiado',
    copiedAnnouncement: 'E-mail copiado',
    otherContacts: 'Outros contatos',
  },
  contactLinks: {
    email: 'E-mail',
    emailAria: (email) => `Enviar e-mail para ${email}`,
    linkedinAria: 'Abrir perfil no LinkedIn',
    githubAria: 'Abrir perfil no GitHub',
    whatsappAria: 'Enviar mensagem no WhatsApp',
    whatsappMessage: 'Olá, Leandro! Vi seu portfólio e gostaria de conversar.',
    cv: 'Currículo',
    cvAria: 'Abrir currículo em PDF',
    cvHref: '/cv.pdf',
  },
}

export const ptContent: Content = {
  locale: 'pt',
  meta: {
    lang: 'pt-br',
    ogLocale: 'pt_BR',
    url: 'https://lezzin.github.io/',
    title: 'Portfólio Backend — Leandro Adrian da Silva',
    description:
      'Leandro Adrian da Silva. Desenvolvo sistemas backend rápidos e confiáveis com NestJS, Laravel e mensageria.',
    ogDescription:
      'Desenvolvo sistemas backend rápidos e confiáveis com NestJS, Laravel e mensageria.',
    ogImage: 'https://lezzin.github.io/og-image.png',
    ogImageAlt: 'Leandro Adrian da Silva — Desenvolvedor Backend, NestJS e Laravel',
  },
  ui,
  profile,
  sections,
  experiences,
  skills: skillCategories,
  contacts: buildContactLinks(profile.email, ui.contactLinks),
}
