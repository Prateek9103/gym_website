import { useReveal } from '../hooks/useReveal'
import { useCountUp } from '../hooks/useCountUp'
import WebGLHero from './fx/WebGLHero'
import ScrollMarquee from './fx/ScrollMarquee'
import SplitText from './fx/SplitText'
import { motion, useScroll, useTransform } from 'framer-motion'

const stats = [
  { v: 15, suffix: '+',  l: 'Years' },
  { v: 12, suffix: 'k',  l: 'Members' },
  { v: 40, suffix: '+',  l: 'Weekly Classes' },
  { v: 98, suffix: '%',  l: 'Retention' },
]

const logos = ['VOGUE', 'GQ', 'FORBES', 'ESQUIRE', 'WIRED', 'BLOOMBERG']

function StatCounter({ value, suffix, label, start }) {
  const n = useCountUp(value, { start, duration: 1800 })
  return (
    <div className="relative">
      <div className="display text-4xl md:text-5xl text-gold-gradient">
        {n}{suffix}
      </div>
      <div className="mt-1 text-[10px] uppercase tracking-[0.3em] text-neutral-400">
        {label}
      </div>
    </div>
  )
}

export default function Hero() {
  const [ref, visible] = useReveal()
  const { scrollY } = useScroll()
  // Parallax: content drifts up slowly as the user scrolls
  const y = useTransform(scrollY, [0, 800], [0, -120])
  const opacity = useTransform(scrollY, [0, 600], [1, 0])

  return (
    <section id="top" className="relative isolate min-h-screen flex items-center overflow-hidden">
      {/* WebGL shader background */}
      <WebGLHero />

      {/* Cinematic overlays on top of the shader */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-ink-950/30 via-ink-950/20 to-ink-950 pointer-events-none" />
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top,rgba(220,192,99,0.10),transparent_60%)] pointer-events-none" />

      {/* Decorative gold hairlines */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-px h-32 bg-gradient-to-b from-gold-400/0 via-gold-400/50 to-gold-400/0 pointer-events-none" />
      <div className="absolute left-8 top-1/3 w-px h-40 bg-gradient-to-b from-transparent via-gold-400/20 to-transparent pointer-events-none hidden md:block" />
      <div className="absolute right-8 top-1/2 w-px h-32 bg-gradient-to-b from-transparent via-gold-400/15 to-transparent pointer-events-none hidden md:block" />

      <motion.div
        style={{ y, opacity }}
        className="section relative pt-32 md:pt-40 w-full"
      >
        <div className="max-w-4xl">
          <motion.div
            ref={ref}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="flex items-center gap-4 mb-8"
          >
            <span className="h-px w-12 bg-gold-400" />
            <span className="eyebrow">Est. 2009 · Private Members Club</span>
          </motion.div>

          <h1 className="display text-5xl sm:text-6xl md:text-7xl lg:text-8xl text-neutral-50 text-balance">
            <SplitText delay={0.25} stagger={0.04} y={32}>Strength is</SplitText>
            <span className="block italic text-gold-gradient mt-1">
              <SplitText delay={0.5} stagger={0.04} y={32}>a discipline.</SplitText>
            </span>
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.95, ease: [0.16, 1, 0.3, 1] }}
            className="mt-8 max-w-xl text-base md:text-lg text-neutral-300 leading-relaxed text-balance"
          >
            A private training club for those who demand more from themselves. World-class
            coaches, considered programming, and an environment engineered for excellence.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.15, ease: [0.16, 1, 0.3, 1] }}
            className="mt-12 flex flex-col sm:flex-row gap-4"
          >
            <a href="#contact" data-cursor="hover" className="btn-gold">Request Invitation</a>
            <a href="#about" data-cursor="hover" className="btn-ghost">Discover the Club</a>
          </motion.div>

          {/* Stats with gold dividers — count up on reveal */}
          <div className="mt-20 grid grid-cols-2 sm:grid-cols-4 gap-6 sm:gap-0 max-w-3xl">
            {stats.map((s, i) => (
              <motion.div
                key={s.l}
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 1.3 + i * 0.1, ease: [0.16, 1, 0.3, 1] }}
                className={`sm:px-8 relative group ${i > 0 ? 'sm:border-l sm:border-gold-400/15' : ''}`}
                data-cursor="hover"
              >
                <StatCounter
                  value={s.v}
                  suffix={s.suffix}
                  label={s.l}
                  start={visible || true}
                />
                {/* Sweep highlight on hover */}
                <span className="absolute inset-0 -z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-gradient-to-br from-gold-300/[0.04] to-transparent pointer-events-none" />
              </motion.div>
            ))}
          </div>
        </div>
      </motion.div>

      {/* Press / partner scroll marquee */}
      <div className="absolute bottom-0 left-0 right-0 border-t border-gold-400/10 bg-ink-950/40 backdrop-blur-sm z-10">
        <ScrollMarquee className="py-5" speed={0.8}>
          {logos.map((l, i) => (
            <span
              key={`${l}-${i}`}
              className="display text-sm tracking-[0.3em] text-neutral-500 hover:text-gold-300 transition px-4"
            >
              {l}
            </span>
          ))}
        </ScrollMarquee>
      </div>

      {/* Animated scroll cue */}
      <div className="absolute right-6 top-1/2 -translate-y-1/2 hidden md:flex flex-col items-center gap-3 z-10">
        <span className="text-[10px] uppercase tracking-[0.4em] text-gold-300 rotate-90 origin-center mb-8">
          Scroll
        </span>
        <span className="block w-px h-16 bg-gradient-to-b from-gold-300 to-transparent animate-chevron-pulse" />
        <svg className="w-3 h-3 text-gold-300 -mt-2" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.5">
          <path d="M2 4l4 4 4-4" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </div>
    </section>
  )
}
