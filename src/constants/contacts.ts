import type { Component } from 'vue'
import { FileDown, Mail } from 'lucide-vue-next'
import Github from '../components/icon/Github.vue'
import Linkedin from '../components/icon/Linkedin.vue'
import Whatsapp from '../components/icon/Whatsapp.vue'

const PHONE_NUMBER = '5535997242338'
const EMAIL = 'leandrinsilva22@gmail.com'
const WHATSAPP_MESSAGE = 'Olá, Leandro! Vi seu portfólio e gostaria de conversar.'

export interface ContactLink {
  name: string
  href: string
  ariaLabel: string
  icon: Component
  color: 'green' | 'blue' | 'black' | 'violet' | 'zinc'
  /** Abre em nova aba; falso para mailto:, que não deve deixar uma aba vazia */
  newTab: boolean
}

export const contactLinks: ContactLink[] = [
  {
    name: 'WhatsApp',
    href: `https://api.whatsapp.com/send?phone=${PHONE_NUMBER}&text=${encodeURIComponent(WHATSAPP_MESSAGE)}`,
    ariaLabel: 'Enviar mensagem no WhatsApp',
    icon: Whatsapp,
    color: 'green',
    newTab: true,
  },
  {
    name: 'E-mail',
    href: `mailto:${EMAIL}`,
    ariaLabel: `Enviar e-mail para ${EMAIL}`,
    icon: Mail,
    color: 'violet',
    newTab: false,
  },
  {
    name: 'LinkedIn',
    href: 'https://www.linkedin.com/in/leandro-adrian',
    ariaLabel: 'Abrir perfil no LinkedIn',
    icon: Linkedin,
    color: 'blue',
    newTab: true,
  },
  {
    name: 'GitHub',
    href: 'https://github.com/lezzin',
    ariaLabel: 'Abrir perfil no GitHub',
    icon: Github,
    color: 'black',
    newTab: true,
  },
  {
    name: 'Currículo',
    href: '/cv.pdf',
    ariaLabel: 'Abrir currículo em PDF',
    icon: FileDown,
    color: 'zinc',
    newTab: true,
  },
]
