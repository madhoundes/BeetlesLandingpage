import { FinalCta } from '../sections/FinalCta'
import { Hero } from '../sections/Hero'
import { Premium } from '../sections/Premium'
import { RealLife } from '../sections/RealLife'
import { SmallPosts } from '../sections/SmallPosts'
import { Steps } from '../sections/Steps'
import { TwoWays } from '../sections/TwoWays'
import { WordBand } from '../sections/WordBand'

export function LandingPage() {
  return (
    <main id="top">
      <Hero />
      <WordBand />
      <TwoWays />
      <SmallPosts />
      <RealLife />
      <Steps />
      <Premium />
      <FinalCta />
    </main>
  )
}
