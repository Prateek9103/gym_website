import { useRef, useState } from 'react'
import { motion, useInView } from 'framer-motion'
import { useMagnetic } from '../hooks/useMagnetic'
import SplitText from './fx/SplitText'
import TiltCard from './fx/TiltCard'

const cols = [
  {
    title: 'The Club',
    items: [
      { label: 'About AURUM', href: '#about' },
      { label: 'Coaches', href: '#trainers' },
      { label: 'Facility Tour', href: '#about' },
      { label: 'Press', href: '#' },
    ],
  },
  {
    title: 'Programs',
    items: [
      { label: 'Strength', href: '#classes' },
      { label: 'Conditioning', href: '#classes' },
      { label: 'Olympic Lifting', href: '#classes' },
      { label: 'Recovery', href: '#classes' },
    ],
  },
  {
    title: 'Members',
    items: [
      { label: 'Sign In', href: '#' },
      { label: 'Schedule', href: '#' },
      { label: 'Concierge', href: '#contact' },
      { label: 'Member Events', href: '#' },
    ],
  },
]

const socials = [
  { label: 'IG', full: 'Instagram', href: '#' },
  { label: 'YT', full: 'YouTube', href: '#' },
  { label: 'TT', full: 'TikTok', href: '#' },
  { label: 'X',  full: 'X', href: '#' },
]

/**
 * MagneticSocial — social tile that subtly follows the cursor.
 * Reveals the platform's full name on hover for context.
 */
function MagneticSocial({ label, full, href }) {
  const ref = useMagnetic({ strength: 0.3 })
  const [hovered, setHovered] = useState(false)
  return (
    <a
      ref={ref}
      href={href}
      data-cursor="hover"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="group relative h-11 w-11 rounded-sm border border-gold-400/15 flex items-center justify-center overflow-hidden transition-all duration-500 hover:border-gold-300/60 hover:shadow-gold-sm"
    >
      {/* Gold sweep on hover */}
      <span className="absolute inset-0 bg-gradient-to-br from-gold-300/0 via-gold-300/0 to-gold-300/0 group-hover:from-gold-300/10 group-hover:via-gold-300/5 group-hover:to-transparent transition-all duration-700" />
      <span className="font-display text-xs tracking-widest text-neutral-300 group-hover:text-gold-200 transition relative z-10">
        {label}
      </span>
      {/* Floating full label that slides up on hover */}
      <motion.span
        initial={false}
        animate={{ y: hovered ? 0 : 8, opacity: hovered ? 1 : 0 }}
        transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
        className="absolute -bottom-5 left-1/2 -translate-x-1/2 text-[9px] uppercase tracking-[0.3em] text-gold-400 whitespace-nowrap pointer-events-none"
      >
        {full}
      </motion.span>
    </a>
  )
}

/**
 * MagneticArrowLink — a list item with a magnetic arrow that slides in on hover.
 */
function MagneticArrowLink({ href, label, delay = 0 }) {
  const ref = useMagnetic({ strength: 0.2 })
  return (
    <motion.li
      initial={{ opacity: 0, x: -8 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, margin: '-30px' }}
      transition={{ duration: 0.4, delay }}
    >
      <a
        ref={ref}
        href={href}
        data-cursor="hover"
        className="group inline-flex items-center gap-2 text-neutral-400 hover:text-gold-200 transition"
      >
        <span className="text-[10px] font-mono text-gold-400/40 group-hover:text-gold-400 transition">
          —
        </span>
        <span>{label}</span>
        <svg
          className="w-3 h-3 -translate-x-1 opacity-0 group-hover:translate-x-0 group-hover:opacity-100 transition-all duration-300 text-gold-300"
          viewBox="0 0 12 12"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
        >
          <path d="M2 6h8M7 3l3 3-3 3" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </a>
    </motion.li>
  )
}

/**
 * StaggerColumn — wraps a child in a viewport-aware fade-up.
 */
function StaggerColumn({ children, delay = 0 }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-50px' })
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, delay, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </motion.div>
  )
}

