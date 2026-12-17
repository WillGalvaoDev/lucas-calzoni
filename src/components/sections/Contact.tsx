import { motion, useScroll, useTransform } from 'motion/react'
import { usePrefersReducedMotion } from '@/lib/motion'

import { ChapterMark } from '@/components/motion/ChapterMark'
import { LineReveal } from '@/components/motion/LineReveal'
import { contactChannels } from '@/data/contact'
import { ContactChannelItem } from '@/components/layout/ContactChannelItem'
import { useI18n } from '@/content/i18n'
import { useReveal } from '@/lib/reveal'
import { cn } from '@/lib/utils'
import {
  FOCUS_RING,
  LABEL,
  REVEAL_V3,
  REVEAL_V3_HIDDEN,
  REVEAL_V3_SHOWN,
} from '@/lib/styles'

// Contato v3 (docs/design.md §8 Contato) — tela dividida sobre ink: o
// retrato ocupa metade da tela no desktop (topo no celular) num quadro
// próximo da proporção da foto, de modo que o rosto nunca é cortado; o texto
// fica na outra metade, ancorado na base. A foto entra por uma cortina de
// baixo para cima e acompanha o scroll com um parallax leve.
//
// O e-mail é o chamado principal, em serifa grande; os demais canais ficam
// em micro-rótulo. Footer e Contato não repetem o mesmo conteúdo.

export function Contact() {
  const { dictionary } = useI18n()
  const reducedMotion = usePrefersReducedMotion()
  // O alvo observado é o quadro, não a cortina: com `clip-path: inset(100%)`
  // a própria cortina tem área visível zero e o IntersectionObserver nunca
  // a veria entrar na tela.
  const { ref: photoRef, revealed: curtainRevealed } =
    useReveal<HTMLDivElement>()
  const { ref: contentRef, revealed: contentRevealed } =
    useReveal<HTMLDivElement>()

  const { scrollYProgress } = useScroll({
    target: photoRef,
    offset: ['start end', 'end start'],
  })
  const photoY = useTransform(scrollYProgress, [0, 1], ['-6%', '6%'])

  const email = contactChannels.find((channel) => channel.id === 'email')
  const others = contactChannels.filter((channel) => channel.id !== 'email')

  return (
    <section id="contact" data-tone="dark" className="bg-ink text-paper">
      {/* O fio do último capítulo continua sobre o ink, vindo do Reel. */}
      <ChapterMark id="contact" tone="paper" />
      <div className="lg:grid lg:min-h-[100svh] lg:grid-cols-2">
        <div
          ref={photoRef}
          className="relative aspect-[4/5] overflow-hidden lg:order-2 lg:aspect-auto"
        >
          <div
            className={cn(
              'absolute inset-0 transition-[clip-path] duration-[1600ms] ease-[var(--ease-out)] motion-reduce:transition-none',
              curtainRevealed
                ? '[clip-path:inset(0_0_0_0)]'
                : '[clip-path:inset(100%_0_0_0)]',
            )}
          >
            {/* 12% mais alta que o quadro para o parallax nunca mostrar borda.
              Decorativa: o conteúdo da seção é o texto e os canais. */}
            <motion.img
              src="/assets/images/gallery-07.webp"
              alt=""
              width={1474}
              height={1920}
              loading="lazy"
              decoding="async"
              style={reducedMotion ? undefined : { y: photoY }}
              className="absolute inset-x-0 -top-[6%] h-[112%] w-full object-cover object-[50%_30%]"
            />
          </div>
        </div>

        <div className="flex flex-col justify-end px-5 pt-16 pb-20 lg:pt-32 lg:pr-16 lg:pb-24">
          <h2 className="font-display text-[clamp(3rem,7vw,7.5rem)] leading-[0.95] font-light italic">
            <LineReveal>{dictionary.nav.links.contact}</LineReveal>
          </h2>

          <div
            ref={contentRef}
            className={cn(
              REVEAL_V3,
              contentRevealed ? REVEAL_V3_SHOWN : REVEAL_V3_HIDDEN,
            )}
          >
            <p className="mt-6 max-w-[26rem] font-display text-body text-muted-paper">
              {dictionary.contact.declarationLine1}{' '}
              {dictionary.contact.declarationLine2}
            </p>

            {email?.status === 'defined' && (
              <div className="mt-14">
                <p className={cn(LABEL, 'text-muted-paper')}>
                  {dictionary.footer.projects}
                </p>
                <a
                  href={email.href}
                  className={cn(
                    'mt-3 inline-block max-w-full font-display text-[clamp(1.5rem,2.6vw,2.5rem)] font-light break-all underline decoration-1 underline-offset-[0.18em] transition-opacity duration-200 hover:opacity-70 sm:break-normal',
                    FOCUS_RING,
                  )}
                >
                  {email.href.replace('mailto:', '')}
                </a>
              </div>
            )}

            <ul className="mt-8 flex flex-wrap gap-x-8 gap-y-2">
              {others.map((channel) => (
                <li key={channel.id}>
                  <ContactChannelItem channel={channel} />
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
