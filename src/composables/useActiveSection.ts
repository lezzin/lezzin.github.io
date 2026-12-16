import { onBeforeUnmount, onMounted, readonly, ref } from 'vue'
import { sections } from '../constants/sections'
import type { SectionId } from '../types/section'

// Estado no módulo: o menu desktop e o mobile dividem um único listener de scroll.
// Começa sem seção ativa, igual ao HTML pré-renderizado.

/** A seção ativa é a última cujo topo já passou desta fração da altura da tela */
const ACTIVATION_LINE = 0.3

const activeId = ref<SectionId | null>(null)
let subscribers = 0
let frame = 0

function update() {
  frame = 0
  const root = document.documentElement

  // No fim da página a última seção pode ser curta demais para alcançar a linha
  if (window.innerHeight + window.scrollY >= root.scrollHeight - 2) {
    activeId.value = sections[sections.length - 1]!.id
    return
  }

  const line = window.innerHeight * ACTIVATION_LINE
  let current: SectionId | null = null
  for (const section of sections) {
    const element = document.getElementById(section.id)
    if (element && element.getBoundingClientRect().top <= line) current = section.id
  }
  activeId.value = current
}

function schedule() {
  if (!frame) frame = requestAnimationFrame(update)
}

export function useActiveSection() {
  onMounted(() => {
    if (subscribers++ > 0) return
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule)
    update()
  })

  onBeforeUnmount(() => {
    if (--subscribers > 0) return
    window.removeEventListener('scroll', schedule)
    window.removeEventListener('resize', schedule)
    cancelAnimationFrame(frame)
    frame = 0
  })

  return readonly(activeId)
}
