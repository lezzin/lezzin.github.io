<script setup lang="ts">
import type { ExperienceRole } from '../../../types/experience'
import { formatText } from '../../../utils/markdown'

defineProps<{
  role: ExperienceRole
  /** Cargo iniciado depois de um período fora da empresa */
  returned?: boolean
}>()
</script>

<template>
  <div>
    <div class="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
      <h4 class="font-medium">
        {{ role.title }}
        <span v-if="returned" class="text-sm font-normal text-fg-subtle">(retorno)</span>
      </h4>
      <p class="text-sm text-fg-subtle">{{ role.period }}</p>
    </div>

    <p
      class="mt-1.5 text-pretty leading-relaxed text-fg-muted"
      v-html="formatText(role.description)"
    />

    <ul
      class="mt-3 list-disc space-y-1.5 pl-5 text-[15px] leading-relaxed text-fg-muted marker:text-fg-subtle"
    >
      <li v-for="(item, index) in role.bulletPoints" :key="index" v-html="formatText(item)" />
    </ul>
  </div>
</template>
