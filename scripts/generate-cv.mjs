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
    role: 'Desenvolvedor Backend · NestJS e Laravel',
    location: 'Minas Gerais, Brasil',
    phone: shared.phone,
    siteHref: 'https://lezzin.github.io/',
    labels: {
      summary: 'Resumo',
      experience: 'Experiência profissional',
      education: 'Formação',
      skills: 'Competências técnicas',
      languages: 'Idiomas',
    },
    summary:
      'Desenvolvedor backend com foco em <b>Laravel</b> e <b>NestJS</b>, com experiência em microsserviços, arquiteturas assíncronas, mensageria e modernização de sistemas legados. Resultados mensuráveis em performance e volume: <b>redução de 95%</b> no tempo de geração de relatórios e <b>40.000+ mensagens processadas por dia</b>. Graduando em Engenharia de Software, com perfil analítico, aprendizado rápido e interesse em DevOps e desenvolvimento assistido por IA.',
    experience: [
      {
        company: 'Ágil Empréstimos',
        place: 'Monte Belo, MG',
        roles: [
          {
            title: 'Desenvolvedor Backend Junior',
            period: 'Ago 2026 – Atual',
            bullets: [
              'Desenvolvo e mantenho os serviços essenciais de crédito e cobrança.',
              'Reescrevi a API de pré-aprovação de crédito (NestJS) como fluxo síncrono, com trava por CPF contra análises duplicadas e decisões auditadas e monitoradas com Elastic APM.',
              'Refatorei microsserviços legados com logs estruturados, criei novos microsserviços padronizados com apoio de IA e os documentei para times técnicos e de negócio com Vitepress e Mermaid.',
            ],
          },
          {
            title: 'Desenvolvedor Backend Trainee',
            period: 'Abr 2025 – Fev 2026',
            bullets: [
              'Participei de todo o ciclo de desenvolvimento: requisitos com POs, arquitetura, modelagem de dados, implementação, testes, deploy e suporte pós-produção.',
              'Desenvolvi o sistema de agendamento de envio automatizado de faturas (e-mail, SMS, push e WhatsApp), processando <b>40.000+ mensagens por dia</b> com arquitetura assíncrona (RabbitMQ, Redis), monitoramento de entregas, auditoria e dashboards operacionais.',
              'Reestruturei o sistema de relatórios para processamento assíncrono e paralelo: <b>redução de 95%</b> no tempo de execução (de aproximadamente 40 minutos para menos de 2).',
              'Evoluí o microsserviço de WhatsApp, usado por todas as áreas da empresa e parceiros, com <b>10.000+ mensagens por dia</b> (tokens de cadastro, assinatura de contratos e vendas).',
              'Fiz a manutenção evolutiva e corretiva do backoffice legado em CodeIgniter: refatoração, correção de bugs críticos e melhorias de performance.',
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
              'Desenvolvi sozinho, dos requisitos ao deploy, a plataforma de gestão de uma rede de franquias: CRM de vendas, contratos em PDF com assinatura eletrônica e central do franqueado (Laravel, MySQL, Tailwind CSS, Alpine.js).',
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
              'Criei e lancei uma rede social literária em que autores vendem livros e recebem doações: marketplace com repasse ao autor (Stripe Connect), fluxo de reembolsos, feed e moderação (CodeIgniter, MySQL).',
            ],
          },
        ],
      },
    ],
    education: [
      {
        title: 'Bacharelado em Engenharia de Software',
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
      ['Backend', 'PHP (Laravel, CodeIgniter), TypeScript (NestJS), Node.js, TypeORM'],
      ['Mensageria e cache', 'RabbitMQ, Redis'],
      ['Bancos de dados', 'PostgreSQL, MySQL'],
      ['Infraestrutura', 'Docker, Kubernetes, MinIO, Supervisor, Linux, Elastic APM'],
      ['Frontend', 'Vue.js, Tailwind CSS, Alpine.js'],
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
    role: 'Backend Developer · NestJS and Laravel',
    location: 'Minas Gerais, Brazil',
    phone: shared.phoneIntl,
    siteHref: 'https://lezzin.github.io/en/',
    labels: {
      summary: 'Summary',
      experience: 'Work experience',
      education: 'Education',
      skills: 'Technical skills',
      languages: 'Languages',
    },
    summary:
      'Backend developer focused on <b>Laravel</b> and <b>NestJS</b>, experienced in microservices, asynchronous architectures, messaging and legacy system modernization. Measurable results in performance and volume: a <b>95% reduction</b> in report generation time and <b>40,000+ messages processed per day</b>. Software Engineering undergraduate with an analytical mindset, a fast learner, interested in DevOps and AI-assisted development.',
    experience: [
      {
        company: 'Ágil Empréstimos',
        place: 'Monte Belo, MG, Brazil',
        roles: [
          {
            title: 'Junior Backend Developer',
            period: 'Aug 2026 – Present',
            bullets: [
              'Build and maintain the core credit and collections services.',
              'Rewrote the credit pre-approval API (NestJS) as a synchronous flow, with a per-customer lock against duplicate analyses and decisions audited and monitored with Elastic APM.',
              'Refactored legacy microservices with structured logs, built new standardized microservices with AI assistance and documented them for technical and business teams with Vitepress and Mermaid.',
            ],
          },
          {
            title: 'Backend Developer Trainee',
            period: 'Apr 2025 – Feb 2026',
            bullets: [
              'Worked across the full development cycle: requirements with POs, architecture, data modeling, implementation, testing, deployment and post-production support.',
              'Built the automated invoice delivery scheduler (email, SMS, push and WhatsApp), processing <b>40,000+ messages per day</b> on an asynchronous architecture (RabbitMQ, Redis) with delivery monitoring, auditing and operational dashboards.',
              'Redesigned the reporting system for asynchronous, parallel processing: a <b>95% reduction</b> in execution time (from about 40 minutes to under 2).',
              'Evolved the WhatsApp microservice used by every department and partners, handling <b>10,000+ messages per day</b> (sign-up tokens, contract signing and sales).',
              'Maintained and improved the legacy CodeIgniter back office: refactoring, critical bug fixes and performance improvements.',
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
              'Built solo, from requirements to deployment, the management platform for a franchise network: a sales CRM, PDF contracts with electronic signature and a franchisee hub (Laravel, MySQL, Tailwind CSS, Alpine.js).',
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
              'Built and launched a literary social network where authors sell books and receive donations: a marketplace with payouts to authors (Stripe Connect), refunds, feed and moderation (CodeIgniter, MySQL).',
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
      ['Backend', 'PHP (Laravel, CodeIgniter), TypeScript (NestJS), Node.js, TypeORM'],
      ['Messaging and cache', 'RabbitMQ, Redis'],
      ['Databases', 'PostgreSQL, MySQL'],
      ['Infrastructure', 'Docker, Kubernetes, MinIO, Supervisor, Linux, Elastic APM'],
      ['Frontend', 'Vue.js, Tailwind CSS, Alpine.js'],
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
body { font-family: Epilogue, sans-serif; font-size: 9.1pt; line-height: 1.38; color: #171A19; }
a { color: inherit; text-decoration: none; }
b { font-weight: 600; color: #171A19; }
header { padding-bottom: 9pt; border-bottom: 1px solid #E7EAE8; }
h1 { font-size: 20pt; font-weight: 600; letter-spacing: -0.02em; line-height: 1.1; }
.role { margin-top: 3pt; font-size: 11pt; color: #047857; font-weight: 500; }
.contact { margin-top: 7pt; color: #4F5753; display: flex; flex-wrap: wrap; gap: 2pt 12pt; font-size: 8.8pt; }
section { margin-top: 10pt; }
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
