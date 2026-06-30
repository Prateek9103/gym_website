import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import SplitText from './fx/SplitText'
import TiltCard from './fx/TiltCard'
import { useMagnetic } from '../hooks/useMagnetic'

const plans = [
  {
    name: 'Standard',
    price: 290,
    desc: 'Entry into the club',
    features: [
      'Off-peak facility access',
      '1 group class per week',
      'Locker & towel service',
      'Mobile concierge app',
    ],
    cta: 'Apply',
  },
  {
    name: 'Signature',
    price: 590,
    desc: 'Most chosen by members',
    features: [
      '24/7 unrestricted access',
      'Unlimited group classes',
      '2 private sessions monthly',
      'Recovery suite access',
      'Quarterly body composition',
    ],
    cta: 'Apply',
    featured: true,
  },
  {
    name: 'Atelier',
    price: 990,
    desc: 'For committed athletes',
    features: [
      'Everything in Signature',
      '4 private sessions monthly',
      'Custom periodized program',
      'Monthly InBody scan',
      'Priority booking & guest passes',
      'Annual retreat invitation',
    ],
    cta: 'Apply',
  },
]

function PriceDigits({ value }) {
  const digits = String(value).split('')
  return (
    <span className="display text-7xl text-gold-gradient inline-flex" aria-label={`$${value}`}>
      {digits.map((d, i) => (
        <motion.span
          key={`${d}-${i}`}
          initial={{ opacity: 0, y: 20, filter: 'blur(8px)' }}
          whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          viewport={{ once: true, margin: '-30px' }}
          transition={{ duration: 0.5, delay: 0.2 + i * 0.08, ease: [0.16, 1, 0.3, 1] }}
          className="inline-block"
        >
          {d}
        </motion.span>
      ))}
    </span>
  )
}

function PricingCard({ plan, index }) {
  const sectionRef = useRef(null)
  const cardRef = useRef(null)
  const magneticRef = useMagnetic({ strength: 0.15 })

  // Desaturate non-featured cards as the section enters the viewport's center
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  })
  const nonFeaturedOpacity = useTransform(
    scrollYProgress,
    [0.2, 0.5, 0.8],
    [1, plan.featured ? 1 : 0.55, 1]
  )

  return (
    <motion.div
      ref={sectionRef}
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.8, delay: index * 0.12, ease: [0.16, 1, 0.3, 1] }}
      style={{ opacity: plan.featured ? 1 : nonFeaturedOpacity }}
      className="relative"
    >
      {plan.featured ? (
        <div ref={magneticRef}>
          <TiltCard
            max={6}
            className={`card p-10 border-gold-400/60 bg-gradient-to-b from-ink-900 to-ink-950 shadow-gold md:-translate-y-4 relative overflow-hidden`}
          >
            <div className="tilt-specular" />
            <FeaturedBadge />
            <PriceCard plan={plan} featured />
          </TiltCard>
        </div>
      ) : (
        <TiltCard
          max={6}
          className="card p-10 relative"
        >
          <div className="tilt-specular" />
          <PriceCard plan={plan} featured={false} />
        </TiltCard>
      )}
    </motion.div>
  )
}

function FeaturedBadge() {
  return (
    <motion.span
      initial={{ scale: 0, rotate: -8 }}
      whileInView={{ scale: 1, rotate: 0 }}
      viewport={{ once: true }}
      transition={{ delay: 0.4, type: 'spring', stiffness: 280, damping: 18 }}
      className="absolute -top-3 left-1/2 -translate-x-1/2 bg-gold-gradient text-ink-950 text-[10px] font-bold uppercase tracking-[0.3em] px-4 py-1.5 shadow-gold z-10"
    >
      Most Chosen
    </motion.span>
  )
}

function PriceCard({ plan, featured }) {
  return (
    <>
      <div className="flex items-baseline justify-between border-b border-gold-400/15 pb-6">
        <h3 className="display text-3xl text-neutral-50">{plan.name}</h3>
        <span className="text-[10px] uppercase tracking-[0.3em] text-gold-400">
          Tier
        </span>
      </div>

      <p className="mt-5 text-sm text-neutral-400 italic">{plan.desc}</p>

      <div className="mt-8 flex items-baseline gap-1">
        <span className="text-gold-400 text-sm">$</span>
        <PriceDigits value={plan.price} />
        <span className="text-neutral-400 text-sm ml-1">/ mo</span>
      </div>

      <ul className="mt-8 space-y-3.5 text-sm">
        {plan.features.map((f, i) => (
          <motion.li
            key={f}
            initial={{ opacity: 0, x: -10 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 0.3 + i * 0.05 }}
            className="flex items-start gap-3 text-neutral-300"
          >
            <svg
              className={`mt-0.5 h-4 w-4 flex-shrink-0 ${featured ? 'text-gold-300' : 'text-gold-400'}`}
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
            </svg>
            <span>{f}</span>
          </motion.li>
        ))}
      </ul>

      <a
        href="#contact"
        data-cursor="hover"
        className={`mt-10 w-full ${featured ? 'btn-gold' : 'btn-ghost'}`}
      >
        {plan.cta}
      </a>
    </>
  )
}

export default function Pricing() {
  return (
    <section id="membership" className="section border-t border-gold-400/10 bg-ink-900/30">
      <div className="text-center max-w-2xl mx-auto mb-20">
        <p className="eyebrow">— Membership</p>
        <h2 className="section-title mt-4">
          <SplitText>Three tiers.</SplitText>
          <br />
          <span className="accent">
            <SplitText delay={0.15}>No contracts.</SplitText>
          </span>
        </h2>
        <p className="mt-6 text-neutral-400 leading-relaxed">
          Every membership includes a private consultation with a senior coach and
          your first week on us.
        </p>
      </div>

      <div className="grid md:grid-cols-3 gap-6 max-w-6xl mx-auto">
        {plans.map((p, i) => (
          <PricingCard key={p.name} plan={p} index={i} />
        ))}
      </div>

      <p className="mt-12 text-center text-xs uppercase tracking-[0.3em] text-neutral-500">
        Annual rate available · 12% saving
      </p>
    </section>
  )
}
