import type { Section } from '../types/section'

/** Única fonte da ordem das seções: alimenta o menu, a numeração (01, 02...) e o App.vue */
export const sections: Section[] = [
  { id: 'about', navLabel: 'Sobre', title: 'Sobre mim' },
  { id: 'experience', navLabel: 'Experiência', title: 'Experiência profissional' },
  { id: 'projects', navLabel: 'Projetos', title: 'Projetos' },
  { id: 'skills', navLabel: 'Habilidades', title: 'Habilidades e ferramentas' },
  { id: 'contact', navLabel: 'Contato', title: 'Vamos conversar?' },
]
