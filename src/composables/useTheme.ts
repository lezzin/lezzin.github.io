import { ref, watchEffect } from 'vue'

type Theme = 'light' | 'dark'

const STORAGE_KEY = 'theme'

// Mesma regra do script inline em index.html, que aplica o tema antes da primeira pintura.
// No pré-render (Node) não há window: o tema fica 'light' e nada é aplicado ao DOM.
const isBrowser = typeof window !== 'undefined'
const systemQuery = isBrowser ? window.matchMedia('(prefers-color-scheme: dark)') : null

function getSavedTheme(): Theme | null {
  if (!isBrowser) return null
  try {
    const saved = localStorage.getItem(STORAGE_KEY)
    return saved === 'dark' || saved === 'light' ? saved : null
  } catch {
    return null
  }
}

function getSystemTheme(): Theme {
  return systemQuery?.matches ? 'dark' : 'light'
}

const theme = ref<Theme>(getSavedTheme() ?? getSystemTheme())

if (isBrowser) {
  watchEffect(() => {
    document.documentElement.classList.toggle('dark', theme.value === 'dark')
  })

  systemQuery!.addEventListener('change', () => {
    if (!getSavedTheme()) theme.value = getSystemTheme()
  })
}

export function useTheme() {
  // A escolha só é salva quando a pessoa usa o botão
  function toggleTheme() {
    // Liga as transições de cor só durante a troca, para não animar o resto da navegação
    const root = document.documentElement
    root.classList.add('theme-transition')
    window.setTimeout(() => root.classList.remove('theme-transition'), 300)

    theme.value = theme.value === 'dark' ? 'light' : 'dark'
    try {
      localStorage.setItem(STORAGE_KEY, theme.value)
    } catch {
      // Sem storage (aba privada, por exemplo), o tema vale só para esta visita
    }
  }

  return {
    theme,
    toggleTheme,
  }
}
