# Beetles Landing Page

![Beetles Landing Page Preview](src/assets/new-hero-optmized.webp)

Beetles is a **slow dating** landing page focused on intentional connection, calm UX, and App Store friendly positioning.  
Built with **React**, **TypeScript**, and **Vite**.

## Why Beetles feels different (Experience)

This section (`.experience-section` in `App.tsx`) introduces the “Experience” area with the headline **Why Beetles feels different** and the line: *A calmer way to meet people, designed around real connection.* A short gold accent divider sits under the title.

The main content is a **comparison board** (`comparison-board`) that pairs **typical dating apps** with **Beetles** in three side‑by‑side cards, each with icon badges, titles, and supporting copy:

1. **Endless swiping** — *Too many choices, not enough connection.* → **One introduction a day** — *Quality over quantity. Real people, not crowds.*
2. **Small talk that goes nowhere** — *Hard to start. Easy to lose interest.* → **Start with a shared prompt** — *Real context. Better conversations.*
3. **Pressure to reply fast** — *Notifications, timers, and expectations.* → **Respond when you’re ready** — *No pressure. Just real connection.*

Copy and image paths for these rows are defined in the `comparisonCards` array in `App.tsx` (icons under `src/assets/icons/`). The board uses a two‑column label row (muted “Typical dating apps” vs Beetles logo), then each row is a `comparison-card` with a centered arrow between the two sides. Styles live under `.experience-section`, `.comparison-board`, and related classes in `App.css`.

## Tech stack

- React
- TypeScript
- Vite
- Framer Motion / Motion
- CSS

## Project structure

```txt
.
├─ public/
├─ src/
│  ├─ assets/
│  ├─ components/        (optional — create as the UI grows)
│  ├─ pages/             (optional — create if you split routes/pages)
│  ├─ App.tsx
│  ├─ App.css
│  ├─ index.css
│  └─ main.tsx
├─ README.md
└─ package.json
```

## Local setup

```bash
npm install
npm run dev
npm run build
```
