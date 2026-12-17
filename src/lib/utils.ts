import { type ClassValue, clsx } from 'clsx'
import { extendTailwindMerge } from 'tailwind-merge'

// O tailwind-merge só reconhece os tamanhos de fonte padrão do Tailwind.
// Sem esta extensão, uma classe de escala própria (`text-label`, definida em
// `@theme`, src/index.css) é tomada por cor e descartada ao lado de
// `text-ink`/`text-paper` — o rótulo caía para 16px (bug observado na Navbar
// v3). Registrar a escala do projeto faz as duas classes conviverem.
const twMerge = extendTailwindMerge({
  extend: {
    theme: {
      text: [
        'mast',
        'display',
        'statement',
        'title',
        'body',
        'small',
        'label',
      ],
    },
  },
})

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}
