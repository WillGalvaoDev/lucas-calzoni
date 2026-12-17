import { useEffect } from 'react'
import { MotionConfig } from 'motion/react'

import { startSmoothScroll } from './lib/scroll'
import { Navbar } from './components/layout/Navbar'
import { Hero } from './components/sections/Hero'
import { About } from './components/sections/About'
import { Work } from './components/sections/Work'
import { Gallery } from './components/sections/Gallery'
import { Showcase } from './components/sections/Showcase'
import { Contact } from './components/sections/Contact'
import { Footer } from './components/layout/Footer'

function App() {
  // Rolagem suave global (Lenis) — docs/design.md §7. Retorna a limpeza,
  // que também cobre a montagem dupla do StrictMode em desenvolvimento.
  useEffect(() => startSmoothScroll(), [])

  // `reducedMotion="user"`: animações do motion (deslizes, escalas) seguem
  // a preferência do sistema operacional — docs/design.md §9.
  return (
    <MotionConfig reducedMotion="user">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Work />
        <Gallery />
        <Showcase />
        <Contact />
      </main>
      <Footer />
    </MotionConfig>
  )
}

export default App
