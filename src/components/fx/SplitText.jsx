import { motion } from 'framer-motion'

/**
 * SplitText
 * Splits children into per-character or per-word spans, each animated in
 * with a stagger. Use for section headlines, prices, etc.
 *
 * mode: 'chars' | 'words'
 * delay: total animation start delay (s)
 * stagger: per-segment stagger (s)
 * y: vertical reveal distance (px)
 * as: wrapper tag
 */
export default function SplitText({
  children,
  className = '',
  mode = 'chars',
  delay = 0,
  stagger = 0.025,
  y = 24,
  duration = 0.7,
  as: Tag = 'span',
}) {
  const text = typeof children === 'string' ? children : String(children ?? '')
  const segments = mode === 'chars' ? [...text] : text.split(' ')

  return (
    <Tag className={className} aria-label={text}>
      {segments.map((seg, i) => (
        <motion.span
          key={i}
          aria-hidden
          initial={{ opacity: 0, y }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{
            duration,
            delay: delay + i * stagger,
            ease: [0.16, 1, 0.3, 1],
          }}
          className="inline-block"
          style={{ whiteSpace: seg === ' ' ? 'pre' : 'normal' }}
        >
          {seg === ' ' ? ' ' : seg}
        </motion.span>
      ))}
    </Tag>
  )
}
