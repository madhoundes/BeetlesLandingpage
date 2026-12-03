import './App.css'
import { lazy, Suspense } from 'react'
import { MotionConfig } from 'motion/react'
import { SiteFooter } from './components/SiteFooter'
import { SiteNav } from './components/SiteNav'
import { SkipLinks } from './components/SkipLinks'
import { useMotionPaused } from './lib/motionPreference'
import { LandingPage } from './pages/LandingPage'
import type { LegalDoc } from './pages/LegalPage'

// Legal documents are long; keep them out of the landing page bundle.
const LegalPage = lazy(() => import('./pages/LegalPage').then((module) => ({ default: module.LegalPage })))

const routes: Record<string, LegalDoc> = {
  '/privacy': 'privacy',
  '/terms': 'terms',
  '/cookies': 'cookies',
  '/childsaftey': 'child-safety',
  '/child-safety': 'child-safety',
}

function resolveRoute(pathname: string): LegalDoc | null {
  const clean = pathname.replace(/\.html$/, '').replace(/\/+$/, '') || '/'
  return routes[clean] ?? null
}

function App() {
  const legalDoc = resolveRoute(window.location.pathname)
  const onLanding = legalDoc === null
  const motionPaused = useMotionPaused()

  return (
    <MotionConfig reducedMotion={motionPaused ? 'always' : 'user'}>
      <div className="site-shell">
        <SkipLinks />
        <SiteNav onLanding={onLanding} />
        {legalDoc ? (
          <Suspense fallback={<main className="legal" tabIndex={-1} />}>
            <LegalPage doc={legalDoc} />
          </Suspense>
        ) : (
          <LandingPage />
        )}
        <SiteFooter onLanding={onLanding} />
      </div>
    </MotionConfig>
  )
}

export default App
