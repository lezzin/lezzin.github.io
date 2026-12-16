import { onBeforeUnmount, onMounted, readonly, ref } from 'vue'
import { navItems } from '../constants/nav-items'

// Estado compartilhado: o menu desktop e o mobile usam o mesmo listener de scroll

/** '#' é o topo da página, que é a seção #home */
const sectionId = (href: string) => (href === '#' ? 'home' : href.slice(1))

/** A seção ativa é a última cujo topo já passou desta fração da altura da tela */
const ACTIVATION_LINE = 0.3

const activeHref = ref(navItems[0]!.href)
let subscribers = 0
let frame = 0

function update() {
  frame = 0
  const root = document.documentElement

  // No fim da página a última seção pode ser curta demais para alcançar a linha
  if (window.innerHeight + window.scrollY >= root.scrollHeight - 2) {
    activeHref.value = navItems[navItems.length - 1]!.href
    return
  }

  const line = window.innerHeight * ACTIVATION_LINE
  let current = navItems[0]!.href
  for (const item of navItems) {
    const section = document.getElementById(sectionId(item.href))
    if (section && section.getBoundingClientRect().top <= line) current = item.href
  }
  activeHref.value = current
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

  return readonly(activeHref)
}
