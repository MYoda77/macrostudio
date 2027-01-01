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
- [x] Set `RESEND_API_KEY` (and ideally a verified sending domain) in Vercel project env vars — see `.env.example` (per commit history: "Rebuild the preview with the form settings now on Vercel")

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
- [x] ~~`loading.tsx` for routes that could benefit from a suspense fallback~~ — added, then removed (see log: it broke 404 status codes)
- [x] Check colour contrast of the lime green accent (`--green`) against light background text uses

## Phase 4 — Growth features

- [x] Newsletter signup in the footer — real feature, posts to `app/api/newsletter/route.ts` → Resend contacts (optionally into a segment via `RESEND_SEGMENT_ID`)
- [x] Blog / insights section — `app/blog` + `lib/posts.ts`, one placeholder post (`hello-world`) marked for editing/removal, wired into sitemap + footer nav
- [x] Testimonials section scaffolded (`lib/testimonials.ts` + `components/Testimonials.tsx`) — intentionally renders nothing until real quotes are added, so no fabricated client quote can ship
- [x] "How we engage" / pricing-model page — `/engage`, three models (fixed-scope / day rate / retainer), no prices shown (quoted after a call)
- [x] Cal.com booking link — real inline embed (`components/BookCall.tsx`), toggled against the message form on `/contact` via `components/ContactPanel.tsx`. Set `NEXT_PUBLIC_CAL_LINK` once you have a real Cal.com event (see `.env.example`) — until then the embed just spins on a loading state, same caveat as before, now surfaced differently.

## Housekeeping (lower priority, do opportunistically)

- [x] `.env.example` once the contact API introduces env vars
- [x] Add Vercel Analytics (`@vercel/analytics`)
- [x] Working ESLint setup — flat config (`eslint.config.mjs`), `eslint@9` + `eslint-config-next@16`, matching the Next.js 16 upgrade
- [x] Basic GitHub Actions CI (`.github/workflows/ci.yml` — `npm ci` + `lint` + `build` on push/PR to `main`; no secrets needed since the Resend-backed routes are dynamic, not statically executed at build time)
- [x] **Upgrade Next.js from 14.2.5 to 16.5.0** (+ React 19, ESLint 9 flat config) — resolves the critical `npm audit` advisory bundle. See log below for what broke and how it was fixed.
- [x] **Move the project off OneDrive.** New location: `H:\Programming\MacroStudio.Dev`. The current path (`C:\Users\coast\OneDrive\AI projects\WebDev and AppDev\MacroStudio.dev\macrostudio`) has caused real build breakage twice — both from spaces in the OneDrive-synced folder names: `@vercel/og`'s Node font loader (`TypeError: Invalid URL`, Phase 2) and `@next/codemod`'s `execSync` call during the Next 16 upgrade (truncated the path at "AI projects"). Moving clears both root causes and gets OneDrive's background sync out of the way of `node_modules`/`.next`. After moving: re-clone or copy the folder (preserving `.git`), reinstall (`npm install`), confirm `.env.local` survived the move (it's git-ignored so a plain copy is needed, not a git operation), and re-run `npm run lint && npm run build` to confirm nothing path-dependent broke.

## Phase 5 — Post-launch, now that the site handles real data

