<script setup lang="ts">
import Card from '../../../components/common/Card.vue'
import Button from '../../../components/common/Button.vue'
import { contactLinks } from '../../../constants/contacts'
</script>

<template>
  <section id="contact" class="scroll-mt-20">
    <Card title="Vamos conversar?" title-tag="h2" class="mt-6">
      <p class="text-sm text-slate-500 dark:text-slate-400 leading-relaxed mb-6">
        Estou aberto a conversas sobre backend, projetos e oportunidades. Se você precisa de
        sistemas rápidos e confiáveis, fale comigo.
      </p>

      <div class="flex flex-wrap gap-2">
        <Button
          v-for="contact in contactLinks"
          :key="contact.name"
          variant="card"
          :color="contact.color"
          as-child
          :href="contact.href"
          :target="contact.newTab ? '_blank' : undefined"
          :rel="contact.newTab ? 'noopener noreferrer' : undefined"
          :aria-label="contact.ariaLabel"
        >
          <div class="flex items-center gap-2">
            <component :is="contact.icon" aria-hidden="true" class="size-4" />
            <span>{{ contact.name }}</span>
          </div>
        </Button>
      </div>
    </Card>
  </section>
</template>
