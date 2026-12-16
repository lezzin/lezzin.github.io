<script setup lang="ts">
import PageSection from '../../components/layout/PageSection.vue'
import ProjectItem from './ProjectItem.vue'
import { useContent } from '../../i18n'

const { experiences, ui } = useContent()

const projects = experiences.flatMap((experience) =>
  (experience.projects ?? []).map((project) => ({
    project,
    context: experience.freelance ? ui.experience.freelance : experience.company,
  }))
)
</script>

<template>
  <PageSection id="projects">
    <p class="text-pretty leading-relaxed text-fg-muted">
      {{ ui.projects.intro }}
    </p>

    <ol class="mt-6 space-y-1">
      <li v-for="(entry, index) in projects" :key="entry.project.name">
        <ProjectItem :project="entry.project" :context="entry.context" :number="index + 1" />
      </li>
    </ol>
  </PageSection>
</template>
