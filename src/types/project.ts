export interface Metric {
  value: string
  label: string
}

export interface Project {
  name: string
  summary: string
  problem: string
  solution: string[]
  outcome: string
  metrics?: Metric[]
  /** Site do projeto em produção */
  url?: string
  technologies: string[]
}
