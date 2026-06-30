import { useState, useRef, useEffect, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import SplitText from './fx/SplitText'

const details = [
  { label: 'Location',  value: '247 Iron Street, Downtown District' },
  { label: 'Telephone', value: '+1 (555) 010-7246' },
  { label: 'Email',     value: 'concierge@aurum.club' },
  { label: 'Hours',     value: 'Members 24/7 · Office 09:00 – 19:00' },
];

/**
 * ConfettiBurst
 * Lightweight canvas confetti: ~80 gold/champagne particles with gravity
 * and rotation. Mounted in a portal-like fixed canvas while active.
 */
function ConfettiBurst({ active, onDone }) {
  const canvasRef = useRef(null)
  const rafRef = useRef()
  const particles = useRef([])

  useEffect(() => {
    if (!active) return
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const dpr = Math.min(window.devicePixelRatio || 1, 2)
    const w = window.innerWidth
    const h = window.innerHeight
    canvas.width = w * dpr
    canvas.height = h * dpr
    canvas.style.width = w + 'px'
    canvas.style.height = h + 'px'
    ctx.scale(dpr, dpr)

    // Origin near the submit button (bottom-center of viewport)
    const ox = w / 2
    const oy = h - 100

    // Build particles
    const colors = ['#ead78a', '#dcc063', '#f4e8b8', '#94722d', '#cda945']
    particles.current = Array.from({ length: 90 }, () => {
      const angle = (Math.random() * Math.PI) - Math.PI / 2
      const speed = 6 + Math.random() * 9
      return {
        x: ox + (Math.random() - 0.5) * 60,
        y: oy,
        vx: Math.cos(angle) * speed * (0.6 + Math.random() * 0.8),
        vy: Math.sin(angle) * speed - 2,
        g: 0.32 + Math.random() * 0.12,
        size: 4 + Math.random() * 6,
        rot: Math.random() * Math.PI,
        vr: (Math.random() - 0.5) * 0.3,
        color: colors[Math.floor(Math.random() * colors.length)],
        shape: Math.random() > 0.5 ? 'rect' : 'circle',
        life: 0,
        maxLife: 100 + Math.random() * 60,
      }
    })

    const start = performance.now()
    const draw = (now) => {
      const elapsed = now - start
      ctx.clearRect(0, 0, w, h)
      let alive = 0
      for (const p of particles.current) {
        p.life++
        p.vy += p.g
        p.x += p.vx
        p.y += p.vy
        p.rot += p.vr
        if (p.life > p.maxLife || p.y > h + 40) continue
        alive++
        ctx.save()
        ctx.translate(p.x, p.y)
        ctx.rotate(p.rot)
        ctx.fillStyle = p.color
        ctx.globalAlpha = Math.max(0, 1 - p.life / p.maxLife)
        if (p.shape === 'rect') {
          ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 0.4)
        } else {
          ctx.beginPath()
          ctx.arc(0, 0, p.size / 2, 0, Math.PI * 2)
          ctx.fill()
        }
        ctx.restore()
      }
      if (alive > 0 && elapsed < 2400) {
        rafRef.current = requestAnimationFrame(draw)
      } else {
        ctx.clearRect(0, 0, w, h)
        onDone?.()
      }
    }
    rafRef.current = requestAnimationFrame(draw)
    return () => {
      cancelAnimationFrame(rafRef.current)
      ctx.clearRect(0, 0, w, h)
    }
  }, [active, onDone])

  if (!active) return null
  return (
    <canvas
      ref={canvasRef}
      aria-hidden
      className="pointer-events-none fixed inset-0 z-[80]"
    />
  )
}

function Field({ label, type = 'text', required, placeholder, value, onChange }) {
  return (
    <div className="focus-underline">
      <label className="block text-[10px] font-medium uppercase tracking-[0.3em] text-gold-400 mb-2">
        {label}{required && ' *'}
      </label>
      <input
        type={type}
        required={required}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        data-cursor={type === 'email' || type === 'tel' || type === 'text' ? 'text' : undefined}
        className="w-full rounded-sm bg-transparent border-b border-white/10 px-1 py-3 text-sm text-neutral-100 placeholder:text-neutral-600 focus:outline-none focus:border-transparent transition"
      />
    </div>
  )
}

