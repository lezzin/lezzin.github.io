<script setup lang="ts">
import PageSection from '../../../components/layout/PageSection.vue'
import { profile } from '../../../constants/profile'
import { formatText } from '../../../utils/markdown'

const [lead, ...paragraphs] = profile.about
</script>

<template>
  <PageSection id="about">
    <div class="max-w-2xl">
      <p
        v-if="lead"
        class="text-pretty text-lg leading-relaxed text-fg sm:text-xl"
        v-html="formatText(lead)"
      />
      <p
        v-for="(paragraph, index) in paragraphs"
        :key="index"
        class="mt-5 text-pretty leading-relaxed text-fg-muted"
        v-html="formatText(paragraph)"
      />
    </div>
  </PageSection>
</template>
