import type { Metadata } from "next";
import Eyebrow from "@/components/Eyebrow";

export const metadata: Metadata = {
  title: "Privacy",
  description:
    "How MacroStudio.dev handles the data you give it — in plain terms.",
};

export default function PrivacyPage() {
  return (
    <div className="page">
      <section className="sec" style={{ paddingTop: 64 }}>
        <div className="wrap">
          <div className="sec-head">
            <Eyebrow blue>Privacy</Eyebrow>
            <h2>How your data is handled.</h2>
            <p>
              A plain explanation, not a wall of legal boilerplate. If anything
              here is unclear, ask —{" "}
              <a href="mailto:macrostudio.dev@pm.me">macrostudio.dev@pm.me</a>.
            </p>
          </div>

          <div className="policy">
            <div className="reveal">
              <h3>What we collect</h3>
              <p>
                <b>Contact form:</b> whatever you type — your name, email, and
                the message. <b>Newsletter:</b> just your email.{" "}
                <b>Booking a call:</b> whatever you give Cal.com directly (name,
                email, timezone) — that goes straight to Cal.com, not through
                our servers. <b>Browsing the site:</b> anonymous page-view
                counts via Vercel Analytics — no cookies, no device
                fingerprinting, no personal identifiers.
              </p>
            </div>
            <div className="reveal">
              <h3>What we do with it</h3>
              <p>
                Contact-form messages get read and replied to. Newsletter emails
                get the occasional note we send, and nothing else — unsubscribe
                anytime via the link in any email, or just ask. We don&apos;t
                sell it, rent it, or hand it to anyone beyond the processors
                below.
              </p>
            </div>
            <div className="reveal">
              <h3>Who processes it on our behalf</h3>
              <p>
                <a
                  href="https://resend.com/legal/privacy-policy"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Resend
                </a>{" "}
                delivers contact-form emails and holds the newsletter list.{" "}
                <a
                  href="https://vercel.com/legal/privacy-policy"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Vercel
                </a>{" "}
                hosts this site and runs its cookie-less analytics.{" "}
                <a
                  href="https://cal.com/privacy"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Cal.com
                </a>{" "}
                runs the booking calendar embedded on the Contact page. Each
                handles data under their own policy, linked above.
              </p>
            </div>
            <div className="reveal">
              <h3>How long we keep it</h3>
              <p>
                Contact-form messages are kept as long as useful to the
                conversation, then deleted. Newsletter emails are kept until you
                unsubscribe or ask us to remove them.
              </p>
            </div>
            <div className="reveal">
              <h3>Cookies</h3>
              <p>
                One first-party cookie, called <code>theme</code>, remembers
                whether you&apos;d switched to dark mode. It holds no personal
                data and isn&apos;t used for tracking. The embedded Cal.com
                widget may set its own cookies when it loads — that&apos;s
                between you and Cal.com.
              </p>
            </div>
            <div className="reveal">
              <h3>Your rights</h3>
              <p>
                Ask to see what we hold on you, correct it, or have it deleted,
                at any time — email{" "}
                <a href="mailto:macrostudio.dev@pm.me">macrostudio.dev@pm.me</a>{" "}
                and we&apos;ll sort it.
              </p>
            </div>
          </div>

          <p
            style={{
              marginTop: 40,
              color: "var(--muted)",
              fontSize: "0.85rem",
            }}
          >
            Last updated December 2026.
          </p>
        </div>
      </section>
    </div>
  );
}
