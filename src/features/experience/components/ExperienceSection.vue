<script setup lang="ts">
import PageSection from '../../../components/layout/PageSection.vue'
import ExperienceItem from './ExperienceItem.vue'
import { experiences } from '../../../constants/experiences'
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
