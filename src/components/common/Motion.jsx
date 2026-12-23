import { useEffect, useRef, useState } from 'react'
import { RotateCw } from 'lucide-react'

/**
 * IntersectionObserver-powered reveal that handles staggered delays
 * and dynamically mounted elements (like fetched product grids).
 */
export function Reveal({
  children,
  variant = 'up',
  delay = 0,
  threshold = 0.08,
  className = '',
  as: Component = 'div',
}) {
  const ref = useRef(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    if (
      typeof window === 'undefined' ||
      !('IntersectionObserver' in window) ||
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
    ) {
      const id = window.requestAnimationFrame(() => setVisible(true))
      return () => window.cancelAnimationFrame(id)
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisible(true)
            observer.unobserve(entry.target)
          }
        })
      },
      {
        threshold,
        rootMargin: '0px 0px -24px 0px',
      }
    )

    observer.observe(el)
    return () => observer.disconnect()
  }, [threshold])

  const variantClass = {
    up: 'motion-reveal-up',
    left: 'motion-reveal-left',
    right: 'motion-reveal-right',
    scale: 'motion-reveal-scale',
    curtain: 'motion-reveal-curtain',
  }[variant] || 'motion-reveal-up'

  return (
    <Component
      ref={ref}
      style={{ transitionDelay: `${delay}ms` }}
      className={`motion-reveal ${variantClass} ${visible ? 'is-visible' : ''} ${className}`}
    >
      {children}
    </Component>
  )
}

/**
 * Interactive 3D flip card.
 * - Flips on hover for desktop pointer devices.
 * - Flips on tap/button toggle for touch/mobile & keyboard users.
 */
export function FlipCard({
  front,
  back,
  className = '',
  aspectClass = 'aspect-[4/5]',
  showTapHint = true,
}) {
  const [flipped, setFlipped] = useState(false)

  const handleToggle = (e) => {
    // Allow links/buttons inside the card back/front to work normally
    if (e.target.closest('a, button[data-action]')) return
    setFlipped((prev) => !prev)
  }

  return (
    <div
      className={`flip-scene relative w-full cursor-pointer select-none ${aspectClass} ${flipped ? 'is-flipped' : ''} ${className}`}
      onClick={handleToggle}
      role="group"
    >
      <div className="flip-card-inner rounded-sm">
        {/* Front Face */}
        <div className="flip-face rounded-sm">
          {front}

          {showTapHint && (
            <button
              type="button"
              data-action="flip"
              onClick={(e) => {
                e.stopPropagation()
                setFlipped((prev) => !prev)
              }}
              aria-label="Flip card to view details"
              className="absolute bottom-3.5 right-3.5 z-20 inline-flex items-center gap-1.5 rounded-full bg-ivory/90 px-3 py-1.5 text-[10px] font-medium uppercase tracking-[0.14em] text-espresso backdrop-blur-md transition hover:bg-espresso hover:text-ivory md:opacity-0 md:group-hover:opacity-100"
            >
              <RotateCw size={11} />
              <span className="md:hidden">Tap</span>
              <span className="hidden md:inline">Flip</span>
            </button>
          )}
        </div>

        {/* Back Face */}
        <div className="flip-face flip-face-back rounded-sm">
          {back}

          <button
            type="button"
            data-action="flip-back"
            onClick={(e) => {
              e.stopPropagation()
              setFlipped(false)
            }}
            aria-label="Flip card back"
            className="absolute right-3.5 top-3.5 z-20 inline-flex h-8 w-8 items-center justify-center rounded-full border border-ivory/25 bg-ivory/10 text-ivory backdrop-blur-sm transition hover:bg-ivory/25 md:hidden"
          >
            <RotateCw size={13} />
          </button>
        </div>
      </div>
    </div>
  )
}

/**
 * Tactile woven fallback artwork when an image URL is missing or fails.
 */
export function EditorialArtwork({
  variant = 'bags',
  label = 'Handcrafted',
  sublabel = 'Kalon Atelier',
  number = '',
  className = '',
}) {
  const patternClass =
    variant === 'accessories'
      ? 'woven-pattern-accessories'
      : variant === 'decor'
        ? 'woven-pattern-decor'
        : 'woven-pattern-bags'

  return (
    <div
      className={`relative flex h-full w-full flex-col items-center justify-center overflow-hidden p-6 text-center ${patternClass} ${className}`}
    >
      <div className="pointer-events-none absolute inset-4 rounded-full border border-espresso/10" />
      <div className="pointer-events-none absolute inset-8 rounded-full border border-dashed border-terracotta/25" />

      {number && (
        <span className="font-heading text-5xl italic text-espresso/20 sm:text-6xl">
          {number}
        </span>
      )}

      <span className="mt-2 font-heading text-xl italic text-espresso sm:text-2xl">
        {label}
      </span>

      <span className="mt-2 text-[9px] font-medium uppercase tracking-[0.28em] text-cocoa/70">
        {sublabel}
      </span>
    </div>
  )
}

/**
 * Smart image that falls back cleanly to EditorialArtwork on error,
 * preventing broken icons and infinite onError request loops.
 */
export function SafeImage({
  src,
  alt,
  className = '',
  fallbackVariant = 'bags',
  fallbackLabel = 'Kalon Crochet',
  fallbackSublabel = 'Handcrafted with care',
  loading = 'lazy',
  fetchPriority,
}) {
  const [failedSrc, setFailedSrc] = useState('')
  const cleanSrc = typeof src === 'string' ? src.trim() : ''

  if (!cleanSrc || failedSrc === cleanSrc) {
    return (
      <EditorialArtwork
        variant={fallbackVariant}
        label={fallbackLabel}
        sublabel={fallbackSublabel}
      />
    )
  }

  return (
    <img
      src={cleanSrc}
      alt={alt}
      loading={loading}
      decoding="async"
      fetchPriority={fetchPriority}
      onError={() => setFailedSrc(cleanSrc)}
      className={className}
    />
  )
}
