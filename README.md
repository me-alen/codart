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
| `src/content/site.ts` | **Every string on the site.** Copy, services, process, FAQ, form options. Edit here, not in components. |
| `src/app/globals.css` | Every design token. Changing the four `--accent` values re-themes the whole site, canvas included. |
| `src/lib/contact.ts` | The contact form's only connection to the outside world. |

## Wiring up the contact form

The form depends on `submitEnquiry` in `src/lib/contact.ts` and nothing else, so
pointing it at your backend means editing one function.

By default it `POST`s JSON to `NEXT_PUBLIC_CONTACT_ENDPOINT`:

```json
{
  "name": "Priya Nair",
  "email": "priya@acme.co",
  "company": "Acme Logistics",
  "projectType": "web",
  "budget": "15-40",
  "timeline": "quarter",
  "message": "…",
  "source": "codart.in",
  "submittedAt": "2026-07-31T09:12:00.000Z"
}
```

`projectType` is one of `web | mobile | ai | cloud | other`. The honeypot field
is stripped before sending and never reaches the backend. A non-2xx response, a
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

## Before launch

- [ ] Replace `work.items` in `src/content/site.ts` with real projects, or delete
      the `<Work />` section from `src/app/page.tsx`. It currently ships as a
      clearly-labelled placeholder and must not go live claiming work it cannot
      name.
- [ ] Add phone, address and social handles in `src/content/site.ts` (the footer
      and the JSON-LD both read from there).
- [ ] Add a logo asset if you want one — the wordmark is currently set in type.
- [ ] Point `NEXT_PUBLIC_CONTACT_ENDPOINT` at the real backend and send a test
      enquiry.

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
