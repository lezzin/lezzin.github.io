<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from 'vue'
import { Menu, X } from 'lucide-vue-next'
import ThemeToggle from './ThemeToggle.vue'
import NavItems from './NavItems.vue'
import { useContent } from '../../i18n'

const { ui } = useContent()

const menuOpen = ref(false)
const menuButtonRef = ref<HTMLButtonElement | null>(null)

const scrolled = ref(false)

const closeMenu = () => {
  menuOpen.value = false
}

const onKeydown = (e: KeyboardEvent) => {
  if (e.key === 'Escape' && menuOpen.value) {
    closeMenu()
    menuButtonRef.value?.focus()
  }
}

const onScroll = () => {
  scrolled.value = window.scrollY > 8
}

// Criado no onMounted: o pré-render (Node) não tem window
let desktopQuery: MediaQueryList | null = null
const onBreakpointChange = (e: MediaQueryListEvent) => {
  if (e.matches) closeMenu()
}

onMounted(() => {
  window.addEventListener('keydown', onKeydown)
  window.addEventListener('scroll', onScroll, { passive: true })
  onScroll()
  desktopQuery = window.matchMedia('(min-width: 768px)')
  desktopQuery.addEventListener('change', onBreakpointChange)
})

onBeforeUnmount(() => {
  window.removeEventListener('keydown', onKeydown)
  window.removeEventListener('scroll', onScroll)
  desktopQuery?.removeEventListener('change', onBreakpointChange)
})
</script>

<template>
  <header
    class="fixed inset-x-0 top-0 z-40 border-b transition-colors duration-300"
    :class="
      scrolled || menuOpen
        ? 'border-line bg-canvas/85 backdrop-blur-md'
        : 'border-transparent bg-canvas'
    "
  >
    <div class="page-container flex h-16 items-center justify-between gap-4">
      <a
        href="#"
        class="font-handwritten text-2xl leading-none tracking-tight text-fg"
        :aria-label="ui.home"
        @click="closeMenu"
      >
        L<span class="text-accent-ink">.</span>Adrian
      </a>

      <div class="flex items-center gap-1">
        <NavItems class="hidden md:block" />

        <a
          :href="ui.otherLanguage.href"
          :hreflang="ui.otherLanguage.lang"
          :lang="ui.otherLanguage.lang"
          :aria-label="ui.otherLanguage.ariaLabel"
          class="flex h-9 items-center rounded-md px-2.5 font-mono text-xs text-fg-muted transition-colors duration-200 hover:bg-subtle hover:text-fg"
        >
          {{ ui.otherLanguage.label }}
        </a>

        <ThemeToggle />

        <button
          ref="menuButtonRef"
          type="button"
          class="flex size-9 items-center justify-center rounded-md text-fg-muted transition-colors duration-200 hover:bg-subtle hover:text-fg active:scale-95 md:hidden"
          :aria-label="menuOpen ? ui.closeMenu : ui.openMenu"
          :aria-expanded="menuOpen"
          aria-controls="mobile-menu"
          @click="menuOpen = !menuOpen"
        >
          <X v-if="menuOpen" :size="18" aria-hidden="true" />
          <Menu v-else :size="18" aria-hidden="true" />
        </button>
      </div>
    </div>

    <div v-show="menuOpen" id="mobile-menu" class="border-t border-line md:hidden">
      <NavItems class="page-container py-3" orientation="vertical" @navigate="closeMenu" />
    </div>
  </header>
</template>
