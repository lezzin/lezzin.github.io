import type { Profile } from '../types/profile'

export const profile: Profile = {
  name: 'Leandro Adrian da Silva',
  location: 'Minas Gerais, Brasil',
  email: 'leandrinsilva22@gmail.com',
  headline: 'Desenvolvo sistemas backend rápidos e confiáveis com NestJS, Laravel e mensageria.',
  about: [
    'Sou desenvolvedor backend na **Ágil Empréstimos**, onde desenvolvo e mantenho os serviços de crédito, cobrança e faturamento. Como freelancer, também entreguei duas plataformas web completas, dos requisitos ao deploy.',
    'Trabalho com filas e mensageria (**RabbitMQ** e **Redis**), otimização de consultas e relatórios, e microsserviços que processam ==dezenas de milhares de operações por dia==.',
    'Também cuido do que vem depois do deploy: código documentado e fácil de manter, APIs e fluxos descritos com **Vitepress** e **Mermaid**, logs estruturados e decisões rastreáveis em produção.',
    'Hoje meus interesses técnicos estão em **DevOps** e em **programação com IA**, que já uso para padronizar novos microsserviços. No longo prazo, meu objetivo é alcançar liberdade financeira.',
  ],
  coreStack: ['NestJS', 'Laravel', 'TypeScript', 'PHP', 'PostgreSQL', 'RabbitMQ', 'Redis'],
}
