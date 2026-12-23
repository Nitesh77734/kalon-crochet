/**
 * Shared Framer Motion choreography for Kalon Crochet.
 * GPU-composited properties only (transform, opacity).
 */

export const KALON_EASE = [0.22, 1, 0.36, 1]

export const springTabTransition = {
  type: 'spring',
  stiffness: 420,
  damping: 34,
  mass: 0.7,
}

export const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.05,
      delayChildren: 0.03,
    },
  },
}

export const staggerItem = {
  hidden: {
    opacity: 0,
    y: 14,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.42,
      ease: KALON_EASE,
    },
  },
}

export const tabContentVariants = {
  initial: {
    opacity: 0,
    y: 10,
  },
  animate: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.26,
      ease: KALON_EASE,
    },
  },
  exit: {
    opacity: 0,
    y: -8,
    transition: {
      duration: 0.18,
      ease: KALON_EASE,
    },
  },
}

export const accordionVariants = {
  collapsed: {
    opacity: 0,
    height: 0,
    transition: {
      duration: 0.24,
      ease: KALON_EASE,
    },
  },
  expanded: {
    opacity: 1,
    height: 'auto',
    transition: {
      duration: 0.32,
      ease: KALON_EASE,
    },
  },
}

export const buttonTap = { scale: 0.97 }

export const cardHoverLift = {
  y: -4,
  transition: { duration: 0.28, ease: KALON_EASE },
}

export const heartPopVariants = {
  rest: { scale: 1 },
  pop: {
    scale: [1, 1.32, 0.92, 1.06, 1],
    transition: { duration: 0.42, ease: KALON_EASE },
  },
}
