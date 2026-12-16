# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Overview

Personal portfolio (single-page site) built with Vue 3 (`<script setup>` SFCs) + TypeScript + Vite + Tailwind CSS 3. All user-facing content is in Brazilian Portuguese, and so is `README.md` (the visitor-facing doc), so keep README edits in Portuguese. Deployed to GitHub Pages.

## Commands

- `npm run dev` — Vite dev server
- `npm run build` — type-check with `vue-tsc -b`, `vite build` to `dist/`, an SSR build of `src/entry-server.ts` to `dist-ssr/`, then `scripts/prerender.mjs` renders the app into `dist/index.html` (see Prerendering). This is the only correctness check: there are no tests and no linter.
- `npm run preview` — serve the built `dist/`
- `npm run format` — Prettier (single quotes, no semicolons, 2 spaces, width 100, trailing commas es5)

Deployment: pushing to `main` triggers `.github/workflows/deploy.yml` (Node 22, `npm ci && npm run build`, upload `dist` to GitHub Pages). There is no manual deploy script.

## Architecture

- **Page composition**: `src/App.vue` renders a fixed list of section components (`Hero`, `Experience`, `Skills`, `Project`, `Contact`) inside `PrimaryLayout`, with a `Divider` between them. To add or reorder a section, edit the `sections` array there. Nav links are anchors defined in `src/constants/nav-items.ts`, which must match the section `id`s. The same list renders inline on desktop and in the hamburger menu (`Header.vue`) below `md`; both highlight the section in view via `useActiveSection` (shared scroll listener; `'#'` maps to the hero's `#home`).
- **Content is data, not markup**: CV content lives in `src/constants/*.ts`, typed by `src/types/*.ts`. An `Experience` is one company: `roles` (newest first) plus `projects`. A card with several roles renders as a timeline, and the card's period is derived from the role periods by `groupRolePeriods` (`src/utils/period.ts`), so they must keep the `'Mmm AAAA – Mmm AAAA'` format (Portuguese month abbreviations, en dash, `Atual` for current). A gap of more than one month between roles shows as separate ranges in the badge and tags the later role "Retorno". The hero's current position comes from `experiences[0].roles[0]`.
- **Projects live in one place**: the Projects section flattens `experience.projects` into full cards. Experience cards show only project names that open the modal, so a project is added by adding it to its experience in `src/constants/experiences.ts`. An optional `url` adds a site link to the card and the modal. `metrics` should only restate figures the text already claims.
- **Contact links** (`src/constants/contacts.ts`) feed both the Contact section and the footer.
- **Inline markup in content strings**: text fields are rendered through `formatText` (`src/utils/markdown.ts`) via `v-html`. `**text**` becomes bold emerald text and `==text==` becomes a `<mark class="mark">` highlight. No other markdown is supported.
- **Project modal**: a single `ProjectItemModal` is teleported to `body` from `App.vue`. Components open it via `inject(projectModalKey)` (`src/types/project-modal.ts`) and call `openProject(project)`. `App.vue` syncs the open project with the URL hash `#projeto/<slug>` (slug from the project name via `src/utils/slug.ts`), so renaming a project breaks links already shared to it; the browser back button closes the modal. The modal moves focus to its close button, traps Tab and restores focus on close.
- **Theme**: `useTheme` (`src/composables/useTheme.ts`) is module-level shared state that toggles the `dark` class on `<html>`. It follows the OS preference (live) until the visitor clicks the toggle; only then is the choice saved to `localStorage`. An inline script in `index.html` applies the same rule before first paint to avoid a light flash; keep the two in sync, including the shared `localStorage` key `'theme'`. Tailwind uses `darkMode: 'class'`, so styling uses `dark:` variants.
- **Fonts**: Epilogue (`font-sans`) comes from `@fontsource-variable/epilogue`. Caveat (`font-handwritten`) is a 6.5 KB subset in `src/assets/fonts/caveat-subset.woff2` (weight 400, only the glyphs of "L.Adrian" and "Leandro Adrian da Silva"), declared in `src/assets/index.css`. New `font-handwritten` text with other characters falls back to the system cursive font, so regenerate the subset from the full Caveat with fonttools (`varLib.instancer` to wght=400, then `pyftsubset --text=... --flavor=woff2`).
- **Folders**: `src/components/` holds shared UI (`common/`, `layout/`, `icon/`). `src/features/<section>/` holds section-specific components.

## Prerendering

The site is prerendered at build time with `vue/server-renderer` (no SSG library): `scripts/prerender.mjs` replaces the `<!--app-html-->` placeholder inside `#app` in `dist/index.html` and deletes `dist-ssr/`. In the browser, `src/main.ts` hydrates with `createSSRApp` when `#app` has content and mounts with `createApp` when it doesn't (dev server). Rules that keep this working:

- Every component module and `setup` also runs in Node during the build, so `window`, `document`, `localStorage` and `matchMedia` belong in `onMounted`, event handlers or an `isBrowser` guard (see `useTheme`, `Header.vue`).
- The first client render must match the server HTML, or Vue logs "Hydration completed but contains mismatches" and attributes can stay stale. Anything that depends on the visitor (theme, URL hash, storage) has to apply after mount: `ThemeToggle` picks its icon with `dark:` classes and sets its label only after `onMounted`, and `App.vue` renders the modal's `Teleport` only after mount.
- Prerendering bakes in build-time values. The footer year uses `__BUILD_YEAR__` (a Vite `define`, the same in both builds) and switches to the current year after mount; use the same pattern for anything else time-dependent.

## Gotchas

- `index.html` has a strict Content-Security-Policy meta tag (only `self` plus counter.dev, the cookieless analytics). Google Tag Manager was removed on purpose to avoid needing an LGPD cookie banner; adding a cookie-based tracker means adding consent first. Any new external script, font, image host or API must be added to the CSP. `script-src` has no `'unsafe-inline'`: the `__INLINE_SCRIPT_HASHES__` placeholder is replaced at build/dev time by a plugin in `vite.config.ts` with the sha256 of each attribute-less inline `<script>` (the theme script). Don't write that placeholder anywhere else in `index.html`, including comments; the plugin throws if it appears more than once. A new inline script must also be attribute-less to be hashed, or it will be blocked.
- Heading levels: the hero name is the page's only `<h1>`, sections use `<h2>` (`SectionTitle`, or `Card` with `title-tag="h2"`). `Card` defaults to `<h3>`.
- `vite.config.ts` splits chunks manually into `vendor-vue`, `vendor-icons` (lucide) and `vendor-libs`. The lucide check must come before the vue check, since its path also contains "vue". Recent work has targeted Lighthouse scores, so keep bundle size and asset weight in mind (for example, the profile image is in `public/` as 380/760 webp variants).
- TypeScript is strict with `noUnusedLocals`/`noUnusedParameters`, so unused imports fail the build. `tsconfig.app.json` doesn't set `lib`; it inherits a pre-ES2022 `lib` from `@vue/tsconfig/tsconfig.dom.json`, so methods like `Array.prototype.at` and `Object.hasOwn` fail type-checking (TS2550). Override `lib` in `tsconfig.app.json` to use them. This only limits type-checking: Vite builds with `target: 'es2022'`.
- `public/og-image.png` (1200×630) is the social preview. Its text (name, role, stack) is baked into the image, so regenerate it if those change. `index.html` also holds a JSON-LD `Person` block with the job title, employer and profile links, and `public/sitemap.xml` has a `lastmod` date.
