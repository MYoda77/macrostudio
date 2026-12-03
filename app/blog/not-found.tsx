import type { Metadata } from "next";
import Link from "next/link";
import Eyebrow from "@/components/Eyebrow";

export const metadata: Metadata = {
  title: "Note not found",
};

export default function BlogNotFound() {
  return (
    <div className="page">
      <section
        className="sec"
        style={{ paddingTop: 96, paddingBottom: 96, textAlign: "center" }}
      >
        <div className="wrap">
          <Eyebrow blue>404</Eyebrow>
          <h2 style={{ marginTop: 16 }}>That note doesn&apos;t exist.</h2>
          <p
            style={{
              color: "var(--muted)",
              maxWidth: "44ch",
              margin: "16px auto 32px",
            }}
          >
            It may have been renamed or never existed — have a look at
            everything else we&apos;ve written.
          </p>
          <Link className="btn-solid" href="/blog">
            Back to all notes →
          </Link>
        </div>
      </section>
    </div>
  );
}
