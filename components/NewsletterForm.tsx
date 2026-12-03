"use client";

import { useState } from "react";

type Status = "idle" | "loading" | "success" | "error";

export default function NewsletterForm() {
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState(""); // honeypot
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");

  const send = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;

    setStatus("loading");
    setError("");
    try {
      const res = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, company }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setStatus("error");
        setError(data.error ?? "Something went wrong — try again.");
        return;
      }
      setStatus("success");
      setEmail("");
    } catch {
      setStatus("error");
      setError("Couldn't reach the server — try again.");
    }
  };

  if (status === "success") {
    return (
      <p className="newsletter-success" role="status">
        You&apos;re on the list.
      </p>
    );
  }

  return (
    <form className="newsletter-form" onSubmit={send} noValidate>
      <label htmlFor="nl-email">
        Occasional notes on what we&apos;re building
      </label>
      <div className="newsletter-row">
        <input
          id="nl-email"
          type="email"
          required
          placeholder="you@company.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        {/* honeypot — invisible to real users, and nothing autofill or a password manager knows */}
        <input
          type="text"
          name="hp-check-nl"
          tabIndex={-1}
          autoComplete="off"
          data-1p-ignore
          data-lpignore="true"
          data-bwignore
          data-protonpass-ignore="true"
          data-form-type="other"
          aria-hidden="true"
          className="hp"
          value={company}
          onChange={(e) => setCompany(e.target.value)}
        />
        <button type="submit" disabled={status === "loading"}>
          {status === "loading" ? "…" : "Subscribe"}
        </button>
      </div>
      {status === "error" && (
        <p className="form-error" role="alert">
          {error}
        </p>
      )}
    </form>
  );
}
