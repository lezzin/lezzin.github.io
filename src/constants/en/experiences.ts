import type { Experience } from '../../types/experience'

export const experiences: Experience[] = [
  {
    company: 'Ágil Empréstimos',
    location: 'Monte Belo, MG',
    roles: [
      {
        title: 'Junior Backend Developer',
        period: 'Aug 2026 – Present',
        description: 'I build and maintain ==core credit and collections services==.',
        bulletPoints: [
          '**Refactoring:** clearer legacy microservices, with structured logs.',
          '**Documentation:** **Vitepress** and **Mermaid** for technical and business teams.',
          '**New services:** standardized microservices, built with AI assistance.',
        ],
      },
      {
        title: 'Backend Developer Trainee',
        period: 'Apr 2025 – Feb 2026',
        description: 'I worked on the backend of the ==credit and billing systems==.',
        bulletPoints: [
          '**Queues and messaging:** **RabbitMQ** and **Redis** for tens of thousands of invoices a day.',
          '**Performance:** reports from **tens of minutes down to seconds**.',
          '**Microservices:** new services in **NestJS** and legacy code in **CodeIgniter**.',
          '**Documentation:** documented APIs and flows to onboard new developers faster.',
        ],
      },
    ],
    projects: [
      {
        name: 'Credit pre-approval',
        summary: "API that instantly sets a customer's pre-approved credit limit.",
        problem: 'The old queue-based version was hard to evolve and audit.',
        solution: [
          '**Full rewrite:** a single synchronous flow, with no queue.',
          '**Concurrency:** a per-customer lock (by CPF, the Brazilian tax ID) prevents duplicate analyses.',
          '**Traceability:** every decision audited and monitored with APM.',
        ],
        outcome: 'Analyses that are simpler to maintain and traceable in production.',
        technologies: ['NestJS', 'TypeScript', 'TypeORM', 'PostgreSQL', 'Redis', 'Elastic APM'],
      },
      {
        name: 'Invoice delivery scheduler',
        summary: 'Automatic invoice delivery by email, push, SMS and WhatsApp.',
        problem:
          'Invoices were sent manually, with no queue or tracking, causing delays and errors.',
        solution: [
          '**Queue pipeline:** independent stages running in parallel.',
          '**Extensible:** new channels without changing the delivery flow.',
          '**Reliable:** automatic retries, without duplicate deliveries.',
        ],
        outcome: 'Tens of thousands of invoices a day, with no manual work.',
        metrics: [
          { value: '10k+', label: 'invoices sent per day' },
          { value: '4', label: 'channels: email, push, SMS and WhatsApp' },
        ],
        technologies: ['Laravel 11', 'PostgreSQL', 'RabbitMQ', 'Redis', 'MinIO', 'Firebase'],
      },
      {
        name: 'Asynchronous reports',
        summary: 'API built from scratch that generates heavy CSV reports in the background.',
        problem: 'Reports took tens of minutes and froze the screen.',
        solution: [
          '**One queue per report:** isolated workers, with memory tuned to each report.',
          '**Streaming:** cursor-based reads, with compressed CSV written straight to storage.',
          '**Control:** progress, cancellation and stall detection.',
        ],
        outcome: 'From tens of minutes to seconds, without freezing the screen.',
        metrics: [
          { value: 'Minutes → seconds', label: 'report generation time' },
          { value: '14', label: 'reports with a dedicated queue' },
        ],
        technologies: ['Laravel 12', 'PostgreSQL', 'Redis', 'MinIO', 'Supervisor', 'Docker'],
      },
      {
        name: 'WhatsApp microservice',
        summary: "Service that centralizes the company's WhatsApp and SMS messages.",
        problem: 'Every change to a message template required a new deployment.',
        solution: [
          '**Official integration:** messages sent through the OMNE API.',
          '**No-deploy templates:** managed by category and purpose.',
          '**Fallback:** automatic SMS when WhatsApp fails.',
        ],
        outcome: 'A single channel, handling tens of thousands of messages a day.',
        metrics: [
          { value: '10k+', label: 'messages per day' },
          { value: '0', label: 'deployments to change a template' },
        ],
        technologies: ['NestJS', 'TypeScript', 'TypeORM', 'Redis', 'API OMNE'],
      },
    ],
  },
  {
    company: 'Franquias Panda',
    location: 'Remote',
    freelance: true,
    roles: [
      {
        title: 'Freelance Full-stack Developer',
        period: 'Feb 2026 – Aug 2026',
        description: 'I built and deployed a ==web management system== for franchise networks.',
        bulletPoints: [
          '**Full-stack:** **Laravel**, **MySQL**, **Tailwind CSS** and **Alpine.js**.',
          '**Product:** every stage, from requirements to deployment.',
        ],
      },
    ],
    projects: [
      {
        name: 'Franquias Panda platform',
        summary: 'A complete portal for a franchise network, from sale to signed contract.',
        problem:
          'Processes scattered across informal channels delayed contracts and left the business without visibility.',
        solution: [
          '**CRM:** a sales funnel from prospecting to closing.',
          '**Contracts:** PDF contracts signed electronically via a link.',
          '**Franchisee hub:** content, materials, reports and tools.',
        ],
        outcome: 'Built solo and validated with the client, from requirements to deployment.',
        url: 'https://playpanda.com.br',
        technologies: ['Laravel 13', 'PHP 8.4', 'MySQL', 'Blade', 'Tailwind CSS', 'Alpine.js'],
      },
    ],
  },
  {
    company: 'Erupção das Letras',
    location: 'Remote',
    freelance: true,
    roles: [
      {
        title: 'Freelance Full-stack Developer',
        period: 'Jan 2024 – Dec 2024',
        description: 'I built and launched a ==literary publishing platform==.',
        bulletPoints: [
          '**Architecture:** **CodeIgniter** and **MySQL** with well-separated layers.',
          '**Community:** profiles, comments, ratings and reading metrics.',
          '**Product:** every stage, from requirements to deployment on **Hostinger**.',
        ],
      },
    ],
    projects: [
      {
        name: 'Erupção das Letras',
        summary: 'A literary social network where authors sell books and receive donations.',
        problem: 'Independent authors had nowhere to publish and sell safely.',
        solution: [
          '**Marketplace:** payments with direct payouts to the author.',
          '**Refunds:** a complete flow, from request to admin review.',
          '**Community:** feed, followers, notifications and moderation.',
        ],
        outcome: 'Delivered and validated with the client, with sales, donations and refunds.',
        technologies: ['CodeIgniter 4', 'PHP', 'MySQL', 'jQuery', 'Stripe Connect'],
      },
    ],
  },
]
