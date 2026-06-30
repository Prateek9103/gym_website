import { useEffect, useState } from 'react'
import { motion, useMotionValue, useSpring } from 'framer-motion'

/**
 * Cursor
 * A custom gold cursor that follows the mouse with a soft trailing ring.
 * Scales on interactive elements via [data-cursor="hover"].
 * Hides itself on touch devices and when over form inputs.
 */
export default function Cursor() {
  const [variant, setVariant] = useState('idle') // 'idle' | 'hover' | 'text' | 'drag'
  const [hidden, setHidden] = useState(false)

  const mouseX = useMotionValue(-100)
  const mouseY = useMotionValue(-100)
  const ringX = useSpring(mouseX, { stiffness: 180, damping: 22, mass: 0.5 })
  const ringY = useSpring(mouseY, { stiffness: 180, damping: 22, mass: 0.5 })
  const dotX = useSpring(mouseX, { stiffness: 600, damping: 30 })
  const dotY = useSpring(mouseY, { stiffness: 600, damping: 30 })

  useEffect(() => {
    // Skip on touch devices
    if (window.matchMedia('(hover: none)').matches) {
      setHidden(true)
      return
    }

    const onMove = (e) => {
      mouseX.set(e.clientX)
      mouseY.set(e.clientY)
    }

    const onOver = (e) => {
      const t = e.target
      if (!(t instanceof Element)) return
      if (t.closest('input, textarea, [contenteditable]')) {
        setHidden(true)
        return
      }
      setHidden(false)
      const c = t.closest('[data-cursor]')
      setVariant(c ? c.getAttribute('data-cursor') : 'idle')
    }

    const onDown = () => setVariant((v) => (v === 'text' ? 'text' : 'drag'))
    const onUp = () => {
      const c = document.elementFromPoint(mouseX.get(), mouseY.get())?.closest('[data-cursor]')
      setVariant(c ? c.getAttribute('data-cursor') : 'idle')
    }

    window.addEventListener('mousemove', onMove, { passive: true })
    window.addEventListener('mouseover', onOver)
    window.addEventListener('mousedown', onDown)
    window.addEventListener('mouseup', onUp)
    return () => {
      window.removeEventListener('mousemove', onMove)
      window.removeEventListener('mouseover', onOver)
      window.removeEventListener('mousedown', onDown)
      window.removeEventListener('mouseup', onUp)
    }
  }, [mouseX, mouseY])

  if (hidden) return null

  const ringSize = variant === 'hover' ? 56 : variant === 'drag' ? 36 : variant === 'text' ? 8 : 32
  const ringOpacity = variant === 'text' ? 0.4 : 0.8
  const dotOpacity = variant === 'hover' ? 0 : 1
  const blend = variant === 'drag' ? 'difference' : 'normal'

  return (
    <>
      <style>{`@media (hover: none) { .aurum-cursor { display: none !important; } }`}</style>
      <motion.div
        className="aurum-cursor pointer-events-none fixed top-0 left-0 z-[100] rounded-full border border-gold-300/70"
        style={{
          x: ringX,
          y: ringY,
          translateX: '-50%',
          translateY: '-50%',
          width: ringSize,
          height: ringSize,
          opacity: ringOpacity,
          mixBlendMode: blend,
          transition: 'width 0.3s cubic-bezier(0.16, 1, 0.3, 1), height 0.3s cubic-bezier(0.16, 1, 0.3, 1), opacity 0.2s ease',
        }}
      />
      <motion.div
        className="aurum-cursor pointer-events-none fixed top-0 left-0 z-[100] rounded-full bg-gold-300"
        style={{
          x: dotX,
          y: dotY,
          translateX: '-50%',
          translateY: '-50%',
          width: 6,
          height: 6,
          opacity: dotOpacity,
          transition: 'opacity 0.2s ease',
        }}
      />
    </>
  )
}
