import { motion, type Variants } from 'motion/react'
import { AnimatedHeading, Stagger } from '../components/motion'
import { easeOut } from '../lib/motion'

const steps = [
  { title: 'Pick your interests', body: 'Coffee, hiking, live music, books. Your feed starts from what you like.' },
  { title: 'Join the conversation', body: 'Answer questions, vote in polls, react to moments nearby.' },
  { title: 'Talk in chat', body: 'Text or send a voice note. Chat is free for everyone.' },
  { title: 'Meet at a plan', body: 'Join a small plan in a public place, or make your own.' },
]

const step: Variants = {
  hidden: { opacity: 0, y: 26 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: easeOut } },
}

const rule: Variants = {
  hidden: { scaleX: 0 },
  visible: { scaleX: 1, transition: { duration: 0.9, ease: easeOut } },
}

const number: Variants = {
  hidden: { scale: 0, rotate: -40 },
  visible: { scale: 1, rotate: 0, transition: { type: 'spring', stiffness: 320, damping: 18, delay: 0.15 } },
}

export function Steps() {
  return (
    <section className="section" aria-labelledby="steps-title">
      <div className="container section-stack section-stack--tight">
        <AnimatedHeading id="steps-title" className="display-lg" lines={[['From hello'], ['to a real plan.']]} />
        <Stagger className="steps" stagger={0.12} amount={0.3}>
          {steps.map((item, index) => (
            <motion.div className="step" key={item.title} variants={step}>
              <motion.span className="step__rule" variants={rule} aria-hidden="true" />
              <motion.span className="step__number" variants={number}>
                {index + 1}
              </motion.span>
              <h3 className="step__title">{item.title}</h3>
              <p className="step__body">{item.body}</p>
            </motion.div>
          ))}
        </Stagger>
      </div>
    </section>
  )
}
