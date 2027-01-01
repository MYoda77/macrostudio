import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Eyebrow from "@/components/Eyebrow";
import ContactBand from "@/components/ContactBand";
import { PROJECTS, getProject, getAdjacent } from "@/lib/projects";

export function generateStaticParams() {
  return PROJECTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const p = getProject(slug);
  if (!p) return { title: "Project not found" };
  return { title: p.name, description: p.summary };
}

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const p = getProject(slug);
  if (!p) notFound();
  const { prev, next } = getAdjacent(slug);

  // Where the thing itself can be had. Beside a clip it sits under the highlights, in their column.
  const out = (p.link || p.ask || p.note) && (
    <div
      className="reveal"
      style={{
        marginTop: 36,
        display: "flex",
        flexWrap: "wrap",
        alignItems: "center",
        gap: "14px 24px",
      }}
    >
      {p.link && (
        <a
          className="btn-solid"
          href={p.link.href}
          target="_blank"
          rel="noopener noreferrer"
        >
          {p.link.label} ↗
        </a>
      )}
      {p.ask && (
        <Link className="btn-ghost" href={p.ask.href}>
          {p.ask.label} →
        </Link>
      )}
      {p.note && (
        <p
          style={{
            color: "var(--muted)",
            fontSize: ".88rem",
            maxWidth: "52ch",
          }}
        >
          {p.note}
        </p>
      )}
    </div>
  );

  return (
    <div className="page">
      <section className="proj-hero">
        <div className="wrap">
          <Link className="back" href="/work">
            ← All work
          </Link>
          <Eyebrow blue>{p.type}</Eyebrow>
          <h1>{p.name}</h1>
          <p className="tl">{p.tagline}</p>

          <div className="proj-meta reveal">
            <div>
              <b>Role</b>
              {p.role}
            </div>
            <div>
              <b>Year</b>
              {p.year}
            </div>
            <div>
              <b>Type</b>
              {p.type}
            </div>
            <div>
              <b>Stack</b>
              {p.stack.join(" · ")}
            </div>
          </div>

          <div className="proj-body">
            <div className="reveal">
              <h3>Overview</h3>
              <p>{p.overview}</p>
            </div>
            <div className="reveal">
              <h3>The challenge</h3>
              <p>{p.challenge}</p>
            </div>
          </div>

          <div className="hl reveal">
            <h3>What went into it</h3>
            {p.clip ? (
              // The highlights and the clip side by side; under about 800 pixels the clip goes below.
              <div
                style={{
                  display: "flex",
                  flexWrap: "wrap",
                  alignItems: "flex-start",
                  gap: "36px 56px",
                }}
              >
                <div style={{ flex: "1 1 420px", minWidth: 0 }}>
                  <ul>
                    {p.highlights.map((h, i) => (
                      <li key={i}>{h}</li>
                    ))}
                  </ul>
                  {out}
                </div>
                <figure
                  style={{
                    margin: 0,
                    flex: "0 0 auto",
                    width: "min(100%, 264px)",
                  }}
                >
                  <video
                    controls
                    muted
                    loop
                    playsInline
                    preload="none"
                    poster={p.clip.poster}
                    aria-label={p.clip.label}
                    style={{
                      display: "block",
                      width: "100%",
                      height: "auto",
                      aspectRatio: "1080 / 2340",
                      border: "1.6px solid var(--ink)",
                      background: "#0E1218",
                    }}
                  >
                    <source src={p.clip.src} type="video/mp4" />
                  </video>
                  <figcaption
                    style={{
                      marginTop: 10,
                      fontFamily: "var(--mono)",
                      fontSize: ".72rem",
                      color: "var(--muted)",
                    }}
                  >
                    {p.clip.caption}
                  </figcaption>
                </figure>
              </div>
            ) : (
              <ul>
                {p.highlights.map((h, i) => (
                  <li key={i}>{h}</li>
                ))}
              </ul>
            )}
          </div>

          {!p.clip && out}

          <div className="proj-nav">
            {prev && <Link href={`/work/${prev.slug}`}>← {prev.name}</Link>}
            {next && <Link href={`/work/${next.slug}`}>{next.name} →</Link>}
          </div>
        </div>
      </section>
      <ContactBand />
    </div>
  );
}
