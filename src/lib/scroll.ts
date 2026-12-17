import Lenis from 'lenis'

// Rolagem suave global (docs/design.md §7, v3). Uma única instância por
// página, criada em `startSmoothScroll()` e consultada pelas funções de
// navegação abaixo — com o Lenis ativo, o `scrollIntoView({ behavior:
// 'smooth' })` nativo brigaria com ele (duas animações de scroll ao mesmo
// tempo), então toda navegação programática passa por aqui.
let lenis: Lenis | null = null

function prefersReducedMotion() {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

// Sob `prefers-reduced-motion` o Lenis não é criado: a rolagem volta a ser a
// nativa do navegador, sem inércia (docs/design.md §9).
export function startSmoothScroll() {
  if (lenis || prefersReducedMotion()) return () => {}
  // Duração fixa com curva exponencial de saída: cada gesto de roda vira um
  // deslizamento de ~1,2s que desacelera longamente — a "inércia" das páginas
  // de agência. No toque o Lenis mantém a rolagem nativa do aparelho.
  lenis = new Lenis({
    autoRaf: true,
    duration: 1.2,
    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
  })
  return () => {
    lenis?.destroy()
    lenis = null
  }
}

export function scrollToTop() {
  if (lenis) {
    lenis.scrollTo(0)
    return
  }
  window.scrollTo({ top: 0, behavior: prefersReducedMotion() ? 'auto' : 'smooth' })
}

// Compartilhada entre Navbar (links âncora) e o CTA da Hero.
export function scrollToId(id: string) {
  const element = document.getElementById(id)
  if (!element) return
  if (lenis) {
    lenis.scrollTo(element)
    return
  }
  element.scrollIntoView({
    behavior: prefersReducedMotion() ? 'auto' : 'smooth',
  })
}

// Salto instantâneo para uma posição absoluta — usado quando o foco do
// teclado cai num card da galeria horizontal que ainda está fora da tela.
export function scrollToY(y: number) {
  if (lenis) {
    lenis.scrollTo(y, { immediate: true })
    return
  }
  window.scrollTo({ top: y })
}
