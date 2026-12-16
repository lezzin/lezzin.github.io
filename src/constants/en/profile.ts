import type { Profile } from '../../types/profile'

export const profile: Profile = {
  name: 'Leandro Adrian da Silva',
  location: 'Minas Gerais, Brazil',
  email: 'leandrinsilva22@gmail.com',
  headline: 'I build fast, reliable backend systems with NestJS, Laravel and messaging.',
  about: [
    "I'm a backend developer at **Ágil Empréstimos**, where I build and maintain the credit, collections and billing services. As a freelancer, I've also delivered two complete web platforms, from requirements to deployment.",
    'I work with queues and messaging (**RabbitMQ** and **Redis**), query and report optimization, and microservices that process ==tens of thousands of operations a day==.',
    'I also take care of what comes after deployment: documented, maintainable code, APIs and flows described with **Vitepress** and **Mermaid**, structured logs and traceable decisions in production.',
    'My current technical interests are **DevOps** and **AI-assisted programming**, which I already use to standardize new microservices. In the long run, my goal is to achieve financial freedom.',
  ],
  coreStack: ['NestJS', 'Laravel', 'TypeScript', 'PHP', 'PostgreSQL', 'RabbitMQ', 'Redis'],
}
