import {
  useEffect,
  useRef,
  useState,
  type KeyboardEvent,
  type ReactNode,
} from 'react'
import {
  motion,
  useScroll,
  useTransform,
  type MotionValue,
} from 'motion/react'
import { usePrefersReducedMotion } from '@/lib/motion'
import { ArrowLeft, ArrowRight, X } from 'lucide-react'

import { ChapterMark } from '@/components/motion/ChapterMark'
import { LineReveal } from '@/components/motion/LineReveal'
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from '@/components/ui/dialog'
import { galleryPhotos } from '@/data/gallery'
import { useI18n } from '@/content/i18n'
import { scrollToY } from '@/lib/scroll'
import { cn } from '@/lib/utils'
import { FOCUS_RING, LABEL } from '@/lib/styles'

// Galeria v3 (docs/design.md §8 Galeria) — faixa horizontal presa à tela:
// ao rolar para baixo, a seção fica fixa e a faixa de retratos desliza para
// a esquerda, na mesma velocidade do scroll. A seção ganha exatamente a
// altura extra que a faixa precisa percorrer (`distance`), medida ao vivo.
// Dentro de cada card, a foto anda um pouco em sentido contrário (parallax).
//
// Sob reduced motion não há trava nem deslocamento ligado ao scroll: a faixa
// vira uma rolagem horizontal nativa com encaixe por card.
//
// Cada card abre o lightbox com a foto inteira — só a miniatura é recortada.

const pad = (n: number) => String(n).padStart(2, '0')

