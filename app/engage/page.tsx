import type { Metadata } from "next";
import Link from "next/link";
import Eyebrow from "@/components/Eyebrow";
import ContactBand from "@/components/ContactBand";

export const metadata: Metadata = {
  title: "How we engage",
  description:
    "Three ways to work with MacroStudio — fixed-scope project, day rate, or a retainer. Quoted after a short call.",
};

// EDIT: swap for your real Cal.com booking link once you've set one up.
const BOOKING_URL = "https://cal.com/macrostudio/intro-call";

const MODELS: {
  tag: string;
  name: string;
  body: string;
  bestFor: string;
}[] = [
  {
    tag: "For a defined build",
    name: "Fixed-scope project",
    body: "You know what you need built — an MVP, a feature, a redesign. We scope it on a short call, quote a fixed price, and deliver in milestones you can see land.",
    bestFor: "Best for: a clear brief, a defined deadline.",
  },
  {
    tag: "For work that's still taking shape",
    name: "Day rate",
    body: "No full spec yet, or the ground keeps shifting — common with a stuck project or a fast-moving build. We agree a day rate and get hands-on, billed for the days worked.",
    bestFor: "Best for: a rough idea, a stuck project, momentum over a fixed target.",
  },
  {
    tag: "For ongoing work after launch",
    name: "Retainer",
    body: "Already shipped and need a continued design-and-build partner — new features, fixes, the odd fire. A standing block of days each month, booked ahead.",
    bestFor: "Best for: teams who've launched and don't want to re-onboard a new dev every time.",
  },
];

const STEPS: [string, string, string][] = [
  [
    "01",
    "Call",
    "Book straight in or just send the form — either way, we talk through what you're making and where you're stuck.",
  ],
  [
    "02",
    "Scope + quote",
    "A defined build gets a fixed quote. Something still taking shape gets a day rate. Either way, no surprise invoices.",
  ],
  [
    "03",
    "Build & ship",
    "Engineered as production code from day one, delivered milestone by milestone or day by day, whichever we agreed.",
  ],
];

export default function EngagePage() {
  return (
    <div className="page">
      <section className="sec" style={{ paddingTop: 64 }}>
        <div className="wrap">
          <div className="sec-head">
            <Eyebrow blue>How we engage</Eyebrow>
            <h2>Three ways in, one way of working.</h2>
            <p>
              Pick whichever fits where you are — pricing is always quoted after a short call, never guessed
              at upfront.
            </p>
          </div>
          <div className="engage-grid">
            {MODELS.map((m) => (
              <div className="engage-card reveal" key={m.name}>
                <span className="tag">{m.tag}</span>
                <h3>{m.name}</h3>
                <p>{m.body}</p>
                <span className="for">{m.bestFor}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="sec" style={{ paddingTop: 0, background: "var(--ink-soft)" }}>
        <div className="wrap">
          <div className="sec-head reveal">
            <Eyebrow>What happens next</Eyebrow>
            <h2>Three steps, no surprises.</h2>
          </div>
          <div className="steps">
            {STEPS.map(([n, h, p]) => (
              <div className="step reveal" key={n}>
                <span className="n">{n}</span>
                <h4>{h}</h4>
                <p>{p}</p>
              </div>
            ))}
          </div>
          <div className="cta" style={{ marginTop: 32 }}>
            <a className="btn-solid" href={BOOKING_URL} target="_blank" rel="noopener noreferrer">
              Book a call →
            </a>
            <Link className="btn-ghost" href="/contact">
              Or send the form
            </Link>
          </div>
        </div>
      </section>

      <ContactBand />
    </div>
  );
}
