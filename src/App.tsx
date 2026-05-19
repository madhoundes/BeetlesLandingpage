import './App.css'
import { useEffect } from 'react'
import { motion, useReducedMotion, type Variants } from 'motion/react'
import appIcon from './assets/App-icon-web@2.png'
import appStoreBadge from './assets/Appstore.svg'
import iconEndless from './assets/icons/Endless swiping.png'
import iconOneDay from './assets/icons/One introduction_a day.jpg'
import iconPressure from './assets/icons/Pressure to_reply fast.jpg'
import iconRespond from "./assets/icons/Respond when_you're ready.jpg"
import iconSmallTalk from './assets/icons/Small talk that_goes nowhere.jpg'
import iconPrompt from './assets/icons/Start with a_shared prompt.jpg'
import mockupTransparent from './assets/mockup-transparent.webp'

type IconName = 'sun' | 'prompt' | 'chat' | 'pause' | 'match' | 'leaf'
type AnimatedTextTag = 'h1' | 'h2' | 'p'
type AnimatedTextPart = string | { text: string; emphasis?: boolean }

type CardItem = {
  title: string
  body: string
  icon: IconName
}

type ComparisonCard = {
  typical: {
    title: string
    body: string
    icon: string
  }
  beetles: {
    title: string
    body: string
    icon: string
  }
}

const steps: CardItem[] = [
  {
    title: 'One introduction per day',
    body: 'A single thoughtful match gives the moment room to feel human.',
    icon: 'sun',
  },
  {
    title: 'Shared prompt',
    body: 'Start from something real, not a profile performance or opening line.',
    icon: 'prompt',
  },
  {
    title: 'Talk at your pace',
    body: 'The conversation stays calm, respectful, and free from urgency.',
    icon: 'chat',
  },
]

const comparisonCards: ComparisonCard[] = [
  {
    typical: {
      title: 'Endless swiping',
      body: 'Too many choices, not enough connection.',
      icon: iconEndless,
    },
    beetles: {
      title: 'One introduction a day',
      body: 'Quality over quantity. Real people, not crowds.',
      icon: iconOneDay,
    },
  },
  {
    typical: {
      title: 'Small talk that goes nowhere',
      body: 'Hard to start. Easy to lose interest.',
      icon: iconSmallTalk,
    },
    beetles: {
      title: 'Start with a shared prompt',
      body: 'Real context. Better conversations.',
      icon: iconPrompt,
    },
  },
  {
    typical: {
      title: 'Pressure to reply fast',
      body: 'Notifications, timers, and expectations.',
      icon: iconPressure,
    },
    beetles: {
      title: "Respond when you're ready",
      body: 'No pressure. Just real connection.',
      icon: iconRespond,
    },
  },
]

const features: CardItem[] = [
  {
    title: 'Limited daily introductions',
    body: 'A quieter rhythm designed around attention instead of volume.',
    icon: 'sun',
  },
  {
    title: 'Shared prompts',
    body: 'Gentle starting points help both people arrive with context.',
    icon: 'prompt',
  },
  {
    title: 'Pause anytime',
    body: 'Step back when life is full, without making dating feel like a chore.',
    icon: 'pause',
  },
  {
    title: 'Thoughtful matching',
    body: 'Preference, intent, and emotional pace matter more than quick reactions.',
    icon: 'match',
  },
]

const blurTextContainer: Variants = {
  hidden: {},
  visible: (delay = 0) => ({
    transition: {
      delayChildren: delay,
      staggerChildren: 0.075,
    },
  }),
}

const blurTextWord: Variants = {
  hidden: {
    opacity: 0,
    y: 10,
    filter: 'blur(10px)',
  },
  visible: {
    opacity: 1,
    y: 0,
    filter: 'blur(0px)',
    transition: {
      duration: 0.72,
      ease: [0.22, 1, 0.36, 1],
    },
  },
}

function App() {
  useRevealOnScroll()
  const pathname = window.location.pathname
  const isPrivacyPage = pathname === '/privacy' || pathname === '/privacy.html'
  const isTermsPage = pathname === '/terms' || pathname === '/terms.html'
  const isChildSafetyPage =
    pathname === '/childsaftey' || pathname === '/childsaftey.html'
  const isInternalPage = isPrivacyPage || isTermsPage || isChildSafetyPage

  return (
    <div className="site-shell">
      <GlowField />
      <SiteHeader isInternalPage={isInternalPage} />
      {isPrivacyPage ? (
        <PrivacyPage />
      ) : isTermsPage ? (
        <TermsPage />
      ) : isChildSafetyPage ? (
        <ChildSafetyPage />
      ) : (
        <LandingPage />
      )}
      <SiteFooter />
    </div>
  )
}

