<script setup lang="ts">
import { onBeforeUnmount, ref } from 'vue'
import { ArrowUpRight, Check, Copy } from 'lucide-vue-next'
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
    <p class="max-w-xl text-pretty text-lg leading-relaxed text-fg-muted">
      Estou aberto a conversas sobre backend, projetos e oportunidades. Se você precisa de sistemas
      rápidos e confiáveis, fale comigo.
    </p>

    <div class="mt-10">
      <p class="eyebrow">E-mail</p>
      <div class="mt-3 flex flex-wrap items-center gap-x-4 gap-y-3">
        <a
          :href="`mailto:${profile.email}`"
          class="break-all text-xl font-semibold tracking-tight underline decoration-line-strong decoration-1 underline-offset-[6px] transition-colors hover:decoration-accent sm:text-2xl"
        >
          {{ profile.email }}
        </a>

        <Button variant="secondary" size="sm" @click="copyEmail">
          <Check v-if="copied" :size="14" aria-hidden="true" class="text-accent" />
          <Copy v-else :size="14" aria-hidden="true" />
          {{ copied ? 'Copiado' : 'Copiar' }}
        </Button>

        <span class="sr-only" aria-live="polite">{{ copied ? 'E-mail copiado' : '' }}</span>
      </div>
    </div>

    <!-- gap-px sobre bg-line desenha as divisórias de 1px entre os itens -->
    <ul
      class="mt-10 grid gap-px overflow-hidden rounded-lg border border-line bg-line sm:grid-cols-2"
      aria-label="Outros contatos"
    >
      <li v-for="contact in otherLinks" :key="contact.id" class="bg-canvas">
        <a
          :href="contact.href"
          :target="contact.newTab ? '_blank' : undefined"
          :rel="contact.newTab ? 'noopener noreferrer' : undefined"
          :aria-label="contact.ariaLabel"
          class="group flex items-center gap-4 p-4 transition-colors hover:bg-subtle"
        >
          <component
            :is="contact.icon"
            aria-hidden="true"
            class="size-5 shrink-0 text-fg-muted transition-colors group-hover:text-fg"
          />
          <span class="min-w-0 flex-1">
            <span class="block text-sm font-medium">{{ contact.name }}</span>
            <span class="block truncate text-sm text-fg-muted">{{ contact.detail }}</span>
          </span>
          <ArrowUpRight
            :size="16"
            aria-hidden="true"
            class="shrink-0 text-fg-subtle transition-colors group-hover:text-accent"
          />
        </a>
      </li>
    </ul>
  </PageSection>
</template>
