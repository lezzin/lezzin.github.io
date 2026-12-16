<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import Header from './Header.vue'
import { profile } from '../../constants/profile'

// O ano do build vai no HTML pré-renderizado e no primeiro render do navegador (iguais, sem
// erro de hidratação); depois de montar, vira o ano atual caso o último deploy seja de outro ano.
const year = ref(__BUILD_YEAR__)
onMounted(() => (year.value = new Date().getFullYear()))
const footerText = computed(() => `© ${year.value} · Feito com Vue.js e Tailwind CSS`)
</script>

<template>
  <div class="relative min-h-screen">
    <a
      href="#conteudo"
      class="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-accent focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-accent-fg"
    >
      Pular para o conteúdo
    </a>

    <Header />

    <main id="conteudo" tabindex="-1" class="page-container pt-16 focus:outline-none">
      <slot />
    </main>

    <footer class="border-t border-line">
      <div class="page-container py-10">
        <p class="font-handwritten text-2xl leading-none text-fg">{{ profile.name }}</p>
        <p class="mt-2 text-xs text-fg-subtle">{{ footerText }}</p>
      </div>
    </footer>
  </div>
</template>
