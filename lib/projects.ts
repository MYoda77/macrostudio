export type Project = {
  slug: string;
  name: string;
  type: string;
  year: string;
  tagline: string;
  role: string;
  cover: string[];
  stack: string[];
  summary: string;
  overview: string;
  challenge: string;
  highlights: string[];
  featured: boolean;
  /** Where the thing itself can be had, when it is public. Drawn under the highlights. */
  link?: { label: string; href: string };
  /** A second, quieter link to a page of this site, for when the thing is not open to everyone. Drawn after the first. */
  ask?: { label: string; href: string };
  /** A line of small print beside the link. */
  note?: string;
  /** A short recording of the thing at work, drawn beside the highlights. Nothing of it is fetched until it is played. */
  clip?: { src: string; poster: string; label: string; caption: string };
};

// EDIT: project copy is reconstructed from earlier work — check names, years, specifics.
export const PROJECTS: Project[] = [
  {
    slug: "deploygoat",
    name: "DeployGoat",
    type: "Product · Dev tooling",
    year: "2026",
    tagline: "Every stack on one screen, worst first.",
    role: "Design + build (solo)",
    cover: ["#111114", "#4478A6"],
    stack: ["React Native", "TypeScript", "Supabase", "Expo", "Kotlin"],
    summary:
      "An Android app for developers on Vercel and Supabase. It pairs each project with its database, alerts when a build fails, and redeploys or rolls back from the phone.",
    overview:
      "A failed build rarely waits until somebody is at a desk. DeployGoat puts every Vercel project and the Supabase database behind it on one phone screen, sorted by what needs attention, with the fix a fingerprint away.",
    challenge:
      "An app that holds the keys to production has to earn them. Its tokens stay in the phone's secure storage, nothing changes without a fingerprint, and the one server in the design is told as little as it can be.",
    highlights: [
      "A wall of stacks, worst first, with build logs that follow a running build line by line",
      "Push alerts within seconds of a failed build, through a relay that never holds a Vercel token",
      "Redeploy, roll back and SQL behind one confirm sheet and a fingerprint",
      "Self-hosted Supabase beside Supabase Cloud, on the same screens",
      "A home-screen widget in Kotlin, kept fresh by a background job the user turns on",
    ],
    featured: true,
    link: {
      label: "Get the Android beta",
      href: "https://deploygoat.dev/beta",
    },
    note: "DeployGoat is an independent app. It is not affiliated with Vercel or Supabase.",
    clip: {
      src: "/work/deploygoat.mp4",
      poster: "/work/deploygoat-poster.jpg",
      label:
        "A screen recording of DeployGoat: the list of stacks with a failed build at the top, that build's log at its first error, and the sheet that confirms a redeploy.",
      caption: "28 seconds, on the app's example account. No sound.",
    },
  },
  {
    slug: "deploypig",
    name: "DeployPig",
    type: "Product · Infrastructure",
    year: "2026",
    tagline: "Push to deploy, on a server you own.",
    role: "Design + build (solo)",
    cover: ["#111114", "#C2E70E"],
    stack: [
      "TypeScript",
      "Node.js",
      "React",
      "PostgreSQL",
      "Docker",
      "Traefik",
    ],
    summary:
      "A self-hosted platform that deploys web apps and runs their backends, behind one dashboard and one API. The deploy half runs today, on one server.",
    overview:
      "Renting a platform for every small app adds up, and one modest server can do the job. DeployPig is that server's control plane: push to a branch and the app is built, started, checked and put live, with a preview for every pull request and a rollback that builds nothing.",
    challenge:
      "A platform that runs other people's code and keeps their secrets has to be trusted. So a build or an app cannot reach the platform's database or its API, every secret in the database is encrypted with a key kept outside it, and a backup counts only once a restore from it has been done on purpose.",
    highlights: [
      "Git push to a live container, checked before it takes any traffic, with the release before it kept for rollback",
      "A preview of every pull request at an address of its own, on a network of its own, with settings of its own",
      "Sign-in by passkey only, so there is no password to steal",
      "Hourly encrypted backups off the server, to a key the server never holds",
      "It deploys its own console, and a copy of this site",
    ],
    featured: false,
    note: "In build. The backend half comes next: a database, REST and auth for each project.",
  },
  {
    slug: "taxflow-mtd",
    name: "TaxFlow MTD",
    type: "Product · Fintech",
    year: "2025",
    tagline: "Making Tax Digital, without the dread.",
    role: "Design + build (solo)",
    cover: ["#4478A6", "#C2E70E"],
    stack: ["React", "TypeScript", "Supabase", "Google Cloud Vision"],
    summary:
      "A UK Making-Tax-Digital app for small businesses — bank linking, receipt OCR and a compliant submission flow that people can actually follow.",
    overview:
      "TaxFlow turns HMRC's Making Tax Digital obligations into a workflow a non-accountant can complete. Bank feeds, receipt capture and quarterly submissions live in one place, styled with a light/dark design-token system so it stays calm under a lot of data.",
    challenge:
      "Tax software either overwhelms with accountant-grade complexity or oversimplifies until it's untrustworthy. The job was to make a regulated, high-stakes process feel legible without hiding what's really happening.",
    highlights: [
      "Open-banking-style account linking, prototyped against a custom sandbox (see MockBank)",
      "Receipt OCR moved from Tesseract.js to Google Cloud Vision for real-world accuracy",
      "Supabase storage migration for documents and evidence",
      "Light/dark theming built on an EightShapes design-token methodology",
    ],
    featured: true,
  },
  {
    slug: "authgallery",
    name: "AuthGallery",
    type: "Product · Design showcase",
    year: "2025",
    tagline: "Dribbble meets CodePen — for authentication UX.",
    role: "Design + build (solo)",
    cover: ["#C2E70E", "#111114"],
    stack: ["React", "TypeScript", "Design systems"],
    summary:
      "A community showcase for auth interfaces — 41 live exhibit components spanning 29 design styles and 21 authentication types.",
    overview:
      "Auth is the most-built, least-celebrated part of any product. AuthGallery treats it as a design subject in its own right: a browsable gallery where each exhibit is a real, interactive component, not a screenshot.",
    challenge:
      "Cataloguing auth patterns without it collapsing into a soup of near-identical login boxes. Every exhibit had to be distinct enough to teach something and consistent enough to compare.",
    highlights: [
      "41 distinct React exhibit components, each self-contained",
      "Coverage across 29 design styles and 21 auth types",
      "Full product requirements doc and a tracking spreadsheet to manage the matrix",
      "A structure that reads as a curated gallery, not a component dump",
    ],
    featured: true,
  },
  {
    slug: "wordforge",
    name: "WordForge",
    type: "Product · Privacy tooling",
    year: "2024",
    tagline: "A document editor you can actually own.",
    role: "Design + build (solo)",
    cover: ["#4478A6", "#111114"],
    stack: ["TipTap", "Yjs", "Supabase", "Claude API", "Docker"],
    summary:
      "A privacy-first, self-hostable document editor with real-time collaboration, an AI assistant and one-command Docker deployment.",
    overview:
      "WordForge is what a collaborative editor looks like when the person who owns the data is the person who wrote it. Real-time editing, an AI assistant and self-hosting, delivered as a complete product across four build phases.",
    challenge:
      "Real-time collaboration, AI and self-hosting each fight you individually — together they're a systems problem. The build had to stay coherent across 100+ source files without becoming a maze.",
    highlights: [
      "Real-time collaborative editing via Yjs on a TipTap core",
      "AI assistant powered by the Claude API",
      "One-command Docker self-hosting with CI/CD via GitHub Actions",
      "Delivered in four phases across 106 source files",
    ],
    featured: true,
  },
  {
    slug: "mockbank",
    name: "MockBank",
    type: "Tool · Dev sandbox",
    year: "2025",
    tagline: "Open Banking, faked convincingly.",
    role: "Build (solo)",
    cover: ["#C2E70E", "#4478A6"],
    stack: ["React", "Open Banking"],
    summary:
      "A React Open-Banking simulator built as a sandbox to develop and test bank-linking flows without touching a live financial API.",
    overview:
      "Building against real banking APIs is slow, rate-limited and risky. MockBank stands in for them — a faithful-enough simulator that let TaxFlow's linking flow be built and tested at speed.",
    challenge:
      "A mock is only useful if it's honest about the shapes and failure modes of the real thing. The value was in modelling the awkward states, not just the happy path.",
    highlights: [
      "Simulates account-linking and consent flows end to end",
      "Models real failure states, not just successes",
      "Became the dev backbone for TaxFlow's bank integration",
    ],
    featured: false,
  },
  {
    slug: "pinnacle-angling",
    name: "Pinnacle Angling",
    type: "Client · PWA",
    year: "2024",
    tagline: "A Welsh sea-angling business, now installable.",
    role: "Design + prototype",
    cover: ["#4478A6", "#C2E70E"],
    stack: ["PWA", "React", "Offline-first"],
    summary:
      "An installable progressive web app for a sea-angling business — catch log, tide data, community forum, shop and competitions.",
    overview:
      "Built with a friend running a Welsh sea-angling business who needed more than a Facebook page. The MVP brought the essentials of the sport — tides, catches, competitions and community — into one installable app.",
    challenge:
      "Anglers are often out of signal on a sea wall at 5am. Whatever was built had to be useful offline and light enough to trust on a phone at the water's edge.",
    highlights: [
      "Catch log, live tide data, forum, shop and competitions",
      "Installable, offline-first PWA architecture",
      "Scoped as a lean MVP prototype for a real small business",
    ],
    featured: false,
  },
  {
    slug: "tempo-workforce",
    name: "Tempo Workforce",
    type: "Product · Workforce",
    year: "2026",
    tagline: "Workforce management without the legacy baggage.",
    role: "Design + build (solo)",
    cover: ["#111114", "#C2E70E"],
    stack: ["React", "TypeScript", "Supabase", "PostgreSQL", "Stripe"],
    summary:
      "A web app that runs the rota, clocking, leave and timesheets for a warehouse, depot or factory. Built to replace ageing tools such as Astrow, and it installs on a phone from the browser.",
    overview:
      "Small warehouses and depots run their people on software from another decade, or on a spreadsheet and a wall chart. Tempo does that job on one screen: who is on shift, who has arrived, who is off, and what the week's hours come to. Managers plan at a desk. Everyone else uses a phone, or the shared screen by the door.",
    challenge:
      "Hours become pay, so the data has to be exactly right, and nobody may see what is not theirs. The rules sit in the database, not in the screens: each person reads only what their role and their site allow, a week signed off for payroll is locked, and a change to a pay rate or a role is recorded with who made it.",
    highlights: [
      "A weekly rota with saved templates, a minimum on shift for each department, and open shifts people can claim",
      "Clocking in at a shared kiosk with a PIN, or from a phone within a set distance of the site",
      "Leave counted in working days from the rota, with balances, carry-over and a view of the whole year",
      "Timesheets signed off week by week, then a payroll export in the Sage, Xero and BrightPay layouts",
      "Several sites under one login, each with its own people, shift times and backups",
      "Installs from the browser and sends push notifications, with no app store in between",
    ],
    featured: false,
    link: {
      label: "Open Tempo Workforce",
      href: "https://tempo.macrostudio.dev",
    },
    ask: { label: "Ask for an invitation", href: "/contact?invite=tempo" },
    note: "In testing ahead of launch, so a new site needs an invitation code. A web app that installs from the browser: choose Install, or on an iPhone Share, then Add to Home Screen.",
  },
];

