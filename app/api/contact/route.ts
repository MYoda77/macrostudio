import { NextRequest, NextResponse } from "next/server";
import { Resend } from "resend";
import { clientIp } from "@/lib/client-ip";
import { enquiryEmail } from "@/lib/enquiry-email";

const TO_EMAIL = process.env.CONTACT_TO_EMAIL || "macrostudio.dev@pm.me";
const FROM_EMAIL =
  process.env.CONTACT_FROM_EMAIL || "MacroStudio.dev <hello@macrostudio.dev>";
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Basic in-memory rate limit — resets per server instance/cold start, enough to blunt casual spam.
const hits = new Map<string, number[]>();
const WINDOW_MS = 10 * 60 * 1000;
const MAX_HITS = 5;

function isRateLimited(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);
  return recent.length > MAX_HITS;
}

export async function POST(req: NextRequest) {
  const ip = clientIp(req.headers);
  if (isRateLimited(ip)) {
    return NextResponse.json(
      { error: "Too many requests — try again later." },
      { status: 429 },
    );
  }

  let body: {
    name?: string;
    email?: string;
    detail?: string;
    company?: string;
    invite?: string;
  };
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }

  const name = (body.name ?? "").trim();
  const email = (body.email ?? "").trim();
  const detail = (body.detail ?? "").trim();
  const company = (body.company ?? "").trim(); // honeypot field — real users never fill this in

  if (company) {
    // Says nothing of who or what: only that the trap was filled, so a lost enquiry can be found in the logs.
    console.warn(
      "Contact form: the hidden field was filled — nothing was sent.",
    );
    return NextResponse.json({ ok: true });
  }

  if (!name || !email || !detail) {
    return NextResponse.json(
      { error: "Please fill in every field." },
      { status: 400 },
    );
  }
  if (!EMAIL_RE.test(email)) {
    return NextResponse.json(
      { error: "That email address doesn't look right." },
      { status: 400 },
    );
  }
  if (name.length > 200 || email.length > 320 || detail.length > 5000) {
    return NextResponse.json(
      { error: "One of the fields is too long." },
      { status: 400 },
    );
  }

  if (!process.env.RESEND_API_KEY) {
    console.error(
      "RESEND_API_KEY is not set — contact form cannot send email.",
    );
    return NextResponse.json(
      {
        error:
          "Enquiries are temporarily unavailable — email us directly instead.",
      },
      { status: 500 },
    );
  }

  // Tempo's own sign-up page links to plain /contact, so the wording counts too.
  const wantsTempo =
    body.invite === "tempo" ||
    (/\btempo\b/i.test(detail) && /\binvit/i.test(detail));

  try {
    const resend = new Resend(process.env.RESEND_API_KEY);
    const mail = enquiryEmail({
      name,
      email,
      detail,
      receivedAt: new Date(),
      tempoInvite: wantsTempo
        ? { code: process.env.TEMPO_INVITE_CODE?.trim() }
        : undefined,
    });
    const { error } = await resend.emails.send({
      from: FROM_EMAIL,
      to: TO_EMAIL,
      replyTo: email,
      subject: mail.subject,
      html: mail.html,
      text: mail.text,
    });
    if (error) throw error;
  } catch (err) {
    console.error("Resend send failed:", err);
    return NextResponse.json(
      { error: "Couldn't send that — try again or email us directly." },
      { status: 502 },
    );
  }

  return NextResponse.json({ ok: true });
}
