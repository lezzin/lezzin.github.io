import '@fontsource-variable/epilogue'

import './assets/index.css'

import { createApp, createSSRApp } from 'vue'
import App from './App.vue'
import { localeFromPath, setLocale } from './i18n'

setLocale(localeFromPath(window.location.pathname))

// No build, #app já vem com o HTML pré-renderizado (scripts/prerender.mjs) e o Vue só hidrata.
// No dev server ele vem vazio (só o comentário placeholder), então monta do zero.
const container = document.getElementById('app')!
const app = container.firstElementChild ? createSSRApp(App) : createApp(App)
app.mount(container)
