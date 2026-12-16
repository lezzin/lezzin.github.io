import type { Project } from './project'

export interface ExperienceRole {
  title: string
  period: string
  description: string
  bulletPoints: string[]
}

/**
 * Uma experiência agrupa todos os cargos na mesma empresa.
 * `roles` vai do mais recente para o mais antigo.
 */
export interface Experience {
  company: string
  location: string
  /** Trabalho como freelancer; o cliente fica em company */
  freelance?: boolean
  roles: ExperienceRole[]
  projects?: Project[]
}
