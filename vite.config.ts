import { createHash } from 'node:crypto'
import { defineConfig, type Plugin } from 'vite'
import vue from '@vitejs/plugin-vue'

const INLINE_SCRIPT_HASHES = '__INLINE_SCRIPT_HASHES__'

// Troca o placeholder da CSP em index.html pelo sha256 de cada <script> inline (sem atributos),
// para a CSP não precisar de 'unsafe-inline'. O JSON-LD tem type e não é executado, então fica de fora.
function cspInlineScriptHashes(): Plugin {
  return {
    name: 'csp-inline-script-hashes',
    transformIndexHtml: {
      order: 'post',
      handler(html) {
        if (html.split(INLINE_SCRIPT_HASHES).length !== 2) {
          throw new Error(`index.html: ${INLINE_SCRIPT_HASHES} deve aparecer uma única vez, na CSP`)
        }
        const code = html.replace(/<!--[\s\S]*?-->/g, '')
        const hashes = [...code.matchAll(/<script>([\s\S]*?)<\/script>/g)].map(
          ([, body]) => `'sha256-${createHash('sha256').update(body!).digest('base64')}'`
        )
        return html.replace(INLINE_SCRIPT_HASHES, hashes.join(' '))
      },
    },
  }
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [vue(), cspInlineScriptHashes()],
  define: {
    __BUILD_YEAR__: JSON.stringify(new Date().getFullYear()),
  },
  build: {
    target: 'es2022',
    cssCodeSplit: true,
    sourcemap: false,
    chunkSizeWarningLimit: 500,
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes('node_modules')) {
            // lucide-vue-next também contém "vue" no caminho, então precisa vir antes
            if (id.includes('lucide-vue-next')) return 'vendor-icons'
            if (id.includes('/node_modules/@vue/') || id.includes('/node_modules/vue/'))
              return 'vendor-vue'
            return 'vendor-libs'
          }
        },
      },
    },
  },
})