function SiteHeader({ isInternalPage }: { isInternalPage: boolean }) {
  const linkPrefix = isInternalPage ? '/' : ''

  return (
    <header className="site-header" aria-label="Beetles">
      <a className="brand-mark" href={isInternalPage ? '/' : '#top'} aria-label="Beetles home">
        <img className="brand-mark__logo" src={appIcon} alt="" />
      </a>
      <nav className="nav-links" aria-label="Primary navigation">
        <a className="nav-cta" href={`${linkPrefix}#join`}>
          Try now
        </a>
      </nav>
    </header>
  )
}

function LandingPage() {
  const prefersReducedMotion = useReducedMotion()

  return (
    <main id="top">
      <section className="hero-section section-pad" aria-labelledby="hero-title">
        <div className="hero-visual">
          <div className="hero-copy">
            <div className="hero-text">
              <AnimatedText
                as="p"
                className="eyebrow"
                delay={0}
                text="Slow dating for quieter connection"
              />
              <AnimatedText
                as="h1"
                id="hero-title"
                delay={0.12}
                parts={['One ', { text: 'meaningful', emphasis: true }, ' connection at a time']}
              />
              <AnimatedText
                as="p"
                className="hero-subtitle"
                delay={0.46}
                text="No swiping. No pressure. Just real conversations."
              />
            </div>
            <div className="hero-actions">
              <a className="appstore-btn" href="#join" aria-label="Download on the App Store">
                <img src={appStoreBadge} alt="Download on the App Store" />
              </a>
              <a className="button button-secondary" href="#how-it-works">
                See how it works
              </a>
            </div>
          </div>
        </div>
      </section>

      <SectionIntro
        id="how-it-works"
        eyebrow="How it works"
        title="A slower rhythm, built into the product"
        body="Beetles keeps the experience simple so attention can stay with the person in front of you."
      />
      <section className="card-grid steps-grid section-pad compact-pad">
        {steps.map((step, index) => (
          <article className="step-card reveal" key={step.title}>
            <span className="step-number">0{index + 1}</span>
            <Icon name={step.icon} />
            <h3>{step.title}</h3>
            <p>{step.body}</p>
          </article>
        ))}
      </section>

      <section
        className="philosophy-section section-pad"
        id="philosophy"
        aria-labelledby="philosophy-title"
      >
        <div className="section-copy">
          <AnimatedText as="p" className="eyebrow" delay={0} text="Philosophy" />
          <AnimatedText
            as="h2"
            id="philosophy-title"
            delay={0.12}
            text="Beetles is designed around slow dating"
          />
          <p>
            That means fewer introductions, more context, and space to decide
            how you want to show up. The goal is not to keep you scrolling. It
            is to make one conversation feel emotionally safe enough to become
            honest.
          </p>
        </div>
        <div className="philosophy-mockup-wrap">
          <motion.img
            className="philosophy-mockup-img"
            src={mockupTransparent}
            alt="Beetles on iPhone"
            decoding="async"
            initial={
              prefersReducedMotion
                ? { opacity: 1, y: 0, scale: 1 }
                : { opacity: 0, y: -40, scale: 0.98 }
            }
            whileInView={
              prefersReducedMotion ? undefined : { opacity: 1, y: 0, scale: 1 }
            }
            viewport={{ once: true, amount: 0.2 }}
            transition={{
              duration: 0.9,
              ease: [0.22, 1, 0.36, 1],
            }}
          />
        </div>
      </section>

      <section className="experience-section section-pad" aria-labelledby="experience-title">
        <div className="experience-copy section-copy">
          <AnimatedText as="p" className="eyebrow" delay={0} text="Experience" />
          <AnimatedText as="h2" id="experience-title" delay={0.12} text="Why Beetles feels different" />
          <span className="experience-divider" aria-hidden="true" />
          <p>
            A calmer way to meet people, designed around real connection.
          </p>
        </div>
        <div className="comparison-board" aria-label="Typical dating apps compared with Beetles">
          <div className="comparison-labels" aria-hidden="true">
            <span>Typical dating apps</span>
            <img
              className="comparison-beetles-logo"
              src={appIcon}
              alt=""
              width={112}
              height={112}
              loading="eager"
              decoding="async"
            />
          </div>
          {comparisonCards.map((card) => (
            <article className="comparison-card reveal" key={card.typical.title}>
              <div className="comparison-side comparison-side-muted">
                <span className="comparison-mobile-label">Typical dating apps</span>
                <span className="comparison-icon-badge">
                  <img src={card.typical.icon} alt="" loading="lazy" decoding="async" />
                </span>
                <div>
                  <h3>{card.typical.title}</h3>
                  <p>{card.typical.body}</p>
                </div>
              </div>
              <span className="comparison-arrow" aria-hidden="true">
                →
              </span>
              <div className="comparison-side comparison-side-bright">
                <img
                  className="comparison-mobile-label comparison-beetles-logo"
                  src={appIcon}
                  alt="Beetles"
                  width={112}
                  height={112}
                  loading="lazy"
                  decoding="async"
                />
                <span className="comparison-icon-badge">
                  <img src={card.beetles.icon} alt="" loading="lazy" decoding="async" />
                </span>
                <div>
                  <h3>{card.beetles.title}</h3>
                  <p>{card.beetles.body}</p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <SectionIntro
        id="features"
        eyebrow="Features"
        title="Clean tools for intentional connection"
        body="No hype loops, no fake urgency. Just the pieces that support a more considerate way to meet."
      />
      <section className="feature-grid section-pad compact-pad">
        {features.map((feature) => (
          <article className="feature-card reveal" key={feature.title}>
            <Icon name={feature.icon} />
            <div>
              <h3>{feature.title}</h3>
              <p>{feature.body}</p>
            </div>
          </article>
        ))}
      </section>

      <section className="cta-section section-pad" id="join" aria-labelledby="cta-title">
        <AnimatedText as="p" className="eyebrow" delay={0} text="Begin gently" />
        <AnimatedText as="h2" id="cta-title" delay={0.12} text="Start slow. Stay intentional." />
        <p>
          Join Beetles and meet people in a way that leaves space for real life.
        </p>
        <div className="hero-actions cta-actions">
          <a
            className="appstore-btn"
            href="mailto:hello@beetles.app?subject=Join%20Beetles"
            aria-label="Download on the App Store"
          >
            <img src={appStoreBadge} alt="Download on the App Store" />
          </a>
        </div>
      </section>
    </main>
  )
}

function PrivacyPage() {
  return (
    <main className="policy-page" id="top">
      <section className="policy-hero section-pad reveal" aria-labelledby="privacy-title">
        <p className="eyebrow">Beetles Dating App</p>
        <h1 id="privacy-title">Privacy Policy</h1>
        <p>Last updated: April 25 2026</p>
      </section>

      <article className="policy-content reveal">
        <p>
          Beetles Dating App (“Beetles”, “we”, “our”, “us”) respects your privacy. This Privacy
          Policy explains how we collect, use, and protect your information when you use our mobile
          application.
        </p>

        <h2>1. Information We Collect</h2>
        <p>We may collect the following information:</p>

        <h3>a. Account Information</h3>
        <p>
          Name, email address, and basic profile details
          <br />
          Age and profile preferences
        </p>

        <h3>b. User Content</h3>
        <p>
          Profile photos and uploaded images
          <br />
          Messages and interactions within the app
        </p>

        <h3>c. Usage Data</h3>
        <p>
          App activity, interactions, and feature usage
          <br />
          Device type, operating system, and app version
        </p>

        <h3>d. Optional Information</h3>
        <p>Location, if enabled by the user, to suggest relevant connections</p>

        <h2>2. How We Use Your Information</h2>
        <p>We use your information to:</p>
        <ul>
          <li>Provide and operate the app</li>
          <li>Create and manage your account</li>
          <li>Enable conversations and connections</li>
          <li>Improve user experience and features</li>
          <li>Send important updates and notifications</li>
          <li>Maintain safety and prevent misuse</li>
        </ul>

        <h2>3. Data Sharing</h2>
        <p>We do not sell your personal data.</p>
        <p>We may share information only in these cases:</p>
        <ul>
          <li>With service providers, such as hosting, analytics, and Firebase services</li>
          <li>To comply with legal obligations</li>
          <li>To protect user safety and platform integrity</li>
        </ul>

        <h2>4. Data Storage and Security</h2>
        <p>Your data is securely stored using trusted services such as Firebase.</p>
        <p>
          We take reasonable measures to protect your information from unauthorized access or misuse.
        </p>

        <h2>5. User Control</h2>
        <p>You have full control over your data:</p>
        <ul>
          <li>You can edit or update your profile anytime</li>
          <li>You can delete your account</li>
          <li>You can disable notifications</li>
          <li>You can stop using the app at any time</li>
        </ul>

        <h2>6. Retention of Data</h2>
        <p>We retain your data only as long as necessary to provide the service.</p>
        <p>If you delete your account, your data will be removed within a reasonable timeframe.</p>

        <h2>7. Children’s Privacy</h2>
        <p>Beetles is not intended for users under the age of 18.</p>
        <p>We do not knowingly collect data from minors.</p>

        <h2>8. Third-Party Services</h2>
        <p>We may use third-party services such as:</p>
        <ul>
          <li>Firebase Authentication</li>
          <li>Firebase Database</li>
          <li>Firebase Storage</li>
          <li>Analytics tools</li>
        </ul>
        <p>These services process data in accordance with their own privacy policies.</p>

        <h2>9. Changes to This Policy</h2>
        <p>We may update this Privacy Policy from time to time.</p>
        <p>Any changes will be posted on this page with an updated date.</p>

        <h2>10. Contact Us</h2>
        <p>If you have any questions, please contact us:</p>
        <p>
          Email: beetles0025@gmail.com
          <br />
          Website: https://beetlesdatingapp.com
        </p>
      </article>
    </main>
  )
}

function TermsPage() {
  return (
    <main className="policy-page" id="top">
      <section className="policy-hero section-pad reveal" aria-labelledby="terms-title">
        <p className="eyebrow">Beetles Dating App</p>
        <h1 id="terms-title">Terms &amp; Conditions</h1>
        <p>Last updated: April 25, 2026</p>
      </section>

      <article className="policy-content reveal">
        <p>
          Welcome to Beetles Dating App (“Beetles”, “we”, “our”, “us”). By accessing or using the app,
          you agree to the following Terms &amp; Conditions. If you do not agree, please do not use
          the app.
        </p>

        <h2>1. Eligibility</h2>
        <p>You must be at least 18 years old to use Beetles.</p>
        <p>By using the app, you confirm that:</p>
        <ul>
          <li>You are legally allowed to use the service</li>
          <li>All information you provide is accurate and truthful</li>
        </ul>

        <h2>2. Account Responsibility</h2>
        <p>You are responsible for:</p>
        <ul>
          <li>Maintaining the confidentiality of your account</li>
          <li>All activities that occur under your account</li>
        </ul>
        <p>You agree not to:</p>
        <ul>
          <li>Create fake profiles</li>
          <li>Impersonate another person</li>
          <li>Use the app for harmful or misleading purposes</li>
        </ul>

        <h2>3. Acceptable Use</h2>
        <p>Beetles is designed for respectful and meaningful connections.</p>
        <p>You agree NOT to:</p>
        <ul>
          <li>Harass, abuse, or harm other users</li>
          <li>Share offensive, explicit, or inappropriate content</li>
          <li>Send spam or unwanted messages</li>
          <li>Use the app for illegal activities</li>
        </ul>
        <p>We reserve the right to suspend or remove accounts that violate these rules.</p>

        <h2>4. User Content</h2>
        <p>You are solely responsible for the content you share, including:</p>
        <ul>
          <li>Profile photos</li>
          <li>Messages</li>
          <li>Any other user-generated content</li>
        </ul>
        <p>By using the app, you grant us the right to:</p>
        <ul>
          <li>Store and display your content within the app</li>
          <li>Use content to operate and improve the service</li>
        </ul>

        <h2>5. Connections and Interactions</h2>
        <p>Beetles provides introductions and communication tools, but:</p>
        <ul>
          <li>We do not guarantee matches or outcomes</li>
          <li>We are not responsible for user behavior outside the app</li>
          <li>You interact with others at your own discretion and risk</li>
        </ul>

        <h2>6. Privacy</h2>
        <p>Your use of the app is also governed by our Privacy Policy:</p>
        <p>
          <a href="/privacy">https://beetlesdatingapp.com/privacy</a>
        </p>

        <h2>7. Account Suspension &amp; Termination</h2>
        <p>We may suspend or terminate your account if:</p>
        <ul>
          <li>You violate these Terms</li>
          <li>You misuse the platform</li>
          <li>Your behavior negatively affects other users</li>
        </ul>
        <p>You may also delete your account at any time.</p>

        <h2>8. Limitation of Liability</h2>
        <p>Beetles is provided “as is” without guarantees.</p>
        <p>We are not responsible for:</p>
        <ul>
          <li>User behavior</li>
          <li>Emotional or personal outcomes</li>
          <li>Loss of data or interruptions</li>
        </ul>

        <h2>9. Changes to Terms</h2>
        <p>We may update these Terms from time to time.</p>
        <p>Continued use of the app means you accept any updated Terms.</p>

        <h2>10. Contact Us</h2>
        <p>If you have any questions, please contact us:</p>
        <p>
          Email: beetles0025@gmail.com
          <br />
          Website: https://beetlesdatingapp.com
        </p>
      </article>
    </main>
  )
}

function ChildSafetyPage() {
  return (
    <main className="policy-page" id="top">
      <section className="policy-hero section-pad reveal" aria-labelledby="child-safety-title">
        <p className="eyebrow">Beetles Dating App</p>
        <h1 id="child-safety-title">Child Safety Standards Policy</h1>
        <p>Last updated: May 2026</p>
      </section>

      <article className="policy-content reveal">
        <p>
          At Beetles, user safety is a core priority. We are committed to maintaining a safe,
          respectful, and secure environment for all users and strictly prohibit any form of child
          sexual abuse, exploitation, or harmful behavior involving minors.
        </p>

        <h2>1. Zero-Tolerance Policy</h2>
        <p>Beetles has a zero-tolerance policy against:</p>
        <ul>
          <li>Child sexual abuse material (CSAM)</li>
          <li>Grooming or exploitation of minors</li>
          <li>Sexualization of minors in any form</li>
          <li>Harassment, abuse, threats, or predatory behavior toward minors</li>
        </ul>
        <p>
          Any account found engaging in prohibited behavior will be permanently removed and reported
          to relevant authorities where required.
        </p>

        <h2>2. Age Restrictions</h2>
        <p>Beetles is intended strictly for users aged 18 years or older.</p>
        <p>Users under the age of 18 are not permitted to create accounts or use the platform.</p>
        <p>
          We may use moderation systems, reports, and account reviews to enforce age restrictions and
          platform safety.
        </p>

        <h2>3. User Reporting</h2>
        <p>
          Users can report inappropriate behavior, harmful content, or safety concerns directly through
          the app or by contacting our support team.
        </p>
        <p>Reports are reviewed promptly, and appropriate enforcement action may include:</p>
        <ul>
          <li>Content removal</li>
          <li>Account suspension</li>
          <li>Permanent bans</li>
          <li>Reporting to legal authorities</li>
        </ul>

        <h2>4. Moderation &amp; Enforcement</h2>
        <p>We actively work to maintain platform safety through:</p>
        <ul>
          <li>Manual moderation review</li>
          <li>User reporting systems</li>
          <li>Content monitoring and enforcement tools</li>
          <li>Policy enforcement actions against violating accounts</li>
        </ul>

        <h2>5. Contact Information</h2>
        <p>
          If you have concerns regarding child safety or harmful content on Beetles, please contact:
        </p>
        <p>Email: support@beetlesdatingapp.com</p>
        <p>
          We are committed to cooperating with law enforcement and child protection organizations where
          legally required.
        </p>

        <h2>6. Compliance</h2>
        <p>
          This policy is designed to comply with Google Play Child Safety Standards and applicable
          platform safety requirements.
        </p>
      </article>
    </main>
  )
}

function SiteFooter() {
  return (
    <footer className="site-footer">
      <a className="footer-brand" href="#top" aria-label="Beetles home">
        <img className="footer-brand__logo" src={appIcon} alt="" />
      </a>
      <div className="footer-links">
        <a href="/privacy">Privacy Policy</a>
        <a href="/terms">Terms</a>
        <a href="/childsaftey">Child Safety</a>
      </div>
    </footer>
  )
}

function useRevealOnScroll() {
  useEffect(() => {
    const revealElements = Array.from(document.querySelectorAll<HTMLElement>('.reveal'))
    const revealGroups = new Map<Element, number>()

    revealElements.forEach((element) => {
      const group = element.closest('section') ?? document.body
      const step = revealGroups.get(group) ?? 0

      element.style.setProperty('--reveal-step', String(Math.min(step, 6)))
      revealGroups.set(group, step + 1)
    })

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      revealElements.forEach((element) => element.classList.add('is-visible'))
      return
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible')
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.18 },
    )

    revealElements.forEach((element) => observer.observe(element))

    return () => observer.disconnect()
  }, [])
}

function SectionIntro({
  id,
  eyebrow,
  title,
  body,
}: {
  id: string
  eyebrow: string
  title: string
  body: string
}) {
  return (
    <section className="section-intro section-pad" id={id} aria-labelledby={`${id}-title`}>
      <div className="section-copy centered">
        <AnimatedText as="p" className="eyebrow" delay={0} text={eyebrow} />
        <AnimatedText as="h2" id={`${id}-title`} delay={0.12} text={title} />
        <p>{body}</p>
      </div>
    </section>
  )
}

function AnimatedText({
  as: Element = 'h2',
  id,
  className,
  text,
  parts,
  delay = 0.08,
}: {
  as?: AnimatedTextTag
  id?: string
  className?: string
  text?: string
  parts?: AnimatedTextPart[]
  delay?: number
}) {
  const prefersReducedMotion = useReducedMotion()
  const textParts = parts ?? [text ?? '']
  const ariaLabel = textParts
    .map((part) => (typeof part === 'string' ? part : part.text))
    .join('')
    .replace(/\s+/g, ' ')
    .trim()

  return (
    <Element id={id} className={className} aria-label={ariaLabel}>
      <motion.span
        aria-hidden="true"
        className="blur-text"
        variants={blurTextContainer}
        custom={delay}
        initial={prefersReducedMotion ? 'visible' : 'hidden'}
        whileInView="visible"
        viewport={{ once: true, amount: 0.72 }}
      >
        {textParts.map((part, partIndex) => {
          const partText = typeof part === 'string' ? part : part.text
          const words = renderAnimatedWords(partText, `${partIndex}`)

          if (typeof part === 'object' && part.emphasis) {
            return <em key={`${partIndex}-emphasis`}>{words}</em>
          }

          return words
        })}
      </motion.span>
    </Element>
  )
}

function renderAnimatedWords(value: string, keyPrefix: string) {
  return value.split(/(\s+)/).map((token, index) => {
    if (token.trim() === '') {
      return token
    }

    return (
      <motion.span className="blur-text__word" variants={blurTextWord} key={`${keyPrefix}-${index}`}>
        {token}
      </motion.span>
    )
  })
}

function GlowField() {
  return (
    <div className="glow-field" aria-hidden="true">
      <span className="glow glow-one" />
      <span className="glow glow-two" />
      <span className="glow glow-three" />
    </div>
  )
}

function Icon({ name }: { name: IconName }) {
  return (
    <svg className={`line-icon line-icon-${name}`} viewBox="0 0 48 48" aria-hidden="true">
      {name === 'sun' && (
        <>
          <circle cx="24" cy="24" r="8" />
          <path d="M24 6v6M24 36v6M6 24h6M36 24h6M11.3 11.3l4.2 4.2M32.5 32.5l4.2 4.2M36.7 11.3l-4.2 4.2M15.5 32.5l-4.2 4.2" />
        </>
      )}
      {name === 'prompt' && (
        <>
          <path d="M12 14h24a4 4 0 0 1 4 4v12a4 4 0 0 1-4 4H23l-8 6v-6h-3a4 4 0 0 1-4-4V18a4 4 0 0 1 4-4Z" />
          <path d="M17 22h14M17 28h9" />
        </>
      )}
      {name === 'chat' && (
        <>
          <path d="M11 17a7 7 0 0 1 7-7h12a7 7 0 0 1 7 7v7a7 7 0 0 1-7 7h-8l-8 7v-7a7 7 0 0 1-3-6Z" />
          <path d="M18 20h12M18 26h8" />
        </>
      )}
      {name === 'pause' && (
        <>
          <circle cx="24" cy="24" r="17" />
          <path d="M19 17v14M29 17v14" />
        </>
      )}
      {name === 'match' && (
        <>
          <path d="M14 28c-4-5-4-11 0-15 4-3 9-2 10 3 1-5 6-6 10-3 4 4 4 10 0 15L24 38Z" />
          <path d="M18 24h12" />
        </>
      )}
      {name === 'leaf' && (
        <>
          <path d="M38 10C24 11 13 18 12 36c16-1 24-10 26-26Z" />
          <path d="M14 34c7-8 13-13 22-21" />
        </>
      )}
    </svg>
  )
}

export default App
