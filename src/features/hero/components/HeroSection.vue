<script setup lang="ts">
import { ArrowDown } from 'lucide-vue-next'
import Button from '../../../components/common/Button.vue'
import { experiences } from '../../../constants/experiences'
import { profile } from '../../../constants/profile'

const currentExperience = experiences[0]!
const currentRole = currentExperience.roles[0]!.title

// Mesmos valores do preload em index.html: se mudar o tamanho da foto, atualize os dois
const PHOTO_SIZES = '(min-width: 1024px) 256px, 128px'
</script>

<template>
  <section aria-labelledby="hero-title" class="pb-16 pt-10 sm:pb-24 sm:pt-20">
    <div
      class="flex flex-col-reverse gap-8 lg:grid lg:grid-cols-[minmax(0,1fr)_16rem] lg:items-start lg:gap-16"
    >
      <div>
        <p class="font-mono text-[13px] text-fg-muted">
          <span class="whitespace-nowrap">{{ currentRole }}</span>
          ·
          <span class="whitespace-nowrap">{{ currentExperience.company }}</span>
        </p>

        <h1
          id="hero-title"
          class="mt-4 text-balance text-4xl font-semibold leading-[1.05] tracking-tight sm:text-5xl lg:text-6xl"
        >
          {{ profile.name }}
        </h1>

        <p class="mt-6 max-w-xl text-pretty text-lg leading-relaxed text-fg-muted sm:text-xl">
          {{ profile.headline }}
        </p>

        <div class="mt-8 flex flex-wrap gap-3">
          <Button href="#projects">
            <ArrowDown :size="16" aria-hidden="true" />
            Ver projetos
          </Button>
          <Button href="#contact" variant="secondary">Entrar em contato</Button>
        </div>

        <dl
          class="mt-12 grid gap-x-6 gap-y-4 border-t border-line pt-6 sm:grid-cols-[5rem_minmax(0,1fr)] sm:items-baseline"
        >
          <dt class="eyebrow">Stack</dt>
          <dd>
            <ul class="flex flex-wrap gap-1.5">
              <li
                v-for="technology in profile.coreStack"
                :key="technology"
                class="rounded-md border border-line px-2 py-0.5 font-mono text-xs text-fg-muted"
              >
                {{ technology }}
              </li>
            </ul>
          </dd>

          <dt class="eyebrow">Base</dt>
          <dd class="text-sm text-fg-muted">{{ profile.location }}</dd>
        </dl>
      </div>

      <figure class="w-28 sm:w-32 lg:mt-2 lg:w-full">
        <picture>
          <source
            type="image/webp"
            srcset="/profile-380.webp 380w, /profile-760.webp 760w"
            :sizes="PHOTO_SIZES"
          />
          <img
            src="/profile-380.webp"
            :alt="`Foto de ${profile.name}`"
            width="380"
            height="380"
            loading="eager"
            fetchpriority="high"
            decoding="async"
            class="aspect-square w-full rounded-xl border border-line object-cover"
          />
        </picture>
      </figure>
    </div>
  </section>
</template>
