<script setup lang="ts">
import { nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { X } from 'lucide-vue-next'
import Button from '../../../components/common/Button.vue'
import { formatText } from '../../../utils/markdown'
import { displayHost } from '../../../utils/url'
import { inlineList } from '../../../utils/technologies'
import type { Project } from '../../../types/project'

const props = defineProps<{
  open: boolean
  project: Project | null
}>()

const emit = defineEmits<{
  (e: 'close'): void
}>()

const FOCUSABLE = 'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'

const dialogRef = ref<HTMLElement | null>(null)
const closeButtonRef = ref<HTMLButtonElement | null>(null)
let previouslyFocused: HTMLElement | null = null

const close = () => emit('close')

const trapFocus = (e: KeyboardEvent) => {
  const focusable = dialogRef.value?.querySelectorAll<HTMLElement>(FOCUSABLE)
  if (!focusable?.length) return

  const first = focusable[0]!
  const last = focusable[focusable.length - 1]!

  if (e.shiftKey && document.activeElement === first) {
    e.preventDefault()
    last.focus()
  } else if (!e.shiftKey && document.activeElement === last) {
    e.preventDefault()
    first.focus()
  }
}

const onKeydown = (e: KeyboardEvent) => {
  if (!props.open) return
  if (e.key === 'Escape') close()
  if (e.key === 'Tab') trapFocus(e)
}

watch(
  () => props.open,
  async (open) => {
    document.body.style.overflow = open ? 'hidden' : ''

    if (open) {
      previouslyFocused = document.activeElement as HTMLElement | null
      await nextTick()
      closeButtonRef.value?.focus()
    } else {
      previouslyFocused?.focus()
      previouslyFocused = null
    }
  }
)

onMounted(() => window.addEventListener('keydown', onKeydown))

onBeforeUnmount(() => {
  document.body.style.overflow = ''
  window.removeEventListener('keydown', onKeydown)
})
</script>

<template>
  <Transition name="modal">
    <div
      v-if="open && project"
      class="fixed inset-0 z-50 flex items-end justify-center bg-black/50 sm:items-center sm:p-6"
      @click.self="close"
    >
      <div
        ref="dialogRef"
        role="dialog"
        aria-modal="true"
        aria-labelledby="project-modal-title"
        class="modal-panel relative max-h-[92vh] w-full overflow-y-auto rounded-t-2xl border border-line bg-surface shadow-2xl sm:max-h-[88vh] sm:max-w-2xl sm:rounded-xl"
      >
        <!-- div, não <header>: fora de um elemento de seção, <header> vira um segundo banner -->
        <div
          class="sticky top-0 z-10 flex items-start justify-between gap-4 border-b border-line bg-surface px-6 py-4"
        >
          <h2 id="project-modal-title" class="pt-1 text-lg font-semibold tracking-tight">
            {{ project.name }}
          </h2>

          <button
            ref="closeButtonRef"
            type="button"
            aria-label="Fechar"
            class="-mr-2 flex size-9 shrink-0 items-center justify-center rounded-md text-fg-muted transition-colors hover:bg-subtle hover:text-fg"
            @click="close"
          >
            <X :size="18" aria-hidden="true" />
          </button>
        </div>

        <div class="space-y-6 px-6 py-6">
          <section>
            <h3 class="modal-heading">Contexto</h3>
            <p class="modal-text" v-html="formatText(project.summary)" />
          </section>

          <section>
            <h3 class="modal-heading">Desafio</h3>
            <p class="modal-text" v-html="formatText(project.problem)" />
          </section>

          <section>
            <h3 class="modal-heading">Solução</h3>
            <ul class="modal-text list-disc space-y-1.5 pl-5 marker:text-fg-subtle">
              <li
                v-for="(item, index) in project.solution"
                :key="index"
                v-html="formatText(item)"
              />
            </ul>
          </section>

          <section>
            <h3 class="modal-heading">Resultado</h3>
            <ul v-if="project.metrics?.length" class="modal-text mb-2 space-y-1">
              <li v-for="metric in project.metrics" :key="metric.label">
                <strong class="font-semibold text-fg">{{ metric.value }}</strong>
                {{ metric.label }}
              </li>
            </ul>
            <p class="modal-text" v-html="formatText(project.outcome)" />
          </section>

          <section>
            <h3 class="modal-heading">Tecnologias</h3>
            <p class="modal-text">{{ inlineList(project.technologies) }}</p>
          </section>

          <Button
            v-if="project.url"
            :href="project.url"
            variant="secondary"
            target="_blank"
            rel="noopener noreferrer"
          >
            Visitar {{ displayHost(project.url) }} ↗
          </Button>
        </div>
      </div>
    </div>
  </Transition>
</template>

<style scoped lang="postcss">
.modal-heading {
  @apply mb-1.5 text-sm font-semibold text-fg;
}

.modal-text {
  @apply text-pretty text-[15px] leading-relaxed text-fg-muted;
}

.modal-enter-active,
.modal-leave-active {
  transition: opacity 180ms ease;
}

.modal-enter-active .modal-panel,
.modal-leave-active .modal-panel {
  transition: transform 200ms ease;
}

.modal-enter-from,
.modal-leave-to {
  opacity: 0;
}

.modal-enter-from .modal-panel,
.modal-leave-to .modal-panel {
  transform: translateY(12px) scale(0.98);
}
</style>
