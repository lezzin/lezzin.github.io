<script setup lang="ts">
import { ArrowDown } from 'lucide-vue-next'
import Button from '../../../components/common/Button.vue'
import { useContent } from '../../../i18n'

const { experiences, profile, ui } = useContent()

const currentExperience = experiences[0]!
const currentRole = currentExperience.roles[0]!.title

// Mesmos valores do preload em index.html: se mudar o tamanho da foto, atualize os dois
const PHOTO_SIZES = '96px'
</script>

<template>
  <section aria-labelledby="hero-title" class="page-container pb-20 pt-14 sm:pb-28 sm:pt-24">
    <div class="flex animate-enter items-center gap-5">
      <picture class="shrink-0">
        <source
          type="image/webp"
          srcset="/profile-380.webp 380w, /profile-760.webp 760w"
          :sizes="PHOTO_SIZES"
        />
        <img
          src="/profile-380.webp"
          :alt="ui.hero.photoAlt(profile.name)"
          width="96"
          height="96"
          loading="eager"
          fetchpriority="high"
          decoding="async"
          class="size-20 rounded-full object-cover ring-1 ring-line sm:size-24"
        />
      </picture>
      <div>
        <p class="font-medium">
          <span class="whitespace-nowrap">{{ currentRole }}</span>
        </p>
        <p class="text-sm text-fg-muted">
          <span class="whitespace-nowrap">{{ currentExperience.company }}</span
          ><span class="hidden sm:inline"> · </span>
          <span class="block whitespace-nowrap sm:inline">{{ profile.location }}</span>
        </p>
      </div>
    </div>

    <h1
      id="hero-title"
      class="mt-10 max-w-4xl animate-enter text-balance text-5xl font-semibold leading-[1.02] tracking-[-0.03em] [animation-delay:80ms] sm:text-6xl lg:text-7xl"
    >
      {{ profile.name }}
    </h1>

    <p
      class="mt-6 max-w-2xl animate-enter text-pretty text-xl leading-relaxed text-fg-muted [animation-delay:160ms] sm:text-2xl sm:leading-relaxed"
    >
      {{ profile.headline }}
    </p>

    <div class="mt-10 flex animate-enter flex-wrap gap-3 [animation-delay:240ms]">
      <Button href="#projects">
        {{ ui.hero.viewProjects }}
        <ArrowDown :size="16" aria-hidden="true" />
      </Button>
      <Button href="#contact" variant="secondary">{{ ui.hero.contact }}</Button>
    </div>

    <dl
      class="mt-14 grid animate-enter gap-3 [animation-delay:320ms] sm:grid-cols-[6rem_minmax(0,1fr)] sm:items-baseline"
    >
      <dt class="label">{{ ui.hero.stack }}</dt>
      <dd>
        <ul class="flex flex-wrap gap-1.5">
          <li v-for="technology in profile.coreStack" :key="technology" class="tag">
            {{ technology }}
          </li>
        </ul>
      </dd>
    </dl>
  </section>
</template>
