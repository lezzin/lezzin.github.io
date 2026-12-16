<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import Header from './Header.vue'
import { contactLinks } from '../../constants/contacts'

// O ano do build vai no HTML pré-renderizado e no primeiro render do navegador (iguais, sem
// erro de hidratação); depois de montar, vira o ano atual caso o último deploy seja de outro ano.
const year = ref(__BUILD_YEAR__)
onMounted(() => (year.value = new Date().getFullYear()))
const footerText = computed(() => `© ${year.value} — Feito com Vue.js e Tailwind CSS`)
const containerClass = 'max-w-5xl mx-auto px-4 sm:px-6 md:px-8'
</script>

<template>
  <div
    class="relative min-h-screen bg-slate-50 dark:bg-slate-950 selection:bg-emerald-100 dark:selection:bg-emerald-900/60"
  >
    <!-- Primeiro item do Tab: pula o cabeçalho fixo e a navegação -->
    <a
      href="#conteudo"
      class="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-emerald-700 focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white focus:shadow-lg focus:outline-none focus:ring-2 focus:ring-emerald-300"
    >
      Pular para o conteúdo
    </a>

    <Header :container-class="containerClass" />

    <main
      id="conteudo"
      tabindex="-1"
      :class="[containerClass, 'pt-28 pb-24 space-y-6 focus:outline-none']"
    >
      <slot />
    </main>

    <footer class="border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900">
      <div
        :class="[
          containerClass,
          'py-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4',
        ]"
      >
        <div>
          <p class="font-handwritten text-xl mb-0.5 text-slate-900 dark:text-slate-100">
            Leandro Adrian da Silva
          </p>
          <p class="text-xs text-slate-600 dark:text-slate-400 tracking-wide">
            {{ footerText }}
          </p>
        </div>

        <ul class="flex items-center gap-1" aria-label="Contatos">
          <li v-for="contact in contactLinks" :key="contact.name">
            <a
              :href="contact.href"
              :target="contact.newTab ? '_blank' : undefined"
              :rel="contact.newTab ? 'noopener noreferrer' : undefined"
              :aria-label="contact.ariaLabel"
              class="flex items-center justify-center size-9 rounded-lg text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
            >
              <component :is="contact.icon" aria-hidden="true" class="size-4" />
            </a>
          </li>
        </ul>
      </div>
    </footer>
  </div>
</template>
