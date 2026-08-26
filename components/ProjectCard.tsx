import Link from "next/link";
import type { Project } from "@/lib/projects";

export default function ProjectCard({ p, delay = 0 }: { p: Project; delay?: number }) {
  return (
    <Link href={`/work/${p.slug}`} className="card reveal" style={{ transitionDelay: `${delay}ms` }}>
      <div className="top">
        <span>{p.type}</span>
        <span>{p.year}</span>
      </div>
      <div className="bar">
        {p.cover.map((c, i) => (
          <i key={i} style={{ background: c }} />
        ))}
      </div>
      <h4>{p.name}</h4>
      <div className="tl">{p.tagline}</div>
      <p>{p.summary}</p>
      <div className="tags">
        {p.stack.slice(0, 3).map((s) => (
          <span key={s}>{s}</span>
        ))}
      </div>
      <span className="go">Read case study →</span>
    </Link>
  );
}
