<script setup lang="ts">
import { inject } from 'vue'
import type { Project } from '../../types/project'
import { projectModalKey } from '../../types/project-modal'
import { formatText } from '../../utils/markdown'
import { displayHost } from '../../utils/url'
import { inlineList } from '../../utils/technologies'

const props = defineProps<{
  project: Project
  context: string
}>()

const projectModal = inject(projectModalKey)

const openProject = () => {
  projectModal?.openProject(props.project)
}
</script>

<template>
  <article
    class="group relative rounded-sm py-5 has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-4 has-[:focus-visible]:outline-accent"
  >
    <div class="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
      <h3 class="font-semibold transition-colors group-hover:text-accent">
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
      <p class="text-sm text-fg-subtle">{{ context }}</p>
    </div>

    <p
      class="mt-1.5 text-pretty leading-relaxed text-fg-muted"
      v-html="formatText(project.summary)"
    />

    <p class="mt-2 text-sm text-fg-subtle">
      <span class="sr-only">Tecnologias: </span>{{ inlineList(project.technologies) }}
    </p>

    <!-- z-10 coloca o link acima do botão esticado sobre o item -->
    <a
      v-if="project.url"
      :href="project.url"
      target="_blank"
      rel="noopener noreferrer"
      class="relative z-10 mt-2 inline-block text-sm font-medium text-accent underline-offset-4 hover:underline"
      :aria-label="`Abrir site do projeto ${project.name} (${displayHost(project.url)})`"
    >
      {{ displayHost(project.url) }} ↗
    </a>
  </article>
</template>
