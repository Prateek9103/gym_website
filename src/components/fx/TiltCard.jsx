import { useRef, useCallback } from 'react'

/**
 * TiltCard
 * Wraps children in a 3D-perspective container that tilts toward the cursor.
 * The gold specular highlight follows the cursor position via CSS variables.
 *
 * max: max tilt angle in degrees (default 10)
 * data-cursor="hover" is applied automatically for the custom cursor.
 */
export default function TiltCard({ children, className = '', max = 10, as: Tag = 'div' }) {
  const ref = useRef(null)

  const onMove = useCallback((e) => {
    const el = ref.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    const x = (e.clientX - rect.left) / rect.width   // 0..1
    const y = (e.clientY - rect.top)  / rect.height  // 0..1
    const rotateY = (x - 0.5) * max * 2
    const rotateX = -(y - 0.5) * max * 2
    el.style.setProperty('--mx', `${x * 100}%`)
    el.style.setProperty('--my', `${y * 100}%`)
    el.style.transform = `perspective(1000px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg)`
  }, [max])

  const onLeave = useCallback(() => {
    const el = ref.current
    if (!el) return
    el.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg)'
  }, [])

  return (
    <Tag
      ref={ref}
      data-cursor="hover"
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      className={`tilt-card relative transition-transform duration-500 ease-out will-change-transform ${className}`}
      style={{ transformStyle: 'preserve-3d' }}
    >
      {children}
    </Tag>
  )
}
