import { useState, useMemo, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useReveal } from '../hooks/useReveal'
import { useCountUp } from '../hooks/useCountUp'
import SplitText from './fx/SplitText'

const RANGES = [
  { min: 0,    max: 18.5, label: 'Underweight', color: '#60a5fa' },
  { min: 18.5, max: 25,   label: 'Optimal',     color: '#dcc063' },
  { min: 25,   max: 30,   label: 'Above Range', color: '#fbbf24' },
  { min: 30,   max: 60,   label: 'Out of Range',color: '#fb7185' },
]

function classify(bmi) {
  return RANGES.find((r) => bmi >= r.min && bmi < r.max) || RANGES[RANGES.length - 1]
}

/**
 * MorphingBody
 * Stylized human silhouette that morphs along a 0..1 progress:
 *  - 0   : very lean / very tall (lifted)
 *  - 1   : broader / shorter proportions
 * We map height to vertical stretch and weight to horizontal scale.
 */
function MorphingBody({ heightM, weightKg, bmi }) {
  // Build a "skinny" and "wide" silhouette, interpolate by weight/height ratio
  // Skinny (athletic)
  const SKINNY = [
    [110, 20],   // head
    [120, 60],   // shoulder
    [148, 80],   // chest
    [152, 120],  // waist
    [148, 165],  // hip
    [144, 220],  // thigh
    [146, 285],  // knee
    [142, 340],  // calf
    [140, 395],  // foot
    [135, 395],
    [120, 340],
    [116, 285],
    [114, 220],
    [110, 165],
    [106, 120],
    [100, 80],
    [98, 60],
    [110, 20],
  ]
  // Wider, softer — same shape, broader
  const WIDE = SKINNY.map(([x, y], i) => {
    if (i >= 1 && i <= 15) {
      // Push the outline outward; shoulders + waist more
      const dx = (i === 1 || i === 15) ? 22 : 12
      const cx = 110 // approximate center
      const dir = x > cx ? 1 : -1
      return [x + dir * dx, y + 4]
    }
    return [x, y]
  })

  // Map height 1.4m..2.1m → scaleY 0.85..1.15
  const scaleY = 0.85 + ((heightM - 1.4) / 0.7) * 0.30
  // Map weight 50..120 → horizontal push (broader)
  const t = Math.min(1, Math.max(0, (weightKg - 50) / 70))
  const points = SKINNY.map((pt, i) => {
    const w = WIDE[i]
    return [
      pt[0] + (w[0] - pt[0]) * t,
      pt[1] + (w[1] - pt[1]) * t,
    ]
  })

  // Color reflects current BMI range
  const range = classify(bmi)

  return (
    <svg
      viewBox="0 0 220 410"
      className="absolute inset-0 w-full h-full pointer-events-none"
      preserveAspectRatio="xMidYMid meet"
      aria-hidden
    >
      <defs>
        <linearGradient id="bmi-grad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={range.color} stopOpacity="0.4" />
          <stop offset="100%" stopColor={range.color} stopOpacity="0.05" />
        </linearGradient>
        <filter id="bmi-glow">
          <feGaussianBlur stdDeviation="2" />
        </filter>
      </defs>
      <g style={{ transform: `scaleY(${scaleY})`, transformOrigin: '110px 410px' }}>
        <motion.path
          d={pathToD(points)}
          fill="url(#bmi-grad)"
          stroke={range.color}
          strokeWidth="0.7"
          strokeOpacity="0.55"
          filter="url(#bmi-glow)"
          animate={{ d: pathToD(points) }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        />
      </g>
    </svg>
  )
}

function lerpPath(a, b, t) {
  return a.map((pt, i) => [pt[0] + (b[i][0] - pt[0]) * t, pt[1] + (b[i][1] - pt[1]) * t])
}
function pathToD(points) {
  if (!points.length) return ''
  let d = `M ${points[0][0].toFixed(1)} ${points[0][1].toFixed(1)}`
  for (let i = 1; i < points.length; i++) {
    d += ` L ${points[i][0].toFixed(1)} ${points[i][1].toFixed(1)}`
  }
  return d + ' Z'
}

function BMIDisplay({ bmi, range }) {
  // useCountUp animates between values without twitching — debounced via memo
  const stableBmi = useMemo(() => Number(bmi.toFixed(1)), [bmi])
  const n = useCountUp(stableBmi, { start: true, duration: 600, decimals: 1 })
  return (
    <div>
      <div className="display text-4xl text-gold-gradient">
        {bmi ? n.toFixed(1) : '—'}
      </div>
      <AnimatePresence mode="wait">
        <motion.div
          key={range.label}
          initial={{ opacity: 0, y: 4 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -4 }}
          transition={{ duration: 0.3 }}
        >
          <span
            className="inline-block mt-1 text-[10px] uppercase tracking-[0.3em]"
            style={{ color: range.color }}
          >
            {range.label}
          </span>
        </motion.div>
      </AnimatePresence>
    </div>
  )
}

function SliderInput({ label, unit, value, onChange, min, max, tiltX = 0, tiltY = 0 }) {
  const trackRef = useRef(null)
  const handleMove = (e) => {
    if (!trackRef.current) return
    const rect = trackRef.current.getBoundingClientRect()
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top
    const cx = rect.width / 2
    const cy = rect.height / 2
    const tX = ((y - cy) / cy) * 6
    const tY = ((x - cx) / cx) * 6
    tiltX = -tX
    tiltY = tY
  }
  return (
    <div
      onMouseMove={handleMove}
      onMouseLeave={() => { tiltX = 0; tiltY = 0 }}
      style={{ transform: `perspective(800px) rotateX(${tiltX}deg) rotateY(${tiltY}deg)`, transformStyle: 'preserve-3d' }}
    >
      <div className="flex items-baseline justify-between mb-3">
        <label className="text-[10px] uppercase tracking-[0.3em] text-gold-400">
          {label}
        </label>
        <span className="display text-3xl text-neutral-50 transition-all">
          {value}
          <span className="text-sm text-neutral-400 ml-1">{unit}</span>
        </span>
      </div>
      <div ref={trackRef}>
        <input
          type="range"
          min={min}
          max={max}
          value={value}
          onChange={(e) => onChange(Number(e.target.value))}
          data-cursor="hover"
          className="w-full"
          style={{
            background: `linear-gradient(to right, #dcc063 0%, #dcc063 ${
              ((value - min) / (max - min)) * 100
            }%, #1c1813 ${
              ((value - min) / (max - min)) * 100
            }%, #1c1813 100%)`,
          }}
        />
      </div>
    </div>
  )
}

export default function BMI() {
  const [ref, visible] = useReveal()
  const [unit, setUnit] = useState('metric')
  const [cm, setCm] = useState(178)
  const [kg, setKg] = useState(75)
  const [ft, setFt] = useState(5)
  const [inch, setInch] = useState(10)
  const [lb, setLb] = useState(165)

  const bmi = useMemo(() => {
    if (unit === 'metric') {
      const m = cm / 100
      return m > 0 ? kg / (m * m) : 0
    }
    const totalIn = ft * 12 + Number(inch)
    return totalIn > 0 ? (lb / (totalIn * totalIn)) * 703 : 0
  }, [unit, cm, kg, ft, inch, lb])

  const range = classify(bmi)
  const optimal = 22
  const minScale = 14
  const maxScale = 36
  const pct = Math.max(0, Math.min(100, ((bmi - minScale) / (maxScale - minScale)) * 100))
  const optimalPct = ((optimal - minScale) / (maxScale - minScale)) * 100

  const heightM = unit === 'metric' ? cm / 100 : (ft * 12 + Number(inch)) * 0.0254
  const weightKgCurrent = unit === 'metric' ? kg : lb * 0.4536

  const healthyRange = useMemo(() => {
    let m, totalIn
    if (unit === 'metric') {
      m = cm / 100
      return {
        min: (18.5 * m * m).toFixed(1),
        max: (24.9 * m * m).toFixed(1),
        unit: 'kg',
      }
    }
    totalIn = ft * 12 + Number(inch)
    return {
      min: ((18.5 * totalIn * totalIn) / 703).toFixed(1),
      max: ((24.9 * totalIn * totalIn) / 703).toFixed(1),
      unit: 'lb',
    }
  }, [unit, cm, ft, inch])

  return (
    <section className="section border-t border-gold-400/10">
      <div ref={ref} className={`reveal ${visible ? 'visible' : ''}`}>
        <div className="grid lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-5">
            <p className="eyebrow">— BMI Calculator</p>
            <h2 className="section-title mt-4">
              <SplitText>Where are</SplitText>
              <br />
              <span className="accent">
                <SplitText delay={0.15}>you starting?</SplitText>
              </span>
            </h2>
            <p className="mt-6 text-neutral-400 leading-relaxed">
              Body Mass Index is a useful baseline — not a verdict. Use it to understand
              your starting point and let your coach interpret the rest.
            </p>

            <div className="mt-10 space-y-4 text-sm">
              <div className="flex items-center justify-between border-b border-white/5 pb-3">
                <span className="text-[10px] uppercase tracking-[0.3em] text-gold-400">
                  Your BMI
                </span>
                <BMIDisplay bmi={bmi} range={range} />
              </div>
              <div className="flex items-center justify-between border-b border-white/5 pb-3">
                <span className="text-[10px] uppercase tracking-[0.3em] text-gold-400">
                  Category
                </span>
                <span className="display text-lg text-neutral-100">{range.label}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-[10px] uppercase tracking-[0.3em] text-gold-400">
                  Healthy Range
                </span>
                <span className="display text-lg text-neutral-100">
                  {healthyRange.min}–{healthyRange.max} {healthyRange.unit}
                </span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 glass p-10 rounded-sm space-y-8 relative overflow-hidden">
            {/* Morphing silhouette behind the panel */}
            <div className="absolute -right-12 -top-8 w-72 h-96 opacity-50 pointer-events-none">
              <MorphingBody heightM={heightM} weightKg={weightKgCurrent} bmi={bmi} />
            </div>

            <div className="relative">
              {/* Unit toggle */}
              <div className="flex border border-gold-400/20 rounded-sm overflow-hidden w-fit">
                {['metric', 'imperial'].map((u) => (
                  <button
                    key={u}
                    onClick={() => setUnit(u)}
                    data-cursor="hover"
                    className={`relative px-5 py-2 text-[10px] uppercase tracking-[0.3em] transition ${
                      unit === u ? 'text-ink-950 font-semibold' : 'text-neutral-400 hover:text-gold-200'
                    }`}
                  >
                    {unit === u && (
                      <motion.span
                        layoutId="bmi-unit-pill"
                        className="absolute inset-0 bg-gold-300"
                        transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                      />
                    )}
                    <span className="relative">{u}</span>
                  </button>
                ))}
              </div>

              {unit === 'metric' ? (
                <div className="grid sm:grid-cols-2 gap-8 mt-8 relative z-10">
                  <SliderInput
                    label="Height"
                    unit="cm"
                    value={cm}
                    onChange={setCm}
                    min={120}
                    max={220}
                  />
                  <SliderInput
                    label="Weight"
                    unit="kg"
                    value={kg}
                    onChange={setKg}
                    min={30}
                    max={200}
                  />
                </div>
              ) : (
                <div className="grid sm:grid-cols-2 gap-8 mt-8 relative z-10">
                  <div className="grid grid-cols-2 gap-3">
                    <SliderInput label="Feet"   unit="ft"  value={ft}   onChange={setFt}   min={3} max={7} />
                    <SliderInput label="Inches" unit="in"  value={inch} onChange={setInch} min={0} max={11} />
                  </div>
                  <SliderInput label="Weight" unit="lb"  value={lb}   onChange={setLb}   min={50} max={400} />
                </div>
              )}
            </div>

            {/* Visual scale */}
            <div>
              <div className="relative h-3 rounded-full overflow-hidden bg-ink-800">
                <div className="absolute inset-0 bg-gradient-to-r from-blue-500/40 via-gold-300/40 to-rose-500/40" />
                <motion.div
                  className="absolute top-1/2 -translate-y-1/2 w-1 h-5 rounded-full shadow-gold"
                  style={{ backgroundColor: range.color }}
                  animate={{ left: `${pct}%` }}
                  transition={{ type: 'spring', stiffness: 180, damping: 20 }}
                />
                <div
                  className="absolute top-0 bottom-0 w-px bg-gold-300/50"
                  style={{ left: `${optimalPct}%` }}
                  title="Optimal"
                />
              </div>
              <div className="flex justify-between text-[10px] uppercase tracking-[0.3em] text-neutral-500 mt-3">
                <span>14</span>
                <span>18.5</span>
                <span className="text-gold-300">22</span>
                <span>25</span>
                <span>30</span>
                <span>36</span>
              </div>
              <div className="mt-2 text-[10px] uppercase tracking-[0.3em] text-neutral-600 text-center">
                ↑ The marker indicates your position on the scale
              </div>
            </div>

            <p className="text-[10px] uppercase tracking-[0.3em] text-neutral-500 text-center">
              For personalized guidance, book a private consultation
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
