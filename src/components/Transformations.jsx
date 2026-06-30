import { useState, useRef, useCallback, useMemo, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useReveal } from '../hooks/useReveal'
import SplitText from './fx/SplitText'

const stories = [
  {
    name: 'Eleanor V.',
    duration: '14 months',
    result: 'Strength +47%',
    before: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?auto=format&fit=crop&w=600&q=80',
    after:  'https://images.unsplash.com/photo-1518310383802-640c2de311b2?auto=format&fit=crop&w=600&q=80',
    quote: '“I came in unable to deadlift the bar. Fourteen months later, I pulled 1.5x my bodyweight — and I am not going back.”',
    metrics: [
      { l: 'Squat',  b: '40kg',  a: '92kg' },
      { l: 'Deadlift', b: '50kg',  a: '115kg' },
      { l: 'Body Fat', b: '32%', a: '21%' },
    ],
  },
  {
    name: 'James O.',
    duration: '9 months',
    result: 'Lost 18kg',
    before: 'https://images.unsplash.com/photo-1583500178690-f7fd39403bf0?auto=format&fit=crop&w=600&q=80',
    after:  'https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?auto=format&fit=crop&w=600&q=80',
    quote: '“The coaches built a plan around my schedule, not theirs. I lost 18kg and gained a routine I actually look forward to.”',
    metrics: [
      { l: 'Weight',  b: '98kg', a: '80kg' },
      { l: 'Bench',   b: '60kg', a: '95kg' },
      { l: 'Resting HR', b: '82bpm', a: '58bpm' },
    ],
  },
  {
    name: 'Mira K.',
    duration: '6 months',
    result: 'First Pull-Up',
    before: 'https://images.unsplash.com/photo-1518310383802-640c2de311b2?auto=format&fit=crop&w=600&q=80',
    after:  'https://images.unsplash.com/photo-1594381898411-846e7d193883?auto=format&fit=crop&w=600&q=80',
    quote: '“I trained at home for years and plateaued. AURUM’s programming broke me through walls I did not know I had.”',
    metrics: [
      { l: 'Pull-Ups',  b: '0',  a: '8 strict' },
      { l: 'Overhead',  b: '20kg', a: '45kg' },
      { l: 'Energy',    b: 'Low',  a: 'High' },
    ],
  },
]

/**
 * MorphingSilhouette
 * A stylized human outline that interpolates its path `d` between a
 * "before" (softer) and "after" (more athletic) silhouette as pos goes
 * 0..1. The path uses cubic bezier coords we can lerp numerically.
 */
const BEFORE_PATH = [
  [110, 30],   // head top
  [120, 70],   // shoulder
  [150, 95],   // chest
  [155, 130],  // waist
  [150, 170],  // hip
  [148, 220],  // thigh
  [152, 280],  // knee
  [150, 330],  // calf
  [148, 380],  // foot
  [142, 380],  // foot end
  [128, 330],  // back up calf
  [125, 280],
  [122, 220],
  [120, 170],
  [118, 130],
  [110, 95],
  [100, 70],
  [110, 30],
]
const AFTER_PATH = BEFORE_PATH.map(([x, y], i) => {
  // Taper the waist, broaden shoulders, narrow the waist, lengthen
  if (i === 1 || i === 15) return [i === 1 ? x - 18 : x + 18, y] // shoulders wider
  if (i === 3 || i === 13) return [i === 3 ? x + 6 : x - 6, y]   // waist
  if (i === 4 || i === 11) return [i === 4 ? x - 4 : x + 4, y]   // hip
  if (i >= 5 && i <= 9) return [x, y - 6]                        // legs longer
  return [x, y]
})

function lerpPath(a, b, t) {
  return a.map((pt, i) => [
    pt[0] + (b[i][0] - pt[0]) * t,
    pt[1] + (b[i][1] - pt[1]) * t,
  ])
}
function pathToD(points) {
  if (!points.length) return ''
  let d = `M ${points[0][0].toFixed(1)} ${points[0][1].toFixed(1)}`
  for (let i = 1; i < points.length; i++) {
    d += ` L ${points[i][0].toFixed(1)} ${points[i][1].toFixed(1)}`
  }
  return d + ' Z'
}

function MorphingSilhouette({ pos }) {
  const points = useMemo(() => lerpPath(BEFORE_PATH, AFTER_PATH, pos / 100), [pos])
  return (
    <svg
      viewBox="0 0 220 410"
      className="absolute inset-0 w-full h-full pointer-events-none"
      preserveAspectRatio="xMidYMid meet"
      aria-hidden
    >
      <defs>
        <linearGradient id="silhouette-grad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#ead78a" stopOpacity="0.55" />
          <stop offset="100%" stopColor="#94722d" stopOpacity="0.15" />
        </linearGradient>
      </defs>
      <motion.path
        d={pathToD(points)}
        fill="url(#silhouette-grad)"
        stroke="#dcc063"
        strokeWidth="0.5"
        strokeOpacity="0.4"
        initial={false}
        animate={{ d: pathToD(points) }}
        transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
      />
    </svg>
  )
}

