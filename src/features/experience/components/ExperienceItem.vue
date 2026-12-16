<script setup lang="ts">
import { computed, inject } from 'vue'
import { ArrowUpRight, Calendar, FolderOpen } from 'lucide-vue-next'
import type { Experience } from '../../../types/experience'
import { projectModalKey } from '../../../types/project-modal'
import ExperienceRoleItem from './ExperienceRoleItem.vue'
import { groupRolePeriods } from '../../../utils/period'

const props = defineProps<{
  experience: Experience
}>()

const projectModal = inject(projectModalKey)

const hasMultipleRoles = computed(() => props.experience.roles.length > 1)
const currentRole = computed(() => props.experience.roles[0]!)

// Períodos contínuos na empresa; mais de um quando a pessoa saiu e voltou
const rolePeriods = computed(() => groupRolePeriods(props.experience.roles))
</script>

<template>
  <article
    class="w-full bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden transition-all duration-200 hover:border-slate-300 dark:hover:border-slate-700"
  >
    <div class="h-1.5 bg-gradient-to-r from-emerald-400 via-emerald-500 to-teal-500" />

    <div class="p-6 md:p-8">
      <div class="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3 mb-5">
        <div>
          <h3 class="text-xl font-bold text-slate-900 dark:text-slate-100 leading-tight mb-1">
            {{ hasMultipleRoles ? experience.company : currentRole.title }}
          </h3>
          <p class="text-sm font-semibold text-emerald-600 dark:text-emerald-400">
            <template v-if="hasMultipleRoles">
              {{ experience.location }} · {{ experience.roles.length }} cargos
            </template>
            <template v-else>{{ experience.company }} · {{ experience.location }}</template>
          </p>
        </div>

        <span
          class="self-start inline-flex flex-wrap items-center gap-x-1.5 text-xs font-medium text-slate-500 dark:text-slate-400 bg-slate-100 dark:bg-slate-800/80 px-3 py-1 rounded-full"
        >
          <Calendar :size="12" aria-hidden="true" class="text-emerald-500" />
          <template v-for="(segment, i) in rolePeriods.segments" :key="segment.start">
            <span v-if="i > 0" aria-hidden="true">·</span>
            <span class="whitespace-nowrap">{{ segment.start }} – {{ segment.end }}</span>
          </template>
        </span>
      </div>

      <ol
        v-if="hasMultipleRoles"
        class="relative space-y-6 border-l-2 border-slate-200 dark:border-slate-800 pl-5 ml-1"
      >
        <li v-for="(role, i) in experience.roles" :key="role.title" class="relative">
          <span
            class="absolute -left-[27px] top-1.5 size-3 rounded-full border-2 border-white dark:border-slate-900 bg-emerald-500"
            aria-hidden="true"
          />
          <ExperienceRoleItem
            :role="role"
            show-heading
            :returned="rolePeriods.returnedRoles.has(i)"
          />
        </li>
      </ol>

      <ExperienceRoleItem v-else :role="currentRole" />

      <div
        v-if="experience.projects?.length"
        class="mt-6 pt-5 border-t border-slate-100 dark:border-slate-800"
      >
        <div class="flex items-center gap-2 mb-3">
          <FolderOpen
            :size="13"
            aria-hidden="true"
            class="text-emerald-500 dark:text-emerald-400"
          />
          <p
            class="text-xs font-bold uppercase tracking-widest text-emerald-600 dark:text-emerald-400"
          >
            Projetos
          </p>
        </div>

        <ul class="flex flex-wrap gap-2">
          <li v-for="project in experience.projects" :key="project.name">
            <button
              type="button"
              class="group inline-flex items-center gap-1.5 rounded-lg border border-slate-200 dark:border-slate-700 px-3 py-1.5 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:border-emerald-300 dark:hover:border-emerald-700 hover:text-emerald-700 dark:hover:text-emerald-400 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500"
              :aria-label="`Ler estudo de caso: ${project.name}`"
              @click="projectModal?.openProject(project)"
            >
              {{ project.name }}
              <ArrowUpRight
                :size="13"
                aria-hidden="true"
                class="text-slate-400 group-hover:text-emerald-500 transition-colors"
              />
            </button>
          </li>
        </ul>
      </div>
    </div>
  </article>
</template>
