import type { Metadata } from "next";
import Link from "next/link";
import Eyebrow from "@/components/Eyebrow";

export const metadata: Metadata = {
  title: "Case study not found",
};

export default function WorkNotFound() {
  return (
    <div className="page">
      <section
        className="sec"
        style={{ paddingTop: 96, paddingBottom: 96, textAlign: "center" }}
      >
        <div className="wrap">
          <Eyebrow blue>404</Eyebrow>
          <h2 style={{ marginTop: 16 }}>That case study doesn&apos;t exist.</h2>
          <p
            style={{
              color: "var(--muted)",
              maxWidth: "44ch",
              margin: "16px auto 32px",
            }}
          >
            It may have been renamed or never existed — have a look at
            everything else we&apos;ve shipped.
          </p>
          <Link className="btn-solid" href="/work">
            Back to all work →
          </Link>
        </div>
      </section>
    </div>
  );
}
