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
      <h4 class="font-semibold">
        {{ role.title }}
        <span
          v-if="returned"
          class="ml-1.5 inline-block rounded-sm bg-accent-soft px-1.5 py-0.5 align-middle font-mono text-[10px] font-medium uppercase leading-none tracking-wider text-accent-strong"
        >
          Retorno
        </span>
      </h4>
      <p class="font-mono text-xs text-fg-subtle">{{ role.period }}</p>
    </div>

    <p
      class="mt-2 text-pretty leading-relaxed text-fg-muted"
      v-html="formatText(role.description)"
    />

    <ul class="mt-3 space-y-2">
      <li
        v-for="(item, index) in role.bulletPoints"
        :key="index"
        class="flex gap-3 text-[15px] leading-relaxed text-fg-muted"
      >
        <span
          aria-hidden="true"
          class="mt-[11px] h-0.5 w-2.5 shrink-0 rounded-full bg-line-strong"
        />
        <span v-html="formatText(item)" />
      </li>
    </ul>
  </div>
</template>
