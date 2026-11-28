<script setup lang="ts">
withDefaults(
  defineProps<{
    title?: string
    /** Nível do título; o hero usa h1 e as seções usam h2 */
    titleTag?: 'h1' | 'h2' | 'h3'
    image?: string
    imagePosition?: 'top' | 'bottom' | 'left' | 'right'
  }>(),
  {
    titleTag: 'h3',
    imagePosition: 'top',
  }
)
</script>

<template>
  <div
    class="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden"
    :class="{
      'flex flex-col': imagePosition === 'top' || imagePosition === 'bottom',
      'flex flex-col md:flex-row': imagePosition === 'left' || imagePosition === 'right',
    }"
  >
    <div
      v-if="$slots.image"
      :class="{
        'order-1': imagePosition === 'top' || imagePosition === 'left',
        'order-2': imagePosition === 'bottom' || imagePosition === 'right',
        'md:w-1/3 md:shrink-0': imagePosition === 'left' || imagePosition === 'right',
      }"
    >
      <slot name="image" />
    </div>

    <div
      class="p-6 md:p-8 flex-1"
      :class="{
        'order-2': imagePosition === 'top' || imagePosition === 'left',
        'order-1': imagePosition === 'bottom' || imagePosition === 'right',
      }"
    >
      <component
        :is="titleTag"
        v-if="title"
        class="text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100 leading-tight mb-5"
      >
        {{ title }}
      </component>

      <slot />
    </div>
  </div>
</template>
