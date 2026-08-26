"use client";

import { useState } from "react";
import ProjectCard from "./ProjectCard";
import type { Project } from "@/lib/projects";

export default function WorkGrid({ projects }: { projects: Project[] }) {
  const cats = ["All", ...Array.from(new Set(projects.map((p) => p.type.split(" · ")[0])))];
  const [filter, setFilter] = useState("All");
  const shown = filter === "All" ? projects : projects.filter((p) => p.type.startsWith(filter));

  return (
    <>
      <div className="filterbar">
        {cats.map((c) => (
          <button key={c} className={`chip ${filter === c ? "on" : ""}`} onClick={() => setFilter(c)}>
            {c}
          </button>
        ))}
      </div>
      <div className="work-grid">
        {shown.map((p, i) => (
          <ProjectCard key={p.slug} p={p} delay={i * 60} />
        ))}
      </div>
    </>
  );
}
