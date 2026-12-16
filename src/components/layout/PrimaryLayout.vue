<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import Header from './Header.vue'
import { contactLinks } from '../../constants/contacts'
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
      <div
        class="page-container flex flex-col gap-6 py-10 sm:flex-row sm:items-center sm:justify-between"
      >
        <div>
          <p class="font-handwritten text-2xl leading-none text-fg">{{ profile.name }}</p>
          <p class="mt-2 text-xs text-fg-subtle">{{ footerText }}</p>
        </div>

        <ul class="-ml-2 flex items-center gap-1 sm:ml-0" aria-label="Contatos">
          <li v-for="contact in contactLinks" :key="contact.id">
            <a
              :href="contact.href"
              :target="contact.newTab ? '_blank' : undefined"
              :rel="contact.newTab ? 'noopener noreferrer' : undefined"
              :aria-label="contact.ariaLabel"
              class="flex size-9 items-center justify-center rounded-md text-fg-muted transition-colors hover:bg-subtle hover:text-fg"
            >
              <component :is="contact.icon" aria-hidden="true" class="size-4" />
            </a>
          </li>
        </ul>
      </div>
    </footer>
  </div>
</template>
