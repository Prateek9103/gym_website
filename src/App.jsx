import { useEffect } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Programs from './components/Programs'
import Transformations from './components/Transformations'
import Trainers from './components/Trainers'
import Testimonials from './components/Testimonials'
import BMI from './components/BMI'
import Pricing from './components/Pricing'
import FAQ from './components/FAQ'
import Contact from './components/Contact'
import Footer from './components/Footer'
import Cursor from './components/fx/Cursor'
import GoldGrain from './components/fx/GoldGrain'
import { useScrollTo } from './hooks/useLenis.jsx'

/**
 * App
 * Renders the full AURUM site with global fx:
 *  - <Cursor />: custom gold cursor with hover/drag states
 *  - <GoldGrain />: fixed gold noise overlay for texture
 *  - LenisProvider is mounted one level up in main.jsx
 */
function App() {
  // Wire anchor clicks through Lenis so smooth-scroll handles in-page links.
  const scrollTo = useScrollTo()
  useEffect(() => {
    const onClick = (e) => {
      const a = e.target.closest('a[href^="#"]')
      if (!a) return
      const href = a.getAttribute('href')
      if (!href || href === '#') return
      e.preventDefault()
      scrollTo(href)
    }
    document.addEventListener('click', onClick)
    return () => document.removeEventListener('click', onClick)
  }, [scrollTo])

  return (
    <div className="min-h-screen bg-ink-950 text-neutral-200 selection:bg-gold-300 selection:text-ink-950">
      <Cursor />
      <GoldGrain />
      <Navbar />
      <main>
        <Hero />
        <About />
        <Programs />
        <Transformations />
        <Trainers />
        <Testimonials />
        <BMI />
        <Pricing />
        <FAQ />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}

export default App
