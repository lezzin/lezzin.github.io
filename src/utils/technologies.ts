import type { Project } from '../types/project'

export function withoutVersion(technology: string): string {
  return technology.replace(/\s+\d+(\.\d+)*$/, '')
}

/** Espaço inquebrável antes do "·": ao quebrar a linha, o ponto nunca abre a linha seguinte */
export function inlineList(items: string[]): string {
  return items.join('\u00a0· ')
}

export function uniqueTechnologies(projects: Project[]): string[] {
  return [...new Set(projects.flatMap((project) => project.technologies.map(withoutVersion)))]
}
