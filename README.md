# Beetles Landing Page

![Beetles landing page preview](docs/preview.webp)

Beetles is a calm social app for meeting people nearby through shared interests: make friends, or look for a partner, without endless swiping.
This is the marketing site, built with **React**, **TypeScript**, **Vite** and **Motion**, implemented from the Figma file *Friendzy UI Kit, Beetleapp* (frame "Landing D, Inspo, Desktop 1440").

## Sections

| Section | File | Notes |
| --- | --- | --- |
| Nav | `src/components/SiteNav.tsx` | Sticky, compacts with a blurred background on scroll |
| Hero | `src/sections/Hero.tsx` | Word by word headline reveal, floating cards with idle drift and scroll parallax |
| Word band | `src/sections/WordBand.tsx` | Endless marquee that speeds up and reverses with scroll velocity |
| Two ways in | `src/sections/TwoWays.tsx` | Make Friends and Search Partners phone tiles with depth parallax |
| Small posts | `src/sections/SmallPosts.tsx` | Voice notes, Questions, Polls and Plans |
| Real life | `src/sections/RealLife.tsx` | Photo zig zag with zoom out on scroll |
| From hello to a plan | `src/sections/Steps.tsx` | Four steps with drawn rules and popping numbers |
| Premium | `src/sections/Premium.tsx` | Free vs Premium table and price tile |
| Final CTA | `src/sections/FinalCta.tsx` | Animated WebGL honey shader background, phones rise on scroll |
| Footer | `src/components/SiteFooter.tsx` | Product and Legal links, oversized wordmark |

All App Store buttons link to the live listing: https://apps.apple.com/ca/app/beetles-app/id6767211172 (see `src/lib/links.ts`).

## Shader background

`src/components/HoneyShader.tsx` is a WebGL2 port of the core of Figma's first party "Moving gradient" shader fill (domain warped Perlin noise, OKLab colour blending and satin lighting), tuned to the honey palette. It renders at reduced resolution, caps at 30 fps, pauses when off screen or in a background tab, shows a still frame for `prefers-reduced-motion`, and falls back to a CSS gradient when WebGL2 is unavailable.

## Motion

Motion helpers live in `src/lib/motion.ts` (variants, `useParallax`) and `src/components/motion.tsx` (`Stagger`, `AnimatedHeading`, `Parallax`). The app is wrapped in `MotionConfig reducedMotion="user"`, and every scroll linked effect is disabled when the visitor prefers reduced motion.

## Legal pages

| Route | Source |
| --- | --- |
| `/privacy` | `src/content/legal/privacy.html` |
| `/terms` | `src/content/legal/terms.html` |
| `/cookies` | `src/content/legal/cookies.html` |
| `/childsaftey` | `src/pages/ChildSafetyContent.tsx` |

The privacy, terms and cookie pages are generated from the October 23, 2025 drafts (`.docx`). Word list numbers were resolved with LibreOffice and baked in, so section numbers match the documents' own cross references. The drafts still contain blanks (contact email, mailing address, the privacy "Last Updated" date); fill them in directly in the HTML files above. Vercel rewrites for these routes are in `vercel.json`.

## Project structure

```txt
src/
  assets/figma/     artwork exported from the Figma file
  components/       brand pieces, nav, footer, tiles, shader, motion components
  content/legal/    generated legal documents
  lib/              links, layout and motion helpers
  pages/            landing and legal pages
  sections/         landing page sections
  App.tsx           routing by pathname
```

## Accessibility and cookie consent

The site targets WCAG 2.2 AA. Automated checks (axe-core, Lighthouse) are not a certification; see the manual review list in the pull request.

- **Skip links and pause control:** first stops in the tab order are "Skip to main content" and "Pause animations" (`src/components/SkipLinks.tsx`). The pause switch (`src/lib/motionPreference.ts`) stops the word band, shader, floating cards and scroll effects. It is in memory only. The OS "reduce motion" setting is honoured too. Use `useReducedMotion` from `src/lib/motionPreference`, not Motion's own hook.
- **Fonts are self-hosted** (`@fontsource-variable`), so visiting the site contacts no third party.
- **Cookie consent** uses [vanilla-cookieconsent](https://github.com/orestbida/cookieconsent) (MIT), configured in `src/lib/consent.ts` and themed in `src/consent.css`. The site sets no cookies today. Categories: necessary (always on), analytics and marketing (off until accepted). "Cookie settings" in the footer reopens the choices.
- **Adding analytics or ads later:** do not add a `<script>` tag. Register the loader so it only runs after consent, and update the category text in `consent.ts` (it currently says nothing is loaded):

```ts
import { onCategory } from './lib/consent'
onCategory('analytics', () => { /* load the analytics script here */ })
```

The banner text is interface copy, not policy text. Have the attorney confirm it matches the Cookie Policy.

## Local setup

```bash
npm install
npm run dev
npm run build
```
