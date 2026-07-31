# codart.in

Landing page for Codart — *Engineering the Future.*

Next.js 16 (App Router) · TypeScript · Tailwind v4 · deployed to Vercel.
Every route is statically prerendered; there is no server rendering per request
and no database.

## Running it

```bash
npm install && npm run dev
```

`npm run build` produces the production build, `npm run lint` runs ESLint.

## The three files you will actually edit

| File | What lives there |
|---|---|
| `src/content/site.ts` | **Every string on the site.** Copy, services, process, FAQ, form options, and the project list. Edit here, not in components. |
| `src/app/globals.css` | Every design token, for both themes. Changing the four `--accent` values re-themes the whole site, canvas included. |
| `src/lib/contact.ts` | The contact form's only connection to the outside world. |

## Themes

Dark and light, toggled from the nav. `<html data-theme>` is the source of truth,
set by a blocking inline script before first paint, so there is no flash. The
choice persists in `localStorage`; with no saved choice the site follows the OS
and falls back to dark.

Everything resolves through the CSS variables in `globals.css`. **Do not
hard-code a colour in a component** — it will be wrong in one of the two themes.
The canvas is the one exception and it samples the variables at runtime.

## Wiring up the contact form

The form depends on `submitEnquiry` in `src/lib/contact.ts` and nothing else, so
pointing it at your backend means editing one function.

By default it `POST`s JSON to `NEXT_PUBLIC_CONTACT_ENDPOINT`:

```json
{
  "name": "Priya Nair",
  "email": "priya@acme.co",
  "phone": "+91 98765 43210",
  "company": "Acme Logistics",
  "message": "…",
  "consent": true,
  "source": "codart.in",
  "submittedAt": "2026-07-31T09:12:00.000Z"
}
```

`name`, `email` and `phone` are required, as is `consent` (the checkbox above
the submit button — it is sent as `true` so you have a record of permission
alongside the enquiry). `company` and `message` are optional and omitted when
blank. Phone validation is deliberately permissive — it only
checks for 7–15 digits, because rejecting a real international number is worse
than accepting a malformed one. The honeypot field is stripped before sending
and never reaches the backend. A non-2xx response, a
network failure, or a 15-second timeout all surface an inline error with a
`mailto:hello@codart.in` fallback, so a lead is never lost to a broken endpoint.

Set the variable in `.env.local` for development and in the Vercel project
settings for production. **With it unset the form fails cleanly** and shows the
email fallback — which is the intended behaviour until the backend is wired.

## Deploying

1. Push the repo and import it into Vercel — the defaults are correct.
2. Add `NEXT_PUBLIC_CONTACT_ENDPOINT` under project environment variables.
3. Add `codart.in` and `www.codart.in`, with `www` redirecting to the apex.
4. Move DNS from Hostinger to Vercel. **Do this last**, once you have approved
   the preview URL.

## Brand assets

`public/brand/` holds the wordmark with the type outlined to paths, so it needs
no font to render: `logo.svg` (word in `currentColor` — the one to reach for),
plus `logo-white.svg`, `logo-grey.svg` and `logo-dark.svg`. `src/app/icon.svg`
is the favicon.

Inside the app the wordmark is `src/components/ui/Wordmark.tsx`, which draws the
same square molten dot in `em` units so every placement matches.

## Project screenshots

Work thumbnails live in `public/work/` and are referenced by the `image` field
on each entry in `work.groups`. Roughly 16:9 is ideal — they are cropped to that
from the **top** edge, so put the interesting part of the page at the top. Any
entry without an `image` renders the Codart mark instead of leaving a gap.

## Before launch

- [ ] Add address and social handles in `src/content/site.ts` (the footer and the
      JSON-LD both read from there).
- [ ] Point `NEXT_PUBLIC_CONTACT_ENDPOINT` at the real backend and send a test
      enquiry.
- [ ] Add an Alchemy screenshot to `public/work/` and set `image` on its entry
      in `work.groups`. Until then it falls back to the Codart mark.

## Notes for whoever works on this next

`DESIGN.md` records the design system as built. Two things there are load-bearing
and easy to break by accident:

- Hidden animation start states are scoped to `html.js`, set by an inline script
  in `src/app/layout.tsx`. This is what keeps the page readable without
  JavaScript. `useInView` must initialise to `false` unconditionally — making it
  environment-dependent breaks hydration.
- Button colours come from the variant, never from a passed-in `className`.
  Tailwind orders same-property utilities in the stylesheet, so an external
  colour loses silently. Add a variant instead.