function TextArea({ label, required, placeholder, value, onChange }) {
  return (
    <div className="focus-underline">
      <label className="block text-[10px] font-medium uppercase tracking-[0.3em] text-gold-400 mb-2">
        {label}
      </label>
      <textarea
        required={required}
        rows="5"
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        data-cursor="text"
        className="w-full rounded-sm bg-transparent border-b border-white/10 px-1 py-3 text-sm text-neutral-100 placeholder:text-neutral-600 focus:outline-none focus:border-transparent transition resize-none"
      />
    </div>
  )
}

export default function Contact() {
  const [submitted, setSubmitted] = useState(false)
  const [confetti, setConfetti] = useState(false)
  const [first, setFirst] = useState('')
  const [last, setLast] = useState('')
  const [email, setEmail] = useState('')
  const [phone, setPhone] = useState('')
  const [goals, setGoals] = useState('')
  const formRef = useRef(null)

  function handleSubmit(e) {
    e.preventDefault()
    setConfetti(true)
    setSubmitted(true)
    setTimeout(() => {
      setFirst(''); setLast(''); setEmail(''); setPhone(''); setGoals('')
    }, 200)
    setTimeout(() => setSubmitted(false), 5000)
  }

  return (
    <section id="contact" className="section border-t border-gold-400/10 relative">
      <div className="grid lg:grid-cols-12 gap-12 lg:gap-20">
        <div className="lg:col-span-5">
          <p className="eyebrow">— Get in touch</p>
          <h2 className="section-title mt-4">
            <SplitText>Membership is</SplitText>
            <br />
            <span className="accent">
              <SplitText delay={0.15}>by application.</SplitText>
            </span>
          </h2>
          <p className="mt-6 text-neutral-400 leading-relaxed">
            We accept a limited number of new members each month to preserve the standard
            of experience. Tell us a little about your goals.
          </p>

          <div className="mt-12 space-y-6">
            {details.map((d) => (
              <div key={d.label} className="flex items-start gap-6 border-b border-white/5 pb-5">
                <span className="text-[10px] uppercase tracking-[0.3em] text-gold-400 w-24 pt-1">
                  {d.label}
                </span>
                <span className="text-sm text-neutral-200">{d.value}</span>
              </div>
            ))}
          </div>
        </div>

        <form
          ref={formRef}
          onSubmit={handleSubmit}
          className="lg:col-span-7 glass p-10 rounded-sm space-y-6 relative overflow-hidden"
        >
          <div className="grid sm:grid-cols-2 gap-5">
            <Field label="First Name" type="text" required placeholder="Jane" value={first} onChange={(e) => setFirst(e.target.value)} />
            <Field label="Last Name"  type="text" required placeholder="Doe"  value={last}  onChange={(e) => setLast(e.target.value)} />
          </div>
          <Field label="Email" type="email" required placeholder="jane@example.com" value={email} onChange={(e) => setEmail(e.target.value)} />
          <Field label="Phone" type="tel" placeholder="+1 (555) 000-0000" value={phone} onChange={(e) => setPhone(e.target.value)} />
          <TextArea
            label="Tell us about your goals"
            required
            placeholder="What are you training for?"
            value={goals}
            onChange={(e) => setGoals(e.target.value)}
          />

          <div className="relative">
            <button
              type="submit"
              data-cursor="hover"
              className="btn-gold w-full relative overflow-hidden"
              disabled={submitted}
            >
              <AnimatePresence mode="wait" initial={false}>
                {submitted ? (
                  <motion.span
                    key="done"
                    initial={{ opacity: 0, scale: 0.6, rotate: -10 }}
                    animate={{ opacity: 1, scale: 1, rotate: 0 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.5, ease: [0.34, 1.56, 0.64, 1] }}
                    className="inline-flex items-center justify-center gap-2"
                  >
                    <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M5 13l4 4L19 7" />
                    </svg>
                    Application Received
                  </motion.span>
                ) : (
                  <motion.span
                    key="submit"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="inline-block"
                  >
                    Submit Application
                  </motion.span>
                )}
              </AnimatePresence>
            </button>
            {/* Gold sweep on click */}
            <AnimatePresence>
              {confetti && (
                <motion.span
                  key="sweep"
                  initial={{ x: '-100%' }}
                  animate={{ x: '200%' }}
                  transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
                  className="pointer-events-none absolute inset-0 bg-gradient-to-r from-transparent via-white/40 to-transparent skew-x-12"
                />
              )}
            </AnimatePresence>
          </div>

          <p className="text-[10px] uppercase tracking-[0.3em] text-neutral-500 text-center">
            We respond within 24 hours
          </p>
        </form>
      </div>

      <ConfettiBurst active={confetti} onDone={() => setConfetti(false)} />
    </section>
  )
}
