import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useReveal } from '../hooks/useReveal'

const testimonials = [
  {
    name: 'Adelaide Monroe',
    role: 'Member · 3 years',
    img: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=200&q=80',
    quote:
      'AURUM is the only gym that has ever held me to a standard. The coaches notice when you skip a session — and they care enough to call you out.',
    rating: 5,
  },
  {
    name: 'Theo Castellanos',
    role: 'Member · 18 months',
    img: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80',
    quote:
      'I have trained at Equinox, Lifetime, and a dozen others. Nothing compares to the intentionality here. It feels like a private studio.',
    rating: 5,
  },
  {
    name: 'Hana Lindqvist',
    role: 'Member · 2 years',
    img: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=200&q=80',
    quote:
      'The Olympic lifting coach rebuilt my snatch from the ground up. Patient, technical, and exacting. Worth every cent.',
    rating: 5,
  },
  {
    name: 'Rafael Dos Santos',
    role: 'Member · 4 years',
    img: 'https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?auto=format&fit=crop&w=200&q=80',
    quote:
      'I joined for the equipment. I stayed for the community. Some of my closest friends are people I met deadlifting at 6am.',
    rating: 5,
  },
]

function Star() {
  return (
    <svg className="h-4 w-4 text-gold-300" viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 2l2.5 6.5L21 9l-5 4.5L17.5 21 12 17.5 6.5 21 8 13.5 3 9l6.5-.5L12 2z" />
    </svg>
  )
}

function WordReveal({ text, keyId }) {
  const words = text.split(' ')
  return (
    <span aria-label={text} key={keyId}>
      {words.map((w, i) => (
        <motion.span
          key={`${keyId}-${i}`}
          initial={{ opacity: 0, y: 18, filter: 'blur(6px)' }}
          animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          transition={{ duration: 0.5, delay: i * 0.05, ease: [0.16, 1, 0.3, 1] }}
          className="inline-block mr-[0.3em]"
        >
          {w}
        </motion.span>
      ))}
    </span>
  )
}

export default function Testimonials() {
  const [ref, visible] = useReveal()
  const [active, setActive] = useState(0)
  const [paused, setPaused] = useState(false)

  useEffect(() => {
    if (paused) return
    const t = setInterval(() => {
      setActive((a) => (a + 1) % testimonials.length)
    }, 6000)
    return () => clearInterval(t)
  }, [paused])

  const t = testimonials[active]

  return (
    <section className="section border-t border-gold-400/10 bg-ink-900/30 relative overflow-hidden">
      {/* Slow drifting radial gradient backdrop */}
      <div
        aria-hidden
        className="pointer-events-none absolute -top-40 -left-40 w-[600px] h-[600px] rounded-full bg-gold-400/10 blur-3xl animate-drift"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -bottom-40 -right-40 w-[600px] h-[600px] rounded-full bg-gold-400/[0.06] blur-3xl animate-drift"
        style={{ animationDelay: '-8s' }}
      />

      <div
        ref={ref}
        className={`reveal ${visible ? 'visible' : ''} relative`}
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
      >
        <div className="grid lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-4">
            <p className="eyebrow">— Testimonials</p>
            <h2 className="section-title mt-4">
              What our
              <br />
              <span className="accent">members say.</span>
            </h2>
            <p className="mt-6 text-neutral-400 leading-relaxed">
              98% member retention. Here is why.
            </p>

            {/* Indicators + arrows */}
            <div className="mt-10 flex items-center gap-4">
              <button
                onClick={() => setActive((a) => (a - 1 + testimonials.length) % testimonials.length)}
                data-cursor="hover"
                className="h-10 w-10 rounded-full border border-gold-400/30 text-gold-300 hover:border-gold-300 hover:text-gold-200 hover:bg-gold-300/5 transition flex items-center justify-center"
                aria-label="Previous"
              >
                ←
              </button>
              <button
                onClick={() => setActive((a) => (a + 1) % testimonials.length)}
                data-cursor="hover"
                className="h-10 w-10 rounded-full border border-gold-400/30 text-gold-300 hover:border-gold-300 hover:text-gold-200 hover:bg-gold-300/5 transition flex items-center justify-center"
                aria-label="Next"
              >
                →
              </button>
              <div className="ml-2 text-xs text-neutral-500 font-mono">
                {String(active + 1).padStart(2, '0')} / {String(testimonials.length).padStart(2, '0')}
              </div>
            </div>
          </div>

          <div className="lg:col-span-8">
            <div className="relative glass p-10 md:p-14 rounded-sm min-h-[360px]">
              <span className="absolute -top-6 left-10 text-7xl display text-gold-gradient leading-none">"</span>
              <div className="flex gap-1 mb-6">
                {Array.from({ length: t.rating }).map((_, i) => <Star key={i} />)}
              </div>

              <AnimatePresence mode="wait">
                <motion.p
                  key={active}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0, transition: { duration: 0.2 } }}
                  className="display text-2xl md:text-3xl text-neutral-100 leading-relaxed italic min-h-[180px]"
                >
                  <WordReveal text={t.quote} keyId={active} />
                </motion.p>
              </AnimatePresence>

              <div className="mt-10 pt-8 border-t border-gold-400/15 flex items-center gap-4">
                <AnimatePresence mode="wait">
                  <motion.img
                    key={active}
                    initial={{ opacity: 0, scale: 0.9, x: -10 }}
                    animate={{ opacity: 1, scale: 1, x: 0 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                    src={t.img}
                    alt={t.name}
                    className="h-14 w-14 rounded-full object-cover border border-gold-400/40 grayscale"
                  />
                </AnimatePresence>
                <AnimatePresence mode="wait">
                  <motion.div
                    key={active}
                    initial={{ opacity: 0, x: 10 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -10 }}
                    transition={{ duration: 0.4, delay: 0.1 }}
                  >
                    <div className="display text-lg text-neutral-50">{t.name}</div>
                    <div className="text-[10px] uppercase tracking-[0.3em] text-gold-400 mt-1">
                      {t.role}
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* Progress dots with layoutId animation */}
              <div className="absolute bottom-6 right-10 flex gap-1.5">
                {testimonials.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setActive(i)}
                    data-cursor="hover"
                    aria-label={`Go to testimonial ${i + 1}`}
                    className="relative h-px w-6"
                  >
                    <span
                      className={`absolute inset-0 ${
                        active === i ? 'bg-gold-300' : 'bg-gold-400/30'
                      }`}
                    />
                    {active === i && (
                      <motion.span
                        layoutId="testimonial-indicator"
                        className="absolute inset-0 bg-gold-300 shadow-gold-sm"
                        transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                      />
                    )}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
