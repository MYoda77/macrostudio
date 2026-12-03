import { NextRequest, NextResponse } from "next/server";
import { Resend } from "resend";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Same lightweight per-instance rate limit as the contact route.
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
  const ip =
    req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  if (isRateLimited(ip)) {
    return NextResponse.json(
      { error: "Too many requests — try again later." },
      { status: 429 },
    );
  }

  let body: { email?: string; company?: string };
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }

  const email = (body.email ?? "").trim();
  const company = (body.company ?? "").trim(); // honeypot field

  if (company) {
    console.warn("Newsletter form: the hidden field was filled — nothing was stored.");
    return NextResponse.json({ ok: true });
  }
  if (!email || !EMAIL_RE.test(email) || email.length > 320) {
    return NextResponse.json(
      { error: "That email address doesn't look right." },
      { status: 400 },
    );
  }

  if (!process.env.RESEND_API_KEY) {
    console.error(
      "RESEND_API_KEY is not set — newsletter signup cannot be stored.",
    );
    return NextResponse.json(
      { error: "Signups are temporarily unavailable — try again later." },
      { status: 500 },
    );
  }

  try {
    const resend = new Resend(process.env.RESEND_API_KEY);
    const segmentId = process.env.RESEND_SEGMENT_ID;
    const { error } = await resend.contacts.create({
      email,
      ...(segmentId ? { segments: [{ id: segmentId }] } : {}),
    });
    // Resend errors on a duplicate contact — treat that as a success, not a user-facing failure.
    if (
      error &&
      !/already exists|already a contact/i.test(error.message ?? "")
    ) {
      throw error;
    }
  } catch (err) {
    console.error("Resend contact create failed:", err);
    return NextResponse.json(
      { error: "Couldn't sign you up — try again or email us directly." },
      { status: 502 },
    );
  }

  return NextResponse.json({ ok: true });
}
