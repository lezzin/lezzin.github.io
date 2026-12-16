<script setup lang="ts">
import { computed, inject } from 'vue'
import type { Experience } from '../../../types/experience'
import { projectModalKey } from '../../../types/project-modal'
import ExperienceRoleItem from './ExperienceRoleItem.vue'
import { groupRolePeriods, isOngoing } from '../../../utils/period'
import { useContent } from '../../../i18n'

const props = defineProps<{
  experience: Experience
}>()

const projectModal = inject(projectModalKey)
const { ui } = useContent()

const rolePeriods = computed(() => groupRolePeriods(props.experience.roles))
const isCurrent = computed(() => isOngoing(props.experience.roles[0]!.period))
const hasManyRoles = computed(() => props.experience.roles.length > 1)

const subtitle = computed(() =>
  props.experience.freelance
    ? `${ui.experience.freelance} · ${props.experience.location}`
    : props.experience.location
)
</script>

<template>
  <article class="relative border-l border-line pl-6 sm:pl-8">
    <span
      aria-hidden="true"
      class="absolute -left-[5px] top-2 size-[9px] rounded-full"
      :class="isCurrent ? 'bg-accent ring-4 ring-accent/20' : 'bg-line-strong'"
    />

    <p class="font-mono text-xs text-fg-subtle">
      <template v-for="(segment, index) in rolePeriods.segments" :key="segment.start">
        <span v-if="index > 0" aria-hidden="true"> · </span>
        <span class="whitespace-nowrap">{{ segment.start }} – {{ segment.end }}</span>
      </template>
    </p>
    <h3 class="mt-2 text-xl font-semibold tracking-tight">{{ experience.company }}</h3>
    <p class="text-sm text-fg-muted">{{ subtitle }}</p>

    <div class="mt-6 space-y-7">
      <ExperienceRoleItem
        v-for="(role, index) in experience.roles"
        :key="`${role.title}-${role.period}`"
        :role="role"
        :returned="rolePeriods.returnedRoles.has(index)"
        :show-period="hasManyRoles"
      />
    </div>

    <div
      v-if="experience.projects?.length"
      class="mt-6 flex flex-wrap items-baseline gap-x-3 gap-y-2"
    >
      <span class="label">{{ ui.experience.projects }}</span>
      <button
        v-for="project in experience.projects"
        :key="project.name"
        type="button"
        class="text-sm font-medium text-accent-ink underline decoration-accent/40 underline-offset-4 transition-colors hover:decoration-accent"
        :aria-label="ui.projects.readCaseStudy(project.name)"
        @click="projectModal?.openProject(project)"
      >
        {{ project.name }}
      </button>
    </div>
  </article>
</template>
