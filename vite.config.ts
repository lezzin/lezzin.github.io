import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

// https://vite.dev/config/
export default defineConfig({
  plugins: [vue()],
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
