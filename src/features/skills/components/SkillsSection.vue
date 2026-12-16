<script setup lang="ts">
import PageSection from '../../../components/layout/PageSection.vue'
import { useContent } from '../../../i18n'

const { skills: skillCategories } = useContent()
</script>

<template>
  <PageSection id="skills">
    <dl class="divide-y divide-line">
      <div
        v-for="category in skillCategories"
        :key="category.category"
        class="grid gap-2.5 py-4 first:pt-0 last:pb-0 sm:grid-cols-[11rem_minmax(0,1fr)] sm:gap-6"
      >
        <dt class="font-medium sm:pt-0.5">{{ category.category }}</dt>
        <dd>
          <ul class="flex flex-wrap gap-1.5">
            <li v-for="skill in category.skills" :key="skill" class="tag">{{ skill }}</li>
          </ul>
        </dd>
      </div>
    </dl>
  </PageSection>
</template>
