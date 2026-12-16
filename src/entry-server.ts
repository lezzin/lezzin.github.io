import { createSSRApp } from 'vue'
import { renderToString } from 'vue/server-renderer'
import App from './App.vue'

/** Renderiza a página em HTML; usado por scripts/prerender.mjs depois do build */
export function render(): Promise<string> {
  return renderToString(createSSRApp(App))
}
