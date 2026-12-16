import type { Component } from 'vue'
import { FileDown, Mail } from 'lucide-vue-next'
import Github from '../components/icon/Github.vue'
import Linkedin from '../components/icon/Linkedin.vue'
import Whatsapp from '../components/icon/Whatsapp.vue'
import { profile } from './profile'

const PHONE_NUMBER = '5535997242338'
const WHATSAPP_MESSAGE = 'Olá, Leandro! Vi seu portfólio e gostaria de conversar.'

export interface ContactLink {
  id: 'whatsapp' | 'email' | 'linkedin' | 'github' | 'cv'
  name: string
  detail: string
  href: string
  ariaLabel: string
  icon: Component
  /** Abre em nova aba; falso para mailto:, que não deve deixar uma aba vazia */
  newTab: boolean
}

export const contactLinks: ContactLink[] = [
  {
    id: 'email',
    name: 'E-mail',
    detail: profile.email,
    href: `mailto:${profile.email}`,
    ariaLabel: `Enviar e-mail para ${profile.email}`,
    icon: Mail,
    newTab: false,
  },
  {
    id: 'linkedin',
    name: 'LinkedIn',
    detail: '/in/leandro-adrian',
    href: 'https://www.linkedin.com/in/leandro-adrian',
    ariaLabel: 'Abrir perfil no LinkedIn',
    icon: Linkedin,
    newTab: true,
  },
  {
    id: 'github',
    name: 'GitHub',
    detail: '@lezzin',
    href: 'https://github.com/lezzin',
    ariaLabel: 'Abrir perfil no GitHub',
    icon: Github,
    newTab: true,
  },
  {
    id: 'whatsapp',
    name: 'WhatsApp',
    detail: 'Mensagem direta',
    href: `https://api.whatsapp.com/send?phone=${PHONE_NUMBER}&text=${encodeURIComponent(WHATSAPP_MESSAGE)}`,
    ariaLabel: 'Enviar mensagem no WhatsApp',
    icon: Whatsapp,
    newTab: true,
  },
  {
    id: 'cv',
    name: 'Currículo',
    detail: 'PDF, 2 páginas',
    href: '/cv.pdf',
    ariaLabel: 'Abrir currículo em PDF',
    icon: FileDown,
    newTab: true,
  },
]
