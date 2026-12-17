import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import { I18nProvider } from './content/i18n'

const root = document.getElementById('root')!
const app = (
  <StrictMode>
    <I18nProvider>
      <App />
    </I18nProvider>
  </StrictMode>
)

// No build de produção o HTML já vem pré-renderizado (src/entry-server.tsx):
// o React hidrata a marcação existente. No `npm run dev` o root chega vazio
// e a página é montada do zero.
if (root.hasChildNodes()) hydrateRoot(root, app)
else createRoot(root).render(app)
