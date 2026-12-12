# Design

Recorded from the shipped build, not from intentions. Where this document and
the code disagree, the code is right and this file is stale.

## Redesign direction (branch `redesign/editorial`)

Settled with the user on 2026-12-12 and built on this branch. The sections below
were updated to match.

- **Product.** A small senior team that designs, builds and then runs custom
  software for established companies.
- **Character.** Exact, plain, unhurried.
- **World.** A workshop at night: warm bone on near-black, one molten accent
  (`#FF5A1F`, unchanged), hairline rules. Tokens in `globals.css` stay.
- **Moment.** Real work is the hero. A large framed preview of shipped
  projects (Terresta, Pour an Ocean, GreyNote) with a quiet switcher, rising
  from the bottom of the first screen. Proof instead of decoration; the lattice
  canvas is retired.
- **Signature.** The live status dot, and mono labels that name a value (for
  example the project count beside "Work" in the nav).
- **Neighbours.** Factory (#EF6F2E) and basement.studio (#FF4D00) also pair
  Geist with an orange accent, so Codart stands apart through composition and
  real work, not palette.

### Layout

- Hero: a large left-aligned headline over the full width, the lead and two
  actions directly under it, then the work preview below running past the fold.
- Order: Hero → Agentic delivery (Forward) → Commitments → Services → Work →
  Process → Stack → FAQ → Contact. Agentic delivery is the marketing lead, so it
  sits directly under the hero and first in the nav.
- Copy budget: about 1,000 words of prose across the page. Bodies are one or two
  sentences; anything longer is shown (the workflow demo) or tucked behind an
  interaction (services expand on tap).
- 12-column grid at `lg`, hairlines and whitespace instead of cards, one framed
  object per screen at most.

### Type and motion

- Geist for display and body, Chivo Mono for labels that name a value.
  Display up to 5.5rem on wide screens, weights 500–600, sentence case.
- One entrance on load (fade and rise), word reveals on section titles, colour
  and surface changes on hover. No loops except the live status dot and the
  workflow demo, which cycles only while in view.

## Direction contract

The contract is carried in the emitted markup as an HTML comment at the top of
`src/app/page.tsx`, so it survives the production build. In short:

**A software company's site should be evidence, not a brochure.** It refuses the
agency template — stock hero, three feature cards, logo wall, testimonials — and
substitutes a surface that is itself demonstrably well built. Codart has no case
studies yet, so craft carries the proof that content cannot.

Mode: **Persuade**. Visitor success is a qualified enquiry.

## Tokens

All tokens live in one `@theme` block in `src/app/globals.css`. There is no
second source of colour anywhere in the project.

### Colour

Two themes over one token set. Every colour in the project resolves through the
variables below, which is why adding light was a second block of values rather
than a rewrite. **Never hard-code a colour in a component** — that is the rule
that keeps both themes working.

Dark is the design's home: warm bone on five layered near-blacks, one hot accent,
one signal green. Light is the same warm family read the other way round — paper
instead of bone, warm near-black instead of white — not a mechanical inversion.

**Dark theme** (`:root`), contrast against `--ink-900`:

| Token | Value | Role | Contrast |
|---|---|---|---|
| `--bone` | `#F0EDE6` | Headlines, primary text. Warm, never pure white. | 17.1:1 |
| `--bone-dim` | `#A8A49B` | Body copy, secondary text. | 8.0:1 |
| `--bone-faint` | `#807D77` | Mono labels, placeholders. **This is the floor** — it carries small text and may not be dimmed further. | 4.8:1 |
| `--ink-950` | `#050505` | Page floor. |  |
| `--ink-900` | `#0A0A0A` | Default surface (contact section). |  |
| `--ink-800` | `#0F0F0F` | Raised panels. |  |
| `--ink-700` | `#161616` | Footer wordmark, hover fills. |  |
| `--ink-600` | `#232323` | Every hairline and border. |  |
| `--ink-500` | `#333230` | Input underlines, inactive rules. |  |
| `--accent` | `#FF5A1F` | Fills, strokes, focus rings. | 6.4:1 |
| `--accent-text` | `#FF5A1F` | Accent glyphs on dark. | 6.4:1 |
| `--accent-on` | `#0A0A0A` | Glyphs sitting on the accent. | 15.2:1 on accent |
| `--accent-deep` | `#D8410F` | Hover for accent fills. |  |
| `--signal` | `#22C55E` | Availability dot and form success **only**. Never decorative. | 8.6:1 |

Chosen in review over Acid `#D8FF3E` and Ultramarine `#4D5EFF`. Editing the four
accent values re-themes the whole site.

**Light theme** (`[data-theme="light"]`), contrast against its `--ink-950`
`#FAF8F3`:

| Token | Value | Ratio |
|---|---|---|
| `--bone` | `#1A1815` | 16.3:1 |
| `--bone-dim` | `#55514A` | 7.3:1 |
| `--bone-faint` | `#6E6960` | 5.1:1 |
| `--ink-950 … --ink-500` | `#FAF8F3` → `#C2BAA8` | — |
| `--accent` | `#FF5A1F` (fills only) | 2.9:1 — **cannot carry text** |
| `--accent-text` | `#B8330A` | 5.5:1 |
| `--accent-on` | `#0A0A0A` | unchanged — the orange button keeps dark text in both themes |
| `--signal` | `#15803D` | darkened; the dark theme's green fails on paper |

The accent split matters most here: `#FF5A1F` on paper is only 2.9:1, so fills
and glyphs genuinely diverge. Anything with a letter in it uses `--accent-text`.

### Theme mechanics

`<html data-theme>` is the single source of truth, set by a blocking inline
script in `<head>` (`src/lib/theme.ts`) before the body parses — so the first
paint is already correct and there is no flash. Resolution order: an explicit
saved choice in `localStorage`, then the OS preference, then dark.

`ThemeToggle` subscribes to that attribute with `useSyncExternalStore` rather
than holding its own copy, so there is no second decision to drift out of sync
and no `setState` in an effect. It reports `"unknown"` on the server and renders
a same-sized placeholder until hydration, because the server cannot know which
theme a visitor will get.

One thing follows from this that is easy to break:

- The swap cross-fades because most elements carry `transition-colors`. Under
  `prefers-reduced-motion` the global override makes it instant, which is
  correct.

**Colour strategy: restrained, with one committed region.** Neutrals plus a
single accent everywhere, except the closing band above the footer where the
accent owns the full bleed. Accent is never scattered as decoration.

### Type

- **Geist** (`--font-sans`) — display and body. Neo-grotesque, variable weight.
- **Chivo Mono** (`--font-mono`) — the same face the reference uses. Restricted
  to labels that name a value, a duration, or an identifier: the `.kicker`
  class, process step numbers and durations, the tech stack, form field labels.
  Mono is never used as a costume for "technical".

Both self-hosted through `next/font` — no external request, no layout shift.

Scale is fluid with no breakpoint jumps:

| Token | Clamp | Line height | Tracking |
|---|---|---|---|
| `--text-display` | `clamp(2.75rem, 7vw, 5.5rem)` | 0.9 | −0.035em |
| `--text-title` | `clamp(2rem, 5.2vw, 3.75rem)` | 0.95 | −0.03em |
| `--text-lead` | `clamp(1.125rem, 1.6vw, 1.5rem)` | 1.45 | −0.015em |
| `.kicker` | `0.75rem` | — | none, sentence case |

Body measure is capped by `.measure` (68ch). Display is capped at 5.5rem.
Negative tracking is only for text 24px and up.

### Layout

- `.gutter` — `padding-inline: clamp(1.25rem, 5vw, 5rem)`. The only horizontal
  inset in the system; every section uses it.
- 12-column grid at `lg`, single column below. Sections pair a 4–5 column
  heading block against a 6–7 column content block, offset rather than centred.
- Separation is by **hairline rule and whitespace**, never by card. The framed
  objects are the hero's work preview (a browser frame over real screenshots,
  with a toggle-button switcher), the agentic workflow log panel, and the tech
  stack, a single bordered container split by 1px gaps.
