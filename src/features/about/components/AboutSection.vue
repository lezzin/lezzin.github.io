<script setup lang="ts">
import PageSection from '../../../components/layout/PageSection.vue'
import { profile } from '../../../constants/profile'
import { formatText } from '../../../utils/markdown'

const [lead, ...paragraphs] = profile.about
</script>

<template>
  <PageSection id="about">
    <p
      v-if="lead"
      class="text-pretty text-xl leading-relaxed sm:text-[1.375rem]"
      v-html="formatText(lead)"
    />
    <div class="mt-6 space-y-5 leading-relaxed text-fg-muted">
      <p
        v-for="(paragraph, index) in paragraphs"
        :key="index"
        class="text-pretty"
        v-html="formatText(paragraph)"
      />
    </div>
  </PageSection>
</template>
