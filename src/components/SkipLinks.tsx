import { useSyncExternalStore } from 'react'
import { MotionToggle } from './MotionToggle'

/** True while the cookie banner is on screen (the consent library sets this class on <html>). */
function subscribeBanner(onChange: () => void) {
  const observer = new MutationObserver(onChange)
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] })
  return () => observer.disconnect()
}
const bannerOpen = () => document.documentElement.classList.contains('show--consent')

/** First stops in the tab order. Hidden until focused. */
export function SkipLinks() {
  const hasBanner = useSyncExternalStore(subscribeBanner, bannerOpen, () => false)
  return (
    <div className="skip-links">
      <a className="skip-link" href="#top">
        Skip to main content
      </a>
      {hasBanner && (
        <button
          type="button"
          className="skip-link"
          onClick={() => document.querySelector<HTMLElement>('#cc-main .cm__btn')?.focus()}
        >
          Go to cookie choices
        </button>
      )}
      <MotionToggle className="skip-link" />
    </div>
  )
}
