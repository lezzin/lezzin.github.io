<script setup lang="ts">
import { computed } from 'vue'
import { sections } from '../../constants/sections'
import type { SectionId } from '../../types/section'

const props = defineProps<{
  id: SectionId
}>()

const index = computed(() => sections.findIndex((section) => section.id === props.id))
const number = computed(() => String(index.value + 1).padStart(2, '0'))
const title = computed(() => sections[index.value]!.title)
</script>

<template>
  <section :id="id" :aria-labelledby="`${id}-title`" class="border-t border-line py-16 sm:py-24">
    <div class="grid gap-8 lg:grid-cols-[11rem_minmax(0,1fr)] lg:gap-12">
      <header class="lg:sticky lg:top-24 lg:self-start">
        <p class="eyebrow" aria-hidden="true">{{ number }}</p>
        <h2
          :id="`${id}-title`"
          class="mt-2 text-balance text-2xl font-semibold tracking-tight sm:text-3xl lg:text-2xl"
        >
          {{ title }}
        </h2>
      </header>

      <div class="min-w-0">
        <slot />
      </div>
    </div>
  </section>
</template>
