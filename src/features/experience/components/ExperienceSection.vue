<script setup lang="ts">
import PageSection from '../../../components/layout/PageSection.vue'
import ExperienceItem from './ExperienceItem.vue'
import { useContent } from '../../../i18n'

const { experiences } = useContent()
</script>

<template>
  <PageSection id="experience">
    <ol class="space-y-14">
      <li v-for="(experience, index) in experiences" :key="`${experience.company}-${index}`">
        <ExperienceItem :experience="experience" />
      </li>
    </ol>
  </PageSection>
</template>