export function getProject(slug: string): Project | undefined {
  return PROJECTS.find((p) => p.slug === slug);
}

export function getAdjacent(slug: string) {
  const idx = PROJECTS.findIndex((p) => p.slug === slug);
  if (idx === -1) return { prev: undefined, next: undefined };
  const prev = PROJECTS[(idx - 1 + PROJECTS.length) % PROJECTS.length];
  const next = PROJECTS[(idx + 1) % PROJECTS.length];
  return { prev, next };
}

export type Capability = {
  label: string;
  color: string;
  swatch: string;
  heading: string;
  items: [string, string][];
};

export const CAPS: Record<"design" | "dev", Capability> = {
  design: {
    label: "Design",
    color: "var(--blue)",
    swatch: "#4478A6",
    heading: "Make it clear, make it yours.",
    items: [
      ["Brand & identity", "logo · system"],
      ["Product & UI design", "figma"],
      ["Design systems", "tokens"],
      ["Prototyping", "interactive"],
    ],
  },
  dev: {
    label: "Development",
    color: "var(--green-ink)",
    swatch: "#C2E70E",
    heading: "Make it real, make it ship.",
    items: [
      ["Frontend engineering", "react · ts"],
      ["Backend & APIs", "node"],
      ["Databases & auth", "postgres · supabase"],
      ["Deployment & CI/CD", "ship"],
    ],
  },
};
