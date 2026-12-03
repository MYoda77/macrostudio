import type { Metadata } from "next";
import Eyebrow from "@/components/Eyebrow";
import Halves from "@/components/Halves";
import ContactBand from "@/components/ContactBand";

export const metadata: Metadata = {
  title: "Studio",
  description:
    "MacroStudio is an independent product studio in Cardiff — design and full-stack engineering under one roof.",
};

export default function StudioPage() {
  return (
    <div className="page">
      <section className="sec" style={{ paddingTop: 64 }}>
        <div className="wrap">
          <Eyebrow blue>The studio</Eyebrow>
          <p className="studio-lead" style={{ marginTop: 16 }}>
            A studio that <span className="b">designs</span> the thing and{" "}
            <span className="g">ships</span> the code.
          </p>
          <div className="studio-cols">
            <div className="reveal">
              <p>
                MacroStudio is an independent product studio run out of Cardiff.
                The work sits deliberately across two disciplines that usually
                live in different buildings —{" "}
                <strong>interface &amp; brand design</strong> and{" "}
                <strong>full-stack engineering</strong>.
              </p>
              <p>
                That combination came the long way round. Years of running
                warehouse and manufacturing operations — at the kind of places
                where a broken process costs real money — turned into a way of
                thinking about software:{" "}
                <strong>systems first, then the surface</strong>.
              </p>
            </div>
            <div className="reveal">
              <p>
                In practice it means one person can hold the whole picture: the
                design token that keeps a fintech dashboard calm, and the
                Postgres schema underneath it, are decided together rather than
                negotiated across a handoff.
              </p>
              <p>
                Recent builds lean privacy-first and self-hostable — from a
                collaborative document editor you can run yourself, to a
                Making-Tax-Digital app for small businesses. If it needs
                designing <em>and</em> building, it&apos;s the right kind of
                project.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="sec" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <Halves />
        </div>
      </section>

      <ContactBand />
    </div>
  );
}