- Desktop nav links show from `xl` (1280px); below that the menu button opens
  the overlay, because six links crowd the wordmark at 1024px.
- Section rhythm: `py-24 sm:py-36`, with more space above a heading than below.

### Easing

`--ease-out-expo` `cubic-bezier(0.16, 1, 0.3, 1)` for movement,
`--ease-out-quart` `cubic-bezier(0.25, 1, 0.5, 1)` for opacity and colour.

## Motion

One orchestrated system, not scattered hover effects.

| Behaviour | Where | Notes |
|---|---|---|
| Work preview | Hero | Screenshots cross-fade (opacity, 500ms) when a project is picked in the switcher. Only the first image preloads. |
| Word-mask reveal | All headings | Per-word `overflow:hidden` slide-up on a 55ms stagger. |
| Rise | Everything else | Opacity + 1.5rem translate on a per-block delay. |
| Button feedback | All CTAs | Colour transition, the arrow stepping forward on hover, and a press state. |
| Magnetic pull | Solid buttons | Up to ~10px toward a mouse pointer. Element-local pointer handlers writing CSS variables; the transition eases it. No window listener, no RAF loop. |
| Agentic workflow demo | Forward | Tabs for the four stages. Each stage shows the task the agents were given, then its log types out line by line (650ms) and ends on the engineer's call; a mono status reads "running" then "done". Cycles stages only while in view, pauses on hover, stops once a visitor picks a stage. Labelled "Illustration". Grounding the agent in a concrete task follows Linear's agent-in-an-issue pattern. |
| Services expand | Services, below `lg` | The tapped row opens its detail with a `grid-template-rows` transition; desktop keeps the hover index and side panel. |
| Work tilt | Work thumbnails | Up to 5° toward a mouse pointer, element-local. |
| Reading progress | Header | A 1px accent line along the header's bottom edge, scaled to scroll position. Written straight to the element, never through React state. |
| Process rail | Process | Completed stages stay lit, so the rail fills as you scroll. |
| Human / Machine | Home, fixed bottom centre | Mono pill. Machine opens a full-screen view of the page as `llms.txt` (built by `src/lib/llms.ts` from the content module, also served statically at `/llms.txt`), with a link to the raw file. Escape or Human closes it. Idea from basement.studio's Human / Machine switch. |
| Cursor | Global | The native arrow and pointing hand, recoloured to the accent with a dark outline (SVG `cursor` values). Fine pointers only; keyword fallbacks. |
| Lenis | Global | Weighted scroll; owns in-page anchor navigation. |

