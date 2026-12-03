import { setMotionPaused, useMotionPaused } from '../lib/motionPreference'

/** Pauses the word band, shader background, floating cards and scroll effects. */
export function MotionToggle({ className }: { className?: string }) {
  const paused = useMotionPaused()
  return (
    <button type="button" className={className} onClick={() => setMotionPaused(!paused)}>
      {paused ? 'Play animations' : 'Pause animations'}
    </button>
  )
}
