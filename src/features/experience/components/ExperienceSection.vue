<script setup lang="ts">
import PageSection from '../../../components/layout/PageSection.vue'
import ExperienceItem from './ExperienceItem.vue'
import { experiences } from '../../../constants/experiences'
</script>

<template>
  <PageSection id="experience">
    <div class="space-y-14 sm:space-y-16">
      <ExperienceItem
        v-for="(experience, index) in experiences"
        :key="`${experience.company}-${index}`"
        :experience="experience"
      />
    </div>
  </PageSection>
</template>
