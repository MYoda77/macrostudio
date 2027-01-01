"use client";

import { useState } from "react";

type Status = "idle" | "loading" | "success" | "error";

export default function ContactForm({
  tempoInvite = false,
}: {
  tempoInvite?: boolean;
}) {
  const [f, setF] = useState({
    name: "",
    email: "",
    detail: tempoInvite
      ? "I'd like an invitation code to try Tempo Workforce."
      : "",
    company: "",
  });
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");

  const set =
    (k: keyof typeof f) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
      setF({ ...f, [k]: e.target.value });

  const send = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!f.name.trim() || !f.email.trim() || !f.detail.trim()) {
      setStatus("error");
      setError("Please fill in every field.");
      return;
    }

    setStatus("loading");
    setError("");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...f,
          invite: tempoInvite ? "tempo" : undefined,
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setStatus("error");
        setError(data.error ?? "Something went wrong — try again.");
        return;
      }
      setStatus("success");
      setF({ name: "", email: "", detail: "", company: "" });
    } catch {
      setStatus("error");
      setError(
        "Couldn't reach the server — check your connection and try again.",
      );
    }
  };

  if (status === "success") {
    return (
      <div className="contact-form">
        <p className="form-success" role="status">
          Thanks — that&apos;s with us now. We&apos;ll reply within a couple of
          working days.
        </p>
      </div>
    );
  }

  return (
    <form className="contact-form" onSubmit={send} noValidate>
      <div className="field">
        <label htmlFor="n">Your name</label>
        <input
          id="n"
          value={f.name}
          onChange={set("name")}
          placeholder="Jane Doe"
          required
        />
      </div>
      <div className="field">
        <label htmlFor="e">Email</label>
        <input
          id="e"
          type="email"
          value={f.email}
          onChange={set("email")}
          placeholder="jane@company.com"
          required
        />
      </div>
      <div className="field full">
        <label htmlFor="d">
          {tempoInvite ? "Your message" : "What are you building?"}
        </label>
        <textarea
          id="d"
          value={f.detail}
          onChange={set("detail")}
          placeholder="A rough idea, a stuck project, a napkin sketch — all welcome."
          required
        />
      </div>

      {/* honeypot — invisible to real users, bots tend to fill every field they find.
          It must not look like anything a browser's autofill or a password manager knows:
          labelled "Company" it was filled along with the name and the email, and a filled
          trap drops the enquiry while the page says thanks. */}
      <div className="field hp" aria-hidden="true">
        <label htmlFor="hp-check">Leave this field empty</label>
        <input
          id="hp-check"
          name="hp-check"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          data-1p-ignore
          data-lpignore="true"
          data-bwignore
          data-protonpass-ignore="true"
          data-form-type="other"
          value={f.company}
          onChange={set("company")}
        />
      </div>

      {status === "error" && (
        <p className="form-error full" role="alert">
          {error}
        </p>
      )}

      <button className="send" type="submit" disabled={status === "loading"}>
        {status === "loading" ? "Sending…" : "Send enquiry →"}
      </button>
    </form>
  );
}
