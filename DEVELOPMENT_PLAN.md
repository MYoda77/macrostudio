# MacroStudio.dev — Development Plan

Working plan from the initial site review. Check items off as we go; add new ones as they come up.

## Open questions

All resolved for now:

- Email provider: **Resend**
- Social links: GitHub `MYoda77`, LinkedIn `zoltan-csete-376b92138`
- Analytics: **Vercel Analytics**
- Project imagery: keep colour-bar covers for now

---

## Phase 1 — Lead capture reliability (highest priority)

The contact form is the main job of this site — it currently can silently fail.

- [x] Replace `mailto:` submit in `components/ContactForm.tsx` with a real POST to `app/api/contact/route.ts`
- [x] Wire the route handler to an email provider (Resend)
- [x] Add client-side validation (required fields, email format) before submit
- [x] Add loading / success / error UI states to the form
- [x] Add a honeypot field + basic rate limiting on the API route to cut down spam
- [x] Fix dead social links on the contact page
- [ ] Set `RESEND_API_KEY` (and ideally a verified sending domain) in Vercel project env vars — see `.env.example`

## Phase 2 — SEO & site infrastructure ✅

- [x] `app/robots.ts`
- [x] `app/sitemap.ts` (home, work index, each case study, studio, contact)
- [x] `app/icon.tsx` / `app/apple-icon.tsx` (generated bracket-mark favicon + app icon)
- [x] `app/opengraph-image.tsx` so links shared on social/Slack/etc. render a real card
- [x] JSON-LD structured data (`ProfessionalService`) on the root layout
- [x] Move Hanken Grotesk + JetBrains Mono from CSS `@import` to `next/font/google` (Archivo Expanded kept as `@import` — not available via `next/font`)

## Phase 3 — Polish & accessibility ✅

- [x] `aria-pressed` / clearer `aria-label` on the theme toggle button
- [x] Skip-to-content link for keyboard users
- [x] Focus trap + `Escape`-to-close on the mobile menu
- [x] Custom `not-found.tsx` for the root and `/work/[slug]`
- [x] `loading.tsx` for routes that could benefit from a suspense fallback
- [x] Check colour contrast of the lime green accent (`--green`) against light background text uses

## Phase 4 — Growth features

- [x] Newsletter signup in the footer — real feature, posts to `app/api/newsletter/route.ts` → Resend contacts (optionally into a segment via `RESEND_SEGMENT_ID`)
- [x] Blog / insights section — `app/blog` + `lib/posts.ts`, one placeholder post (`hello-world`) marked for editing/removal, wired into sitemap + footer nav
- [x] Testimonials section scaffolded (`lib/testimonials.ts` + `components/Testimonials.tsx`) — intentionally renders nothing until real quotes are added, so no fabricated client quote can ship
- [ ] "How we engage" / pricing-model page — **needs your input**, didn't want to invent pricing/engagement terms for a real business
- [ ] Calendly or Cal.com embed — **needs your real booking link**

## Housekeeping (lower priority, do opportunistically)

- [x] `.env.example` once the contact API introduces env vars
- [x] Add Vercel Analytics (`@vercel/analytics`)
- [x] Working ESLint setup (`eslint@8` + `eslint-config-next@14`, pinned to match the installed Next version — `next lint`'s auto-scaffold defaults to the latest `eslint-config-next`, which needs `eslint@9` and conflicts)
- [x] Basic GitHub Actions CI (`.github/workflows/ci.yml` — `npm ci` + `lint` + `build` on push/PR to `main`; no secrets needed since the Resend-backed routes are dynamic, not statically executed at build time)
- [ ] **Upgrade Next.js from 14.2.5** — `npm audit` currently flags a **critical** advisory bundle on this version (incl. unauthenticated RCE on Windows-hosted servers and in the Image Optimization API). This is no longer just a "nice to have" — should be scheduled soon as its own task since it's a breaking major-version jump (14 → 16).

---

## Log

- 2026-08-27 — Plan created from initial full-site review.
- 2026-12-03 — Phase 1 done: contact form now posts to `app/api/contact/route.ts` (Resend, honeypot, basic rate limit, validation, loading/success/error states); real GitHub/LinkedIn links; Vercel Analytics added; `.env.example` added. Flagged Next.js 14.2.5 has a critical `npm audit` advisory bundle — needs its own upgrade task.
- 2026-12-03 — Fixed hero heading bug: the green `built` highlight bled into the line above on narrow viewports (tight `line-height: 0.95` + inline background using font ascent/descent) — fixed with a dedicated `line-height: 1.3` on `.h1 .g em`.
- 2026-12-03 — Phase 2 done: `robots.ts`, `sitemap.ts`, generated `icon.tsx`/`apple-icon.tsx`/`opengraph-image.tsx` (bracket-mark brand), JSON-LD `ProfessionalService` data, Hanken Grotesk + JetBrains Mono moved to `next/font/google`. Hit a Next/`@vercel/og` bug where `ImageResponse` routes fail to build on Windows paths containing spaces (this OneDrive path) — fixed by setting `export const runtime = "edge"` on the three image routes.
- Heads up from user: a separate app called **deploygoat** will be pushed to this same repo (`github.com/MYoda77/macrostudio.git`) soon — review it once it lands.
- 2026-12-03 — Phase 3 done: skip-to-content link + `<main id="main-content">` wrapper; theme toggle now exposes `aria-pressed`/a clearer label; mobile menu is a proper `role="dialog"` with focus trap, `Escape`-to-close, focus return to the trigger, and `inert` when closed; custom `app/not-found.tsx` (root) and `app/work/not-found.tsx` (case-study-specific, via a pass-through `app/work/layout.tsx`); root `app/loading.tsx` fallback; darkened light-mode `--green-ink` from `#7f9a00` to `#5e7600` (was ~3.1:1 against `--paper`, below WCAG AA's 4.5:1 for small text — now ~5:1). All verified in-browser with the dev server.
- 2026-12-03 — Phase 4 (partial, by design): newsletter signup (real, via Resend), blog scaffold with one placeholder post, empty-safe testimonials component. Pricing-model page and Calendly embed intentionally skipped — need real business decisions/links from you rather than invented content.
- 2026-12-03 — Full-site error scan: fixed an ESLint false positive (`react/jsx-no-comment-textnodes` on the `// [ design + development ]` hero text), set up a working ESLint config pinned to Next 14 (the stock `next lint` scaffold pulls `eslint-config-next@16` which needs `eslint@9` and conflicts), and browser-verified every route (home, work, case studies, studio, contact, blog, blog post, 404s) plus the contact/newsletter error paths and the mobile menu's focus trap/Escape/focus-return — all clean, no console errors.
