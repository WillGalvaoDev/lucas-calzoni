import { useRef, useState, type PointerEvent } from 'react'
import {
  motion,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
} from 'motion/react'
import { usePrefersReducedMotion } from '@/lib/motion'
import { Play, X } from 'lucide-react'

import { ChapterMark } from '@/components/motion/ChapterMark'
import { LineReveal } from '@/components/motion/LineReveal'
import { Dialog, DialogClose, DialogContent, DialogTitle } from '@/components/ui/dialog'
import { useI18n } from '@/content/i18n'
import { reel } from '@/data/gallery'
import { cn } from '@/lib/utils'
import { FOCUS_RING, LABEL } from '@/lib/styles'

// Showcase do reel (docs/design.md §8 Reel) — capítulo próprio entre a
// Galeria e o Contato. É onde a página "apaga as luzes": o papel dá lugar ao
// ink com grão, como uma sala de projeção, e o escuro segue até o Footer.
//
// - O quadro 16:9 ocupa a largura toda e se ABRE ao entrar na tela: a
//   máscara vai de uma janela recuada com cantos de 8px à tela cheia,
//   enquanto o pôster desce de 115% para 100% de escala. Ligado ao scroll.
// - Em dispositivos com mouse, o botão de play do centro dá lugar a um
//   rótulo "ASSISTIR" que segue o cursor (com mola). No toque e no teclado
//   o play central continua sendo o alvo — nada depende do cursor.
// - O reel toca num Dialog; o <iframe> só monta aberto (nenhuma requisição
//   ao YouTube antes do clique). Sem embed real, o capítulo não existe.

export function Showcase() {
  const { dictionary, language } = useI18n()
  const [open, setOpen] = useState(false)
  const reducedMotion = usePrefersReducedMotion()
  const frameRef = useRef<HTMLDivElement>(null)
  const playRef = useRef<HTMLButtonElement>(null)

  const { scrollYProgress } = useScroll({
    target: frameRef,
    offset: ['start end', 'center center'],
  })
  const clipPath = useTransform(
    scrollYProgress,
    [0, 1],
    ['inset(0% 9% 0% 9% round 8px)', 'inset(0% 0% 0% 0% round 0px)'],
  )
  const scale = useTransform(scrollYProgress, [0, 1], [1.15, 1])

  // Posição do rótulo que segue o cursor, relativa ao quadro, amortecida.
  const pointerX = useMotionValue(0)
  const pointerY = useMotionValue(0)
  const followX = useSpring(pointerX, { stiffness: 260, damping: 28, mass: 0.6 })
  const followY = useSpring(pointerY, { stiffness: 260, damping: 28, mass: 0.6 })

  function handlePointerMove(event: PointerEvent<HTMLButtonElement>) {
    const rect = event.currentTarget.getBoundingClientRect()
    pointerX.set(event.clientX - rect.left)
    pointerY.set(event.clientY - rect.top)
  }

  if (reel.status !== 'defined') return null

  return (
    <section
      id="reel"
      data-tone="dark"
      className="film-grain relative isolate bg-ink px-5 pb-24 text-paper sm:pb-32 lg:pb-44"
    >
      <ChapterMark id="reel" tone="paper" />

      <h2 className="text-center font-display text-[clamp(3rem,9vw,9rem)] leading-[0.9] font-light italic">
        <LineReveal>{dictionary.nav.links.reel}</LineReveal>
      </h2>
      <p className="mx-auto mt-6 max-w-[28rem] text-center font-display text-body text-muted-paper">
        {dictionary.gallery.reelTitle}
      </p>

      <div ref={frameRef} className="mt-16 lg:mt-24">
        <motion.div style={reducedMotion ? undefined : { clipPath }}>
          <button
            ref={playRef}
            type="button"
            onClick={() => setOpen(true)}
            onPointerMove={handlePointerMove}
            aria-label={dictionary.gallery.reelPlayLabel}
            className={cn(
              'group relative block aspect-video w-full cursor-pointer overflow-hidden bg-ink [@media(hover:hover)]:cursor-none',
              FOCUS_RING,
            )}
          >
            <motion.img
              src={reel.posterSrc}
              alt={reel.posterAlt[language]}
              width={1672}
              height={941}
              loading="lazy"
              decoding="async"
              style={reducedMotion ? undefined : { scale }}
              className="absolute inset-0 size-full object-cover"
            />
            <span aria-hidden="true" className="absolute inset-0 bg-ink/20" />

            {/* Alvo central: toque, teclado e estado inicial. Some quando o
                mouse entra, para o rótulo que segue o cursor assumir. */}
            <span
              aria-hidden="true"
              className="absolute top-1/2 left-1/2 flex size-16 -translate-1/2 items-center justify-center rounded-lg bg-paper text-ink transition-opacity duration-300 [@media(hover:hover)]:group-hover:opacity-0"
            >
              <Play className="ml-0.5 size-4 fill-current" />
            </span>

            <motion.span
              aria-hidden="true"
              style={{ x: followX, y: followY }}
              className="pointer-events-none absolute top-0 left-0 hidden opacity-0 transition-opacity duration-300 group-hover:opacity-100 [@media(hover:hover)]:block"
            >
              <span
                className={cn(
                  'flex h-[2.375rem] -translate-1/2 items-center gap-2 rounded-lg bg-paper px-4 text-ink',
                  LABEL,
                )}
              >
                <Play className="size-3 fill-current" />
                {dictionary.gallery.reelPlayLabel}
              </span>
            </motion.span>
          </button>
        </motion.div>
      </div>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent
          showCloseButton={false}
          // Sem DialogTrigger o Radix não sabe a quem devolver o foco.
          onCloseAutoFocus={(event) => {
            event.preventDefault()
            playRef.current?.focus({ preventScroll: true })
          }}
          className="w-[92vw] max-w-6xl gap-0 rounded-none border-none bg-ink p-0 shadow-none sm:max-w-6xl"
        >
          <DialogTitle className="sr-only">{dictionary.gallery.reelTitle}</DialogTitle>
          <div className="relative aspect-video w-full">
            {open && (
              <iframe
                src={reel.embedUrl}
                title={dictionary.gallery.reelTitle}
                className="absolute inset-0 size-full"
                allow="autoplay; fullscreen"
              />
            )}
          </div>
          <DialogClose
            aria-label={dictionary.gallery.closeLightbox}
            className={cn(
              'absolute -top-12 right-0 inline-flex size-[2.375rem] items-center justify-center rounded-lg bg-paper text-ink',
              FOCUS_RING,
            )}
          >
            <X aria-hidden="true" className="size-4" />
          </DialogClose>
        </DialogContent>
      </Dialog>
    </section>
  )
}
