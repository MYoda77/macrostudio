/**
 * The visitor's address, as the forms' request limit counts it.
 *
 * Which header can be believed depends on where the site runs, because a
 * visitor can send any header that the host does not write itself:
 *
 * - On Vercel, the first entry of `x-forwarded-for` is written by Vercel.
 *   That is what is read when `CLIENT_IP_HEADER` is not set.
 * - Behind Cloudflare, as on DeployPig, a visitor can put entries of their
 *   own at the front of `x-forwarded-for`. Set `CLIENT_IP_HEADER` to
 *   `cf-connecting-ip` there, which Cloudflare writes over whatever was sent.
 *
 * When the named header is missing, every such request counts as one visitor.
 * Falling back to `x-forwarded-for` would bring the weakness back.
 */
export function clientIp(headers: Headers): string {
  const named = process.env.CLIENT_IP_HEADER?.trim().toLowerCase();
  if (named) return headers.get(named)?.trim() || "unknown";
  return headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
}
