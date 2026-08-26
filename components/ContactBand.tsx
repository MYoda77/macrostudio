import Link from "next/link";
import Eyebrow from "./Eyebrow";

const BINARY = Array(50).fill("01001101 01010011 00101110 01100100 01100101 01110110 ").join("");

export default function ContactBand() {
  return (
    <section className="contact-sec sec">
      <div className="binary" aria-hidden="true">{BINARY}</div>
      <div className="wrap">
        <Eyebrow>Start a project</Eyebrow>
        <h2>Got something to design and build?</h2>
        <p style={{ color: "var(--contact-muted)", maxWidth: "42ch", fontSize: "1.06rem" }}>
          Tell us what you&apos;re making and where you&apos;re stuck.
        </p>
        <div className="cta" style={{ marginTop: 26 }}>
          <Link
            className="btn-solid"
            style={{ background: "var(--green)", color: "#111114", borderColor: "var(--green)" }}
            href="/contact"
          >
            Get in touch →
          </Link>
        </div>
      </div>
    </section>
  );
}
