"use client";

import { useState } from "react";

export default function ContactForm() {
  const [f, setF] = useState({ name: "", email: "", detail: "" });
  const set = (k: keyof typeof f) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setF({ ...f, [k]: e.target.value });

  const send = () => {
    // EDIT: swap mailto for your real form endpoint (Formspree, Resend, a route handler, etc.)
    const body = encodeURIComponent(`${f.detail}\n\n— ${f.name} (${f.email})`);
    window.location.href = `mailto:hello@macrostudio.dev?subject=${encodeURIComponent(
      "New project enquiry"
    )}&body=${body}`;
  };

  return (
    <div className="contact-form">
      <div className="field">
        <label htmlFor="n">Your name</label>
        <input id="n" value={f.name} onChange={set("name")} placeholder="Jane Doe" />
      </div>
      <div className="field">
        <label htmlFor="e">Email</label>
        <input id="e" type="email" value={f.email} onChange={set("email")} placeholder="jane@company.com" />
      </div>
      <div className="field full">
        <label htmlFor="d">What are you building?</label>
        <textarea
          id="d"
          value={f.detail}
          onChange={set("detail")}
          placeholder="A rough idea, a stuck project, a napkin sketch — all welcome."
        />
      </div>
      <button className="send" onClick={send}>
        Send enquiry →
      </button>
    </div>
  );
}
