import { useState, useEffect } from 'react'
import { motion, AnimatePresence, useMotionValue, useSpring, useTransform } from 'framer-motion'
import { useMagnetic } from '../hooks/useMagnetic'

const links = [
  { href: '#about',           label: 'The Club' },
  { href: '#classes',         label: 'Programs' },
  { href: '#transformations', label: 'Results' },
  { href: '#trainers',        label: 'Coaches' },
  { href: '#membership',      label: 'Membership' },
  { href: '#faq',             label: 'FAQ' },
  { href: '#contact',         label: 'Contact' },
]

/**
 * MagneticLink
 * A nav link that subtly follows the cursor on hover, with a sliding
 * gold underline that animates in.
 */
function MagneticLink({ href, label }) {
  const ref = useMagnetic({ strength: 0.25 })
  return (
    <a ref={ref} href={href} data-cursor="hover" className="link-gold">
      {label}
    </a>
  )
}

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const [progress, setProgress] = useState(0)

  // Spring-animated progress bar so the gold trail glides instead of jumps
  const progressMV = useMotionValue(0)
  const progressSpring = useSpring(progressMV, { stiffness: 120, damping: 25 })

  useEffect(() => {
    progressSpring.set(progress)
  }, [progress, progressSpring])

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY
      setScrolled(y > 30)
      const h = document.documentElement
      const p = h.scrollHeight > h.clientHeight
        ? (y / (h.scrollHeight - h.clientHeight)) * 100
        : 0
      setProgress(p)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [open])

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? 'bg-ink-950/85 backdrop-blur-xl border-b border-gold-400/10'
            : 'bg-transparent'
        }`}
      >
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 lg:px-10 py-4">
          <a href="#top" data-cursor="hover" className="flex items-center gap-3 group">
            <span className="inline-block h-8 w-8 rounded-sm border border-gold-400/40 group-hover:border-gold-300 transition flex items-center justify-center">
              <span className="text-gold-gradient font-display text-base font-bold">A</span>
            </span>
            <div className="flex flex-col leading-none">
              <span className="display text-xl tracking-[0.25em] text-neutral-50">AURUM</span>
              <span className="text-[9px] uppercase tracking-[0.4em] text-gold-400 mt-0.5">
                Training Club
              </span>
            </div>
          </a>

          <ul className="hidden lg:flex items-center gap-9 text-[11px] font-medium uppercase tracking-[0.2em]">
            {links.map((l) => (
              <li key={l.href}>
                <MagneticLink {...l} />
              </li>
            ))}
          </ul>

          <div className="hidden lg:flex items-center gap-4">
            <a
              href="#membership"
              data-cursor="hover"
              className="link-gold text-[11px] uppercase tracking-[0.2em]"
            >
              Sign In
            </a>
            <a href="#contact" data-cursor="hover" className="btn-gold">Apply</a>
          </div>

          <button
            aria-label="Toggle menu"
            onClick={() => setOpen((o) => !o)}
            className="lg:hidden inline-flex flex-col gap-1.5 p-2 group"
            data-cursor="hover"
          >
            <span className={`block h-px w-7 bg-gold-300 transition-all ${open ? 'rotate-45 translate-y-[3px]' : ''}`} />
            <span className={`block h-px w-7 bg-gold-300 transition-all ${open ? 'opacity-0' : ''}`} />
            <span className={`block h-px w-7 bg-gold-300 transition-all ${open ? '-rotate-45 -translate-y-[3px]' : ''}`} />
          </button>
        </nav>

        {/* Gold scroll progress bar with glow trail */}
        <div className="absolute bottom-0 left-0 h-px bg-gold-400/15 w-full pointer-events-none" />
        <motion.div
          className="absolute bottom-0 left-0 h-px bg-gold-gradient shadow-gold-sm pointer-events-none"
          style={{ width: useTransform(progressSpring, (v) => `${v}%`) }}
        />
        <motion.div
          className="absolute bottom-0 left-0 h-px w-1/4 bg-gradient-to-r from-transparent via-gold-300/60 to-transparent pointer-events-none"
          style={{ x: useTransform(progressSpring, (v) => `${v - 12.5}%`) }}
        />
      </header>

      {/* Mobile menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            key="mobile-menu"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="lg:hidden fixed inset-0 top-[72px] z-40 bg-ink-950/98 backdrop-blur-xl"
          >
            <ul className="flex flex-col px-8 py-10 gap-6 text-xs font-medium uppercase tracking-[0.2em]">
              {links.map((l, i) => (
                <motion.li
                  key={l.href}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.1 + i * 0.06, duration: 0.4 }}
                >
                  <a
                    href={l.href}
                    onClick={() => setOpen(false)}
                    data-cursor="hover"
                    className="block text-neutral-200 hover:text-gold-200 transition"
                  >
                    <span className="text-gold-400/60 font-mono text-[10px] mr-3">
                      0{i + 1}
                    </span>
                    {l.label}
                  </a>
                </motion.li>
              ))}
              <motion.li
                className="pt-4"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.1 + links.length * 0.06, duration: 0.4 }}
              >
                <a
                  href="#contact"
                  onClick={() => setOpen(false)}
                  data-cursor="hover"
                  className="btn-gold w-full"
                >
                  Apply
                </a>
              </motion.li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
