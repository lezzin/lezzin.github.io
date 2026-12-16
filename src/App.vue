<script setup lang="ts">
import { onBeforeUnmount, onMounted, provide, ref } from 'vue'
import HeroSection from './features/hero/components/HeroSection.vue'
import ExperienceSection from './features/experience/components/ExperienceSection.vue'
import SkillsSection from './features/skills/components/SkillsSection.vue'
import ProjectSection from './features/project/ProjectSection.vue'
import PrimaryLayout from './components/layout/PrimaryLayout.vue'
import Divider from './components/common/Divider.vue'
import ProjectItemModal from './features/project/common/ProjectItemModal.vue'
import type { Project } from './types/project'
import { projectModalKey } from './types/project-modal'
import ContactSection from './features/contact/components/ContactSection.vue'
import { experiences } from './constants/experiences'
import { slugify } from './utils/slug'

const sections = [
  HeroSection,
  ExperienceSection,
  SkillsSection,
  ProjectSection,
  ContactSection,
] as const

const selectedProject = ref<Project | null>(null)

// Cada estudo de caso tem um link próprio: #projeto/<slug-do-nome>
const HASH_PREFIX = '#projeto/'
const projects = experiences.flatMap((experience) => experience.projects ?? [])
const projectHash = (project: Project) => `${HASH_PREFIX}${slugify(project.name)}`

const projectFromHash = (): Project | null => {
  const hash = window.location.hash
  if (!hash.startsWith(HASH_PREFIX)) return null
  return projects.find((project) => projectHash(project) === hash) ?? null
}

const syncFromHash = () => {
  selectedProject.value = projectFromHash()
}

const openProject = (project: Project) => {
  selectedProject.value = project
  const hash = projectHash(project)
  if (window.location.hash !== hash) history.pushState({ projectModal: true }, '', hash)
}

const closeProject = () => {
  selectedProject.value = null
  if (!window.location.hash.startsWith(HASH_PREFIX)) return

  // Aberto por clique: volta no histórico, assim o "voltar" do navegador não reabre o modal.
  // Aberto por link direto: só limpa o hash, sem sair do site.
  if (history.state?.projectModal) history.back()
  else history.replaceState(null, '', window.location.pathname + window.location.search)
}

// O modal só existe no navegador: fora do HTML pré-renderizado, sem Teleport para hidratar
const hydrated = ref(false)

onMounted(() => {
  hydrated.value = true
  syncFromHash()
  // O "voltar"/"avançar" do navegador abre e fecha o modal
  window.addEventListener('popstate', syncFromHash)
})

onBeforeUnmount(() => window.removeEventListener('popstate', syncFromHash))

provide(projectModalKey, { openProject })
</script>

<template>
  <PrimaryLayout>
    <template v-for="(section, index) in sections" :key="index">
      <component :is="section" />
      <Divider v-if="index < sections.length - 1" />
    </template>
  </PrimaryLayout>

  <Teleport v-if="hydrated" to="body">
    <ProjectItemModal :project="selectedProject" :open="!!selectedProject" @close="closeProject" />
  </Teleport>
</template>
