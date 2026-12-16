<script setup lang="ts">
import { computed, inject } from 'vue'
import { ArrowUpRight } from 'lucide-vue-next'
import type { Project } from '../../types/project'
import { projectModalKey } from '../../types/project-modal'
import { formatText } from '../../utils/markdown'
import { displayHost } from '../../utils/url'
import { useContent } from '../../i18n'

const props = defineProps<{
  project: Project
  context: string
  number: number
}>()

const projectModal = inject(projectModalKey)
const { ui } = useContent()

const openProject = () => {
  projectModal?.openProject(props.project)
}

const paddedNumber = computed(() => String(props.number).padStart(2, '0'))
</script>

<template>
  <article
    class="group relative -mx-3 grid gap-x-6 rounded-lg px-3 py-7 transition-colors duration-200 hover:bg-surface has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-accent-ink sm:grid-cols-[2.5rem_minmax(0,1fr)_1.25rem]"
  >
    <p aria-hidden="true" class="hidden pt-1 font-mono text-xs text-fg-subtle sm:block">
      {{ paddedNumber }}
    </p>

    <div class="min-w-0">
      <p class="label">{{ context }}</p>

      <h3
        class="mt-2 text-xl font-semibold tracking-tight transition-colors duration-200 group-hover:text-accent-ink"
      >
        <!-- O ::after estica o botão sobre o item inteiro, mantendo o título fora do botão -->
        <button
          type="button"
          class="text-left after:absolute after:inset-0 after:rounded-lg after:content-[''] focus-visible:outline-none"
          :aria-label="ui.projects.readCaseStudy(project.name)"
          @click="openProject"
        >
          {{ project.name }}
        </button>
      </h3>

      <p
        class="mt-2 text-pretty leading-relaxed text-fg-muted"
        v-html="formatText(project.summary)"
      />

      <p class="mt-3 text-pretty text-[15px] leading-relaxed text-fg-muted">
        <span class="font-medium text-fg">{{ ui.projects.challenge }}</span
        >{{ ' ' }}<span v-html="formatText(project.problem)" />
      </p>

      <div class="mt-4 flex flex-wrap items-center gap-1.5">
        <span class="sr-only">{{ ui.projects.technologies }}</span>
        <span v-for="technology in project.technologies" :key="technology" class="tag">
          {{ technology }}
        </span>

        <!-- z-10 coloca o link acima do botão esticado sobre o item -->
        <a
          v-if="project.url"
          :href="project.url"
          target="_blank"
          rel="noopener noreferrer"
          class="relative z-10 ml-2 text-sm font-medium text-accent-ink underline-offset-4 hover:underline"
          :aria-label="ui.projects.openSite(project.name, displayHost(project.url))"
        >
          {{ displayHost(project.url) }} ↗
        </a>
      </div>
    </div>

    <ArrowUpRight
      :size="20"
      aria-hidden="true"
      class="mt-6 hidden text-fg-subtle transition-[color,transform] duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent-ink sm:block"
    />
  </article>
</template>
