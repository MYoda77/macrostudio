import Eyebrow from "./Eyebrow";
import { TESTIMONIALS } from "@/lib/testimonials";

export default function Testimonials() {
  if (TESTIMONIALS.length === 0) return null;

  return (
    <section className="sec" style={{ paddingTop: 0 }}>
      <div className="wrap">
        <div className="sec-head reveal">
          <Eyebrow>What clients say</Eyebrow>
        </div>
        <div className="testimonial-grid">
          {TESTIMONIALS.map((t, i) => (
            <blockquote key={i} className="testimonial reveal">
              <p>&ldquo;{t.quote}&rdquo;</p>
              <footer>
                <b>{t.author}</b>
                <span>{t.role}</span>
              </footer>
            </blockquote>
          ))}
        </div>
      </div>
    </section>
  );
}
