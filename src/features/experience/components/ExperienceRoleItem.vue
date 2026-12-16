<script setup lang="ts">
import { computed, ref } from 'vue'
import { ChevronDown } from 'lucide-vue-next'
import type { ExperienceRole } from '../../../types/experience'
import { formatText } from '../../../utils/markdown'

const VISIBLE_BULLETS_COUNT = 3

const props = defineProps<{
  role: ExperienceRole
  /** Mostra cargo e período; usado quando a empresa tem mais de um cargo */
  showHeading?: boolean
  /** Cargo iniciado depois de um período fora da empresa */
  returned?: boolean
}>()

const showAllBullets = ref(false)

const visibleBullets = computed(() =>
  showAllBullets.value
    ? props.role.bulletPoints
    : props.role.bulletPoints.slice(0, VISIBLE_BULLETS_COUNT)
)

const remainingBulletsCount = computed(() =>
  Math.max(0, props.role.bulletPoints.length - VISIBLE_BULLETS_COUNT)
)

const toggleBulletsText = computed(() => {
  if (showAllBullets.value) return 'Ver menos'
  const count = remainingBulletsCount.value
  return `Ver mais ${count} ${count === 1 ? 'ponto' : 'pontos'}`
})
</script>

<template>
  <div>
    <div v-if="showHeading" class="flex flex-wrap items-baseline justify-between gap-x-3 mb-2">
      <h4 class="text-base font-bold text-slate-900 dark:text-slate-100">
        {{ role.title }}
        <span
          v-if="returned"
          class="ml-1.5 align-middle inline-flex rounded-full bg-emerald-100 dark:bg-emerald-900/40 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-emerald-700 dark:text-emerald-300"
        >
          Retorno
        </span>
      </h4>
      <span class="text-xs font-medium text-slate-500 dark:text-slate-400 whitespace-nowrap">
        {{ role.period }}
      </span>
    </div>

    <p
      class="text-sm text-slate-600 dark:text-slate-400 leading-relaxed mb-4"
      v-html="formatText(role.description)"
    />

    <ul class="space-y-2.5">
      <li
        v-for="(item, i) in visibleBullets"
        :key="i"
        class="flex items-start gap-3 text-sm text-slate-600 dark:text-slate-400"
      >
        <span
          class="mt-[7px] size-1.5 rounded-full bg-emerald-400 dark:bg-emerald-500 flex-shrink-0"
        />
        <span class="leading-relaxed" v-html="formatText(item)" />
      </li>
    </ul>

    <button
      v-if="remainingBulletsCount > 0"
      type="button"
      :aria-expanded="showAllBullets"
      @click="showAllBullets = !showAllBullets"
      class="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-600 dark:text-emerald-400 hover:text-emerald-700 dark:hover:text-emerald-300 transition-colors"
    >
      <ChevronDown
        :size="14"
        aria-hidden="true"
        class="transition-transform duration-200"
        :class="{ 'rotate-180': showAllBullets }"
      />
      {{ toggleBulletsText }}
    </button>
  </div>
</template>
