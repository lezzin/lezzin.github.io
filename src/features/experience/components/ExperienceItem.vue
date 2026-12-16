<script setup lang="ts">
import { computed, inject } from 'vue'
import { ArrowUpRight } from 'lucide-vue-next'
import type { Experience } from '../../../types/experience'
import { projectModalKey } from '../../../types/project-modal'
import ExperienceRoleItem from './ExperienceRoleItem.vue'
import { groupRolePeriods } from '../../../utils/period'
import { inlineList, uniqueTechnologies } from '../../../utils/technologies'

const props = defineProps<{
  experience: Experience
}>()

const projectModal = inject(projectModalKey)

const rolePeriods = computed(() => groupRolePeriods(props.experience.roles))
const periodText = computed(() =>
  inlineList(rolePeriods.value.segments.map((segment) => `${segment.start} – ${segment.end}`))
)

const isCurrent = computed(() => props.experience.roles[0]!.period.endsWith('Atual'))

const subtitle = computed(() =>
  props.experience.freelance
    ? `Freelance · ${props.experience.location}`
    : props.experience.location
)

const stack = computed(() => uniqueTechnologies(props.experience.projects ?? []))
</script>

<template>
  <article>
    <header class="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6">
      <div>
        <h3 class="text-xl font-semibold tracking-tight">{{ experience.company }}</h3>
        <p class="mt-1 text-sm text-fg-muted">{{ subtitle }}</p>
      </div>
      <p v-if="experience.roles.length > 1" class="font-mono text-xs text-fg-subtle">
        {{ periodText }}
      </p>
    </header>

    <ol class="mt-6 space-y-8 border-l border-line pl-6">
      <li
        v-for="(role, index) in experience.roles"
        :key="`${role.title}-${role.period}`"
        class="relative"
      >
        <span
          aria-hidden="true"
          class="absolute -left-6 top-[7px] size-[9px] -translate-x-1/2 rounded-full ring-4 ring-canvas"
          :class="index === 0 && isCurrent ? 'bg-accent' : 'bg-line-strong'"
        />
        <ExperienceRoleItem :role="role" :returned="rolePeriods.returnedRoles.has(index)" />
      </li>
    </ol>

    <dl class="mt-8 space-y-4 pl-6">
      <div
        v-if="stack.length"
        class="sm:grid sm:grid-cols-[5.5rem_minmax(0,1fr)] sm:items-baseline sm:gap-4"
      >
        <dt class="eyebrow">Stack</dt>
        <dd class="mt-1 font-mono text-xs leading-relaxed text-fg-muted sm:mt-0">
          {{ inlineList(stack) }}
        </dd>
      </div>

      <div
        v-if="experience.projects?.length"
        class="sm:grid sm:grid-cols-[5.5rem_minmax(0,1fr)] sm:items-baseline sm:gap-4"
      >
        <dt class="eyebrow">Projetos</dt>
        <dd class="mt-2 sm:mt-0">
          <ul class="flex flex-wrap gap-2">
            <li v-for="project in experience.projects" :key="project.name">
              <button
                type="button"
                class="group inline-flex items-center gap-1 rounded-md border border-line px-2.5 py-1 text-sm text-fg transition-colors hover:border-line-strong hover:bg-subtle"
                :aria-label="`Ler estudo de caso: ${project.name}`"
                @click="projectModal?.openProject(project)"
              >
                {{ project.name }}
                <ArrowUpRight
                  :size="14"
                  aria-hidden="true"
                  class="text-fg-subtle transition-colors group-hover:text-accent"
                />
              </button>
            </li>
          </ul>
        </dd>
      </div>
    </dl>
  </article>
</template>
