<script setup lang="ts">
import { sections } from '../../constants/sections'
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

const activeId = useActiveSection()
</script>

<template>
  <nav aria-label="Navegação principal">
    <ul class="flex" :class="orientation === 'vertical' ? 'flex-col gap-1' : 'items-center gap-1'">
      <li v-for="section in sections" :key="section.id">
        <a
          :href="`#${section.id}`"
          :aria-current="section.id === activeId ? 'location' : undefined"
          class="relative block rounded-md text-sm transition-colors duration-150"
          :class="[
            orientation === 'vertical'
              ? 'px-3 py-2.5 aria-[current]:bg-subtle'
              : 'px-3 py-2 after:absolute after:inset-x-3 after:-bottom-px after:h-px after:bg-accent after:opacity-0 after:transition-opacity aria-[current]:after:opacity-100',
            section.id === activeId ? 'font-medium text-fg' : 'text-fg-muted hover:text-fg',
          ]"
          @click="emit('navigate')"
        >
          {{ section.navLabel }}
        </a>
      </li>
    </ul>
  </nav>
</template>
