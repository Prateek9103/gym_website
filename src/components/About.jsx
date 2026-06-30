import { motion } from 'framer-motion'
import { useReveal } from '../hooks/useReveal'
import { useCountUp } from '../hooks/useCountUp'
import SplitText from './fx/SplitText'
import TiltCard from './fx/TiltCard'

const features = [
  {
    title: 'Always Open',
    desc: '24/7 access for members. No queues, no crowds — just the floor, your time.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2">
        <circle cx="12" cy="12" r="9" />
        <path d="M12 7v5l3 2" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    title: 'Curated Equipment',
    desc: 'Hammer Strength, Eleiko, Rogue — selected by coaches, not marketing.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2">
        <path d="M3 9h18M3 15h18M7 9v6M17 9v6" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    title: 'Coached Programming',
    desc: 'Periodized plans, video review, and 1:1 accountability with senior coaches.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2">
        <path d="M12 2l2.5 6.5L21 9l-5 4.5L17.5 21 12 17.5 6.5 21 8 13.5 3 9l6.5-.5L12 2z" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    title: 'Recovery Suite',
    desc: 'Sauna, cold plunge, infrared, and mobility studios — built into the floor.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2">
        <path d="M12 2v20M5 5l14 14M19 5L5 19" strokeLinecap="round" />
      </svg>
    ),
  },
]

function Stat({ value, suffix, label, start }) {
  const n = useCountUp(value, { start, duration: 2000 })
  return (
    <div>
      <div className="display text-5xl md:text-6xl text-gold-gradient">
        {n}{suffix}
      </div>
      <div className="mt-2 text-[10px] uppercase tracking-[0.3em] text-neutral-400">
        {label}
      </div>
    </div>
  )
}

export default function About() {
  const [ref, visible] = useReveal()

  return (
    <section id="about" className="section">
      <div ref={ref} className={`reveal ${visible ? 'visible' : ''}`}>
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-20 items-start">
          <div className="lg:col-span-5">
            <p className="eyebrow">— The Club</p>
            <h2 className="section-title mt-4">
              <SplitText>A space for those</SplitText>
              <br />
              <span className="accent">
                <SplitText delay={0.15}>who refuse average.</SplitText>
              </span>
            </h2>
            <motion.div
              className="gold-divider mt-8"
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
              style={{ transformOrigin: 'left' }}
            />
            <p className="mt-8 text-neutral-300 leading-relaxed">
              AURUM is not a gym. It is a private training club built around the people
              who use it. Considered design. Uncompromising equipment. Programming written
              by coaches who have stood on the platform themselves.
            </p>
            <p className="mt-4 text-neutral-400 leading-relaxed">
              Every detail — from the lighting temperature to the chalk you use — has been
              chosen with intent. We don't do fads. We do work.
            </p>
            <a
              href="#about"
              data-cursor="hover"
              className="mt-10 inline-flex link-gold text-xs uppercase tracking-[0.2em]"
            >
              Our philosophy →
            </a>
          </div>

          <div className="lg:col-span-7">
            <div className="grid sm:grid-cols-2 gap-5">
              {features.map((f, i) => (
                <motion.div
                  key={f.title}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-50px' }}
                  transition={{ duration: 0.7, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] }}
                >
                  <TiltCard
                    max={8}
                    className="card p-8 group h-full gold-edge"
                  >
                    <div className="tilt-specular" />
                    <div className="h-12 w-12 flex items-center justify-center rounded-sm border border-gold-400/30 text-gold-300 group-hover:text-gold-200 group-hover:border-gold-300 transition">
                      <div className="h-6 w-6">{f.icon}</div>
                    </div>
                    <h3 className="display text-2xl mt-6 text-neutral-50 group-hover:text-gold-200 transition">
                      {f.title}
                    </h3>
                    <p className="mt-3 text-sm text-neutral-400 leading-relaxed">{f.desc}</p>
                  </TiltCard>
                </motion.div>
              ))}
            </div>

            {/* Animated stats */}
            <div className="mt-12 grid grid-cols-3 gap-6 sm:gap-10 border-t border-gold-400/10 pt-10">
              <Stat value={15} suffix="+" label="Years"     start={visible} />
              <Stat value={42} suffix=""  label="Coaches"   start={visible} />
              <Stat value={98} suffix="%" label="Retention" start={visible} />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
