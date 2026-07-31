# Design

Recorded from the shipped build, not from intentions. Where this document and
the code disagree, the code is right and this file is stale.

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
| `--accent` | `#FF5A1F` | Fills, strokes, canvas nodes, focus rings. | 6.4:1 |
| `--accent-text` | `#FF5A1F` | Accent glyphs on dark. | 6.4:1 |
| `--accent-on` | `#0A0A0A` | Glyphs sitting on the accent. | 15.2:1 on accent |
| `--accent-deep` | `#D8410F` | Hover for accent fills. |  |
| `--signal` | `#22C55E` | Availability dot and form success **only**. Never decorative. | 8.6:1 |

Chosen in review over Acid `#D8FF3E` and Ultramarine `#4D5EFF`. Editing the four
accent values re-themes the whole site including the canvas, which reads
`--accent` at runtime and watches for changes.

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

Two things follow from this that are easy to break:

- The canvas cannot read CSS variables, so it samples `--accent` and `--bone`
  and re-reads them on a `MutationObserver` watching `data-theme`. A new
  canvas colour must be sampled the same way or it will be wrong in one theme.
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
| `--text-display` | `clamp(2.75rem, 9vw, 6rem)` | 0.9 | −0.035em |
| `--text-title` | `clamp(2rem, 5.2vw, 3.75rem)` | 0.95 | −0.03em |
| `--text-lead` | `clamp(1.125rem, 1.6vw, 1.5rem)` | 1.45 | −0.015em |
| `.kicker` | `0.6875rem` | — | 0.18em, uppercase |

Body measure is capped by `.measure` (68ch). Display is capped at 6rem.

### Layout

- `.gutter` — `padding-inline: clamp(1.25rem, 5vw, 5rem)`. The only horizontal
  inset in the system; every section uses it.
- 12-column grid at `lg`, single column below. Sections pair a 4–5 column
  heading block against a 6–7 column content block, offset rather than centred.
- Separation is by **hairline rule and whitespace**, never by card. There are no
  boxed cards on the page; the one bordered grid (tech stack) is a single
  bordered container split by 1px gaps, not four floating cards.
- Section rhythm: `py-24 sm:py-36`, with more space above a heading than below.

### Easing

`--ease-out-expo` `cubic-bezier(0.16, 1, 0.3, 1)` for movement,
`--ease-out-quart` `cubic-bezier(0.25, 1, 0.5, 1)` for opacity and colour.

## Motion

One orchestrated system, not scattered hover effects.

| Behaviour | Where | Notes |
|---|---|---|
| Vector-field canvas | Hero | Spring lattice; pointer displaces nodes and heats their links toward the accent. Neighbour-indexed links (linear, not O(n²)), DPR capped at 2, wider spacing under 640px, RAF paused by IntersectionObserver and on tab blur. |
| Word-mask reveal | All headings | Per-word `overflow:hidden` slide-up on a 55ms stagger. |
| Rise | Everything else | Opacity + 1.5rem translate on a per-block delay. |
| Velocity marquee | Capability ticker | Speed and skew driven by scroll velocity; reverses with scroll direction. |
| Button feedback | All CTAs | Colour transition, the arrow stepping forward on hover, and a press state. Deliberately small — see below. |
| Custom cursor | Global | Bone dot plus lagging ring, `mix-blend-difference`, grows over interactive targets. Fine pointers only. |
| Cursor rest pulse | Global | A ring expands out of the centre dot once the pointer has been still for `IDLE_DELAY` (1400ms). Any movement — including scrolling — cancels it instantly. |
| Spotlight | Tech stack panels | Accent radial tint following the pointer via CSS custom properties — no React state per frame. |
| Lenis | Global | Weighted scroll; owns in-page anchor navigation. |

### Removed on purpose

Buttons used to follow the cursor magnetically. That was cut, and should not come
back without a reason: it is the most template-like interaction in this category,
it moves the target away from where the visitor aimed (worst on the form's submit
and near screen edges), and each instance held a window `pointermove` listener
plus a RAF loop that never idled — seven of them across the page. The distinctive
motion is the canvas, the marquee and the live brief; the buttons do not need to
compete with it.

### The two rules that keep this safe

1. **Content is visible by default.** Every hidden start state is scoped to
   `html.js`, added by an inline script in `src/app/layout.tsx` that runs before
   the body parses *and only when `IntersectionObserver` exists*. Without JS, or
   without the observer, nothing is hidden — the static HTML is fully readable.
   The `useInView` hook must therefore initialise to `false` unconditionally;
   anything environment-dependent there breaks hydration.
2. **`prefers-reduced-motion` is a real path, not a token gesture.** It disables
   the canvas, Lenis, the cursor, the marquee, and magnetics at the JS level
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
`sections`, the canvas in `canvas`.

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
- Canvas is `aria-hidden`; the marquee's duplicated track is `aria-hidden`.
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
