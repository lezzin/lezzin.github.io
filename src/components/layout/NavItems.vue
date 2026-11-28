<script setup lang="ts">
import { navItems } from '../../constants/nav-items'

withDefaults(
  defineProps<{
    orientation?: 'horizontal' | 'vertical'
  }>(),
  {
    orientation: 'horizontal',
  }
)

const emit = defineEmits<{
  (e: 'navigate'): void
}>()
</script>

<template>
  <nav
    class="flex gap-1"
    :class="orientation === 'vertical' ? 'flex-col' : 'items-center'"
    aria-label="Navegação principal"
  >
    <a
      v-for="item in navItems"
      :key="item.href"
      :href="item.href"
      class="text-sm font-medium px-3 rounded-lg transition-colors duration-150 text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100 hover:bg-slate-100 dark:hover:bg-slate-800"
      :class="orientation === 'vertical' ? 'py-2.5' : 'py-1.5'"
      @click="emit('navigate')"
    >
      {{ item.name }}
    </a>
  </nav>
</template>
