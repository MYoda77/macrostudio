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

          <div className="proj-cover">
            {p.cover.map((c, i) => (
              <i key={i} style={{ background: c }} />
            ))}
          </div>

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
            <ul>
              {p.highlights.map((h, i) => (
                <li key={i}>{h}</li>
              ))}
            </ul>
          </div>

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
