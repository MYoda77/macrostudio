# MacroStudio.dev

The studio site as a **Next.js 14 (App Router) + TypeScript** project — converted from the single-file prototype into a real, deployable tree.

## Run it

```bash
npm install
npm run dev        # http://localhost:3000
```

```bash
npm run build && npm start   # production
```

No environment variables are required to run. Fonts load from Google Fonts via `app/globals.css`.

## Structure

```
app/
  layout.tsx            Root layout — reads the theme cookie, mounts Nav + Footer + ScrollReveal
  globals.css           The entire design-token system + component styles
  page.tsx              Home
  work/page.tsx         Work index (renders the client-side filter)
  work/[slug]/page.tsx  Case study — statically generated per project, own <title>/description
  studio/page.tsx       About the studio
  contact/page.tsx      Enquiry form
components/
  Nav.tsx               (client) active-link state, mobile menu, theme toggle
  ThemeToggle           lives inside Nav
  BracketMark.tsx       the [M] SVG mark
  HeroMark.tsx          (client) triggers the assemble animation on mount
  WorkGrid.tsx          (client) discipline filter
  ContactForm.tsx       (client) mailto form
  ScrollReveal.tsx      (client) IntersectionObserver, re-runs on route change
  Eyebrow / Halves / ProjectCard / ContactBand / Footer   (server)
lib/
  projects.ts           Project data, types, capabilities, helpers
```

## How the theme works (no flash of wrong theme)

1. The toggle writes a `theme` cookie (`dark` / `light`) and flips `<html class="dark">`.
2. On every request, `app/layout.tsx` reads that cookie **server-side** and sets the class during SSR — so the correct theme is painted on first byte, no flicker.
3. All colours are CSS custom properties in `globals.css`; `:root` is light, `html.dark` overrides. This is the same token approach you use elsewhere, so it's easy to extend.

## Things to personalise (search for `// EDIT`)

- **Project copy** in `lib/projects.ts` — reconstructed from earlier work; check names, years, specifics.
- **Contact** in `components/ContactForm.tsx` — currently a `mailto:`; swap for Formspree / Resend / a route handler.
- Email, GitHub/LinkedIn links, availability line, and the Studio origin story.

## Booking (Cal.com)

The Contact page offers two first-class paths behind a toggle: **Book a call**
(an inline [Cal.com](https://cal.com) calendar) or **Send a message** (the form).

Set `NEXT_PUBLIC_CAL_LINK` in `.env` to your Cal.com link — everything after
`cal.com/`, e.g. `macrostudio/intro-call`. Create the matching event type in the
Cal.com dashboard first. The embed is themed to the studio brand (lime accent)
and sits on the dark contact section; `components/BookCall.tsx` also accepts
`theme="light"` for reuse on a light surface.

## Suggested next steps

- Add real project imagery to the case-study covers (swap the colour bars for `next/image`).
- Add `app/opengraph-image.tsx` for share cards.
- Move fonts to `next/font/google` to self-host and drop the CSS `@import`.
- Wire the contact form to a route handler at `app/api/contact/route.ts`.
