import { useSyncExternalStore, type MouseEvent } from 'react'

import { useI18n } from '@/content/i18n'
import { cn } from '@/lib/utils'
import { scrollToTop } from '@/lib/scroll'
import { FOCUS_RING, LABEL } from '@/lib/styles'

const DEVELOPER_LINKEDIN_URL = 'https://www.linkedin.com/in/williamsrmgalvao/'

// Footer v3 (docs/design.md §8 Footer) — uma linha só, continuação do ink do
// Contato: assinatura do site, crédito e voltar ao topo. Os canais e a
// navegação já vivem no Contato e no menu; repeti-los aqui seria ruído.
// O HTML pré-renderizado leva o ano do build; na hidratação o React usa o
// mesmo valor (sem divergência de marcação) e logo em seguida troca pelo ano
// do relógio do visitante — o rodapé nunca fica preso no ano do deploy.
const BUILD_YEAR = new Date().getFullYear()
const noSubscription = () => () => {}

export function Footer() {
  const { dictionary } = useI18n()
  const year = useSyncExternalStore(
    noSubscription,
    () => new Date().getFullYear(),
    () => BUILD_YEAR,
  )

  function toTop(event: MouseEvent<HTMLAnchorElement>) {
    event.preventDefault()
    scrollToTop()
  }

  return (
    <footer data-tone="dark" className="bg-ink px-5 pb-6 text-paper">
      <div
        className={cn(
          LABEL,
          'flex flex-col gap-3 border-t border-paper/15 pt-6 text-muted-paper sm:flex-row sm:items-center sm:justify-between',
        )}
      >
        <span>© {year} Lucas Calzoni</span>
        <span>
          {dictionary.footer.developedByPrefix}{' '}
          <a
            href={DEVELOPER_LINKEDIN_URL}
            target="_blank"
            rel="noopener noreferrer"
            className={cn('underline decoration-1 underline-offset-2 hover:text-paper', FOCUS_RING)}
          >
            William Galvão
          </a>
        </span>
        <a
          href="#hero"
          onClick={toTop}
          className={cn('text-paper transition-opacity duration-200 hover:opacity-70', FOCUS_RING)}
        >
          {dictionary.footer.backToTop}
        </a>
      </div>
    </footer>
  )
}
