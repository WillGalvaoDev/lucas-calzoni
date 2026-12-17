import { useRef, type CSSProperties } from 'react'
import { motion, useScroll, useTransform } from 'motion/react'
import { usePrefersReducedMotion } from '@/lib/motion'

import { useI18n } from '@/content/i18n'
import { HeroActor } from './HeroActor'

// Hero v3 — réplica estrutural da Hero de vonder.ai (docs/design.md §8 Hero).
// Camadas, de trás para a frente: plate com luz de estúdio e grão →
// wordmark "CALZONI" + "Lucas" → ator recortado. As duas palavras ficam
// ATRÁS do ator: a cabeça cobre o meio do sobrenome e o ombro pode cobrir o
// primeiro nome — é esse recorte que dá a leitura de capa de revista.
//
// Sem texto sobre o ator. O ator não tem chegada (a cena já está montada,
// como na referência); o nome tem: as letras de "CALZONI" sobem uma a uma
// de trás de uma linha invisível, e "Lucas" sobe em seguida (ver
// `.name-rise` em index.css). É CSS puro — começa no primeiro quadro, sem
// esperar o JavaScript — e não existe sob reduced motion.

export function Hero() {
  const { dictionary } = useI18n()
  const reducedMotion = usePrefersReducedMotion()
  const sectionRef = useRef<HTMLElement>(null)

  // Parallax leve no scroll: o ator sobe mais rápido que as palavras,
  // separando os planos. Ligado ao scroll, nunca autônomo; desligado sob
  // reduced motion.
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  })
  const actorY = useTransform(scrollYProgress, [0, 1], ['0%', '-10%'])
  const wordmarkY = useTransform(scrollYProgress, [0, 1], ['0%', '-4%'])

  return (
    <section
      id="hero"
      data-tone="dark"
      ref={sectionRef}
      className="film-grain relative isolate h-[100svh] min-h-[640px] overflow-hidden bg-plate text-paper [--mast-top:max(5.5rem,10svh)]"
    >
      {/* Luz de estúdio no plate (docs/design.md §3). O ator foi filmado em
          fundo claro e chega com luz alta; num plate liso ele parece colado.
          Uma área mais clara atrás dele, caindo para cantos mais escuros,
          dá ao plate a mesma fonte de luz do vídeo — é o que a foto de
          fundo da referência faz. Estática: ambientação, não animação. */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(ellipse_55%_75%_at_50%_42%,#8a877c_0%,#706e65_48%,#4b4b44_100%)]"
      />

      <h1 className="sr-only">{dictionary.hero.title}</h1>

      {/* Wordmark + primeiro nome. O bloco tem a largura do próprio
          "CALZONI" (`w-fit mx-auto`), então "Lucas", alinhado à esquerda
          dentro dele, começa no eixo do "C" em qualquer tela. "Lucas" tem
          metade do corpo do sobrenome (10vw contra 20vw — o clamp de
          --text-mast dividido por dois). `aria-hidden`: o <h1> acima já diz
          o nome completo. */}
      <motion.div
        aria-hidden="true"
        style={reducedMotion ? undefined : { y: wordmarkY }}
        className="absolute inset-x-0 top-[var(--mast-top)] select-none"
      >
        <div className="mx-auto w-fit">
          <p className="name-line text-mast font-display font-normal uppercase">
            {Array.from('Calzoni').map((letter, index) => (
              <span key={index} className="name-rise" style={{ '--i': index } as CSSProperties}>
                {letter}
              </span>
            ))}
          </p>
          <p className="name-line mt-[0.5vw] font-display text-[clamp(1.5rem,10vw,11rem)] leading-[0.9] tracking-[-0.02em]">
            <span className="name-rise" style={{ '--i': 9 } as CSSProperties}>
              {dictionary.hero.firstName}
            </span>
          </p>
        </div>
      </motion.div>

      {/* Ator. Posição calculada para a cabeça cobrir a metade inferior das
          letras em qualquer proporção de tela: o topo da cabeça está a 14,4%
          da altura do quadro (medido no último quadro do vídeo), e o meio das
          letras fica ~7,5vw abaixo do topo do wordmark (altura de versal ≈
          0,7 × 20vw ÷ 2). Wordmark escala em vw e ator em svh; só essa conta
          mantém o encaixe nas duas.

          Enquadramento fechado (190svh no desktop): na referência o sujeito
          está próximo, cabeça e peito dominando a tela.

          Gradação (`filter`): o vídeo é high-key de estúdio; baixar um pouco
          a luz e aquecer de leve o encaixa no plate oliva. */}
      <motion.div
        aria-hidden="true"
        style={reducedMotion ? undefined : { y: actorY }}
        className="pointer-events-none absolute inset-x-0 top-[calc(var(--mast-top)+7.5vw-0.144*var(--actor-h))] flex h-[var(--actor-h)] justify-center [--actor-h:140svh] [filter:brightness(0.9)_contrast(1.05)_saturate(0.88)_sepia(0.1)] sm:[--actor-h:190svh]"
      >
        <HeroActor reducedMotion={reducedMotion} />
      </motion.div>
    </section>
  )
}
