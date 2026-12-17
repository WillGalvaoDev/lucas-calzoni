// Classes compartilhadas por repetição real (mesma string, mesma
// responsabilidade, zero variação de intenção) — não abstrações por
// semelhança. Ver docs/design.md, auditoria da Refatoração Editorial
// (Etapa 2). Cada seção continua compondo suas próprias classes por cima
// destas; nenhuma vira componente.

// Indicador de foco acessível — idêntico em todo elemento interativo
// customizado do site. v3: o acento dourado foi aposentado (docs/design.md §3). O anel usa
// `currentColor`, então é ink sobre fundo claro e paper sobre fundo escuro
// sem variante por seção — contraste sempre o do próprio texto.
export const FOCUS_RING =
  'focus-visible:outline-2 focus-visible:outline-current focus-visible:outline-offset-4'

// Casca de seção v3 (docs/design.md §5): margem lateral de 20px e espaço
// generoso na base. O topo é da marca de capítulo (`ChapterMark`), que
// desce da borda da seção anterior. O fundo fica com cada seção.
export const SECTION_V3 = 'px-5 pb-24 sm:pb-32 lg:pb-44'

// Micro-rótulo (docs/design.md §4.1): a única aparição da grotesca.
export const LABEL = 'font-sans text-label font-medium uppercase'

// Revelação por scroll v3: fade + 24px, 600ms. Usada com `useReveal`.
export const REVEAL_V3 =
  'transition-[opacity,transform] duration-[600ms] ease-[var(--ease-out)] motion-reduce:transition-none'
export const REVEAL_V3_HIDDEN = 'translate-y-6 opacity-0'
export const REVEAL_V3_SHOWN = 'translate-y-0 opacity-100'

