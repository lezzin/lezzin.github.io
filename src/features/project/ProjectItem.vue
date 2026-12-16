<script setup lang="ts">
import { inject } from 'vue'
import { ArrowUpRight, Code2, ExternalLink } from 'lucide-vue-next'
import type { Project } from '../../types/project'
import { projectModalKey } from '../../types/project-modal'
import { formatText } from '../../utils/markdown'
import { displayHost } from '../../utils/url'

const props = defineProps<{
  project: Project
}>()

const projectModal = inject(projectModalKey)

const openProject = () => {
  projectModal?.openProject(props.project)
}
</script>

<template>
  <article
    class="group relative flex w-full flex-col rounded-xl border border-slate-200 bg-white p-5 text-left transition-all duration-200 hover:border-emerald-300 hover:shadow-md has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-emerald-500 has-[:focus-visible]:ring-offset-2 dark:border-slate-700 dark:bg-slate-800/50 dark:hover:border-emerald-700 dark:has-[:focus-visible]:ring-offset-slate-900"
  >
    <div class="mb-3 flex w-full items-start justify-between gap-3">
      <h3
        class="text-sm font-bold text-slate-900 transition-colors group-hover:text-emerald-600 dark:text-slate-100 dark:group-hover:text-emerald-400"
      >
        <!-- O ::after estica o botão sobre o card inteiro, mantendo o título fora do botão -->
        <button
          type="button"
          class="text-left focus-visible:outline-none after:absolute after:inset-0 after:rounded-xl after:content-['']"
          :aria-label="`Ler estudo de caso: ${project.name}`"
          @click="openProject"
        >
          {{ project.name }}
        </button>
      </h3>

      <ArrowUpRight
        :size="16"
        aria-hidden="true"
        class="shrink-0 text-slate-400 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-emerald-500"
      />
    </div>

    <p
      class="mb-4 w-full text-sm leading-relaxed text-slate-600 dark:text-slate-400"
      v-html="formatText(project.summary)"
    />

    <!-- z-10 coloca o link acima do botão esticado sobre o card -->
    <a
      v-if="project.url"
      :href="project.url"
      target="_blank"
      rel="noopener noreferrer"
      class="relative z-10 -mt-2 mb-4 inline-flex w-fit items-center gap-1.5 text-xs font-semibold text-emerald-700 hover:text-emerald-800 hover:underline underline-offset-4 dark:text-emerald-400 dark:hover:text-emerald-300"
      :aria-label="`Abrir site do projeto ${project.name} (${displayHost(project.url)})`"
    >
      <ExternalLink :size="12" aria-hidden="true" />
      {{ displayHost(project.url) }}
    </a>

    <div class="mt-auto w-full border-t border-slate-100 pt-3 dark:border-slate-700/70">
      <div class="flex flex-wrap items-center gap-1.5">
        <Code2 :size="13" aria-hidden="true" class="shrink-0 text-emerald-500" />

        <span
          v-for="(technology, techIdx) in project.technologies"
          :key="technology"
          class="inline-flex rounded-md bg-slate-100 px-2 py-1 text-[10px] font-medium text-slate-600 dark:bg-slate-700/60 dark:text-slate-300"
          :class="{
            'max-sm:hidden': techIdx >= 3,
            'hidden sm:inline-flex md:hidden': techIdx >= 5,
          }"
        >
          {{ technology }}
        </span>

        <span v-if="project.technologies.length > 3" class="text-[10px] text-slate-400 sm:hidden">
          +{{ project.technologies.length - 3 }}
        </span>
        <span
          v-if="project.technologies.length > 5"
          class="hidden text-[10px] text-slate-400 sm:inline-block"
        >
          +{{ project.technologies.length - 5 }}
        </span>
      </div>
    </div>
  </article>
</template>
