<script setup lang="ts">
import { computed, inject } from 'vue'
import type { Experience } from '../../../types/experience'
import { projectModalKey } from '../../../types/project-modal'
import ExperienceRoleItem from './ExperienceRoleItem.vue'
import { groupRolePeriods } from '../../../utils/period'
import { inlineList } from '../../../utils/technologies'

const props = defineProps<{
  experience: Experience
}>()

const projectModal = inject(projectModalKey)

const rolePeriods = computed(() => groupRolePeriods(props.experience.roles))
const periodText = computed(() =>
  inlineList(rolePeriods.value.segments.map((segment) => `${segment.start} – ${segment.end}`))
)

const subtitle = computed(() =>
  props.experience.freelance
    ? `Freelance · ${props.experience.location}`
    : props.experience.location
)
</script>

<template>
  <article>
    <div class="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
      <h3 class="text-lg font-semibold">{{ experience.company }}</h3>
      <p v-if="experience.roles.length > 1" class="text-sm text-fg-subtle">{{ periodText }}</p>
    </div>
    <p class="text-sm text-fg-muted">{{ subtitle }}</p>

    <div class="mt-5 space-y-6">
      <ExperienceRoleItem
        v-for="(role, index) in experience.roles"
        :key="`${role.title}-${role.period}`"
        :role="role"
        :returned="rolePeriods.returnedRoles.has(index)"
      />
    </div>

    <p v-if="experience.projects?.length" class="mt-5 text-sm text-fg-muted">
      Projetos:
      <template v-for="(project, index) in experience.projects" :key="project.name">
        <button
          type="button"
          class="font-medium text-accent underline-offset-4 hover:underline"
          :aria-label="`Ler estudo de caso: ${project.name}`"
          @click="projectModal?.openProject(project)"
        >
          {{ project.name }}</button
        ><span v-if="index < experience.projects.length - 1">, </span>
      </template>
    </p>
  </article>
</template>
