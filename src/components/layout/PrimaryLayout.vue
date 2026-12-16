<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import Header from './Header.vue'
import { useContent } from '../../i18n'

const { profile, ui } = useContent()

// O ano do build vai no HTML pré-renderizado e no primeiro render do navegador (iguais, sem
// erro de hidratação); depois de montar, vira o ano atual caso o último deploy seja de outro ano.
const year = ref(__BUILD_YEAR__)
onMounted(() => (year.value = new Date().getFullYear()))
const footerText = computed(() => `© ${year.value} · ${ui.footer}`)
</script>

<template>
  <div class="relative min-h-screen">
    <a
      href="#conteudo"
      class="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-accent focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-accent-fg focus:shadow-lg"
    >
      {{ ui.skipToContent }}
    </a>

    <Header />

    <main id="conteudo" tabindex="-1" class="pt-16 focus:outline-none">
      <slot />
    </main>

    <footer class="page-container">
      <div
        class="flex flex-col gap-3 border-t border-line py-10 sm:flex-row sm:items-end sm:justify-between"
      >
        <p class="font-handwritten text-2xl leading-none text-fg">{{ profile.name }}</p>
        <p class="font-mono text-xs text-fg-subtle">{{ footerText }}</p>
      </div>
    </footer>
  </div>
</template>
