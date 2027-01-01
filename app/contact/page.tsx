import type { Metadata } from "next";
import Eyebrow from "@/components/Eyebrow";
import ContactPanel from "@/components/ContactPanel";

export const metadata: Metadata = {
  title: "Contact",
  description: "Start a project with MacroStudio.dev.",
};

const BINARY = Array(80)
  .fill("01001101 01010011 00101110 01100100 01100101 01110110 ")
  .join("");

export default async function ContactPage({
  searchParams,
}: {
  searchParams: Promise<{ invite?: string }>;
}) {
  const tempoInvite = (await searchParams).invite === "tempo";

  return (
    <div className="page">
      <section className="contact-sec sec" style={{ minHeight: "72vh" }}>
        <div className="binary" aria-hidden="true">
          {BINARY}
        </div>
        <div className="wrap">
          <Eyebrow>Start a project</Eyebrow>
          <h2>Let&apos;s build something.</h2>
          <p
            style={{
              color: "var(--contact-muted)",
              maxWidth: "44ch",
              fontSize: "1.08rem",
            }}
          >
            Book a 30-minute intro call, or send a few details — whichever
            suits. We answer everything within a couple of working days.
          </p>

          <ContactPanel tempoInvite={tempoInvite} />

          <div className="contact-alt">
            <div>
              <b>Email</b>
              <a href="mailto:macrostudio.dev@pm.me">macrostudio.dev@pm.me</a>
            </div>
            <div>
              <b>Where</b>
              Cardiff, UK · working worldwide
            </div>
            <div>
              <b>Elsewhere</b>
              <a
                href="https://github.com/MYoda77"
                target="_blank"
                rel="noopener noreferrer"
              >
                GitHub
              </a>{" "}
              /{" "}
              <a
                href="https://www.linkedin.com/in/zoltan-csete-376b92138/"
                target="_blank"
                rel="noopener noreferrer"
              >
                LinkedIn
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
