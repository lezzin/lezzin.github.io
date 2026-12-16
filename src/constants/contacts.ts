import type { Component } from 'vue'
import { FileDown, Mail } from 'lucide-vue-next'
import Github from '../components/icon/Github.vue'
import Linkedin from '../components/icon/Linkedin.vue'
import Whatsapp from '../components/icon/Whatsapp.vue'
import type { UiText } from '../types/i18n'

const PHONE_NUMBER = '5535997242338'

export interface ContactLink {
  id: 'whatsapp' | 'email' | 'linkedin' | 'github' | 'cv'
  name: string
  href: string
  ariaLabel: string
  icon: Component
  /** Abre em nova aba; falso para mailto:, que não deve deixar uma aba vazia */
  newTab: boolean
}

export function buildContactLinks(email: string, text: UiText['contactLinks']): ContactLink[] {
  return [
    {
      id: 'email',
      name: text.email,
      href: `mailto:${email}`,
      ariaLabel: text.emailAria(email),
      icon: Mail,
      newTab: false,
    },
    {
      id: 'linkedin',
      name: 'LinkedIn',
      href: 'https://www.linkedin.com/in/leandro-adrian',
      ariaLabel: text.linkedinAria,
      icon: Linkedin,
      newTab: true,
    },
    {
      id: 'github',
      name: 'GitHub',
      href: 'https://github.com/lezzin',
      ariaLabel: text.githubAria,
      icon: Github,
      newTab: true,
    },
    {
      id: 'whatsapp',
      name: 'WhatsApp',
      href: `https://api.whatsapp.com/send?phone=${PHONE_NUMBER}&text=${encodeURIComponent(text.whatsappMessage)}`,
      ariaLabel: text.whatsappAria,
      icon: Whatsapp,
      newTab: true,
    },
    {
      id: 'cv',
      name: text.cv,
      href: text.cvHref,
      ariaLabel: text.cvAria,
      icon: FileDown,
      newTab: true,
    },
  ]
}