- [x] Privacy policy page — `/privacy`, plain-language, scoped to what this site actually does (contact form via Resend, newsletter via Resend, Cal.com booking, cookie-less Vercel Analytics, one first-party `theme` cookie). Linked from the footer and sitemap.
- [x] Email deliverability check — `macrostudio.dev` is verified in Resend (confirmed via dashboard screenshot). `CONTACT_FROM_EMAIL` was still falling back to the shared `onboarding@resend.dev` sender — switched the default/fallback to `MacroStudio.dev <hello@macrostudio.dev>` in `.env.local`, `.env.example`, and `app/api/contact/route.ts`'s fallback. **Still needs**: (1) update `CONTACT_FROM_EMAIL` in Vercel's Production env vars to match, (2) your Resend dashboard is flagging "legacy infrastructure" with a one-click **Activate Resend Forge** upgrade for better deliverability — worth doing, I can't trigger it myself (dashboard-only action).
- [x] Automated smoke tests (Playwright) in CI — `e2e/` covers nav + page titles, `/engage`'s booking CTA, 404 status codes (`/work/<bad>`, `/blog/<bad>`, unmatched routes — the exact thing that silently broke earlier), sitemap/robots content, contact & newsletter form validation + honeypot hiding + graceful failure without a Resend key, theme persistence, and the mobile menu's focus trap/Escape/inert behaviour. Runs via `npm run test:e2e` locally and as a CI step (`.github/workflows/ci.yml`) against the already-built app, no secrets required.
- [x] Performance pass — self-hosted the display font via `next/font/local`. Turned out to be a real, standing bug, not just an optimisation: the `@import url("...family=Archivo+Expanded...")` had been requesting a Google Fonts family that **does not exist** — confirmed via a direct request, which returns a hard `400: Font family not found`. "Archivo Expanded" was never a real family; it's the `wdth=125` ("Expanded") width-axis instance of the `Archivo` variable font. Downloaded the correct static instances (weights 500/600/700/800) directly from Google's font-serving API into `assets/fonts/` (with an `OFL.md` attribution per the SIL license), wired them up via `next/font/local` in `app/layout.tsx`, and pointed `--display` at the new CSS variable. Verified in-browser: the external font request is completely gone (previously always failed, in every environment — not just the ad-blocked test browser we kept seeing it in) and headings now render in the actual intended typeface for the first time.
- [ ] Real content — project imagery (none yet; the empty cover block on case study pages is removed), more blog posts, a real testimonial once available. Needs your input/assets, not something to fabricate.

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
- 2026-12-03 — GitHub Actions CI added (`.github/workflows/ci.yml`).
- 2026-12-03 — **Next.js upgrade: 14.2.5 → 16.5.0** (React 18→19, ESLint 8→9). Committed a local checkpoint first, then ran `npx @next/codemod@canary upgrade latest`. It crashed partway through (the `next-lint-to-eslint-cli` step shells out without quoting the path, truncates at the space in "AI projects" — same bug class as the OG-image one from Phase 2), but the earlier steps (version bumps, `cache-components-instant-false`, etc.) had already applied. Finished the rest manually:
  - Stripped the `export const instant = false;` opt-outs the codemod added everywhere (errors unless `cacheComponents` is actually enabled, which it isn't here).
  - Made `RootLayout` async and `await cookies()` (now async in Next 15+).
  - Made the `/work/[slug]` and `/blog/[slug]` pages + their `generateMetadata` async and `await params` (now `Promise<{slug: string}>`) — without this, pages still rendered correctly but silently fell back from SSG to fully dynamic rendering.
  - Replaced `.eslintrc.json` with a flat `eslint.config.mjs`, changed the `lint` script from `next lint` (now broken in v16) to `eslint .`.
  - Removed the `runtime = "edge"` override on the icon/OG routes — Next 16 fixed the Windows-path bug that required it, and edge runtime is now deprecated anyway. They're back to being statically generated (`○`).
  - Set `turbopack.root` in `next.config.mjs` to stop Turbopack from tripping over an unrelated `package.json` at the Windows user home directory.
  - Verified with `npm run lint`, `npm run build`, and a full browser pass (`next start`) across every route, the contact/newsletter forms, and 404s — all clean. `npm audit` now reports 0 vulnerabilities.
- 2026-12-03 — Fixes from reviewer feedback on `site-update` before merge:
  - **Removed `app/loading.tsx`.** It wrapped every route in a Suspense boundary, which made Next commit the HTTP response with a `200` status (serving the loading shell) before an in-page `notFound()` call (e.g. `/work/<bad-slug>`) could resolve — so missing project/post pages rendered the not-found UI but answered `200` instead of `404`. Root-level unmatched routes were unaffected (resolved at the router before any rendering starts). Verified with `curl -w "%{http_code}"`: `/work/<bad-slug>` and `/blog/<bad-slug>` now correctly return `404`.
  - **Sitemap/canonical domain mismatch.** `metadataBase`, the JSON-LD `url`, `robots.ts`'s `sitemap` field, and `sitemap.ts`'s `BASE_URL` all pointed at the apex `macrostudio.dev`, but the live site serves from `www.macrostudio.dev`. Updated all four to `https://www.macrostudio.dev`. (Email addresses like `hello@macrostudio.dev` are unaffected — mail domains don't take a `www` prefix.)
  - **Vercel env vars — needs manual check, not code.** I can't access the Vercel dashboard from here. Before merging, confirm these are set for the `macrostudio` project's **Production** environment (see `.env.example`): `RESEND_API_KEY` (required — without it both forms return a friendly 500), `CONTACT_TO_EMAIL`, `CONTACT_FROM_EMAIL` (must be a verified Resend sender/domain), and optionally `RESEND_SEGMENT_ID` for the newsletter.
- 2026-12-04 — Pulled in everything merged to `main` since: DeployGoat case study, the enquiry email redesign (`lib/enquiry-email.ts` — branded HTML + plain-text email, strips titles like "Mr"/"Dr" for the reply-button first name, escapes all user input), and anti-autofill attributes on both honeypot fields (`data-1p-ignore`, `data-lpignore`, `data-bwignore`, `data-protonpass-ignore`, renamed field names) so password managers don't fill the spam trap. Re-verified `npm run lint` + `npm run build` clean, and confirmed on the live site that DeployGoat and the newsletter form are showing correctly. Only remaining open items are the two Phase 4 ones below that need your input.
- 2026-12-04 — Phase 4 finished: added `/engage` ("How we engage") with three cards — fixed-scope project, day rate, retainer — no prices shown by choice (quoted after a call), a 3-step "what happens next" strip, and a "Book a call" CTA against a placeholder Cal.com link (`BOOKING_URL` in `app/engage/page.tsx` — swap for your real username once you have a Cal.com account). Added "Engage" to the main nav between Studio and Contact, and to the sitemap. Browser-verified at both mobile and desktop widths.
- 2026-12-07 — Reviewed and merged two branches you'd pushed: `feat/cal-booking` (real Cal.com embed — `components/BookCall.tsx` + `components/ContactPanel.tsx` toggle "Book a call" / "Send a message" on `/contact`, driven by `NEXT_PUBLIC_CAL_LINK`) and `contact-address` (swapped the displayed contact email from `hello@macrostudio.dev` to `macrostudio.dev@pm.me`, which actually receives mail). `contact-address` had branched off an older commit, so a straight diff against `main` looked like it deleted the whole `/engage` page — it didn't; a proper 3-way merge applied cleanly and only touched the one real line. Follow-up consistency fixes: pointed `/engage`'s "Book a call" CTA at `/contact` (which now has the real inline widget) instead of the old placeholder external link, and updated the `CONTACT_TO_EMAIL` fallback in `app/api/contact/route.ts` + `.env.example` to match the new address. Re-verified lint/build/browser clean; the Cal.com embed itself just spins until `NEXT_PUBLIC_CAL_LINK` points at a real account.
