// Gera public/cv.pdf e public/cv-en.pdf a partir dos dados abaixo: `npm run cv`.
// Precisa do Chromium do Playwright (`npx playwright install chromium`). O conteúdo do currículo
// é mais detalhado que o do site, mas os números devem bater com src/constants.
import { mkdtempSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { chromium } from 'playwright'

const root = fileURLToPath(new URL('..', import.meta.url)).replace(/\/$/, '')
const workDir = mkdtempSync(join(tmpdir(), 'cv-'))

// Com a configuração de fontes do sistema, o Chromium pode não renderizar texto nenhum
// (aconteceu nesta máquina); uma configuração mínima apontando para as pastas padrão resolve
const fontsConf = join(workDir, 'fonts.conf')
writeFileSync(
  fontsConf,
  `<?xml version="1.0"?><!DOCTYPE fontconfig SYSTEM "fonts.dtd"><fontconfig>
<dir>/usr/share/fonts</dir><dir>/usr/local/share/fonts</dir><dir>~/.local/share/fonts</dir>
<cachedir>${join(workDir, 'fc-cache')}</cachedir></fontconfig>`
)
const FONT = `file://${root}/node_modules/@fontsource-variable/epilogue/files/epilogue-latin-wght-normal.woff2`
const FONT_EXT = `file://${root}/node_modules/@fontsource-variable/epilogue/files/epilogue-latin-ext-wght-normal.woff2`

const shared = {
  name: 'Leandro Adrian da Silva',
  email: 'leandrinsilva22@gmail.com',
  phone: '(35) 99724-2338',
  phoneIntl: '+55 35 99724-2338',
  links: [
    { label: 'lezzin.github.io', href: 'https://lezzin.github.io/' },
    { label: 'linkedin.com/in/leandro-adrian', href: 'https://www.linkedin.com/in/leandro-adrian' },
    { label: 'github.com/lezzin', href: 'https://github.com/lezzin' },
  ],
}

const cvs = {
  pt: {
    file: 'cv.pdf',
    lang: 'pt-BR',
    title: 'Currículo — Leandro Adrian da Silva',
    role: 'Desenvolvedor Backend · NestJS, Laravel, Node.js e PHP',
    location: 'Minas Gerais, Brasil',
    phone: shared.phone,
    siteHref: 'https://lezzin.github.io/',
    labels: {
      summary: 'Resumo profissional',
      experience: 'Experiência profissional',
      education: 'Formação acadêmica',
      skills: 'Competências técnicas',
      languages: 'Idiomas',
    },
    summary:
      'Desenvolvedor backend com <b>PHP (Laravel)</b> e <b>TypeScript (NestJS)</b>, atuando em sistemas de crédito, cobrança e faturamento no setor financeiro. Experiência com microsserviços, processamento assíncrono com RabbitMQ e Redis, PostgreSQL e modernização de sistemas legados. Reduzi em <b>95%</b> o tempo de geração de relatórios e desenvolvi o envio automatizado de faturas, que processa <b>40.000+ mensagens por dia</b>. Como freelancer, entreguei duas plataformas web completas, dos requisitos ao deploy.',
    experience: [
      {
        company: 'Ágil Empréstimos',
        place: 'Monte Belo, MG',
        roles: [
          {
            title: 'Desenvolvedor Backend Júnior',
            period: 'Ago 2026 – Atual',
            bullets: [
              'Desenvolvo e mantenho os serviços de crédito e cobrança da empresa.',
              'Reescrevi a API de pré-aprovação de crédito (NestJS, TypeORM, PostgreSQL, Redis), trocando uma arquitetura em filas, difícil de evoluir e auditar, por um fluxo síncrono com lock por CPF contra análises duplicadas.',
              'Implementei auditoria e monitoramento com Elastic APM de cada decisão de crédito, rastreável em produção.',
              'Refatorei microsserviços legados com logs estruturados, criei novos microsserviços padronizados com apoio de IA e documentei APIs e fluxos para times técnicos e de negócio com Vitepress e Mermaid.',
            ],
          },
          {
            title: 'Desenvolvedor Backend Trainee',
            period: 'Abr 2025 – Fev 2026',
            bullets: [
              'Atuei em todo o ciclo: requisitos com POs, arquitetura, modelagem de dados, testes, deploy e suporte.',
              'Desenvolvi o sistema de agendamento e envio automatizado de faturas por e-mail, SMS, push e WhatsApp (Laravel, PostgreSQL, RabbitMQ, Redis, Firebase), processando <b>40.000+ mensagens por dia</b>, com retentativas sem envios duplicados, monitoramento de entregas, auditoria e dashboards operacionais.',
              'Criei do zero uma API de relatórios assíncronos (Laravel, Redis, Supervisor, Docker) com filas dedicadas para 14 relatórios e leitura por cursor: <b>redução de 95%</b> no tempo de geração (de cerca de 40 min para menos de 2).',
              'Evoluí o microsserviço de WhatsApp e SMS (NestJS, TypeORM, Redis), usado por todas as áreas da empresa e por parceiros, com <b>10.000+ mensagens por dia</b>: integração com a API OMNE, templates editáveis sem deploy e fallback automático para SMS.',
              'Mantive o backoffice legado em CodeIgniter: refatoração, correção de bugs críticos e ganhos de performance.',
            ],
          },
        ],
      },
      {
        company: 'Franquias Panda',
        place: 'Freelance · Remoto',
        roles: [
          {
            title: 'Desenvolvedor Fullstack',
            period: 'Fev 2026 – Ago 2026',
            bullets: [
              'Desenvolvi sozinho, dos requisitos ao deploy, a plataforma de gestão de uma rede de franquias (Laravel, MySQL, Tailwind CSS, Alpine.js): CRM com funil de vendas, contratos em PDF com assinatura eletrônica por link e central do franqueado.',
            ],
          },
        ],
      },
      {
        company: 'Erupção das Letras',
        place: 'Freelance · Remoto',
        roles: [
          {
            title: 'Desenvolvedor Fullstack',
            period: 'Jan 2024 – Dez 2024',
            bullets: [
              'Criei e lancei uma rede social literária (CodeIgniter 4, MySQL) para autores independentes venderem livros e receberem doações.',
              'Integrei pagamentos com Stripe Connect (repasse direto ao autor) e implementei o fluxo de reembolso, além de feed, seguidores, notificações e moderação de conteúdo.',
            ],
          },
        ],
      },
    ],
    education: [
      {
        title: 'Bacharelado em Engenharia de Software (em andamento)',
        school: 'Unicesumar',
        period: '2024 – 2027',
      },
      {
        title: 'Técnico em Informática Integrado ao Ensino Médio',
        school: 'IFSULDEMINAS',
        period: '2021 – 2023',
      },
    ],
    skills: [
      ['Backend', 'PHP, TypeScript, Laravel, NestJS, Node.js, CodeIgniter, TypeORM, SQL'],
      ['Arquitetura', 'Microsserviços, processamento assíncrono, filas, Clean Architecture, SOLID'],
      [
        'Dados e mensageria',
        'PostgreSQL, MySQL, otimização de queries, migrations, RabbitMQ, Redis',
      ],
      [
        'Infraestrutura',
        'Docker, Linux, Supervisor, MinIO, Elastic APM, logs estruturados, Git, Azure DevOps',
      ],
      ['Frontend', 'JavaScript, Vue.js, Vite, Tailwind CSS, Alpine.js, Blade, jQuery, Bootstrap'],
      [
        'IA e documentação',
        'ChatGPT, Claude e Gemini (desenvolvimento assistido), Vitepress, Mermaid',
      ],
    ],
    languages: 'Português (nativo), Inglês (intermediário)',
  },
  en: {
    file: 'cv-en.pdf',
    lang: 'en',
    title: 'Resume — Leandro Adrian da Silva',
    role: 'Backend Developer · NestJS, Laravel, Node.js and PHP',
    location: 'Minas Gerais, Brazil',
    phone: shared.phoneIntl,
    siteHref: 'https://lezzin.github.io/en/',
    labels: {
      summary: 'Professional summary',
      experience: 'Work experience',
      education: 'Education',
      skills: 'Technical skills',
      languages: 'Languages',
    },
    summary:
      'Backend developer working with <b>PHP (Laravel)</b> and <b>TypeScript (NestJS)</b> on credit, collections and billing systems in the financial sector. Experienced in microservices, asynchronous processing with RabbitMQ and Redis, PostgreSQL and legacy system modernization. Cut report generation time by <b>95%</b> and built the automated invoice delivery system, which processes <b>40,000+ messages per day</b>. As a freelancer, delivered two complete web platforms, from requirements to deployment.',
    experience: [
      {
        company: 'Ágil Empréstimos',
        place: 'Monte Belo, MG, Brazil',
        roles: [
          {
            title: 'Junior Backend Developer',
            period: 'Aug 2026 – Present',
            bullets: [
              'Build and maintain the company’s credit and collections services.',
              'Rewrote the credit pre-approval API (NestJS, TypeORM, PostgreSQL, Redis), replacing a queue-based design that was hard to evolve and audit with a synchronous flow and a per-customer lock against duplicates.',
              'Added auditing and Elastic APM monitoring to every credit decision, traceable in production.',
              'Refactored legacy microservices with structured logs, built new standardized microservices with AI assistance and documented APIs and flows for technical and business teams with Vitepress and Mermaid.',
            ],
          },
          {
            title: 'Backend Developer Trainee',
            period: 'Apr 2025 – Feb 2026',
            bullets: [
              'Worked across the full cycle: requirements with POs, architecture, data modeling, testing, deployment and production support.',
              'Built the automated invoice scheduling and delivery system for email, SMS, push and WhatsApp (Laravel, PostgreSQL, RabbitMQ, Redis, Firebase), processing <b>40,000+ messages per day</b> with retries without duplicate sends, delivery monitoring, auditing and operational dashboards.',
              'Built an asynchronous reporting API from scratch (Laravel, Redis, Supervisor, Docker) with dedicated queues for 14 reports and cursor-based reads: a <b>95% reduction</b> in generation time (from about 40 min to under 2).',
              'Evolved the WhatsApp and SMS microservice (NestJS, TypeORM, Redis) used by every department and by partners, handling <b>10,000+ messages per day</b>: OMNE API integration, templates editable without a deploy and automatic SMS fallback.',
              'Maintained the legacy CodeIgniter back office: refactoring, critical bug fixes and performance improvements.',
            ],
          },
        ],
      },
      {
        company: 'Franquias Panda',
        place: 'Freelance · Remote',
        roles: [
          {
            title: 'Full-stack Developer',
            period: 'Feb 2026 – Aug 2026',
            bullets: [
              'Built solo, from requirements to deployment, the management platform for a franchise network (Laravel, MySQL, Tailwind CSS, Alpine.js): a sales-funnel CRM, PDF contracts with electronic signature by link and a franchisee hub.',
            ],
          },
        ],
      },
      {
        company: 'Erupção das Letras',
        place: 'Freelance · Remote',
        roles: [
          {
            title: 'Full-stack Developer',
            period: 'Jan 2024 – Dec 2024',
            bullets: [
              'Built and launched a literary social network (CodeIgniter 4, MySQL) for independent authors to sell books and get donations.',
              'Integrated Stripe Connect payments (direct payouts to authors) and built the refund flow, plus the feed, followers, notifications and content moderation.',
            ],
          },
        ],
      },
    ],
    education: [
      {
        title: 'B.Sc. in Software Engineering (in progress)',
        school: 'Unicesumar',
        period: '2024 – 2027',
      },
      {
        title: 'IT Technician, integrated with high school',
        school: 'IFSULDEMINAS',
        period: '2021 – 2023',
      },
    ],
    skills: [
      ['Backend', 'PHP, TypeScript, Laravel, NestJS, Node.js, CodeIgniter, TypeORM, SQL'],
      ['Architecture', 'Microservices, asynchronous processing, queues, Clean Architecture, SOLID'],
      ['Data and messaging', 'PostgreSQL, MySQL, query optimization, migrations, RabbitMQ, Redis'],
      [
        'Infrastructure',
        'Docker, Linux, Supervisor, MinIO, Elastic APM, structured logging, Git, Azure DevOps',
      ],
      ['Frontend', 'JavaScript, Vue.js, Vite, Tailwind CSS, Alpine.js, Blade, jQuery, Bootstrap'],
      [
        'AI and documentation',
        'ChatGPT, Claude and Gemini (AI-assisted development), Vitepress, Mermaid',
      ],
    ],
    languages: 'Portuguese (native), English (intermediate)',
  },
}

const html = (cv) => `<!doctype html>
<html lang="${cv.lang}"><head><meta charset="utf-8"><title>${cv.title}</title><style>
@font-face { font-family: Epilogue; src: url('${FONT}') format('woff2'); font-weight: 100 900; }
@font-face { font-family: Epilogue; src: url('${FONT_EXT}') format('woff2'); font-weight: 100 900; unicode-range: U+0100-024F; }
@page { size: A4; margin: 11mm 15mm 10mm; }
* { margin: 0; padding: 0; box-sizing: border-box; }
body { font-family: Epilogue, sans-serif; font-size: 9pt; line-height: 1.34; color: #171A19; }
a { color: inherit; text-decoration: none; }
b { font-weight: 600; color: #171A19; }
header { padding-bottom: 9pt; border-bottom: 1px solid #E7EAE8; }
h1 { font-size: 20pt; font-weight: 600; letter-spacing: -0.02em; line-height: 1.1; }
.role { margin-top: 3pt; font-size: 11pt; color: #047857; font-weight: 500; }
.contact { margin-top: 7pt; color: #4F5753; display: flex; flex-wrap: wrap; gap: 2pt 12pt; font-size: 8.8pt; }
section { margin-top: 9pt; }
h2 { break-after: avoid; }
.skills, .row { break-inside: avoid; }
h2 { font-family: ui-monospace, 'Liberation Mono', monospace; font-size: 7.8pt; font-weight: 400; letter-spacing: 0.14em; text-transform: uppercase; color: #6B7470; margin-bottom: 4pt; }
.summary { color: #3E4542; }
.company { margin-top: 7pt; break-inside: avoid-page; }
.company:first-of-type { margin-top: 0; }
.company-head { display: flex; justify-content: space-between; align-items: baseline; }
.company-name { font-size: 10.6pt; font-weight: 600; }
.place { color: #6B7470; font-size: 8.8pt; }
.job { margin-top: 3pt; }
.job-head { display: flex; justify-content: space-between; align-items: baseline; gap: 12pt; }
.job-title { font-weight: 500; }
.period { font-family: ui-monospace, 'Liberation Mono', monospace; font-size: 8pt; color: #6B7470; white-space: nowrap; }
ul { margin-top: 2pt; padding-left: 12pt; color: #3E4542; }
li { margin-top: 1pt; }
li::marker { color: #10B981; }
.row { display: flex; justify-content: space-between; align-items: baseline; gap: 12pt; margin-top: 2pt; }
.muted { color: #6B7470; }
.skills { display: grid; grid-template-columns: 40mm 1fr; gap: 2pt 10pt; color: #3E4542; }
.skills dt { font-weight: 500; color: #171A19; }
</style></head><body>
<header>
  <h1>${shared.name}</h1>
  <p class="role">${cv.role}</p>
  <p class="contact">
    <a href="mailto:${shared.email}">${shared.email}</a>
    <span>${cv.phone}</span>
    <span>${cv.location}</span>
    ${shared.links.map((l) => `<a href="${l.href === 'https://lezzin.github.io/' ? cv.siteHref : l.href}">${l.label}</a>`).join('')}
  </p>
</header>
<section><h2>${cv.labels.summary}</h2><p class="summary">${cv.summary}</p></section>
<section><h2>${cv.labels.experience}</h2>
${cv.experience
  .map(
    (
      e
    ) => `<div class="company"><div class="company-head"><span class="company-name">${e.company}</span><span class="place">${e.place}</span></div>
${e.roles
  .map(
    (
      r
    ) => `<div class="job"><div class="job-head"><span class="job-title">${r.title}</span><span class="period">${r.period}</span></div>
<ul>${r.bullets.map((b) => `<li>${b}</li>`).join('')}</ul></div>`
  )
  .join('')}</div>`
  )
  .join('')}
</section>
<section><h2>${cv.labels.skills}</h2><dl class="skills">${[...cv.skills, [cv.labels.languages, cv.languages]].map(([k, v]) => `<dt>${k}</dt><dd>${v}</dd>`).join('')}</dl></section>
<section><h2>${cv.labels.education}</h2>
${cv.education.map((ed) => `<div class="row"><span><b>${ed.title}</b> <span class="muted">· ${ed.school}</span></span><span class="period">${ed.period}</span></div>`).join('')}
</section>
</body></html>`

const browser = await chromium.launch({
  args: ['--allow-file-access-from-files'],
  env: { ...process.env, FONTCONFIG_FILE: process.env.FONTCONFIG_FILE ?? fontsConf },
})
for (const [key, cv] of Object.entries(cvs)) {
  const page = await browser.newPage()
  const htmlPath = join(workDir, `cv-${key}.html`)
  writeFileSync(htmlPath, html(cv))
  await page.goto(`file://${htmlPath}`, { waitUntil: 'load' })
  await page.evaluate(() => document.fonts.ready)
  const loaded = await page.evaluate(() => [...document.fonts].some((f) => f.status === 'loaded'))
  if (!loaded)
    throw new Error('Epilogue não carregou: confira node_modules/@fontsource-variable/epilogue')
  await page.pdf({
    path: `${root}/public/${cv.file}`,
    format: 'A4',
    printBackground: true,
    preferCSSPageSize: true,
  })
  console.log(`cv: public/${cv.file}`)
  await page.close()
}
await browser.close()
