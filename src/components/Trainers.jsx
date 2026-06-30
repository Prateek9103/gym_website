import { motion } from 'framer-motion'
import SplitText from './fx/SplitText'

const trainers = [
  {
    name: 'Marcus Reed',
    role: 'Head of Strength',
    bio: 'Former USAPL national finalist. 12 years coaching competitive lifters and general athletes alike.',
    img: 'https://images.unsplash.com/photo-1567013127542-490d757e51fc?auto=format&fit=crop&w=800&q=80',
    years: 12,
    athletes: 240,
    specialty: 'Powerlifting',
  },
  {
    name: 'Sofia Alvarez',
    role: 'Conditioning',
    bio: 'D1 track athlete turned coach. Builds capacity without breaking you down.',
    img: 'https://images.unsplash.com/photo-1518611012118-696072aa579a?auto=format&fit=crop&w=800&q=80',
    years: 8,
    athletes: 180,
    specialty: 'HIIT & Engine',
  },
  {
    name: 'Daniel Okafor',
    role: 'Olympic Lifting',
    bio: 'USAW Level 2. Has coached three national qualifiers from the ground up.',
    img: 'https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?auto=format&fit=crop&w=800&q=80',
    years: 14,
    athletes: 95,
    specialty: 'Olympic Lifts',
  },
  {
    name: 'Priya Natarajan',
    role: 'Mobility & Recovery',
    bio: 'DPT and yoga instructor. Keeps you moving pain-free for the long game.',
    img: 'https://images.unsplash.com/photo-1594381898411-846e7d193883?auto=format&fit=crop&w=800&q=80',
    years: 10,
    athletes: 310,
    specialty: 'Mobility',
  },
]

function FlipCard({ trainer, i }) {
  return (
    <motion.div
      className="group relative h-[520px]"
      style={{ perspective: '1500px' }}
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.7, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] }}
    >
      <div
        data-cursor="hover"
        className="relative w-full h-full transition-transform duration-700 cursor-pointer"
        style={{ transformStyle: 'preserve-3d' }}
        onMouseEnter={(e) => { e.currentTarget.style.transform = 'rotateY(180deg)' }}
        onMouseLeave={(e) => { e.currentTarget.style.transform = 'rotateY(0deg)' }}
      >
        {/* FRONT */}
        <div
          className="absolute inset-0 backface-hidden"
          style={{ backfaceVisibility: 'hidden' }}
        >
          <div className="relative aspect-[3/4] overflow-hidden rounded-sm bg-ink-800 h-full">
            <img
              src={trainer.img}
              alt={trainer.name}
              loading="lazy"
              className="h-full w-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700 group-hover:scale-110"
            />
            {/* Gradient overlay so the gold text reads */}
            <div className="absolute inset-0 bg-gradient-to-t from-ink-950 via-ink-950/30 to-transparent" />
            {/* Gold corner accents */}
            <span className="absolute top-0 left-0 w-8 h-8 border-t border-l border-gold-400/60" />
            <span className="absolute bottom-0 right-0 w-8 h-8 border-b border-r border-gold-400/60" />
            {/* Name overlay */}
            <div className="absolute bottom-0 left-0 right-0 p-5">
              <h3 className="display text-2xl text-neutral-50">{trainer.name}</h3>
              <p className="mt-1 text-[10px] uppercase tracking-[0.3em] text-gold-400">
                {trainer.role}
              </p>
            </div>
            {/* Hint */}
            <div className="absolute top-3 right-3 text-[9px] uppercase tracking-[0.3em] text-gold-300/60 group-hover:text-gold-200 transition">
              hover
            </div>
          </div>
        </div>

        {/* BACK */}
        <div
          className="absolute inset-0 backface-hidden rounded-sm border border-gold-400/40 bg-gradient-to-br from-ink-900 to-ink-950 p-6 flex flex-col justify-between shadow-gold"
          style={{ backfaceVisibility: 'hidden', transform: 'rotateY(180deg)' }}
        >
          <div>
            <p className="text-[10px] uppercase tracking-[0.3em] text-gold-400">
              {trainer.role}
            </p>
            <h3 className="display text-2xl text-neutral-50 mt-2">{trainer.name}</h3>
            <p className="mt-4 text-sm text-neutral-300 leading-relaxed italic">
              {trainer.bio}
            </p>
          </div>

          <div className="border-t border-gold-400/15 pt-4 mt-4">
            <div className="grid grid-cols-3 gap-3 text-center">
              <div>
                <div className="display text-2xl text-gold-gradient">{trainer.years}</div>
                <div className="text-[9px] uppercase tracking-[0.3em] text-neutral-500 mt-1">Years</div>
              </div>
              <div>
                <div className="display text-2xl text-gold-gradient">{trainer.athletes}+</div>
                <div className="text-[9px] uppercase tracking-[0.3em] text-neutral-500 mt-1">Athletes</div>
              </div>
              <div>
                <div className="display text-sm text-gold-300">{trainer.specialty}</div>
                <div className="text-[9px] uppercase tracking-[0.3em] text-neutral-500 mt-1">Focus</div>
              </div>
            </div>
            <a
              href="#contact"
              data-cursor="hover"
              className="mt-5 block text-center text-[10px] uppercase tracking-[0.3em] text-gold-300 hover:text-gold-200 transition"
            >
              Book a Session →
            </a>
          </div>
        </div>
      </div>
    </motion.div>
  )
}

export default function Trainers() {
  return (
    <section id="trainers" className="section border-t border-gold-400/10">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
        <div>
          <p className="eyebrow">— The Coaches</p>
          <h2 className="section-title mt-4">
            <SplitText>Athletes first,</SplitText>
            <br />
            <span className="accent">
              <SplitText delay={0.15}>coaches second.</SplitText>
            </span>
          </h2>
        </div>
        <a
          href="#contact"
          data-cursor="hover"
          className="link-gold text-xs uppercase tracking-[0.2em] whitespace-nowrap"
        >
          Meet the full team →
        </a>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {trainers.map((t, i) => (
          <FlipCard key={t.name} trainer={t} i={i} />
        ))}
      </div>
    </section>
  )
}
