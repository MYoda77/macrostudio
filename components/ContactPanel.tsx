"use client";

import { useState } from "react";
import BookCall from "./BookCall";
import ContactForm from "./ContactForm";

/**
 * Two first-class ways to get in touch, behind a bracketed toggle that matches
 * the studio's logo language: book an intro call, or send a message.
 */

type Mode = "book" | "message";

export default function ContactPanel({
  tempoInvite = false,
}: {
  tempoInvite?: boolean;
}) {
  const [mode, setMode] = useState<Mode>(tempoInvite ? "message" : "book");

  return (
    <div className="contact-panel">
      <div className="contact-toggle" role="group" aria-label="Contact method">
        <button
          className={`ct-tab ${mode === "book" ? "on" : ""}`}
          aria-pressed={mode === "book"}
          onClick={() => setMode("book")}
        >
          [ <span className="bk">Book a call</span> ]
        </button>
        <button
          className={`ct-tab ${mode === "message" ? "on" : ""}`}
          aria-pressed={mode === "message"}
          onClick={() => setMode("message")}
        >
          [ <span className="bk">Send a message</span> ]
        </button>
      </div>

      {mode === "book" ? (
        <BookCall theme="dark" />
      ) : (
        <ContactForm tempoInvite={tempoInvite} />
      )}
    </div>
  );
}
