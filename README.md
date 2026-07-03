# Duo

Portfolio and agency site for two brothers who design and develop premium websites. The site itself is the proof of craft — every scroll, transition, and interaction demonstrates what a client's money buys.

## Tech Stack

- **Framework** — Next.js 15 (App Router)
- **Language** — TypeScript
- **Styling** — Tailwind CSS v4
- **Animation** — Framer Motion, GSAP
- **Smooth scroll** — Lenis
- **3D / WebGL** — Three.js, React Three Fiber, Drei

## Project Structure

```
app/
  globals.css       # Global styles
  layout.tsx        # Root layout
  page.tsx          # Main page (all sections composed here)

components/
  sections/         # Page sections (Hero, About, Services, Process, Projects, WhyUs, Testimonials, Stack, FAQ, Contact)
  three/            # WebGL / particle effects
  Cursor.tsx        # Custom cursor
  Nav.tsx           # Navigation
  Preloader.tsx     # Entry animation
  SmoothScroll.tsx  # Lenis wrapper
  Magnetic.tsx      # Magnetic hover effect
  RevealText.tsx    # Text reveal animation
  SectionHead.tsx   # Section heading component
  Footer.tsx

lib/
  motion.ts         # Shared animation variants
```

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start dev server |
| `npm run build` | Production build |
| `npm run start` | Start production server |
| `npm run lint` | Lint codebase |

## Design Principles

- **The site is the portfolio.** Every interaction demonstrates the craft being sold.
- **Scroll is the narrative.** Sections are scenes; the page is paced like a film.
- **Motion earns its frame.** 60fps or it doesn't ship — exponential ease-outs, choreographed entrances.
- **Expensive means considered, not loud.** Whitespace and restraint carry the luxury.

## Accessibility

- WCAG AA contrast on all informational text
- Full `prefers-reduced-motion` support — content is readable with zero animation
- Keyboard navigable with visible focus indicators
- Custom cursor and WebGL are progressive enhancements — touch and low-power devices get a complete experience
