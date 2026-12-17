import { useEffect, useState, type MouseEvent } from 'react'
import { motion } from 'motion/react'

import {
  Sheet,
  SheetContent,
  SheetTrigger,
  SheetClose,
  SheetTitle,
  SheetDescription,
} from '@/components/ui/sheet'
import { LanguageToggle } from './LanguageToggle'
import { useI18n } from '@/content/i18n'
import { cn } from '@/lib/utils'
import { scrollToId } from '@/lib/scroll'
import { CHAPTERS, chapterNumeral, type ChapterId } from '@/lib/chapters'

// Navbar v3 (docs/design.md §8 Navbar) — padrão da referência: um botão
// "MENU ⠿" claro no canto esquerdo, links mínimos à direita, menu em overlay.
// Não há wordmark: o nome é a Hero.

// Ícone ⠿ da referência, desenhado como quatro pontos — um caractere Braille
// dependeria da fonte do sistema para ter esse tamanho e alinhamento.
function DotsIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 10 10" className="size-2.5 fill-current">
      <circle cx="2" cy="2" r="1.3" />
      <circle cx="8" cy="2" r="1.3" />
      <circle cx="2" cy="8" r="1.3" />
      <circle cx="8" cy="8" r="1.3" />
    </svg>
  )
}

const LABEL = 'font-sans text-label font-medium uppercase'

export function Navbar() {
  const { dictionary } = useI18n()
  const [overHero, setOverHero] = useState(true)
  // Tom do que está atrás da barra: seções escuras (Hero, Contato, Footer)
  // se marcam com `data-tone="dark"`; sobre elas o texto é paper.
  const [overDark, setOverDark] = useState(true)
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  // Capítulo corrente: o último cujo topo já passou da metade da tela.
  const [chapter, setChapter] = useState<ChapterId | null>(null)

  // Mesmo critério da v2: geometria medida ao vivo a cada frame de scroll,
  // nunca uma altura fixa — cobre saltos por âncora e diferenças de layout.
  useEffect(() => {
    const hero = document.getElementById('hero')
    let ticking = false

    function update() {
      setOverHero((hero?.getBoundingClientRect().bottom ?? 0) > 64)
      // Linha de referência: o centro vertical da barra (≈ 39px).
      const dark = Array.from(document.querySelectorAll('[data-tone="dark"]')).some(
        (element) => {
          const rect = element.getBoundingClientRect()
          return rect.top <= 39 && rect.bottom >= 39
        },
      )
      setOverDark(dark)
      const middle = window.innerHeight / 2
      let current: ChapterId | null = null
      for (const { id } of CHAPTERS) {
        const top = document.getElementById(id)?.getBoundingClientRect().top
        if (top !== undefined && top <= middle) current = id
      }
      setChapter(current)
      ticking = false
    }
    function onScroll() {
      if (ticking) return
      ticking = true
      window.requestAnimationFrame(update)
    }

    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [])

  function handleNavClick(event: MouseEvent<HTMLAnchorElement>, id: string) {
    event.preventDefault()
    setIsMenuOpen(false)
    scrollToId(id)
  }

  const tone = overDark ? 'text-paper' : 'text-ink'
  const focus = overDark
    ? 'focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-paper'
    : 'focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink'

  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-50">
      <div className="flex items-center justify-between p-5">
        <Sheet open={isMenuOpen} onOpenChange={setIsMenuOpen}>
          <SheetTrigger
            aria-label={dictionary.nav.openMenu}
            className={cn(
              'pointer-events-auto inline-flex h-[2.375rem] items-center justify-center gap-3 rounded-lg transition-[background-color,color,width,padding] duration-300',
              LABEL,
              // Fora da Hero o botão recolhe para o quadrado escuro da
              // referência; o rótulo vira sr-only (o aria-label já descreve).
              overHero
                ? 'bg-paper px-4 text-ink'
                : overDark
                  ? 'w-[2.375rem] bg-paper px-0 text-ink'
                  : 'w-[2.375rem] bg-ink px-0 text-paper',
              focus,
            )}
          >
            <span className={overHero ? undefined : 'sr-only'}>
              {dictionary.nav.menuLabel}
            </span>
            <DotsIcon />
          </SheetTrigger>

          <SheetContent
            side="left"
            showCloseButton={false}
            className="w-full border-none bg-paper p-5 text-ink shadow-none data-[side=left]:w-full data-[side=left]:sm:max-w-none"
          >
            <SheetTitle className="sr-only">{dictionary.nav.menuTitle}</SheetTitle>
            <SheetDescription className="sr-only">
              {dictionary.nav.menuDescription}
            </SheetDescription>

            <div className="flex items-center justify-between">
              <SheetClose
                aria-label={dictionary.nav.closeMenu}
                className={cn(
                  'inline-flex h-[2.375rem] items-center gap-3 rounded-lg bg-ink px-4 text-paper',
                  LABEL,
                  'focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink',
                )}
              >
                {dictionary.nav.closeLabel}
              </SheetClose>
              <div className={LABEL}>
                <LanguageToggle />
              </div>
            </div>

            <nav
              aria-label={dictionary.nav.menuTitle}
              className="mt-[12svh] flex flex-col gap-2 px-[5vw]"
            >
              {CHAPTERS.map((link) => (
                <a
                  key={link.id}
                  href={`#${link.id}`}
                  onClick={(event) => handleNavClick(event, link.id)}
                  className="group flex w-fit items-start gap-4 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink"
                >
                  <span aria-hidden="true" className={cn(LABEL, 'mt-[0.9em] w-6 text-muted-ink')}>
                    {link.numeral}
                  </span>
                  <span className="font-display text-[clamp(2.75rem,7vw,6.5rem)] leading-[1] font-light tracking-[-0.02em] italic decoration-1 underline-offset-8 group-hover:underline">
                    {dictionary.nav.links[link.id]}
                  </span>
                </a>
              ))}
            </nav>
          </SheetContent>
        </Sheet>

        {/* Indicador do capítulo corrente (fora da Hero): numeral + nome da
            seção, trocando com um deslize curto. Decorativo — a estrutura
            para leitores de tela vem dos títulos das seções. */}
        <div
          aria-hidden="true"
          className={cn(
            'mr-auto ml-4 flex h-[2.375rem] items-center overflow-hidden transition-colors duration-300',
            LABEL,
            tone,
          )}
        >
          {chapter && !overHero && (
            <motion.span
              key={chapter}
              initial={{ y: '110%', opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="flex items-baseline gap-2"
            >
              <span className="font-display text-[0.9375rem] normal-case italic">
                {chapterNumeral(chapter)}
              </span>
              <span>{dictionary.nav.links[chapter]}</span>
            </motion.span>
          )}
        </div>

        <div
          className={cn(
            'pointer-events-auto flex items-center gap-5 transition-colors duration-300',
            LABEL,
            tone,
          )}
        >
          <LanguageToggle />
          <a
            href="#contact"
            onClick={(event) => handleNavClick(event, 'contact')}
            className={cn('hidden sm:inline', 'hover:underline underline-offset-4', focus)}
          >
            {dictionary.nav.links.contact}
          </a>
        </div>
      </div>
    </header>
  )
}
