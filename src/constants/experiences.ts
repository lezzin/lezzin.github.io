import type { Experience } from '../types/experience'

export const experiences: Experience[] = [
  {
    company: 'Ágil Empréstimos',
    location: 'Monte Belo, MG',
    roles: [
      {
        title: 'Desenvolvedor Backend Junior',
        period: 'Ago 2026 – Atual',
        description: 'Desenvolvo e mantenho ==serviços essenciais de crédito e cobrança==.',
        bulletPoints: [
          '**Refatoração:** microsserviços legados mais claros, com logs estruturados.',
          '**Documentação:** **Vitepress** e **Mermaid** para times técnicos e de negócio.',
          '**Novos serviços:** microsserviços padronizados, criados com apoio de IA.',
        ],
      },
      {
        title: 'Desenvolvedor Backend Trainee',
        period: 'Abr 2025 – Fev 2026',
        description: 'Atuei no backend dos ==sistemas de crédito e faturamento==.',
        bulletPoints: [
          '**Filas e mensageria:** **RabbitMQ** e **Redis** para dezenas de milhares de faturas por dia.',
          '**Performance:** relatórios de **dezenas de minutos para segundos**.',
          '**Microsserviços:** novos serviços em **NestJS** e legado em **CodeIgniter**.',
          '**Documentação:** APIs e fluxos documentados para acelerar novos devs.',
        ],
      },
    ],
    projects: [
      {
        name: 'Pré-aprovação de crédito',
        summary: 'API que define na hora o limite de crédito pré-aprovado de um cliente.',
        problem: 'A versão antiga, baseada em fila, era difícil de evoluir e de auditar.',
        solution: [
          '**Reescrita completa:** fluxo único e síncrono, sem fila.',
          '**Concorrência:** trava por CPF impede análises duplicadas.',
          '**Rastreabilidade:** cada decisão auditada e monitorada com APM.',
        ],
        outcome: 'Análises mais simples de manter e rastreáveis em produção.',
        technologies: ['NestJS', 'TypeScript', 'TypeORM', 'PostgreSQL', 'Redis', 'Elastic APM'],
      },
      {
        name: 'Cronograma de envio de faturas',
        summary: 'Envio automático de faturas por e-mail, push, SMS e WhatsApp.',
        problem: 'Envios manuais, sem fila nem rastreio, geravam atrasos e erros.',
        solution: [
          '**Pipeline em filas:** etapas independentes rodando em paralelo.',
          '**Extensível:** novos canais sem alterar o fluxo de envio.',
          '**Confiável:** novas tentativas automáticas, sem envios duplicados.',
        ],
        outcome: 'Dezenas de milhares de faturas por dia, sem intervenção manual.',
        metrics: [
          { value: '10 mil+', label: 'faturas enviadas por dia' },
          { value: '4', label: 'canais: e-mail, push, SMS e WhatsApp' },
        ],
        technologies: ['Laravel 11', 'PostgreSQL', 'RabbitMQ', 'Redis', 'MinIO', 'Firebase'],
      },
      {
        name: 'Relatórios Assíncronos',
        summary: 'API criada do zero que gera relatórios CSV pesados em segundo plano.',
        problem: 'Relatórios levavam dezenas de minutos e travavam a tela.',
        solution: [
          '**Fila por relatório:** workers isolados, com memória ajustada a cada um.',
          '**Streaming:** leitura por cursor, CSV compactado direto no storage.',
          '**Controle:** progresso, cancelamento e detecção de travamentos.',
        ],
        outcome: 'De dezenas de minutos para segundos, sem travar a tela.',
        metrics: [
          { value: 'Minutos → segundos', label: 'tempo de geração dos relatórios' },
          { value: '14', label: 'relatórios com fila dedicada' },
        ],
        technologies: ['Laravel 12', 'PostgreSQL', 'Redis', 'MinIO', 'Supervisor', 'Docker'],
      },
      {
        name: 'Microsserviço WhatsApp',
        summary: 'Serviço que centraliza os envios de WhatsApp e SMS da empresa.',
        problem: 'Cada ajuste de texto nos templates exigia um novo deploy.',
        solution: [
          '**Integração oficial:** envios pela API OMNE.',
          '**Templates sem deploy:** gerenciados por categoria e motivo.',
          '**Fallback:** SMS automático quando o WhatsApp falha.',
        ],
        outcome: 'Canal único, com dezenas de milhares de envios por dia.',
        metrics: [
          { value: '10 mil+', label: 'envios por dia' },
          { value: '0', label: 'deploys para alterar um template' },
        ],
        technologies: ['NestJS', 'TypeScript', 'TypeORM', 'Redis', 'API OMNE'],
      },
    ],
  },
  {
    company: 'Franquias Panda',
    location: 'Remoto',
    roles: [
      {
        title: 'Desenvolvedor Fullstack Freelancer',
        period: 'Fev 2026 – Ago 2026',
        description: 'Desenvolvi e implantei um ==sistema web de gestão== para redes de franquias.',
        bulletPoints: [
          '**Fullstack:** **Laravel**, **MySQL**, **Tailwind CSS** e **Alpine.js**.',
          '**Produto:** todas as etapas, dos requisitos ao deploy.',
        ],
      },
    ],
    projects: [
      {
        name: 'Plataforma Franquias Panda',
        summary: 'Portal completo para uma rede de franquias, da venda ao contrato assinado.',
        problem: 'Processos em canais informais atrasavam contratos e tiravam a visão do negócio.',
        solution: [
          '**CRM:** funil de vendas da prospecção ao fechamento.',
          '**Contratos:** PDF com assinatura eletrônica por link.',
          '**Central do franqueado:** conteúdos, materiais, relatórios e ferramentas.',
        ],
        outcome: 'Desenvolvido sozinho e validado com o cliente, do requisito ao deploy.',
        url: 'https://playpanda.com.br',
        technologies: ['Laravel 13', 'PHP 8.4', 'MySQL', 'Blade', 'Tailwind CSS', 'Alpine.js'],
      },
    ],
  },
  {
    company: 'Erupção das Letras',
    location: 'Remoto',
    roles: [
      {
        title: 'Desenvolvedor Fullstack Freelancer',
        period: 'Jan 2024 – Dez 2024',
        description: 'Criei e lancei uma ==plataforma de publicação literária==.',
        bulletPoints: [
          '**Arquitetura:** **CodeIgniter** e **MySQL** em camadas bem separadas.',
          '**Comunidade:** perfis, comentários, avaliações e métricas de leitura.',
          '**Produto:** todas as etapas, dos requisitos ao deploy na **Hostinger**.',
        ],
      },
    ],
    projects: [
      {
        name: 'Erupção das Letras',
        summary: 'Rede social literária em que autores vendem livros e recebem doações.',
        problem: 'Autores independentes não tinham onde publicar e vender com segurança.',
        solution: [
          '**Marketplace:** pagamentos com repasse direto ao autor.',
          '**Reembolsos:** fluxo completo, da solicitação à análise do admin.',
          '**Comunidade:** feed, seguidores, notificações e moderação.',
        ],
        outcome: 'Entregue e validado com o cliente, com vendas, doações e reembolsos.',
        url: 'https://erupcaodasletras.com.br',
        technologies: ['CodeIgniter 4', 'PHP', 'MySQL', 'jQuery', 'Stripe Connect'],
      },
    ],
  },
]
