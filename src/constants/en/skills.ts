import type { SkillCategory } from '../../types/skill'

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
    category: 'Databases',
    skills: ['PostgreSQL', 'MySQL', 'Migrations', 'Query optimization'],
  },
  {
    category: 'Messaging and performance',
    skills: ['Redis', 'RabbitMQ', 'Webhooks', 'MinIO'],
  },
  {
    category: 'Architecture',
    skills: ['Clean Code', 'SOLID', 'Clean Architecture', 'Microservices'],
  },
  {
    category: 'DevOps and tools',
    skills: [
      'Linux',
      'Docker',
      'Supervisor',
      'Elastic APM',
      'Git and GitHub',
      'Azure DevOps',
      'Postman / Insomnia',
    ],
  },
  {
    category: 'Frontend',
    skills: ['Vue.js', 'Vite', 'Tailwind CSS', 'Bootstrap', 'Alpine.js', 'Blade', 'jQuery'],
  },
]