export function Gallery() {
  const { dictionary, language } = useI18n()
  const reducedMotion = usePrefersReducedMotion()
  // Trilho da trava: o bloco cuja altura extra é o percurso da faixa. A
  // marca de capítulo fica acima dele, fora da conta.
  const railRef = useRef<HTMLDivElement>(null)
  const trackRef = useRef<HTMLUListElement>(null)
  const [distance, setDistance] = useState(0)
  const [activeIndex, setActiveIndex] = useState<number | null>(null)
  // Card que abriu o lightbox. O Radix só devolve o foco sozinho quando há um
  // DialogTrigger; aqui são oito botões, então guardamos qual foi.
  const openerRef = useRef<HTMLButtonElement>(null)
  const total = galleryPhotos.length
  const pinned = !reducedMotion

  // Quanto a faixa precisa andar: largura total menos a da tela. O
  // ResizeObserver dispara uma vez ao observar e de novo a cada mudança de
  // tamanho (rotação, redimensionamento, troca de idioma nos rótulos).
  useEffect(() => {
    const track = trackRef.current
    if (!track || !pinned) return
    const measure = () =>
      setDistance(Math.max(0, track.scrollWidth - window.innerWidth))
    const observer = new ResizeObserver(measure)
    observer.observe(track)
    window.addEventListener('resize', measure)
    return () => {
      observer.disconnect()
      window.removeEventListener('resize', measure)
    }
  }, [pinned])

  const { scrollYProgress } = useScroll({
    target: railRef,
    offset: ['start start', 'end end'],
  })
  const x = useTransform(scrollYProgress, (p) => -p * distance)
  const photoX = useTransform(scrollYProgress, [0, 1], ['-4%', '4%'])

  // Teclado: um card que recebe foco fora da tela traz a faixa até ele,
  // rolando a página até o ponto correspondente do percurso.
  function bringIntoView(item: HTMLElement | null) {
    const rail = railRef.current
    if (!pinned || !item || !rail || distance === 0) return
    const rect = item.getBoundingClientRect()
    if (rect.left >= 0 && rect.right <= window.innerWidth) return
    const along = Math.min(Math.max(item.offsetLeft - 20, 0), distance)
    scrollToY(rail.getBoundingClientRect().top + window.scrollY + along)
  }

  function step(delta: 1 | -1) {
    setActiveIndex((current) =>
      current === null ? current : (current + delta + total) % total,
    )
  }

  function handleLightboxKeys(event: KeyboardEvent) {
    if (event.key === 'ArrowLeft') {
      event.preventDefault()
      step(-1)
    } else if (event.key === 'ArrowRight') {
      event.preventDefault()
      step(1)
    }
  }

  const active = activeIndex === null ? null : galleryPhotos[activeIndex]

  return (
    <section id="gallery" className="relative bg-paper text-ink">
      <ChapterMark id="gallery" className="pb-0 lg:pb-0" />
      <div
        ref={railRef}
        style={pinned ? { height: `calc(100svh + ${distance}px)` } : undefined}
      >
        <div
          className={cn(
            'flex flex-col justify-center gap-10 overflow-hidden lg:gap-14',
            pinned ? 'sticky top-0 h-[100svh]' : 'py-24',
          )}
        >
          <div className="flex flex-col items-center gap-5 px-5">
            <h2 className="font-display text-display font-light">
              <LineReveal>{dictionary.nav.links.gallery}</LineReveal>
            </h2>
            {pinned && <Progress progress={scrollYProgress} />}
          </div>

          <motion.ul
            ref={trackRef}
            aria-label={dictionary.nav.links.gallery}
            style={pinned ? { x } : undefined}
            className={cn(
              'relative flex gap-5 px-5',
              pinned ? 'w-max' : 'snap-x snap-mandatory overflow-x-auto',
            )}
          >
            {galleryPhotos.map((photo, index) => (
              <li
                key={photo.id}
                className="w-[min(78vw,calc(58svh*0.75))] shrink-0 snap-start"
              >
                <button
                  type="button"
                  onClick={(event) => {
                    openerRef.current = event.currentTarget
                    setActiveIndex(index)
                  }}
                  onFocus={(event) =>
                    bringIntoView(event.currentTarget.parentElement)
                  }
                  aria-label={`${dictionary.gallery.expandLabel}: ${photo.alt[language]}`}
                  className={cn(
                    'group block w-full cursor-pointer text-left',
                    FOCUS_RING,
                  )}
                >
                  <span className="block aspect-[3/4] overflow-hidden bg-stone">
                    <motion.img
                      src={photo.src}
                      srcSet={photo.srcSet}
                      // Card: ~78vw no celular, ~43svh no desktop (58svh × 3/4)
                      // — mais a folga do parallax (escala 1,12).
                      sizes="(max-width: 767px) 88vw, 50svh"
                      alt=""
                      width={photo.width}
                      height={photo.height}
                      // Eager: a faixa anda por transform e o lazy-loading do
                      // navegador não antecipa cards deslocados — chegariam em
                      // branco. Com as versões reduzidas (srcSet), as oito
                      // somam poucas centenas de KB.
                      loading="eager"
                      decoding="async"
                      style={{
                        objectPosition: photo.thumbnailPosition,
                        ...(pinned ? { x: photoX } : {}),
                      }}
                      className={cn(
                        'size-full object-cover transition-[scale] duration-700 ease-[var(--ease-out)] motion-reduce:transition-none',
                        pinned && 'scale-[1.12] group-hover:scale-[1.18]',
                      )}
                    />
                  </span>
                  <span className={cn(LABEL, 'mt-4 block')}>
                    {photo.alt[language]}
                  </span>
                </button>
              </li>
            ))}
          </motion.ul>
        </div>
      </div>

      {/* Lightbox: foto inteira (`object-contain`) sobre ink, setas e
          ←/→ sincronizados, Esc fecha, foco preso pelo Radix e devolvido ao card. */}
      <Dialog
        open={active !== null}
        onOpenChange={(open) => !open && setActiveIndex(null)}
      >
        <DialogContent
          showCloseButton={false}
          onKeyDown={handleLightboxKeys}
          onCloseAutoFocus={(event) => {
            event.preventDefault()
            openerRef.current?.focus({ preventScroll: true })
          }}
          // `minmax(0,1fr)`: o DialogContent é um grid, e uma linha `auto`
          // cresceria com a foto, empurrando as setas para fora da tela.
          className="h-[100svh] grid-rows-[minmax(0,1fr)] w-screen max-w-none gap-0 rounded-none border-none bg-ink p-5 text-paper shadow-none sm:max-w-none"
        >
          {active && activeIndex !== null && (
            <div className="flex h-full min-h-0 flex-col">
              <div className="flex items-center justify-between">
                <DialogTitle className={LABEL}>
                  {active.alt[language]}
                </DialogTitle>
                <DialogClose
                  aria-label={dictionary.gallery.closeLightbox}
                  className={cn(
                    'inline-flex size-[2.375rem] items-center justify-center rounded-lg bg-paper text-ink',
                    FOCUS_RING,
                  )}
                >
                  <X aria-hidden="true" className="size-4" />
                </DialogClose>
              </div>

              <div className="flex min-h-0 flex-1 items-center justify-center py-5">
                <img
                  key={active.id}
                  src={active.src}
                  srcSet={active.srcSet}
                  // Foto inteira em altura de tela: largura ≈ 2/3 da altura.
                  sizes="67svh"
                  alt={active.alt[language]}
                  width={active.width}
                  height={active.height}
                  className="max-h-full w-auto max-w-full object-contain"
                />
              </div>

              <div className="flex items-center justify-between">
                <DialogDescription
                  className={cn(LABEL, 'tabular-nums text-muted-paper')}
                >
                  {pad(activeIndex + 1)} / {pad(total)}
                </DialogDescription>
                <div className="flex gap-2">
                  <LightboxButton
                    label={dictionary.gallery.previous}
                    onClick={() => step(-1)}
                  >
                    <ArrowLeft aria-hidden="true" className="size-4" />
                  </LightboxButton>
                  <LightboxButton
                    label={dictionary.gallery.next}
                    onClick={() => step(1)}
                  >
                    <ArrowRight aria-hidden="true" className="size-4" />
                  </LightboxButton>
                </div>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </section>
  )
}

// Fio de progresso do percurso da faixa: 1px que preenche da esquerda para a
// direita conforme a faixa anda. Decorativo.
function Progress({ progress }: { progress: MotionValue<number> }) {
  return (
    <span
      aria-hidden="true"
      className="relative block h-px w-24 bg-line sm:w-40"
    >
      <motion.span
        style={{ scaleX: progress }}
        className="absolute inset-0 origin-left bg-ink"
      />
    </span>
  )
}

// Botão quadrado do lightbox (raio 8px, padrão de controles v3).
function LightboxButton({
  label,
  onClick,
  children,
}: {
  label: string
  onClick: () => void
  children: ReactNode
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      className={cn(
        'inline-flex size-[2.375rem] cursor-pointer items-center justify-center rounded-lg bg-paper/15 text-paper transition-colors duration-200 hover:bg-paper/25',
        FOCUS_RING,
      )}
    >
      {children}
    </button>
  )
}
