export type SectionId = 'about' | 'experience' | 'projects' | 'skills' | 'contact'

export interface Section {
  id: SectionId
  navLabel: string
  title: string
}
