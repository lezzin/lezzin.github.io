<script setup lang="ts">
import { computed } from 'vue'
import { sections } from '../../constants/sections'
import type { SectionId } from '../../types/section'

const props = defineProps<{
  id: SectionId
}>()

const title = computed(() => sections.find((section) => section.id === props.id)!.title)
</script>

<template>
  <section :id="id" :aria-labelledby="`${id}-title`" class="border-t border-line py-14 sm:py-20">
    <h2 :id="`${id}-title`" class="text-2xl font-semibold tracking-tight">{{ title }}</h2>
    <div class="mt-6 sm:mt-8">
      <slot />
    </div>
  </section>
</template>
