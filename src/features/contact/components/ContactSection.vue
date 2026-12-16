<script setup lang="ts">
import { onBeforeUnmount, ref } from 'vue'
import { ArrowUpRight } from 'lucide-vue-next'
import PageSection from '../../../components/layout/PageSection.vue'
import Button from '../../../components/common/Button.vue'
import { useContent } from '../../../i18n'

const { contacts: contactLinks, profile, ui } = useContent()

const otherLinks = contactLinks.filter((contact) => contact.id !== 'email')

const copied = ref(false)
let resetTimer: ReturnType<typeof setTimeout> | undefined

async function copyEmail() {
  try {
    await navigator.clipboard.writeText(profile.email)
  } catch {
    // Sem permissão ou fora de contexto seguro: o link mailto continua disponível
    return
  }
  copied.value = true
  clearTimeout(resetTimer)
  resetTimer = setTimeout(() => (copied.value = false), 2000)
}

onBeforeUnmount(() => clearTimeout(resetTimer))
</script>

<template>
  <PageSection id="contact">
    <p class="text-pretty text-xl leading-relaxed sm:text-[1.375rem]">
      {{ ui.contact.intro }}
    </p>

    <p class="label mt-10">{{ ui.contact.email }}</p>
    <div class="mt-3 flex flex-wrap items-center gap-x-4 gap-y-3">
      <a
        :href="`mailto:${profile.email}`"
        class="break-all text-xl font-semibold tracking-tight underline decoration-line-strong decoration-1 underline-offset-[6px] transition-colors duration-200 hover:decoration-accent sm:text-2xl"
      >
        {{ profile.email }}
      </a>
      <Button variant="secondary" size="sm" @click="copyEmail">
        {{ copied ? ui.contact.copied : ui.contact.copy }}
      </Button>
      <span class="sr-only" aria-live="polite">{{
        copied ? ui.contact.copiedAnnouncement : ''
      }}</span>
    </div>

    <ul class="mt-8 divide-y divide-line" :aria-label="ui.contact.otherContacts">
      <li v-for="contact in otherLinks" :key="contact.id">
        <a
          :href="contact.href"
          :target="contact.newTab ? '_blank' : undefined"
          :rel="contact.newTab ? 'noopener noreferrer' : undefined"
          :aria-label="contact.ariaLabel"
          class="group flex items-center gap-4 py-4 transition-colors duration-200"
        >
          <component
            :is="contact.icon"
            aria-hidden="true"
            class="size-[18px] text-fg-muted transition-colors group-hover:text-fg"
          />
          <span class="flex-1 font-medium">{{ contact.name }}</span>
          <ArrowUpRight
            :size="16"
            aria-hidden="true"
            class="text-fg-subtle transition-[color,transform] duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent-ink"
          />
        </a>
      </li>
    </ul>
  </PageSection>
</template>
