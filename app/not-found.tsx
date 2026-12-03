import type { Metadata } from "next";
import Link from "next/link";
import Eyebrow from "@/components/Eyebrow";

export const metadata: Metadata = {
  title: "Page not found",
};

export default function NotFound() {
  return (
    <div className="page">
      <section
        className="sec"
        style={{ paddingTop: 96, paddingBottom: 96, textAlign: "center" }}
      >
        <div className="wrap">
          <Eyebrow blue>404</Eyebrow>
          <h2 style={{ marginTop: 16 }}>That page doesn&apos;t exist.</h2>
          <p
            style={{
              color: "var(--muted)",
              maxWidth: "44ch",
              margin: "16px auto 32px",
            }}
          >
            Whatever you were looking for isn&apos;t here — it may have moved,
            or the link was wrong.
          </p>
          <Link className="btn-solid" href="/">
            Back to home →
          </Link>
        </div>
      </section>
    </div>
  );
}