export default function Footer() {
  const watermarkRef = useRef(null)
  const watermarkInView = useInView(watermarkRef, { once: true, margin: '-100px' })
  const [email, setEmail] = useState('')
  const [subscribed, setSubscribed] = useState(false)

  function handleSubscribe(e) {
    e.preventDefault()
    if (!email) return
    setSubscribed(true)
    setEmail('')
    setTimeout(() => setSubscribed(false), 4000)
  }

  return (
    <footer id="footer" className="relative overflow-hidden border-t border-gold-400/15">
      {/* Top hairline with subtle gold gradient */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold-400/40 to-transparent" />

      {/* Cinematic radial glow from top */}
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_60%_40%_at_50%_0%,rgba(220,192,99,0.08),transparent_60%)] pointer-events-none" />
      <div className="absolute inset-0 bg-ink-950 -z-20" />

      {/* Giant outlined AURUM watermark */}
      <div
        ref={watermarkRef}
        className="absolute inset-x-0 -bottom-16 flex justify-center pointer-events-none select-none overflow-hidden"
        aria-hidden
      >
        <motion.span
          initial={{ opacity: 0, y: 80, letterSpacing: '0em' }}
          animate={
            watermarkInView
              ? { opacity: 1, y: 0, letterSpacing: '0.02em' }
              : {}
          }
          transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1] }}
          className="display font-bold tracking-tighter leading-none text-stroke-gold-strong"
          style={{ fontSize: 'clamp(8rem, 26vw, 24rem)' }}
        >
          AURUM
        </motion.span>
      </div>

      <div className="mx-auto max-w-7xl px-6 lg:px-10 py-24 md:py-32 relative z-10">
        {/* Editorial preamble */}
        <div className="grid lg:grid-cols-12 gap-12 mb-20">
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
              className="flex items-center gap-4 mb-8"
            >
              <span className="h-px w-12 bg-gold-400" />
              <span className="eyebrow">— The Concierge</span>
            </motion.div>

            <h2 className="display text-4xl md:text-5xl lg:text-6xl text-neutral-50 text-balance">
              <SplitText>Begin the</SplitText>
              <br />
              <span className="italic text-transparent bg-clip-text bg-gold-gradient">
                <SplitText delay={0.15}>conversation.</SplitText>
              </span>
            </h2>
          </div>

          <div className="lg:col-span-5 flex flex-col justify-end">
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.7, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="text-neutral-400 leading-relaxed max-w-md"
            >
              Whether you have a question about programming, want to arrange a private
              tour, or are ready to apply — the concierge replies within the day.
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.7, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
              className="mt-8 flex flex-col sm:flex-row gap-3"
            >
              <a href="#contact" data-cursor="hover" className="btn-gold">
                Apply for Membership
              </a>
              <a href="#contact" data-cursor="hover" className="btn-ghost">
                Arrange a Tour
              </a>
            </motion.div>
          </div>
        </div>

        {/* Main grid */}
        <div className="grid md:grid-cols-12 gap-12">
          {/* Brand block */}
          <StaggerColumn delay={0}>
            <div className="md:col-span-4">
              <div className="flex items-center gap-3">
                <span className="inline-block h-10 w-10 rounded-sm border border-gold-400/40 flex items-center justify-center">
                  <span className="text-gold-gradient font-display text-lg font-bold">A</span>
                </span>
                <div className="flex flex-col leading-none">
                  <span className="display text-2xl tracking-[0.25em] text-neutral-50">AURUM</span>
                  <span className="text-[10px] uppercase tracking-[0.4em] text-gold-400 mt-1">
                    Training Club
                  </span>
                </div>
              </div>
              <p className="mt-6 text-sm text-neutral-400 leading-relaxed max-w-sm">
                A private training club for those who demand more from themselves.
                Membership by application.
              </p>

              {/* Address card with tilt */}
              <div className="mt-8">
                <TiltCard max={4} className="card p-5 gold-edge inline-block">
                  <div className="tilt-specular" />
                  <p className="text-[10px] uppercase tracking-[0.3em] text-gold-400 mb-2">
                    The Clubhouse
                  </p>
                  <p className="text-sm text-neutral-200 leading-relaxed">
                    247 Iron Street<br />
                    Downtown District
                  </p>
                  <div className="mt-4 pt-4 border-t border-white/5 flex items-center gap-2 text-[10px] uppercase tracking-[0.3em] text-neutral-500">
                    <span className="h-1.5 w-1.5 rounded-full bg-gold-300 animate-pulse-gold" />
                    Open · 24/7 Members
                  </div>
                </TiltCard>
              </div>

              <div className="mt-10">
                <p className="text-[10px] uppercase tracking-[0.3em] text-gold-400 mb-4">
                  Follow
                </p>
                <div className="flex gap-3">
                  {socials.map((s) => (
                    <MagneticSocial key={s.label} {...s} />
                  ))}
                </div>
              </div>
            </div>
          </StaggerColumn>

          {/* Link columns */}
          {cols.map((c, i) => (
            <StaggerColumn key={c.title} delay={0.1 + i * 0.1}>
              <div className="md:col-span-2">
                <h4 className="text-[10px] uppercase tracking-[0.3em] text-gold-400 mb-5 flex items-center gap-2">
                  <motion.span
                    className="block h-px bg-gold-400"
                    initial={{ width: 0 }}
                    whileInView={{ width: 16 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: 0.2 + i * 0.1, ease: [0.16, 1, 0.3, 1] }}
                  />
                  {c.title}
                </h4>
                <ul className="space-y-3 text-sm">
                  {c.items.map((item, j) => (
                    <MagneticArrowLink
                      key={item.label}
                      href={item.href}
                      label={item.label}
                      delay={0.25 + i * 0.08 + j * 0.04}
                    />
                  ))}
                </ul>
              </div>
            </StaggerColumn>
          ))}

          {/* Newsletter */}
          <StaggerColumn delay={0.4}>
            <div className="md:col-span-2">
              <h4 className="text-[10px] uppercase tracking-[0.3em] text-gold-400 mb-5 flex items-center gap-2">
                <motion.span
                  className="block h-px bg-gold-400"
                  initial={{ width: 0 }}
                  whileInView={{ width: 16 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
                />
                Newsletter
              </h4>
              <p className="text-sm text-neutral-400 mb-5 leading-relaxed">
                Quarterly notes on training, recovery, and craft. No marketing.
              </p>
              <form
                onSubmit={handleSubscribe}
                className="focus-underline group"
              >
                <div className="flex items-center border-b border-gold-400/25 group-focus-within:border-gold-300 transition pb-2">
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="your@email.com"
                    data-cursor="text"
                    disabled={subscribed}
                    className="flex-1 bg-transparent text-sm py-2 text-neutral-100 placeholder:text-neutral-600 focus:outline-none disabled:opacity-50"
                  />
                  <button
                    type="submit"
                    data-cursor="hover"
                    disabled={subscribed}
                    className="ml-2 text-[10px] uppercase tracking-[0.3em] text-gold-300 hover:text-gold-200 transition disabled:opacity-50 inline-flex items-center gap-1"
                  >
                    {subscribed ? (
                      <>
                        <svg className="w-3 h-3" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M5 13l4 4L19 7" />
                        </svg>
                        Sent
                      </>
                    ) : (
                      <>
                        Subscribe
                        <svg className="w-3 h-3" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.5">
                          <path d="M2 6h8M7 3l3 3-3 3" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                      </>
                    )}
                  </button>
                </div>
              </form>

              <div className="mt-8 space-y-3 text-xs text-neutral-500">
                <a
                  href="mailto:concierge@aurum.club"
                  data-cursor="hover"
                  className="block link-gold"
                >
                  concierge@aurum.club
                </a>
                <a
                  href="tel:+15550107246"
                  data-cursor="hover"
                  className="block link-gold"
                >
                  +1 (555) 010-7246
                </a>
              </div>
            </div>
          </StaggerColumn>
        </div>

        {/* Decorative divider before base */}
        <motion.div
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
          style={{ transformOrigin: 'left' }}
          className="mt-20 h-px bg-gradient-to-r from-gold-400/40 via-gold-400/10 to-transparent"
        />

        {/* Base bar */}
        <StaggerColumn delay={0.6}>
          <div className="mt-8 flex flex-col md:flex-row items-center justify-between gap-6">
            <p className="text-[10px] uppercase tracking-[0.3em] text-neutral-500">
              © {new Date().getFullYear()} AURUM Training Club · Crafted with intent
            </p>
            <div className="flex flex-wrap justify-center gap-x-8 gap-y-3 text-[10px] uppercase tracking-[0.3em] text-neutral-500">
              <a href="#" data-cursor="hover" className="hover:text-gold-300 transition">Privacy</a>
              <a href="#" data-cursor="hover" className="hover:text-gold-300 transition">Terms</a>
              <a href="#" data-cursor="hover" className="hover:text-gold-300 transition">Code of Conduct</a>
              <a href="#top" data-cursor="hover" className="hover:text-gold-300 transition inline-flex items-center gap-2">
                Back to top
                <span className="inline-block">↑</span>
              </a>
            </div>
          </div>
        </StaggerColumn>
      </div>
    </footer>
  )
}