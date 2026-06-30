import { useEffect, useState } from 'react'

/**
 * Hook: useCursor
 * Returns { state, position, setVariant }
 * - state: 'idle' | 'hover' | 'text' | 'drag'
 * - position: { x, y } in viewport coords
 * - setVariant: imperatively set the variant
 */
export function useCursor() {
  const [state, setState] = useState('idle')
  const [position, setPosition] = useState({ x: 0, y: 0 })

  useEffect(() => {
    let raf
    let targetX = 0
    let targetY = 0
    let currentX = 0
    let currentY = 0

    const onMove = (e) => {
      targetX = e.clientX
      targetY = e.clientY
    }

    const tick = () => {
      // Lerp toward target for a soft trailing effect
      currentX += (targetX - currentX) * 0.18
      currentY += (targetY - currentY) * 0.18
      setPosition({ x: currentX, y: currentY })
      raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)

    window.addEventListener('mousemove', onMove, { passive: true })
    return () => {
      window.removeEventListener('mousemove', onMove)
      cancelAnimationFrame(raf)
    }
  }, [])

  return { state, position, setState }
}
