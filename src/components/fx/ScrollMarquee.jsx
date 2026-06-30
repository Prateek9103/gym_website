import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

/**
 * ScrollMarquee
 * A horizontal marquee whose scroll speed is driven by the page's scroll
 * position (scrub). Words feel like they're tied to the page edge.
 */
export default function ScrollMarquee({ children, className = '', speed = 1 }) {
  const ref = useRef(null)
  const trackRef = useRef(null)

  useEffect(() => {
    const track = trackRef.current
    if (!track) return

    const ctx = gsap.context(() => {
      // Duplicate the content so the loop is seamless
      const half = track.scrollWidth / 2
      gsap.fromTo(
        track,
        { x: 0 },
        {
          x: -half,
          ease: 'none',
          scrollTrigger: {
            trigger: ref.current,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 0.6 * speed,
            invalidateOnRefresh: true,
          },
        }
      )
    }, ref)

    return () => ctx.revert()
  }, [speed])

  return (
    <div ref={ref} className={`overflow-hidden ${className}`}>
      <div ref={trackRef} className="flex w-max items-center gap-12 whitespace-nowrap will-change-transform">
        {children}
        {children}
      </div>
    </div>
  )
}
