import { work, type WorkEntry } from '@/data/work'
import { ChapterMark } from '@/components/motion/ChapterMark'
import { DrawnRule, LineReveal } from '@/components/motion/LineReveal'
import { useI18n } from '@/content/i18n'
import { useReveal } from '@/lib/reveal'
import { cn } from '@/lib/utils'
import { LABEL, REVEAL_V3, REVEAL_V3_HIDDEN, REVEAL_V3_SHOWN, SECTION_V3 } from '@/lib/styles'

// Trabalhos v3 (docs/design.md §8 Trabalhos) — padrão "Product Details" da
// referência: cada crédito é uma linha pautada com o título serifado à
// esquerda, os dados em cinza no meio e ano/categoria em micro-rótulo à
// direita. Imagem, quando existir no dado, ocupa uma quarta coluna.
//
// Sem accordion: na v2 os detalhes ficavam escondidos sob demanda, mas hoje
// todo crédito tem só o papel — o painel abria vazio. Tudo o que existe no
// dado fica visível de uma vez; campo ausente não renderiza.

export function Work() {
  const { dictionary } = useI18n()
  return (
    <section id="work" className={cn('bg-paper text-ink', SECTION_V3)}>
      <ChapterMark id="work" />
      <h2 className="text-center font-display text-display font-light">
        <LineReveal>{dictionary.nav.links.work}</LineReveal>
      </h2>

      {/* Ao passar o mouse sobre a lista, as outras linhas recuam para 35% —
          o foco vai para o crédito apontado. Só em dispositivos com hover. */}
      <ol className="group/list mx-auto mt-16 max-w-[1240px] lg:mt-24">
        {work.map((entry) => (
          <CreditRow key={entry.id} entry={entry} />
        ))}
      </ol>
      {/* Fio de fechamento da lista (fora do <ol> para não contar como item). */}
      <div aria-hidden="true" className="mx-auto h-px max-w-[1240px] bg-line" />
    </section>
  )
}

function CreditRow({ entry }: { entry: WorkEntry }) {
  const { dictionary, language } = useI18n()
  const { ref, revealed } = useReveal<HTMLLIElement>()
  const { fields, categories } = dictionary.work

  // Créditos secundários (direção, companhia, local) numa linha só, na ordem
  // em que o dado os tiver.
  const credits = [
    entry.director && `${fields.director} ${entry.director[language]}`,
    entry.company && `${fields.company} ${entry.company[language]}`,
    entry.venue && entry.venue[language],
  ].filter(Boolean)

  return (
    <li
      ref={ref}
      className={cn(
        'group/row relative grid grid-cols-1 gap-y-3 py-8 transition-opacity duration-500 sm:grid-cols-12 sm:gap-x-5 lg:py-10',
        'group-hover/list:[&:not(:hover)]:opacity-35',
      )}
    >
      <DrawnRule revealed={revealed} />
      <h3
        className={cn(
          'font-display text-title transition-transform duration-500 ease-[var(--ease-out)] group-hover/row:translate-x-3 sm:col-span-5 lg:col-span-4',
          REVEAL_V3,
          revealed ? REVEAL_V3_SHOWN : REVEAL_V3_HIDDEN,
        )}
      >
        {entry.title[language]}
      </h3>

      <div
        className={cn(
          'font-display text-small text-muted-ink delay-75 sm:col-span-5 lg:col-span-5',
          REVEAL_V3,
          revealed ? REVEAL_V3_SHOWN : REVEAL_V3_HIDDEN,
        )}
      >
        {entry.role && (
          <p>
            <span className="sr-only">{fields.role}: </span>
            {entry.role[language]}
          </p>
        )}
        {credits.length > 0 && <p className="mt-1">{credits.join(' · ')}</p>}
        {entry.description && (
          <p className="mt-3 max-w-[36rem] text-ink">{entry.description[language]}</p>
        )}
      </div>

      <p
        className={cn(
          LABEL,
          'flex gap-3 text-muted-ink delay-150 sm:col-span-2 sm:flex-col sm:items-end sm:gap-1 lg:col-span-3',
          REVEAL_V3,
          revealed ? REVEAL_V3_SHOWN : REVEAL_V3_HIDDEN,
        )}
      >
        <span className="tabular-nums">{entry.year}</span>
        <span>{categories[entry.category]}</span>
      </p>

      {entry.imageSrc && (
        <img
          src={entry.imageSrc}
          alt={entry.imageAlt?.[language] ?? ''}
          loading="lazy"
          className="aspect-[4/3] w-full max-w-[17rem] object-cover sm:col-span-12 sm:justify-self-end"
        />
      )}
    </li>
  )
}
