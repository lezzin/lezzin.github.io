<script setup lang="ts">
import type { ExperienceRole } from '../../../types/experience'
import { formatText } from '../../../utils/markdown'
import { useContent } from '../../../i18n'

defineProps<{
  role: ExperienceRole
  /** Cargo iniciado depois de um período fora da empresa */
  returned?: boolean
  /** Com um cargo só, o período já aparece no topo da empresa */
  showPeriod?: boolean
}>()

const { ui } = useContent()
</script>

<template>
  <div>
    <div class="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
      <h4 class="font-medium">
        {{ role.title }}
        <span v-if="returned" class="tag ml-1.5 align-middle">{{ ui.experience.returned }}</span>
      </h4>
      <p v-if="showPeriod" class="font-mono text-xs text-fg-subtle">{{ role.period }}</p>
    </div>

    <p
      class="mt-1.5 text-pretty leading-relaxed text-fg-muted"
      v-html="formatText(role.description)"
    />

    <ul class="mt-3 space-y-2 text-[15px] leading-relaxed text-fg-muted">
      <li
        v-for="(item, index) in role.bulletPoints"
        :key="index"
        class="relative pl-5 before:absolute before:left-0 before:top-[11px] before:h-0.5 before:w-2.5 before:rounded-full before:bg-line-strong"
        v-html="formatText(item)"
      />
    </ul>
  </div>
</template>
