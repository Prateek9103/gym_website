import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import SplitText from './fx/SplitText'
import TiltCard from './fx/TiltCard'

gsap.registerPlugin(ScrollTrigger)

const programs = [
  {
    no: '01',
    name: 'Powerlifting',
    level: 'Intermediate',
    duration: '60 min',
    desc: 'Squat, bench, deadlift — periodized with video review and meet prep.',
  },
  {
    no: '02',
    name: 'HIIT Burn',
    level: 'All Levels',
    duration: '45 min',
    desc: 'High-intensity intervals for metabolic capacity and lean tissue.',
  },
  {
    no: '03',
    name: 'Mobility & Flow',
    level: 'All Levels',
    duration: '30 min',
    desc: 'Active recovery, joint health, and breathwork for longevity.',
  },
  {
    no: '04',
    name: 'Combat Conditioning',
    level: 'Advanced',
    duration: '50 min',
    desc: 'Boxing footwork, pad work, and full-body power circuits.',
  },
  {
    no: '05',
    name: 'Olympic Lifting',
    level: 'Intermediate',
    duration: '75 min',
    desc: 'Snatch and clean & jerk progressions — USAW-level technical work.',
  },
  {
    no: '06',
    name: 'Hypertrophy 101',
    level: 'Beginner',
    duration: '50 min',
    desc: 'Bodybuilding fundamentals — learn to grow with smart volume.',
  },
]

export default function Programs() {
  const gridRef = useRef(null)

  // GSAP batch reveal — each card slides up + fades in as it scrolls into view
  useEffect(() => {
    const cards = gridRef.current?.querySelectorAll('.program-card')
    if (!cards?.length) return
    const ctx = gsap.context(() => {
      gsap.from(cards, {
        opacity: 0,
        y: 60,
        rotateX: 18,
        duration: 0.9,
        ease: 'power3.out',
        stagger: 0.08,
        scrollTrigger: {
          trigger: gridRef.current,
          start: 'top 78%',
          toggleActions: 'play none none none',
        },
      })
    }, gridRef)
    return () => ctx.revert()
  }, [])

  return (
    <section id="classes" className="section border-t border-gold-400/10">
      <div className="grid lg:grid-cols-12 gap-12 items-end mb-16">
        <div className="lg:col-span-7">
          <p className="eyebrow">— Programs</p>
          <h2 className="section-title mt-4">
            <SplitText>Disciplined training,</SplitText>
            <br />
            <span className="accent">
              <SplitText delay={0.15}>tailored to you.</SplitText>
            </span>
          </h2>
        </div>
        <div className="lg:col-span-5">
          <p className="text-neutral-400 leading-relaxed">
            From foundational strength to advanced sport-specific work, every program is
            written and coached by athletes who have competed at the highest level.
          </p>
          <a
            href="#contact"
            data-cursor="hover"
            className="mt-6 inline-flex link-gold text-xs uppercase tracking-[0.2em]"
          >
            View full schedule →
          </a>
        </div>
      </div>

      <div
        ref={gridRef}
        className="grid sm:grid-cols-2 lg:grid-cols-3 gap-px bg-gold-400/10 border border-gold-400/10"
        style={{ perspective: '1200px' }}
      >
        {programs.map((p) => (
          <TiltCard
            key={p.name}
            max={10}
            as="article"
            className="program-card group relative bg-ink-950 p-10 transition-all duration-500 hover:bg-ink-900 gold-edge"
          >
            <div className="tilt-specular" />

            {/* Giant outlined number in the background */}
            <span
              className="absolute -top-4 -right-2 display text-[7rem] leading-none text-stroke-gold pointer-events-none select-none"
              style={{ transform: 'translateZ(-20px)' }}
              aria-hidden
            >
              {p.no}
            </span>

            <div className="relative flex items-start justify-between">
              <span className="font-mono text-xs tracking-widest text-gold-400/60">
                — {p.no}
              </span>
              <span className="text-[10px] uppercase tracking-[0.3em] text-neutral-500">
                {p.level}
              </span>
            </div>

            <h3
              className="display text-3xl mt-8 text-neutral-50 group-hover:text-gold-200 transition"
              style={{ transform: 'translateZ(30px)' }}
            >
              {p.name}
            </h3>
            <p
              className="mt-4 text-sm text-neutral-400 leading-relaxed"
              style={{ transform: 'translateZ(20px)' }}
            >
              {p.desc}
            </p>

            <div
              className="mt-8 pt-6 border-t border-white/5 flex items-center justify-between"
              style={{ transform: 'translateZ(20px)' }}
            >
              <span className="text-[10px] uppercase tracking-[0.3em] text-neutral-500">
                {p.duration}
              </span>
              <span
                data-cursor="hover"
                className="text-xs uppercase tracking-[0.2em] text-gold-300 group-hover:text-gold-200 transition flex items-center gap-2"
              >
                Details
                <span className="block w-4 h-px bg-gold-400 group-hover:w-8 transition-all" />
              </span>
            </div>
          </TiltCard>
        ))}
      </div>
    </section>
  )
}
