// Pré-renderiza a página: injeta o HTML do app em dist/index.html, para o conteúdo
// aparecer antes do JavaScript carregar. Roda no fim do `npm run build`, depois do build
// do cliente (dist/) e do build SSR (dist-ssr/).
import { readFile, rm, writeFile } from 'node:fs/promises'

const PLACEHOLDER = '<!--app-html-->'
const root = new URL('../', import.meta.url)
const indexUrl = new URL('dist/index.html', root)
const ssrDir = new URL('dist-ssr/', root)

const { render } = await import(new URL('entry-server.js', ssrDir).href)
const template = await readFile(indexUrl, 'utf8')

if (template.split(PLACEHOLDER).length !== 2) {
  throw new Error(`dist/index.html: ${PLACEHOLDER} deve aparecer uma única vez, dentro de #app`)
}

const appHtml = await render()
// Função no replace para um "$" no conteúdo não ser lido como padrão de substituição
await writeFile(
  indexUrl,
  template.replace(PLACEHOLDER, () => appHtml)
)
await rm(ssrDir, { recursive: true, force: true })

console.log(`prerender: ${(appHtml.length / 1024).toFixed(1)} KB de HTML em dist/index.html`)
