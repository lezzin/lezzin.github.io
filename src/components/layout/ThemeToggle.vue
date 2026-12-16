<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import { Moon, Sun } from 'lucide-vue-next'
import { useTheme } from '../../composables/useTheme'
import { useContent } from '../../i18n'

const { theme, toggleTheme } = useTheme()
const { ui } = useContent()

// O pré-render não sabe o tema do visitante: até hidratar, o ícone segue a classe .dark e o
// rótulo fica neutro, para o HTML do servidor e o primeiro render no navegador serem iguais.
const hydrated = ref(false)
onMounted(() => (hydrated.value = true))

const label = computed(() => {
  if (!hydrated.value) return ui.toggleTheme
  return theme.value === 'light' ? ui.enableDark : ui.enableLight
})
</script>

<template>
  <button
    type="button"
    class="group flex size-9 items-center justify-center rounded-md text-fg-muted transition-colors duration-200 hover:bg-subtle hover:text-fg active:scale-95"
    :aria-label="label"
    :aria-pressed="hydrated ? theme === 'dark' : undefined"
    @click="toggleTheme"
  >
    <Sun
      :size="18"
      aria-hidden="true"
      class="transition-transform duration-500 group-hover:rotate-45 dark:hidden"
    />
    <Moon
      :size="18"
      aria-hidden="true"
      class="hidden transition-transform duration-500 group-hover:-rotate-12 dark:block"
    />
  </button>
</template>
