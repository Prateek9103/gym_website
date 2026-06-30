import { useEffect, useState } from 'react'

/**
 * Hook: useCountUp
 * Animates a numeric value from 0 → target when triggered.
 */
export function useCountUp(target, { duration = 1800, start = false, decimals = 0 } = {}) {
  const [value, setValue] = useState(0)

  useEffect(() => {
    if (!start) return
    let raf
    const begin = performance.now()
    const tick = (now) => {
      const t = Math.min(1, (now - begin) / duration)
      // easeOutExpo
      const eased = t === 1 ? 1 : 1 - Math.pow(2, -10 * t)
      setValue(Number((eased * target).toFixed(decimals)))
      if (t < 1) raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [start, target, duration, decimals])

  return value
}
