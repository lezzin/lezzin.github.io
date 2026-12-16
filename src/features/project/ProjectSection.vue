<script setup lang="ts">
import PageSection from '../../components/layout/PageSection.vue'
import ProjectItem from './ProjectItem.vue'
import { experiences } from '../../constants/experiences'

const projects = experiences.flatMap((experience) =>
  (experience.projects ?? []).map((project) => ({
    project,
    context: experience.freelance ? 'Freelance' : experience.company,
  }))
)
</script>

<template>
  <PageSection id="projects">
    <p class="max-w-2xl text-pretty leading-relaxed text-fg-muted">
      Cada projeto abre um estudo de caso com o problema, as decisões técnicas e o resultado.
    </p>

    <ol class="mt-8 border-t border-line">
      <li v-for="(entry, index) in projects" :key="entry.project.name" class="border-b border-line">
        <ProjectItem :project="entry.project" :context="entry.context" :number="index + 1" />
      </li>
    </ol>
  </PageSection>
</template>
