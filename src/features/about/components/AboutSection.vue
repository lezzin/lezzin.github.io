<script setup lang="ts">
import PageSection from '../../../components/layout/PageSection.vue'
import { profile } from '../../../constants/profile'
import { formatText } from '../../../utils/markdown'
</script>

<template>
  <PageSection id="about">
    <div class="space-y-4 leading-relaxed text-fg-muted">
      <p
        v-for="(paragraph, index) in profile.about"
        :key="index"
        class="text-pretty"
        v-html="formatText(paragraph)"
      />
    </div>
  </PageSection>
</template>
