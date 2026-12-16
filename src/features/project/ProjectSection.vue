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
    <p class="text-fg-muted">Clique em um projeto para ler o estudo de caso.</p>

    <ul class="mt-4 divide-y divide-line">
      <li v-for="entry in projects" :key="entry.project.name">
        <ProjectItem :project="entry.project" :context="entry.context" />
      </li>
    </ul>
  </PageSection>
</template>
