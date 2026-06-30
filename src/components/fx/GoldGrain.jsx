import { useEffect, useRef } from 'react'

/**
 * GoldGrain
 * A fixed full-viewport canvas that paints a faint gold noise grain.
 * Slow-drifts via CSS animation; rendered to an offscreen canvas once
 * and re-tiled, so it stays cheap.
 */
export default function GoldGrain() {
  const ref = useRef(null)

  useEffect(() => {
    const canvas = ref.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const dpr = Math.min(window.devicePixelRatio || 1, 1.5)
    const size = 200
    canvas.width = size * dpr
    canvas.height = size * dpr

    // Pre-render one tile of gold noise
    const tile = document.createElement('canvas')
    tile.width = canvas.width
    tile.height = canvas.height
    const tctx = tile.getContext('2d')
    const img = tctx.createImageData(canvas.width, canvas.height)
    const data = img.data

    for (let i = 0; i < data.length; i += 4) {
      // 95% of pixels are transparent; the rest are faint gold specks
      if (Math.random() > 0.06) continue
      const a = Math.floor(Math.random() * 60) + 20
      data[i]     = 220
      data[i + 1] = 192
      data[i + 2] = 99
      data[i + 3] = a
    }
    tctx.putImageData(img, 0, 0)
    ctx.drawImage(tile, 0, 0)

    // Tile it across the viewport. We re-paint on resize only.
    const paint = () => {
      const w = window.innerWidth * dpr
      const h = window.innerHeight * dpr
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      for (let y = 0; y < h; y += size * dpr) {
        for (let x = 0; x < w; x += size * dpr) {
          ctx.drawImage(tile, x, y)
        }
      }
    }
    paint()

    const onResize = () => {
      canvas.style.width = '100vw'
      canvas.style.height = '100vh'
      paint()
    }
    window.addEventListener('resize', onResize)
    canvas.style.width = '100vw'
    canvas.style.height = '100vh'
    return () => window.removeEventListener('resize', onResize)
  }, [])

  return (
    <canvas
      ref={ref}
      aria-hidden
      className="pointer-events-none fixed inset-0 z-[1] opacity-[0.18] mix-blend-overlay animate-gold-grain-drift"
    />
  )
}
