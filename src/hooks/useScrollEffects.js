import { useEffect, useRef, useState } from 'react'

/**
 * Lightweight GPU-accelerated scroll parallax hook.
 * Mutates element transform directly inside requestAnimationFrame
 * for zero React re-renders and silky 60fps on desktop & mobile.
 */
export function useParallax(speed = 0.12, maxOffset = 60) {
  const ref = useRef(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches

    if (prefersReduced) return

    let ticking = false

    const update = () => {
      const rect = el.getBoundingClientRect()
      const viewportHeight = window.innerHeight || 800
      const elementCenter = rect.top + rect.height / 2
      const distanceFromCenter = elementCenter - viewportHeight / 2
      const rawOffset = -distanceFromCenter * speed
      const clamped = Math.max(-maxOffset, Math.min(maxOffset, rawOffset))

      el.style.transform = `translate3d(0, ${clamped.toFixed(2)}px, 0)`
      ticking = false
    }

    const onScroll = () => {
      if (!ticking) {
        ticking = true
        window.requestAnimationFrame(update)
      }
    }

    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll, { passive: true })

    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [speed, maxOffset])

  return ref
}

/**
 * Tracks whether the window has scrolled past a threshold.
 */
export function useIsScrolled(threshold = 24) {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > threshold)
    }

    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [threshold])

  return scrolled
}

/**
 * Updates a bar element's scaleX based on page scroll progress (0..1).
 */
export function useScrollProgressRef() {
  const barRef = useRef(null)

  useEffect(() => {
    let ticking = false

    const update = () => {
      const el = barRef.current
      if (el) {
        const scrollTop = window.scrollY
        const docHeight =
          document.documentElement.scrollHeight - window.innerHeight
        const progress = docHeight > 0 ? Math.min(1, Math.max(0, scrollTop / docHeight)) : 0
        el.style.transform = `scaleX(${progress})`
      }
      ticking = false
    }

    const onScroll = () => {
      if (!ticking) {
        ticking = true
        window.requestAnimationFrame(update)
      }
    }

    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll, { passive: true })

    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [])

  return barRef
}
