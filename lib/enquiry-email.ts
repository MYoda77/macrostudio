// The email the studio gets when somebody sends the contact form.
// Mail clients know little CSS: tables, inline styles, no pictures, no fonts from elsewhere.
// Everything a visitor typed is escaped before it goes into the HTML.

type Enquiry = {
  name: string;
  email: string;
  detail: string;
  receivedAt: Date;
  tempoInvite?: { code?: string };
};

const TEMPO_SIGNUP = "https://tempo.macrostudio.dev/signup";

const INK = "#111114";
const PAPER = "#fbfbf9";
const SOFT = "#f2f2ee";
const LINE = "#e4e4df";
const MUTED = "#6e727a";
const BLUE = "#4478a6";
const LIME = "#c2e70e";

const SANS =
  "-apple-system,BlinkMacSystemFont,'Segoe UI',Helvetica,Arial,sans-serif";
const MONO =
  "ui-monospace,SFMono-Regular,Menlo,Consolas,'Liberation Mono',monospace";

const TITLES = new Set([
  "mr",
  "mrs",
  "ms",
  "miss",
  "mx",
  "dr",
  "prof",
  "sir",
  "madam",
  "mister",
]);

const escapeHtml = (s: string) =>
  s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");

const when = (d: Date) =>
  new Intl.DateTimeFormat("en-GB", {
    weekday: "short",
    day: "numeric",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    timeZone: "Europe/London",
  }).format(d) + " (UK time)";

const label = (text: string) =>
  `<td style="padding:10px 16px 10px 0;font:500 11px/1.4 ${MONO};letter-spacing:.12em;text-transform:uppercase;color:${MUTED};white-space:nowrap;vertical-align:top;border-top:1px solid ${LINE};">${text}</td>`;

const value = (html: string) =>
  `<td style="padding:10px 0;font:400 15px/1.5 ${SANS};color:${INK};vertical-align:top;border-top:1px solid ${LINE};word-break:break-word;">${html}</td>`;

