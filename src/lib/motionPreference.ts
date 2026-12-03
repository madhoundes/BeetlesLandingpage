import { useSyncExternalStore } from 'react'
import { useReducedMotion as useSystemReducedMotion } from 'motion/react'

/**
 * Visitor-controlled "pause animations" switch (WCAG 2.2.2 Pause, Stop, Hide).
 * Kept in memory only: it is not written to cookies or storage, so it resets
 * on reload. The operating system "reduce motion" setting is honoured as well.
 */
let paused = false
const listeners = new Set<() => void>()

export function isMotionPaused() {
  return paused
}

export function setMotionPaused(next: boolean) {
  if (paused === next) return
  paused = next
  document.documentElement.toggleAttribute('data-motion-paused', next)
  listeners.forEach((listener) => listener())
}

export function subscribeMotionPaused(listener: () => void) {
  listeners.add(listener)
  return () => {
    listeners.delete(listener)
  }
}

export function useMotionPaused() {
  return useSyncExternalStore(subscribeMotionPaused, isMotionPaused, () => false)
}

/** Drop-in replacement for Motion's useReducedMotion: also true while the visitor has paused animations. */
export function useReducedMotion() {
  const system = useSystemReducedMotion()
  const visitorPaused = useMotionPaused()
  return Boolean(system) || visitorPaused
}
