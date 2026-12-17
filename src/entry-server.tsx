import { StrictMode } from 'react'
import { renderToString } from 'react-dom/server'

import App from './App'
import { I18nProvider } from './content/i18n'

// Entrada de pré-renderização (docs/architecture.md §8). Usada só no build:
// `scripts/prerender.mjs` chama `render()` e grava o HTML resultante dentro
// de <div id="root"> em dist/index.html. O navegador pinta a página — o
// nome da Hero incluído — antes de o JavaScript chegar; depois o React
// hidrata essa mesma marcação (src/main.tsx) em vez de recriá-la.
export function render() {
  return renderToString(
    <StrictMode>
      <I18nProvider>
        <App />
      </I18nProvider>
    </StrictMode>,
  )
}
