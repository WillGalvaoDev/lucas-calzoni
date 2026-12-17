import { reel } from '@/data/gallery'

// Capítulos da página (docs/design.md §8 "Capítulos e fio condutor"): a
// mesma numeração aparece na marca que abre cada seção, no indicador da
// Navbar e no menu — é o que costura as seções numa sequência só.
//
// O Reel só é capítulo quando há embed real: sem ele a seção não renderiza,
// e a numeração se refaz sem buraco (Contato vira IV).
const NUMERALS = ['I', 'II', 'III', 'IV', 'V'] as const

const IDS = ['about', 'work', 'gallery', 'reel', 'contact'] as const

export type ChapterId = (typeof IDS)[number]

export const CHAPTERS = IDS.filter((id) => id !== 'reel' || reel.status === 'defined').map(
  (id, index) => ({ id, numeral: NUMERALS[index] }),
)

export function chapterNumeral(id: ChapterId) {
  return CHAPTERS.find((chapter) => chapter.id === id)?.numeral
}
