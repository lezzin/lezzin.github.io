<script setup lang="ts">
import { navItems } from '../../constants/nav-items'
import { useActiveSection } from '../../composables/useActiveSection'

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

const activeHref = useActiveSection()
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
      class="text-sm font-medium px-3 rounded-lg transition-colors duration-150 hover:text-slate-900 dark:hover:text-slate-100 hover:bg-slate-100 dark:hover:bg-slate-800"
      :class="[
        orientation === 'vertical' ? 'py-2.5' : 'py-1.5',
        item.href === activeHref
          ? 'text-emerald-700 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-900/30'
          : 'text-slate-500 dark:text-slate-400',
      ]"
      :aria-current="item.href === activeHref ? 'location' : undefined"
      @click="emit('navigate')"
    >
      {{ item.name }}
    </a>
  </nav>
</template>
