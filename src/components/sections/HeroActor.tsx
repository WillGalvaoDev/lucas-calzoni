import { useEffect, useRef, useState } from 'react'

// O ator da Hero (docs/design.md §8 Hero, camada 3). Um único vídeo H.264
// "empilhado" — cor na metade de cima, máscara na de baixo — que o web
// component <stacked-alpha-video> compõe em WebGL com transparência real.
// Ver docs/architecture.md §9 para o porquê do formato.
//
// Como na referência, o ator JÁ ESTÁ em cena quando a página abre: não há
// chegada. Enquanto o vídeo carrega, o primeiro quadro (recortado, imagem
// estática) ocupa o lugar exato do canvas; quando o vídeo começa, o canvas
// desenha o mesmo quadro por cima e a imagem sai — sem salto visível.
// Ao terminar, o último quadro (também estático) assume, o que mantém o
// retrato final nítido mesmo se o canvas for limpo num redimensionamento.

// Duas versões do mesmo vídeo (docs/architecture.md §9): 720 px de largura
// por metade para celulares, onde o ator ocupa ~1100 px de altura, e
// 1080 px para tablets e telas maiores. A escolha é do próprio navegador,
// pelo `media` de cada <source> — funciona já no HTML pré-renderizado, antes
// do JavaScript, e nenhum aparelho baixa as duas.
const VIDEO_SOURCES = [
  { src: '/media/hero/lucas-hero-720.mp4', media: '(max-width: 767px)' },
  { src: '/media/hero/lucas-hero-1080.mp4', media: undefined },
] as const
const FIRST_FRAME_SRC = '/media/hero/lucas-hero-first.webp'
const LAST_FRAME_SRC = '/media/hero/lucas-hero-poster.webp'

// Se o vídeo não começar nesse prazo, o retrato final substitui o primeiro
// quadro — o visitante nunca fica preso olhando para o perfil.
const LOAD_TIMEOUT_MS = 5000

type Phase = 'loading' | 'playing' | 'still'

const FRAME = 'absolute inset-0 h-full w-full'

export function HeroActor({ reducedMotion }: { reducedMotion: boolean }) {
  const videoRef = useRef<HTMLVideoElement>(null)
  const [phase, setPhase] = useState<Phase>('loading')
  // Reduced motion: direto ao retrato final, sem vídeo (docs/design.md §7).
  // Derivado, não estado inicial: no HTML pré-renderizado a preferência
  // ainda é desconhecida e chega logo após a hidratação.
  const shown: Phase = reducedMotion ? 'still' : phase

  // O web component só existe no navegador (estende HTMLElement): é
  // registrado aqui, depois da hidratação. O <stacked-alpha-video> que já
  // está no HTML é "promovido" assim que a definição chega.
  useEffect(() => {
    void import('stacked-alpha-video')
  }, [])

  useEffect(() => {
    if (shown !== 'loading') return
    const video = videoRef.current
    if (!video) return
    // Na hidratação `reducedMotion` ainda vale `false` (o valor do HTML do
    // servidor) e este efeito roda antes da re-renderização com o valor
    // real. A mídia é consultada aqui direto para não iniciar um download
    // que o visitante nunca verá.
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    let settled = false
    const fallback = () => {
      if (settled) return
      settled = true
      setPhase('still')
    }
    const timeout = window.setTimeout(fallback, LOAD_TIMEOUT_MS)

    function start() {
      if (settled || !video) return
      // `muted` + `playsInline` permitem o play() sem gesto do usuário; se
      // ainda assim for recusado, cai no retrato estático. A propriedade é
      // reafirmada aqui porque o React não grava o atributo `muted` no HTML
      // pré-renderizado — sem isso o navegador recusaria o autoplay.
      video.muted = true
      video
        .play()
        .then(() => {
          if (settled) return
          settled = true
          window.clearTimeout(timeout)
          setPhase('playing')
        })
        .catch(fallback)
    }

    // O <video> nasce com `preload="none"`: nada é baixado antes de o
    // React decidir se o vídeo toca (sob reduced motion ele nunca toca e o
    // download nunca começa). O próprio play() dispara o carregamento e só
    // resolve quando o primeiro quadro está na tela.
    start()

    return () => window.clearTimeout(timeout)
  }, [shown])

  return (
    <div className="relative h-full [aspect-ratio:720/1280]">
      {shown === 'still' ? (
        <img src={LAST_FRAME_SRC} alt="" width={1440} height={2560} className={FRAME} />
      ) : (
        <>
          <stacked-alpha-video className={FRAME}>
            <video
              ref={videoRef}
              muted
              playsInline
              preload="none"
              crossOrigin="anonymous"
              onEnded={() => setPhase('still')}
            >
              {VIDEO_SOURCES.map((source) => (
                <source key={source.src} src={source.src} media={source.media} type="video/mp4" />
              ))}
            </video>
          </stacked-alpha-video>
          {shown === 'loading' && (
            <img
              src={FIRST_FRAME_SRC}
              alt=""
              width={1440}
              height={2560}
              fetchPriority="high"
              className={FRAME}
            />
          )}
        </>
      )}
    </div>
  )
}
