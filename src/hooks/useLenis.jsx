import { createContext, useContext, useEffect, useState } from 'react'
import Lenis from 'lenis'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const LenisContext = createContext(null)

export function LenisProvider({ children }) {
  const [lenis, setLenis] = useState(null)

  useEffect(() => {
    // Respect reduced motion — no smooth scroll, native scroll instead
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return
    }

    const instance = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      smoothTouch: false,
      touchMultiplier: 1.4,
    })

    // Wire Lenis → ScrollTrigger so scroll-driven animations stay in sync
    instance.on('scroll', ScrollTrigger.update)

    const onTick = (time) => {
      instance.raf(time * 1000)
    }
    gsap.ticker.add(onTick)
    gsap.ticker.lagSmoothing(0)

    setLenis(instance)

    return () => {
      gsap.ticker.remove(onTick)
      instance.destroy()
    }
  }, [])

  return <LenisContext.Provider value={lenis}>{children}</LenisContext.Provider>
}

export function useLenis() {
  return useContext(LenisContext)
}

/**
 * Hook: scrollTo
 * Returns a function that smooth-scrolls to a target (hash string, number, or element).
 * Falls back to native scroll if Lenis isn't loaded yet.
 */
export function useScrollTo() {
  const lenis = useLenis()
  return (target, options = {}) => {
    if (lenis) {
      lenis.scrollTo(target, { offset: -72, ...options })
    } else if (typeof target === 'string') {
      const el = document.querySelector(target)
      if (el) el.scrollIntoView({ behavior: 'smooth' })
    }
  }
}
