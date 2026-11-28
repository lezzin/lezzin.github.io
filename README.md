# Portfólio — Leandro Adrian da Silva

Portfólio pessoal de desenvolvedor backend, publicado em **[lezzin.github.io](https://lezzin.github.io/)**.

Página única com experiência profissional, habilidades, estudos de caso de projetos e contato, com tema claro e escuro.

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
```

## Editando o conteúdo

O texto do site fica em arquivos de dados, não nos componentes:

| Conteúdo                        | Arquivo                        |
| ------------------------------- | ------------------------------ |
| Experiências, cargos e projetos | `src/constants/experiences.ts` |
| Habilidades                     | `src/constants/skills.ts`      |
| Links de contato                | `src/constants/contacts.ts`    |
| Itens do menu                   | `src/constants/nav-items.ts`   |

- Cada experiência agrupa os cargos na mesma empresa (`roles`, do mais recente para o mais antigo) e os projetos feitos nela. A seção Projetos lista todos os projetos automaticamente.
- Nos textos, `**texto**` vira destaque em negrito e `==texto==` vira marca-texto.

## Deploy

Cada push na branch `main` dispara o workflow `.github/workflows/deploy.yml`, que faz o build e publica no GitHub Pages.
