import type { InjectionKey } from 'vue'
import type { Project } from './project'

export type ProjectModalContext = {
  openProject: (project: Project) => void
}

export const projectModalKey: InjectionKey<ProjectModalContext> = Symbol('projectModal')
