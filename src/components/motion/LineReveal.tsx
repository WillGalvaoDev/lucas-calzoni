import type { ReactNode } from 'react'

import { useReveal } from '@/lib/reveal'
import { cn } from '@/lib/utils'

// Revelação por máscara (docs/design.md §7): o texto sobe de dentro de uma
// janela com `overflow-hidden`, como uma linha de crédito entrando em cena.
// Usada nos títulos de seção. A janela externa é o alvo observado — ela tem
// altura real mesmo com o conteúdo deslocado. Sob reduced motion o hook já
// nasce revelado e a transição é desligada.
//
// Os títulos têm entrelinha menor que a altura das letras: sem folga, a
// janela cortaria o topo das maiúsculas. O padding abre essa folga e a
// margem negativa igual a compensa — o título não sai do lugar.
export function LineReveal({
  children,
  className,
  delay = 0,
}: {
  children: ReactNode
  className?: string
  delay?: number
}) {
  const { ref, revealed } = useReveal<HTMLSpanElement>()
  return (
    <span ref={ref} className={cn('-mt-[0.2em] block overflow-hidden pt-[0.2em] pb-[0.1em]', className)}>
      <span
        style={{ transitionDelay: `${delay}ms` }}
        className={cn(
          'block transition-transform duration-[1100ms] ease-[var(--ease-out)] motion-reduce:transition-none',
          revealed ? 'translate-y-0' : 'translate-y-[110%]',
        )}
      >
        {children}
      </span>
    </span>
  )
}

// Fio de 1px que se desenha da esquerda para a direita quando o bloco pai
// revela. O pai precisa ser `relative`; o fio é decorativo.
export function DrawnRule({ revealed, className }: { revealed: boolean; className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        'absolute inset-x-0 top-0 h-px origin-left bg-line transition-transform duration-[1400ms] ease-[var(--ease-out)] motion-reduce:transition-none',
        revealed ? 'scale-x-100' : 'scale-x-0',
        className,
      )}
    />
  )
}
