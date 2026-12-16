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
    <p class="text-pretty leading-relaxed text-fg-muted">
      Estudos de caso com o problema, as decisões técnicas e o resultado de cada projeto.
    </p>

    <ol class="mt-6 space-y-1">
      <li v-for="(entry, index) in projects" :key="entry.project.name">
        <ProjectItem :project="entry.project" :context="entry.context" :number="index + 1" />
      </li>
    </ol>
  </PageSection>
</template>
