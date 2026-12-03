import type { Metadata } from "next";
import Eyebrow from "@/components/Eyebrow";
import WorkGrid from "@/components/WorkGrid";
import ContactBand from "@/components/ContactBand";
import { PROJECTS } from "@/lib/projects";

export const metadata: Metadata = {
  title: "Work",
  description:
    "Selected products, tools and client builds from MacroStudio.dev.",
};

export default function WorkPage() {
  return (
    <div className="page">
      <section className="sec" style={{ paddingTop: 64 }}>
        <div className="wrap">
          <div className="sec-head">
            <Eyebrow blue>Work</Eyebrow>
            <h2>Selected projects.</h2>
            <p>
              Products, tools and client builds — most designed and shipped end
              to end.
            </p>
          </div>
          <WorkGrid projects={PROJECTS} />
        </div>
      </section>
      <ContactBand />
    </div>
  );
}
