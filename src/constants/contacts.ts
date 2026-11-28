import type { Component } from 'vue'
import Github from '../components/icon/Github.vue'
import Linkedin from '../components/icon/Linkedin.vue'
import Whatsapp from '../components/icon/Whatsapp.vue'

const PHONE_NUMBER = '5535997242338'
const WHATSAPP_MESSAGE = 'Olá, Leandro! Vi seu portfólio e gostaria de conversar.'

export interface ContactLink {
  name: string
  href: string
  ariaLabel: string
  icon: Component
  color: 'green' | 'blue' | 'black'
}

export const contactLinks: ContactLink[] = [
  {
    name: 'WhatsApp',
    href: `https://api.whatsapp.com/send?phone=${PHONE_NUMBER}&text=${encodeURIComponent(WHATSAPP_MESSAGE)}`,
    ariaLabel: 'Enviar mensagem no WhatsApp',
    icon: Whatsapp,
    color: 'green',
  },
  {
    name: 'LinkedIn',
    href: 'https://www.linkedin.com/in/leandro-adrian',
    ariaLabel: 'Abrir perfil no LinkedIn',
    icon: Linkedin,
    color: 'blue',
  },
  {
    name: 'GitHub',
    href: 'https://github.com/lezzin',
    ariaLabel: 'Abrir perfil no GitHub',
    icon: Github,
    color: 'black',
  },
]
