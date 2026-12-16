<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import { Moon, Sun } from 'lucide-vue-next'
import { useTheme } from '../../composables/useTheme'

const { theme, toggleTheme } = useTheme()

// O HTML pré-renderizado não sabe o tema do visitante. Até a hidratação terminar, o ícone
// segue a classe .dark (aplicada pelo script inline) e o rótulo fica neutro; assim o HTML
// do servidor e o do primeiro render no navegador são iguais.
const hydrated = ref(false)
onMounted(() => (hydrated.value = true))

const label = computed(() => {
  if (!hydrated.value) return 'Alternar tema'
  return theme.value === 'light' ? 'Ativar modo escuro' : 'Ativar modo claro'
})
</script>

<template>
  <button
    type="button"
    @click="toggleTheme"
    class="flex items-center justify-center size-9 rounded-lg border border-slate-200 dark:border-slate-700 text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-slate-900 dark:hover:text-slate-100 transition-colors"
    :aria-label="label"
    :aria-pressed="hydrated ? theme === 'dark' : undefined"
  >
    <Sun :size="16" aria-hidden="true" class="dark:hidden" />
    <Moon :size="16" aria-hidden="true" class="hidden dark:block" />
  </button>
</template>
