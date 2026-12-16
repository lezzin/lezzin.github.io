# Portfólio — Leandro Adrian da Silva

Portfólio pessoal de desenvolvedor backend, publicado em **[lezzin.github.io](https://lezzin.github.io/)**.

Página única com apresentação, experiência profissional, estudos de caso de projetos, habilidades e contato, com tema claro e escuro. O HTML é pré-renderizado no build, então o conteúdo aparece antes do JavaScript carregar.

## Stack

- [Vue 3](https://vuejs.org/) com `<script setup>` e TypeScript
- [Vite](https://vite.dev/)
- [Tailwind CSS](https://tailwindcss.com/) 3
- Ícones [Lucide](https://lucide.dev/) e fontes auto-hospedadas (Epilogue e Caveat)

## Como rodar

Requer Node.js 22.

```bash
npm install
npm run dev       # servidor de desenvolvimento
npm run build     # checagem de tipos (vue-tsc) + build em dist/
npm run preview   # serve o build localmente
npm run format    # Prettier
npm run cv        # gera public/cv.pdf e public/cv-en.pdf (precisa de: npx playwright install chromium)
```

## Editando o conteúdo

O texto do site fica em arquivos de dados, não nos componentes:

| Conteúdo                                                  | Arquivo                            |
| --------------------------------------------------------- | ---------------------------------- |
| Nome, cidade, e-mail, frase do topo, texto "Sobre", stack | `src/constants/profile.ts`         |
| Experiências, cargos e projetos                           | `src/constants/experiences.ts`     |
| Habilidades                                               | `src/constants/skills.ts`          |
| Links de contato                                          | `src/constants/contacts.ts`        |
| Seções: ordem, menu e títulos                             | `src/constants/sections.ts`        |
| Textos da interface e metadados de cada idioma            | `src/i18n/pt.ts`, `src/i18n/en.ts` |

- Cada experiência agrupa os cargos na mesma empresa (`roles`, do mais recente para o mais antigo) e os projetos feitos nela. A seção Projetos lista todos os projetos automaticamente.
- O site tem duas versões: português em `/` e inglês em `/en/`. O conteúdo em inglês fica em `src/constants/en/`, com a mesma estrutura; qualquer mudança de conteúdo deve ser feita nos dois idiomas.
- Nos textos, `**texto**` vira negrito e `==texto==` vira marca-texto.
- Cores, tipografia e espaçamentos seguem um design system: as cores são tokens (variáveis CSS para tema claro e escuro) definidos em `src/assets/index.css` e expostos ao Tailwind em `tailwind.config.js`.

## Deploy

Cada push na branch `main` dispara o workflow `.github/workflows/deploy.yml`, que faz o build e publica no GitHub Pages.
