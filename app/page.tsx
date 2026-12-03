import Link from "next/link";
import Eyebrow from "@/components/Eyebrow";
import HeroMark from "@/components/HeroMark";
import Halves from "@/components/Halves";
import ProjectCard from "@/components/ProjectCard";
import Testimonials from "@/components/Testimonials";
import ContactBand from "@/components/ContactBand";
import { PROJECTS } from "@/lib/projects";

const STEPS: [string, string, string][] = [
  [
    "01",
    "Define",
    "We get clear on who it's for and the one job it has to do — before a single screen is drawn.",
  ],
  [
    "02",
    "Design",
    "Interface and system designed in the open, prototyped early, decided with you rather than presented at you.",
  ],
  [
    "03",
    "Build & ship",
    "Engineered as production code from day one — typed, tested and deployed on a pipeline you keep.",
  ],
];

export default function HomePage() {
  const featured = PROJECTS.filter((p) => p.featured);
  return (
    <div className="page">
      <section className="hero">
        <div className="wrap">
          <div className="hero-inner">
            <div className="hero-grid">
              <div>
                <Eyebrow blue>Design &times; Development studio</Eyebrow>
                <h1 className="h1" style={{ marginTop: 18 }}>
                  <span className="a">Designed</span> to last,
                  <br />
                  <span className="g">
                    <em>built</em> to ship.
                  </span>
                </h1>
                <p className="lede">
                  MacroStudio is an independent product studio.{" "}
                  <strong>
                    We design the thing and write the code that runs it
                  </strong>{" "}
                  — one team, blank canvas to deployed build.
                </p>
                <div className="cta">
                  <Link className="btn-solid" href="/contact">
                    Start a project →
                  </Link>
                  <Link className="btn-ghost" href="/work">
                    See the work
                  </Link>
                </div>
              </div>
              <div className="hero-art">
                <HeroMark size={128} />
                <span className="cap">{"// [ design + development ]"}</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="strip">
        <div className="wrap">
          <span>
            <b>Based</b> Cardiff, UK
          </span>
          <span>
            <b>Stack</b> React · TypeScript · Node · Postgres
          </span>
          <span>
            <b>For</b> fintech · tools · early products
          </span>
          <span>
            <b>Status</b> available — Q1 2027
          </span>
        </div>
      </div>

      <section className="sec">
        <div className="wrap">
          <div className="sec-head reveal">
            <Eyebrow>What we do</Eyebrow>
            <h2>Two halves of the same build.</h2>
            <p>
              Most projects get handed between a designer and a developer and
              lose something in the gap. Here there&apos;s no gap — one studio
              owns both sides.
            </p>
          </div>
          <Halves />
        </div>
      </section>

      <section className="sec" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <div className="sec-head reveal">
            <Eyebrow blue>Selected work</Eyebrow>
            <h2>Things we&apos;ve designed and shipped.</h2>
          </div>
          {/* Four featured projects sit two by two: three across would leave the fourth alone on a row. */}
          <div
            className="work-grid"
            style={featured.length === 4 ? { gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 380px), 1fr))" } : undefined}
          >
            {featured.map((p, i) => (
              <ProjectCard key={p.slug} p={p} delay={i * 80} />
            ))}
          </div>
          <div style={{ marginTop: 28 }}>
            <Link className="btn" href="/work">
              View all work →
            </Link>
          </div>
        </div>
      </section>

      <Testimonials />

      <section className="sec" style={{ background: "var(--ink-soft)" }}>
        <div className="wrap">
          <div className="sec-head reveal">
            <Eyebrow>How we work</Eyebrow>
            <h2>Three moves, no handoffs.</h2>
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
        </div>
      </section>

      <ContactBand />
    </div>
  );
}
