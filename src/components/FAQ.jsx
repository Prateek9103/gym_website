import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useReveal } from '../hooks/useReveal'
import SplitText from './fx/SplitText'

const faqs = [
  {
    cat: 'Membership',
    items: [
      {
        q: 'How does the application process work?',
        a: 'Submit the form on this page. A senior coach will reach out within 24 hours to schedule a private tour and a 30-minute movement assessment. From there, we recommend a starting tier based on your goals — never a hard sell.',
      },
      {
        q: 'Is there a contract?',
        a: 'No. Memberships are month-to-month and can be paused or cancelled with 30 days notice. We earn your commitment every month.',
      },
      {
        q: 'Can I bring a guest?',
        a: 'Signature members receive two guest passes per month. Atelier members receive unlimited. All guests must sign in at the concierge and present ID.',
      },
    ],
  },
  {
    cat: 'Training',
    items: [
      {
        q: 'I am a complete beginner. Is this gym for me?',
        a: 'Yes. Roughly 40% of our members start with no training background. Your first month includes a movement assessment and a coached orientation so you start safely and confidently.',
      },
      {
        q: 'Do you offer personal training?',
        a: 'Yes — all tiers include private sessions monthly, and additional sessions can be added a la carte. All of our coaches are full-time employees, never independent contractors.',
      },
      {
        q: 'What if I train for a specific sport?',
        a: 'Our senior coaches have worked with Olympic athletes, powerlifters, MMA fighters, and competitive CrossFitters. We build periodized programs around your competition calendar.',
      },
    ],
  },
  {
    cat: 'Facility',
    items: [
      {
        q: 'What are the hours?',
        a: 'Members have 24/7 access via fob. The concierge desk is staffed 06:00 – 22:00 on weekdays and 08:00 – 20:00 on weekends.',
      },
      {
        q: 'Is parking available?',
        a: 'Yes — underground valet is included for Signature and Atelier members. Standard members have access to the adjacent garage at a reduced rate.',
      },
    ],
  },
]

function AccordionItem({ item, isOpen, onToggle, idx }) {
  return (
    <div className="border-b border-white/5">
      <button
        onClick={onToggle}
        data-cursor="hover"
        className="w-full flex items-center justify-between gap-6 py-5 text-left group"
        aria-expanded={isOpen}
      >
        <span
          className={`display text-lg md:text-xl transition ${
            isOpen ? 'text-gold-200' : 'text-neutral-100 group-hover:text-gold-200'
          }`}
        >
          <span className="font-mono text-[10px] text-gold-400/50 mr-3">
            {String(idx + 1).padStart(2, '0')}
          </span>
          {item.q}
        </span>
        <motion.span
          animate={{ rotate: isOpen ? 45 : 0 }}
          transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
          className={`h-8 w-8 rounded-full border flex items-center justify-center text-gold-300 transition-colors ${
            isOpen ? 'border-gold-300 bg-gold-300/5' : 'border-gold-400/30 group-hover:border-gold-300'
          }`}
        >
          +
        </motion.span>
      </button>
      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            key="content"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="overflow-hidden"
          >
            <p className="pb-6 pr-12 text-sm text-neutral-400 leading-relaxed">
              {item.a}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export default function FAQ() {
  const [ref, visible] = useReveal()
  const [open, setOpen] = useState({ 0: 0 }) // {catIdx: itemIdx}

  function toggle(cat, idx) {
    setOpen((prev) => {
      const next = { ...prev }
      if (next[cat] === idx) delete next[cat]
      else next[cat] = idx
      return next
    })
  }

  return (
    <section id="faq" className="section border-t border-gold-400/10 bg-ink-900/30">
      <div ref={ref} className={`reveal ${visible ? 'visible' : ''}`}>
        <div className="grid lg:grid-cols-12 gap-12">
          <div className="lg:col-span-4">
            <p className="eyebrow">— Frequently Asked</p>
            <h2 className="section-title mt-4">
              <SplitText>Questions,</SplitText>
              <br />
              <span className="accent">
                <SplitText delay={0.15}>considered.</SplitText>
              </span>
            </h2>
            <p className="mt-6 text-neutral-400 leading-relaxed">
              Cannot find what you are looking for? The concierge is one message away.
            </p>
            <a
              href="#contact"
              data-cursor="hover"
              className="mt-8 inline-flex link-gold text-xs uppercase tracking-[0.2em]"
            >
              Contact concierge →
            </a>
          </div>

          <div className="lg:col-span-8 space-y-10">
            {faqs.map((group, gi) => (
              <div key={group.cat}>
                <h3 className="text-[10px] uppercase tracking-[0.3em] text-gold-400 mb-4 flex items-center gap-3">
                  <motion.span
                    className="block h-px bg-gold-400"
                    initial={{ width: 0 }}
                    whileInView={{ width: 24 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                  />
                  {group.cat}
                </h3>
                <div className="border-t border-gold-400/15">
                  {group.items.map((item, ii) => (
                    <AccordionItem
                      key={item.q}
                      item={item}
                      idx={ii}
                      isOpen={open[gi] === ii}
                      onToggle={() => toggle(gi, ii)}
                    />
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
