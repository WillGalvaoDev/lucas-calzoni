// Tipagem JSX do web component <stacked-alpha-video> (pacote
// `stacked-alpha-video`), usado pelo vídeo do ator na Hero. O pacote não
// publica tipos para JSX; sem esta declaração o TypeScript strict recusa a
// tag desconhecida.
import type { DetailedHTMLProps, HTMLAttributes } from 'react'

declare module 'react' {
  namespace JSX {
    interface IntrinsicElements {
      'stacked-alpha-video': DetailedHTMLProps<
        HTMLAttributes<HTMLElement>,
        HTMLElement
      > & { premultipliedalpha?: boolean }
    }
  }
}
