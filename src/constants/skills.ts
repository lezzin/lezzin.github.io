import type { SkillCategory } from '../types/skill'

export const skillCategories: SkillCategory[] = [
  {
    category: 'Backend',
    skills: [
      'Node.js',
      'NestJS',
      'Laravel',
      'CodeIgniter',
      'PHP',
      'TypeScript',
      'TypeORM',
      'Stripe',
    ],
  },
  {
    category: 'Bancos de dados',
    skills: ['PostgreSQL', 'MySQL', 'Migrations', 'Otimização de queries'],
  },
  {
    category: 'Mensageria e performance',
    skills: ['Redis', 'RabbitMQ', 'Webhooks', 'MinIO'],
  },
  {
    category: 'Arquitetura',
    skills: ['Clean Code', 'SOLID', 'Clean Architecture', 'Microsserviços'],
  },
  {
    category: 'DevOps e ferramentas',
    skills: [
      'Linux',
      'Docker',
      'Supervisor',
      'Elastic APM',
      'Git e GitHub',
      'Azure DevOps',
      'Postman / Insomnia',
    ],
  },
  {
    category: 'Frontend',
    skills: ['Vue.js', 'Vite', 'Tailwind CSS', 'Bootstrap', 'Alpine.js', 'Blade', 'jQuery'],
  },
]