export function enquiryEmail({
  name,
  email,
  detail,
  receivedAt,
  tempoInvite,
}: Enquiry) {
  const kind = tempoInvite ? "Tempo invitation request" : "New project enquiry";
  const subject = `${kind} — ${name}`;
  // The name on the reply button: the first word that is not a title, so "miss Jane Doe" gives Jane.
  const words = name.split(/\s+/).filter(Boolean);
  const first =
    words.find((w) => !TITLES.has(w.toLowerCase().replace(/\./g, ""))) ?? name;
  const received = when(receivedAt);
  const mailto =
    "mailto:" + encodeURIComponent(email).replace(/%40/g, "@") + "?subject=";
  const replyHref =
    mailto + encodeURIComponent("Re: your enquiry to MacroStudio.dev");
  const code = tempoInvite?.code || "[PASTE CODE HERE]";
  const inviteHref =
    tempoInvite &&
    mailto +
      encodeURIComponent("Your Tempo Workforce invitation code") +
      "&body=" +
      encodeURIComponent(
        [
          `Hi ${first},`,
          "",
          "Thanks for asking to try Tempo Workforce. Here is your invitation code:",
          "",
          code,
          "",
          `1. Open ${TEMPO_SIGNUP}`,
          "2. Enter the code under Invitation code, fill in your details and choose Create my site.",
          "3. We email you a link to choose your password. It lasts 24 hours.",
          "",
          "Tempo is still in testing ahead of launch, so please reply with anything that looks wrong.",
          "",
          "MacroStudio.dev",
        ].join("\r\n"),
      );

  const text = [
    kind.toUpperCase(),
    "",
    `From:     ${name}`,
    `Email:    ${email}`,
    `Received: ${received}`,
    "",
    "What they're building",
    "---------------------",
    detail,
    "",
    ...(tempoInvite
      ? [
          `Invitation code to send: ${code}`,
          `Sign-up page: ${TEMPO_SIGNUP}`,
          "",
        ]
      : []),
    `Reply to this email and it goes straight to ${name}.`,
    "Sent by the contact form at www.macrostudio.dev",
  ].join("\n");

  const n = escapeHtml(name);
  const e = escapeHtml(email);
  const message = escapeHtml(detail).replace(/\r?\n/g, "<br>");

  const html = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="color-scheme" content="light">
<meta name="supported-color-schemes" content="light">
<title>${escapeHtml(subject)}</title>
</head>
<body style="margin:0;padding:0;background:${SOFT};">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background:${SOFT};">
<tr><td align="center" style="padding:28px 12px;">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="max-width:600px;background:${PAPER};border:2px solid ${INK};">
    <tr><td style="background:${INK};padding:16px 28px;">
      <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0"><tr>
        <td style="font:700 17px/1.2 ${SANS};color:#ffffff;white-space:nowrap;">
          <span style="font-family:${MONO};color:#ffffff;">[</span><span style="font-family:${MONO};color:${LIME};">M</span><span style="font-family:${MONO};color:#ffffff;">]</span>&nbsp; MacroStudio<span style="color:#6ba6d0;">.dev</span>
        </td>
        <td align="right" style="font:500 11px/1.2 ${MONO};letter-spacing:.14em;text-transform:uppercase;color:${LIME};white-space:nowrap;">${tempoInvite ? "Invite request" : "New enquiry"}</td>
      </tr></table>
    </td></tr>
    <tr><td style="padding:30px 28px 6px;">
      <div style="font:500 11px/1.4 ${MONO};letter-spacing:.14em;text-transform:uppercase;color:${BLUE};">[ ${kind} ]</div>
      <div style="margin-top:10px;font:700 28px/1.15 ${SANS};color:${INK};word-break:break-word;">${n}</div>
      <div style="margin-top:6px;font:400 15px/1.5 ${SANS};"><a href="${escapeHtml(replyHref)}" style="color:${BLUE};text-decoration:underline;">${e}</a></div>
    </td></tr>
    <tr><td style="padding:18px 28px 0;">
      <div style="font:500 11px/1.4 ${MONO};letter-spacing:.12em;text-transform:uppercase;color:${MUTED};">${tempoInvite ? "Their message" : "What they&#39;re building"}</div>
      <div style="margin-top:10px;padding:16px 18px;background:${SOFT};border-left:4px solid ${LIME};font:400 16px/1.6 ${SANS};color:${INK};word-break:break-word;">${message}</div>
    </td></tr>
    ${
      inviteHref
        ? `<tr><td style="padding:24px 28px 0;">
      <table role="presentation" cellpadding="0" cellspacing="0" border="0"><tr>
        <td style="background:${LIME};">
          <a href="${escapeHtml(inviteHref)}" style="display:inline-block;padding:13px 22px;font:700 14px/1 ${MONO};color:${INK};text-decoration:none;">Send invite code &rarr;</a>
        </td>
      </tr></table>
    </td></tr>`
        : ""
    }
    <tr><td style="padding:24px 28px 0;">
      <table role="presentation" cellpadding="0" cellspacing="0" border="0"><tr>
        <td style="background:${INK};">
          <a href="${escapeHtml(replyHref)}" style="display:inline-block;padding:13px 22px;font:500 14px/1 ${MONO};color:#ffffff;text-decoration:none;">Reply to ${escapeHtml(first)} &rarr;</a>
        </td>
      </tr></table>
    </td></tr>
    <tr><td style="padding:26px 28px 10px;">
      <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
        <tr>${label("From")}${value(n)}</tr>
        <tr>${label("Email")}${value(e)}</tr>
        <tr>${label("Received")}${value(escapeHtml(received))}</tr>
        <tr>${label("Via")}${value("Contact form, www.macrostudio.dev")}</tr>
      </table>
    </td></tr>
    <tr><td style="padding:18px 28px 26px;border-top:1px solid ${LINE};font:400 12.5px/1.6 ${SANS};color:${MUTED};">
      Reply in your mail client and it goes straight to ${n}: the enquiry carries their address as the reply address.
    </td></tr>
  </table>
</td></tr>
</table>
</body>
</html>`;

  return { subject, html, text };
}
