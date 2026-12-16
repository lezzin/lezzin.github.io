<script setup lang="ts">
import PageSection from '../../../components/layout/PageSection.vue'
import { skillCategories } from '../../../constants/skills'
</script>

<template>
  <PageSection id="skills">
    <dl class="space-y-4">
      <div v-for="category in skillCategories" :key="category.category" class="sm:flex sm:gap-6">
        <dt class="font-medium sm:w-56 sm:shrink-0">{{ category.category }}</dt>
        <dd class="text-fg-muted">{{ category.skills.join(', ') }}</dd>
      </div>
    </dl>
  </PageSection>
</template>
