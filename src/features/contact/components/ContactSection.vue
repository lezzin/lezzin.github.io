<script setup lang="ts">
import { onBeforeUnmount, ref } from 'vue'
import PageSection from '../../../components/layout/PageSection.vue'
import Button from '../../../components/common/Button.vue'
import { contactLinks } from '../../../constants/contacts'
import { profile } from '../../../constants/profile'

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
    <p class="max-w-xl text-pretty leading-relaxed text-fg-muted">
      Estou aberto a conversas sobre backend, projetos e oportunidades. Se você precisa de sistemas
      rápidos e confiáveis, fale comigo.
    </p>

    <div class="mt-6 flex flex-wrap items-center gap-3">
      <a
        :href="`mailto:${profile.email}`"
        class="break-all text-lg font-semibold underline decoration-line-strong underline-offset-4 transition-colors hover:decoration-accent"
      >
        {{ profile.email }}
      </a>
      <Button variant="secondary" size="sm" @click="copyEmail">
        {{ copied ? 'Copiado' : 'Copiar' }}
      </Button>
      <span class="sr-only" aria-live="polite">{{ copied ? 'E-mail copiado' : '' }}</span>
    </div>

    <ul class="mt-6 flex flex-wrap gap-x-6 gap-y-3" aria-label="Outros contatos">
      <li v-for="contact in otherLinks" :key="contact.id">
        <a
          :href="contact.href"
          :target="contact.newTab ? '_blank' : undefined"
          :rel="contact.newTab ? 'noopener noreferrer' : undefined"
          :aria-label="contact.ariaLabel"
          class="inline-flex items-center gap-2 text-fg-muted transition-colors hover:text-fg"
        >
          <component :is="contact.icon" aria-hidden="true" class="size-4" />
          {{ contact.name }}
        </a>
      </li>
    </ul>
  </PageSection>
</template>
