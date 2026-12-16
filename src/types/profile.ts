export interface Profile {
  name: string
  location: string
  email: string
  headline: string
  /** Parágrafos da seção Sobre; aceitam **negrito** e ==destaque== */
  about: string[]
  coreStack: string[]
}