function BeforeAfter({ story, index }) {
  const [pos, setPos] = useState(50)
  const [metricsRevealed, setMetricsRevealed] = useState(0)
  const containerRef = useRef(null)
  const dragging = useRef(false)
  const rafRef = useRef()

  // Reveal metrics progressively as the user drags right
  useEffect(() => {
    setMetricsRevealed(Math.floor((pos / 100) * story.metrics.length) + 1)
  }, [pos, story.metrics.length])

  const update = useCallback((clientX) => {
    cancelAnimationFrame(rafRef.current)
    rafRef.current = requestAnimationFrame(() => {
      const rect = containerRef.current.getBoundingClientRect()
      const x = Math.max(0, Math.min(rect.width, clientX - rect.left))
      setPos((x / rect.width) * 100)
    })
  }, [])

  const onPointerDown = (e) => {
    dragging.current = true
    e.currentTarget.setPointerCapture(e.pointerId)
    update(e.clientX)
  }
  const onPointerMove = (e) => {
    if (!dragging.current) return
    update(e.clientX)
  }
  const onPointerUp = (e) => {
    dragging.current = false
    e.currentTarget.releasePointerCapture(e.pointerId)
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      className="card p-6 md:p-8"
    >
      <div className="grid lg:grid-cols-5 gap-8 items-center">
        <div
          ref={containerRef}
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={onPointerUp}
          data-cursor="drag"
          className="lg:col-span-3 relative aspect-[4/5] rounded-sm overflow-hidden cursor-ew-resize select-none touch-none"
          style={{ background: '#0a0807' }}
        >
          {/* Morphing silhouette background */}
          <MorphingSilhouette pos={pos} />

          {/* After (full) */}
          <img
            src={story.after}
            alt="After"
            className="absolute inset-0 h-full w-full object-cover mix-blend-luminosity opacity-80"
            draggable="false"
          />
          {/* Before (clipped) */}
          <div className="absolute inset-0 overflow-hidden" style={{ width: `${pos}%` }}>
            <img
              src={story.before}
              alt="Before"
              className="h-full object-cover mix-blend-luminosity opacity-80"
              style={{ width: `${(100 / pos) * 100}%`, minWidth: '100%' }}
              draggable="false"
            />
          </div>

          {/* Subtle gold sheen that follows the divider */}
          <div
            className="absolute top-0 bottom-0 w-12 pointer-events-none"
            style={{
              left: `${pos}%`,
              transform: 'translateX(-50%)',
              background: 'linear-gradient(90deg, transparent, rgba(220,192,99,0.15), transparent)',
            }}
          />

          {/* Divider line */}
          <div
            className="absolute top-0 bottom-0 w-px bg-gold-300 pointer-events-none"
            style={{ left: `${pos}%` }}
          >
            <span className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 left-0 w-10 h-10 rounded-full bg-gold-300 border-4 border-ink-950 flex items-center justify-center text-ink-950 text-xs font-bold shadow-gold">
              ⇆
            </span>
          </div>

          {/* Labels */}
          <span className="absolute top-4 left-4 text-[10px] uppercase tracking-[0.3em] bg-ink-950/80 text-gold-200 px-3 py-1 rounded-sm">
            Before
          </span>
          <span className="absolute top-4 right-4 text-[10px] uppercase tracking-[0.3em] bg-ink-950/80 text-gold-200 px-3 py-1 rounded-sm">
            After
          </span>
        </div>

        <div className="lg:col-span-2">
          <p className="eyebrow">— {story.duration}</p>
          <h3 className="display text-3xl text-neutral-50 mt-3">{story.name}</h3>
          <p className="mt-2 text-gold-400 font-medium italic">{story.result}</p>
          <p className="mt-6 text-sm text-neutral-300 leading-relaxed italic">
            {story.quote}
          </p>

          <div className="mt-8 border-t border-gold-400/15">
            {story.metrics.map((m, i) => {
              const isRevealed = i < metricsRevealed
              return (
                <motion.div
                  key={m.l}
                  initial={{ opacity: 0.2, x: -10 }}
                  animate={{
                    opacity: isRevealed ? 1 : 0.25,
                    x: 0,
                  }}
                  transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                  className="flex items-center justify-between py-3 border-b border-white/5 last:border-0 text-sm"
                >
                  <span className="text-[10px] uppercase tracking-[0.3em] text-gold-400 w-24">
                    {m.l}
                  </span>
                  <span className={`${isRevealed ? 'text-neutral-500' : 'text-neutral-700'}`}>
                    {m.b}
                  </span>
                  <span className={`font-medium ${isRevealed ? 'text-gold-200' : 'text-neutral-700'}`}>
                    → {m.a}
                  </span>
                </motion.div>
              )
            })}
          </div>
        </div>
      </div>
    </motion.div>
  )
}

export default function Transformations() {
  const [ref, visible] = useReveal()
  const [active, setActive] = useState(0)

  return (
    <section id="transformations" className="section border-t border-gold-400/10">
      <div ref={ref} className={`reveal ${visible ? 'visible' : ''}`}>
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
          <div>
            <p className="eyebrow">— Member Stories</p>
            <h2 className="section-title mt-4">
              <SplitText>Real members.</SplitText>
              <br />
              <span className="accent">
                <SplitText delay={0.15}>Real results.</SplitText>
              </span>
            </h2>
          </div>
          <p className="max-w-md text-neutral-400 leading-relaxed">
            Every transformation represents years of patient work. Drag the divider to
            see the journey.
          </p>
        </div>

        {/* Tabs */}
        <div className="flex flex-wrap gap-2 mb-10 border-b border-gold-400/10">
          {stories.map((s, i) => (
            <button
              key={s.name}
              onClick={() => setActive(i)}
              data-cursor="hover"
              className={`relative px-5 py-3 text-xs uppercase tracking-[0.2em] -mb-px transition ${
                active === i ? 'text-gold-200' : 'text-neutral-500 hover:text-gold-200'
              }`}
            >
              {s.name}
              {active === i && (
                <motion.span
                  layoutId="transformations-underline"
                  className="absolute left-0 right-0 -bottom-px h-px bg-gold-300"
                  transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                />
              )}
            </button>
          ))}
        </div>

        <AnimatePresence mode="wait">
          <BeforeAfter key={active} story={stories[active]} index={active} />
        </AnimatePresence>
      </div>
    </section>
  )
}
