# Design

## Theme

Dark, cinematic, luxury-minimal. Near-black void (#090909) as the stage; light is scarce and deliberate — electric blue and violet appear as glow, spine, and punctuation, never as flood. Scene: a prospective client opens the site at night after a referral; the page should feel like the lights dimming before a keynote.

## Color

Strategy: **Restrained** — tinted dark neutrals + electric blue accent ≤10% of surface, violet as secondary glow. Reference: "Vercel pure-black monochrome" discipline with an Active-Theory glow budget.

| Token | Value | Role |
|---|---|---|
| `--color-void` | `#090909` | Body background |
| `--color-panel` | `#111111` | Raised surfaces |
| `--color-panel-2` | `#161616` | Higher surfaces |
| `--color-line` | `rgba(255,255,255,0.08)` | Hairline borders |
| `--color-ink` | `#f5f5f5` | Primary text |
| `--color-fog` | `rgba(255,255,255,0.68)` | Body/secondary text (AA on void) |
| `--color-mist` | `rgba(255,255,255,0.55)` | Small labels (AA large/labels) |
| `--color-electric` | `#4d7cff` | Accent: punctuation, spines, focus |
| `--color-violet` | `#8b5cf6` | Secondary glow only |

Rules: gray never sits on colored backgrounds; glows are radial and ≤0.2 opacity; no gradient text.

## Typography

Single family, committed range: **Bricolage Grotesque** (variable — weight + optical size). Chosen for voice: a grotesque with ink-trap character that reads handcrafted at display sizes and stays clean at text sizes via its optical-size axis. One family at strong weight/size contrast instead of a timid display+body pair.

- Hero display: `clamp(2.75rem, 7vw, 6rem)`, weight 700–800, line-height 1.0, letter-spacing -0.03em
- Section headings: `clamp(2rem, 4.5vw, 3.75rem)`, weight 700, line-height 1.08
- Body: 1rem/1.6, weight 400, `--color-fog`
- Labels/meta: 0.75rem, weight 500, `--color-mist`
- `text-wrap: balance` on h1–h3

## Layout

- Max content width 80rem (`max-w-7xl`), gutters `px-6` → `px-12`
- Section rhythm: `py-32` → `py-44`, varied by scene weight
- One dominant idea per fold; long scroll, deliberate pacing
- Hairline rules (1px, `--color-line`) as the primary separator; cards only where they are the true affordance (testimonials, form panel)
- No eyebrow/number scaffolding above sections; headings + copy carry context. The Process timeline is the single, earned numbered sequence on the site.

## Motion

- GSAP + ScrollTrigger for scroll choreography, Lenis smooth scroll, Framer Motion for accordion micro-interactions
- Easing: `power3.out` / `power4.out` (expo family); never linear, never bounce
- Materials: transform, opacity, masked line reveals, scrub-driven illumination, one pinned horizontal scene (Projects)
- `prefers-reduced-motion`: all entrances skipped (content visible by default), pinned scene falls back to vertical stack, preloader skipped, decorative loops disabled
- Preloader plays once per session (sessionStorage), never for reduced-motion users

## Components

- **Magnetic**: cursor-attracted wrapper for CTAs (strength 0.25–0.4, elastic return)
- **RevealText**: masked word-by-word heading reveal, power4.out, 0.035s stagger
- **Cursor**: dot + trailing ring, mix-blend-difference, contextual "View Case" label
- **SectionHead**: hairline rule + balanced heading (no eyebrow, no number)
- **Buttons**: pill; primary = white fill with gradient sweep on hover; secondary = hairline pill
- **Focus**: 2px `--color-electric` outline, 3px offset, on `:focus-visible` everywhere
