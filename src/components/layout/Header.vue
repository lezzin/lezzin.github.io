<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from 'vue'
import { Menu, X } from 'lucide-vue-next'
import ThemeToggle from './ThemeToggle.vue'
import NavItems from './NavItems.vue'

defineProps<{
  containerClass: string
}>()

const menuOpen = ref(false)
const menuButtonRef = ref<HTMLButtonElement | null>(null)

const closeMenu = () => {
  menuOpen.value = false
}

const onKeydown = (e: KeyboardEvent) => {
  if (e.key === 'Escape' && menuOpen.value) {
    closeMenu()
    menuButtonRef.value?.focus()
  }
}

// Fecha o menu se a tela crescer para o layout com navegação inline.
// Criado no onMounted porque o pré-render (Node) não tem window.
let desktopQuery: MediaQueryList | null = null
const onBreakpointChange = (e: MediaQueryListEvent) => {
  if (e.matches) closeMenu()
}

onMounted(() => {
  window.addEventListener('keydown', onKeydown)
  desktopQuery = window.matchMedia('(min-width: 768px)')
  desktopQuery.addEventListener('change', onBreakpointChange)
})

onBeforeUnmount(() => {
  window.removeEventListener('keydown', onKeydown)
  desktopQuery?.removeEventListener('change', onBreakpointChange)
})
</script>

<template>
  <header
    class="fixed left-0 right-0 z-40 bg-white dark:bg-slate-950 border-b border-slate-200/70 dark:border-slate-800/70 transition-all duration-200"
  >
    <div :class="[containerClass, 'w-full flex items-center justify-between py-3.5']">
      <a
        href="#"
        class="font-handwritten text-2xl tracking-tight text-slate-900 dark:text-slate-100"
        @click="closeMenu"
      >
        L<span class="text-emerald-500 dark:text-emerald-400">.</span>Adrian
      </a>

      <NavItems class="hidden md:flex" />

      <div class="flex items-center gap-2">
        <ThemeToggle />

        <button
          ref="menuButtonRef"
          type="button"
          class="md:hidden flex items-center justify-center size-9 rounded-lg border border-slate-200 dark:border-slate-700 text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-slate-900 dark:hover:text-slate-100 transition-colors"
          :aria-label="menuOpen ? 'Fechar menu' : 'Abrir menu'"
          :aria-expanded="menuOpen"
          aria-controls="mobile-menu"
          @click="menuOpen = !menuOpen"
        >
          <X v-if="menuOpen" :size="16" aria-hidden="true" />
          <Menu v-else :size="16" aria-hidden="true" />
        </button>
      </div>
    </div>

    <div
      v-show="menuOpen"
      id="mobile-menu"
      class="md:hidden border-t border-slate-200/70 dark:border-slate-800/70"
    >
      <NavItems :class="[containerClass, 'py-3']" orientation="vertical" @navigate="closeMenu" />
    </div>
  </header>
</template>
