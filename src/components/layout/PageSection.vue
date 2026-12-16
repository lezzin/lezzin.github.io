<script setup lang="ts">
import { computed } from 'vue'
import { useContent } from '../../i18n'
import type { SectionId } from '../../types/section'

const props = defineProps<{
  id: SectionId
}>()

const { sections } = useContent()

const index = computed(() => sections.findIndex((section) => section.id === props.id))
const number = computed(() => String(index.value + 1).padStart(2, '0'))
const title = computed(() => sections[index.value]!.title)
</script>

<template>
  <section :id="id" :aria-labelledby="`${id}-title`" class="page-container">
    <div
      class="grid gap-8 border-t border-line py-16 sm:py-24 lg:grid-cols-[12rem_minmax(0,1fr)] lg:gap-16"
    >
      <header class="lg:sticky lg:top-28 lg:self-start">
        <p class="label" aria-hidden="true">§ {{ number }}</p>
        <h2
          :id="`${id}-title`"
          class="mt-3 text-balance text-3xl font-semibold leading-tight tracking-tight sm:text-4xl lg:text-[1.75rem]"
        >
          {{ title }}
        </h2>
      </header>

      <div class="min-w-0 max-w-2xl">
        <slot />
      </div>
    </div>
  </section>
</template>
