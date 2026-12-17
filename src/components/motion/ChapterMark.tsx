import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'motion/react'
import { usePrefersReducedMotion } from '@/lib/motion'

import { chapterNumeral, type ChapterId } from '@/lib/chapters'
import { cn } from '@/lib/utils'

// Marca de capítulo (docs/design.md §8 "Capítulos e fio condutor") — o
// ornamento que abre cada seção abaixo da Hero e, ao mesmo tempo, a costura
// entre elas: um fio vertical de 1px que desce da borda da seção anterior,
// um losango e o numeral romano do capítulo. O fio se desenha de cima para
// baixo conforme o scroll; o losango gira até 45° e o numeral aparece quando
// o fio chega. Decorativo para leitores de tela — os títulos de cada seção
// já dão a estrutura.
//
// Sob reduced motion tudo nasce no estado final.

export function ChapterMark({
  id,
  tone = 'ink',
  className,
}: {
  id: ChapterId
  tone?: 'ink' | 'paper'
  className?: string
}) {
  const ref = useRef<HTMLDivElement>(null)
  const reducedMotion = usePrefersReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end 0.55'] })
  const lineScale = useTransform(scrollYProgress, [0, 0.75], [0, 1])
  const arrive = useTransform(scrollYProgress, [0.65, 1], [0, 1])
  const rotate = useTransform(scrollYProgress, [0.65, 1], [0, 45])

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className={cn(
        'flex flex-col items-center pb-14 lg:pb-20',
        tone === 'ink' ? 'text-ink' : 'text-paper',
        className,
      )}
    >
      <motion.span
        style={reducedMotion ? undefined : { scaleY: lineScale }}
        className={cn(
          'block h-[12svh] w-px origin-top lg:h-[18svh]',
          tone === 'ink' ? 'bg-ink/25' : 'bg-paper/30',
        )}
      />
      <motion.span
        style={reducedMotion ? { rotate: 45 } : { rotate, opacity: arrive }}
        className="mt-5 block size-[7px] border border-current"
      />
      <motion.span
        style={reducedMotion ? undefined : { opacity: arrive }}
        className="mt-4 font-display text-title leading-none italic"
      >
        {chapterNumeral(id)}
      </motion.span>
    </div>
  )
}
