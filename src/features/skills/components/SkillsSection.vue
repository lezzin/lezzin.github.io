<script setup lang="ts">
import PageSection from '../../../components/layout/PageSection.vue'
import { skillCategories } from '../../../constants/skills'
</script>

<template>
  <PageSection id="skills">
    <dl class="border-t border-line">
      <div
        v-for="category in skillCategories"
        :key="category.category"
        class="grid gap-3 border-b border-line py-5 sm:grid-cols-[12rem_minmax(0,1fr)] sm:gap-6"
      >
        <dt class="eyebrow sm:pt-1.5">{{ category.category }}</dt>
        <dd>
          <ul class="flex flex-wrap gap-1.5">
            <li
              v-for="skill in category.skills"
              :key="skill"
              class="rounded-md border border-line px-2.5 py-1 text-sm text-fg-muted"
            >
              {{ skill }}
            </li>
          </ul>
        </dd>
      </div>
    </dl>
  </PageSection>
</template>
