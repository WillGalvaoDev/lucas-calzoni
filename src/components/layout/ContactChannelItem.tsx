import type { ContactChannel } from '@/data/contact'
import { useI18n } from '@/content/i18n'
import { cn } from '@/lib/utils'
import { FOCUS_RING, LABEL } from '@/lib/styles'

// Canal de contato v3: micro-rótulo sublinhado, sem ícone — o padrão de
// link da referência ("HOW IT WORKS", "MORE ON THE MEMORY GRAPH"). Herda a
// cor do contexto (paper sobre a foto do Contato, paper/ink no Footer).
export function ContactChannelItem({
  channel,
  className,
}: {
  channel: ContactChannel
  className?: string
}) {
  const { dictionary } = useI18n()
  const label = dictionary.footer.channels[channel.id]

  // Canal sem dado real: texto não interativo — nunca <a>, nunca href
  // fictício, fora da ordem de tabulação.
  if (channel.status === 'pending') {
    return (
      <span className={cn(LABEL, 'opacity-60', className)}>
        {label} <span className="normal-case">{dictionary.footer.channelPending}</span>
      </span>
    )
  }

  return (
    <a
      href={channel.href}
      target={channel.external ? '_blank' : undefined}
      rel={channel.external ? 'noopener noreferrer' : undefined}
      className={cn(
        LABEL,
        'inline-block py-1 underline decoration-1 underline-offset-4 transition-opacity duration-200 hover:opacity-70',
        FOCUS_RING,
        className,
      )}
    >
      {label}
    </a>
  )
}
