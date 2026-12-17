import { useSyncExternalStore } from 'react'

// Preferência de movimento reduzido do sistema operacional, segura para o
// HTML pré-renderizado (docs/architecture.md §8). No servidor — e durante a
// hidratação — vale `false`, o mesmo valor que gerou o HTML; logo depois o
// React relê a mídia no navegador e re-renderiza se for `true`. Assim a
// hidratação nunca encontra marcação diferente da do servidor. Também
// acompanha a mudança da preferência com a página aberta.
const QUERY = '(prefers-reduced-motion: reduce)'

function subscribe(onChange: () => void) {
  const media = window.matchMedia(QUERY)
  media.addEventListener('change', onChange)
  return () => media.removeEventListener('change', onChange)
}

export function usePrefersReducedMotion() {
  return useSyncExternalStore(
    subscribe,
    () => window.matchMedia(QUERY).matches,
    () => false,
  )
}
