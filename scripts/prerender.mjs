// Gera uma página por idioma a partir de dist/index.html: injeta o HTML renderizado do app e
// troca os metadados do <head>. Roda no fim do `npm run build`, depois do build do cliente
// (dist/) e do SSR (dist-ssr/).
import { mkdir, readFile, rm, writeFile } from 'node:fs/promises'

const PLACEHOLDER = '<!--app-html-->'
const root = new URL('../', import.meta.url)
const distDir = new URL('dist/', root)
const ssrDir = new URL('dist-ssr/', root)

const { render, pages } = await import(new URL('entry-server.js', ssrDir).href)
const template = await readFile(new URL('index.html', distDir), 'utf8')

if (template.split(PLACEHOLDER).length !== 2) {
  throw new Error(`dist/index.html: ${PLACEHOLDER} deve aparecer uma única vez, dentro de #app`)
}

const escapeAttr = (value) =>
  value.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')

// Cada regex captura o que vem antes e depois do valor; falha alto se o index.html mudar
function applyMeta(html, meta) {
  const fields = [
    [/(<html lang=")[^"]*(")/, meta.lang],
    [/(<title>)[^<]*(<\/title>)/, meta.title],
    [/(<meta\s+name="description"\s+content=")[^"]*(")/, meta.description],
    [/(<link rel="canonical" href=")[^"]*(")/, meta.url],
    [/(<meta property="og:url" content=")[^"]*(")/, meta.url],
    [/(<meta property="og:title" content=")[^"]*(")/, meta.title],
    [/(<meta\s+property="og:description"\s+content=")[^"]*(")/, meta.ogDescription],
    [/(<meta property="og:image" content=")[^"]*(")/, meta.ogImage],
    [/(<meta\s+property="og:image:alt"\s+content=")[^"]*(")/, meta.ogImageAlt],
    [/(<meta property="og:locale" content=")[^"]*(")/, meta.ogLocale],
    [/(<meta name="twitter:url" content=")[^"]*(")/, meta.url],
    [/(<meta name="twitter:title" content=")[^"]*(")/, meta.title],
    [/(<meta\s+name="twitter:description"\s+content=")[^"]*(")/, meta.ogDescription],
    [/(<meta name="twitter:image" content=")[^"]*(")/, meta.ogImage],
  ]
  for (const [pattern, value] of fields) {
    if (!pattern.test(html)) throw new Error(`index.html: não encontrei ${pattern}`)
    // Função no replace para um "$" no conteúdo não ser lido como padrão de substituição
    html = html.replace(pattern, (_, before, after) => before + escapeAttr(value) + after)
  }
  return html
}

for (const { locale, path } of pages) {
  const { html: appHtml, meta } = await render(locale)
  const page = applyMeta(template, meta).replace(PLACEHOLDER, () => appHtml)
  const outDir = new URL(`.${path}`, distDir)
  await mkdir(outDir, { recursive: true })
  await writeFile(new URL('index.html', outDir), page)
  console.log(`prerender: ${path} (${locale}) ${(page.length / 1024).toFixed(1)} KB`)
}

await rm(ssrDir, { recursive: true, force: true })
