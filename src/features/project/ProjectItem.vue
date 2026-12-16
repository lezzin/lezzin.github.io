<script setup lang="ts">
import { computed, inject } from 'vue'
import { ArrowUpRight, ExternalLink } from 'lucide-vue-next'
import type { Project } from '../../types/project'
import { projectModalKey } from '../../types/project-modal'
import { formatText } from '../../utils/markdown'
import { displayHost } from '../../utils/url'
import { inlineList } from '../../utils/technologies'

const props = defineProps<{
  project: Project
  context: string
  number: number
}>()

const projectModal = inject(projectModalKey)

const openProject = () => {
  projectModal?.openProject(props.project)
}

const paddedNumber = computed(() => String(props.number).padStart(2, '0'))
</script>

<template>
  <article
    class="group relative grid gap-x-6 rounded-sm py-7 has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-4 has-[:focus-visible]:outline-accent sm:grid-cols-[2rem_minmax(0,1fr)_1.25rem]"
  >
    <p aria-hidden="true" class="hidden pt-0.5 font-mono text-xs text-fg-subtle sm:block">
      {{ paddedNumber }}
    </p>

    <div class="min-w-0">
      <p class="eyebrow">{{ context }}</p>

      <h3
        class="mt-2 text-lg font-semibold tracking-tight transition-colors group-hover:text-accent"
      >
        <!-- O ::after estica o botão sobre o item inteiro, mantendo o título fora do botão -->
        <button
          type="button"
          class="text-left after:absolute after:inset-0 after:content-[''] focus-visible:outline-none"
          :aria-label="`Ler estudo de caso: ${project.name}`"
          @click="openProject"
        >
          {{ project.name }}
        </button>
      </h3>

      <p
        class="mt-2 text-pretty leading-relaxed text-fg-muted"
        v-html="formatText(project.summary)"
      />

      <!-- dt antes de dd é a ordem válida; o flex-col-reverse só inverte a exibição -->
      <dl v-if="project.metrics?.length" class="mt-5 flex flex-wrap gap-x-10 gap-y-4">
        <div v-for="metric in project.metrics" :key="metric.label" class="flex flex-col-reverse">
          <dt class="mt-0.5 text-xs text-fg-subtle">{{ metric.label }}</dt>
          <dd class="font-mono text-lg font-medium">{{ metric.value }}</dd>
        </div>
      </dl>

      <div class="mt-5 flex flex-wrap items-center gap-x-6 gap-y-2">
        <p class="font-mono text-xs leading-relaxed text-fg-subtle">
          <span class="sr-only">Tecnologias: </span>{{ inlineList(project.technologies) }}
        </p>

        <!-- z-10 coloca o link acima do botão esticado sobre o item -->
        <a
          v-if="project.url"
          :href="project.url"
          target="_blank"
          rel="noopener noreferrer"
          class="relative z-10 inline-flex items-center gap-1.5 text-xs font-medium text-accent underline-offset-4 hover:underline"
          :aria-label="`Abrir site do projeto ${project.name} (${displayHost(project.url)})`"
        >
          <ExternalLink :size="12" aria-hidden="true" />
          {{ displayHost(project.url) }}
        </a>
      </div>
    </div>

    <ArrowUpRight
      :size="20"
      aria-hidden="true"
      class="mt-6 hidden text-fg-subtle transition-[color,transform] duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent sm:block"
    />
  </article>
</template>
