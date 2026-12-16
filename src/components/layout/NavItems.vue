<script setup lang="ts">
import { useContent } from '../../i18n'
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

const { sections, ui } = useContent()
const activeId = useActiveSection()
</script>

<template>
  <nav :aria-label="ui.mainNav">
    <ul class="flex" :class="orientation === 'vertical' ? 'flex-col gap-1' : 'items-center gap-1'">
      <li v-for="section in sections" :key="section.id">
        <a
          :href="`#${section.id}`"
          :aria-current="section.id === activeId ? 'location' : undefined"
          class="relative block rounded-md px-3 text-sm transition-colors duration-200"
          :class="[
            orientation === 'vertical'
              ? 'py-2.5 aria-[current]:bg-subtle'
              : 'py-2 after:absolute after:inset-x-3 after:bottom-0.5 after:h-px after:origin-left after:scale-x-0 after:bg-accent after:transition-transform after:duration-300 aria-[current]:after:scale-x-100',
            section.id === activeId ? 'text-fg' : 'text-fg-muted hover:text-fg',
          ]"
          @click="emit('navigate')"
        >
          {{ section.navLabel }}
        </a>
      </li>
    </ul>
  </nav>
</template>
