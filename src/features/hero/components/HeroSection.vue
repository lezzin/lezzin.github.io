<script setup lang="ts">
import Button from '../../../components/common/Button.vue'
import { experiences } from '../../../constants/experiences'
import { profile } from '../../../constants/profile'

const currentExperience = experiences[0]!
const currentRole = currentExperience.roles[0]!.title

// Mesmos valores do preload em index.html: se mudar o tamanho da foto, atualize os dois
const PHOTO_SIZES = '96px'
</script>

<template>
  <section aria-labelledby="hero-title" class="pb-14 pt-12 sm:pb-20 sm:pt-20">
    <picture>
      <source
        type="image/webp"
        srcset="/profile-380.webp 380w, /profile-760.webp 760w"
        :sizes="PHOTO_SIZES"
      />
      <img
        src="/profile-380.webp"
        :alt="`Foto de ${profile.name}`"
        width="96"
        height="96"
        loading="eager"
        fetchpriority="high"
        decoding="async"
        class="size-24 rounded-full border border-line object-cover"
      />
    </picture>

    <h1 id="hero-title" class="mt-6 text-balance text-4xl font-semibold tracking-tight sm:text-5xl">
      {{ profile.name }}
    </h1>
    <p class="mt-3 text-fg-muted">
      <span class="whitespace-nowrap">{{ currentRole }}</span> ·
      <span class="whitespace-nowrap">{{ currentExperience.company }}</span>
    </p>
    <p class="text-sm text-fg-subtle">{{ profile.location }}</p>

    <p class="mt-6 max-w-xl text-pretty text-lg leading-relaxed sm:text-xl">
      {{ profile.headline }}
    </p>

    <div class="mt-8 flex flex-wrap gap-3">
      <Button href="#projects">Ver projetos</Button>
      <Button href="#contact" variant="secondary">Entrar em contato</Button>
    </div>
  </section>
</template>