### Removed on purpose

The bone dot plus lagging ring cursor was replaced: it read as an effect rather
than a pointer. The native shapes keep their meaning and carry the brand colour.

The redesign also retired the vector-field canvas, the velocity marquee, the
cursor's idle pulse and the Spotlight wash on the stack panels: decoration that
looped or glowed without explaining anything. Real work now carries the hero.

### The two rules that keep this safe

1. **Content is visible by default.** Every hidden start state is scoped to
   `html.js`, added by an inline script in `src/app/layout.tsx` that runs before
   the body parses *and only when `IntersectionObserver` exists*. Without JS, or
   without the observer, nothing is hidden — the static HTML is fully readable.
   The `useInView` hook must therefore initialise to `false` unconditionally;
   anything environment-dependent there breaks hydration.
2. **`prefers-reduced-motion` is a real path, not a token gesture.** It disables
   Lenis and the workflow demo's typing at the JS level, drops the magnetic
   pull and tilt in CSS
   (each hook returns early) *and* forces every start state to its final value in
   CSS. Content stays fully reachable.

### Scrollbars

Styled from `--bone` via `color-mix`, so one definition covers both themes: a
slim inset pill at 18% opacity, 38% under the pointer, on a transparent track.
`scrollbar-width`/`scrollbar-color` cover Firefox and modern Chrome; the
`::-webkit-scrollbar` rules cover older WebKit.

### Nested scrolling

Lenis takes over the wheel for the whole page, so **any scrollable element
nested in the page needs `data-lenis-prevent`** or a gesture inside it will
scroll the page instead. The project-details textarea carries it, plus
`overscroll-contain` so reaching its end does not chain to the page. Add both to
any future scrollable panel.

## Components

Primitives live in `src/components/ui`, page chrome in `chrome`, sections in
`sections`.

**Button variants are a closed set** (`solid`, `outline`, `onAccent`). Colours
are never passed in through `className`: Tailwind orders utilities of the same
property in the stylesheet rather than by attribute order, so an external colour
silently loses to the variant's own. The same trap applies to `display` — use
`max-sm:hidden`, not a bare `hidden`, against a base that sets `inline-flex`.

## Accessibility

Targets WCAG 2.2 AA and currently meets it:

- Zero contrast failures across every rendered text node, verified against
  computed styles rather than by eye.
- Every input has a real `<label>`; the radio pills keep native inputs in the
  DOM so arrow-key navigation and grouping work as standard.
- Failed validation moves focus to the first invalid control — in an effect, so
  the attributes have actually committed.
- Accordion uses `aria-expanded`/`aria-controls` with `inert` on collapsed
  panels, animated by `grid-template-rows` so it neither snaps nor traps focus.
- Focus ring is `--accent-text` at 2px with 3px offset, globally.
- The hero switcher uses toggle buttons with `aria-pressed`; screenshots that
  are not showing are `aria-hidden`.
- Skip link to `#main`.

## Brand assets

The wordmark is Geist Semibold with a **square** molten dot — not a typographic
period. That square is the one brand shape and it must match everywhere:

- `src/components/ui/Wordmark.tsx` renders it in the app. The dot is sized in
  `em` (0.185em ≈ 0.26 × cap height, 0.09em gap), so nav, footer and legal pages
  all stay identical at any size.
- `public/brand/*.svg` are the same mark with the type outlined to paths — no
  font dependency, so they render correctly anywhere:
  - `logo.svg` — word in `currentColor`, dot in molten. Use this by default.
  - `logo-white.svg` — bone `#F0EDE6`, for dark backgrounds.
  - `logo-grey.svg` — `#A8A49B`, for muted placements.
  - `logo-dark.svg` — `#161616`, for light backgrounds.
- `src/app/icon.svg` is the favicon: a "C" and the same square dot on the page
  floor colour, with the mark filling the tile so it survives a 16px render.

They were generated by instantiating the Geist variable font at weight 600 and
outlining the glyphs. If the wordmark ever needs regenerating, that is the
method — do not trace it by hand or set it as live `<text>`.

## What is not real yet

`src/content/site.ts` marks these explicitly. Nothing on the page invents a
client, a metric, a testimonial, or an award. Section 07 now carries real work,
grouped as Live / In production / Private, with links only on what is public.

- Address and social handles are absent by design.
