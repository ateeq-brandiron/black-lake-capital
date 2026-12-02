/**
 * Cloudflare Turnstile bot check for the contact form. Free; usually invisible to people.
 * Active only when TURNSTILE_SECRET_KEY (server) and NEXT_PUBLIC_TURNSTILE_SITE_KEY (browser) are set.
 * Without them the form keeps its honeypot and time trap only.
 */
export const turnstileSiteKey = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY ?? "";

export function turnstileEnabled() {
  return Boolean(process.env.TURNSTILE_SECRET_KEY && turnstileSiteKey);
}

/** True when Cloudflare confirms the token. Fails closed on network errors. */
export async function verifyTurnstile(token: string, ip?: string | null): Promise<boolean> {
  if (!token) return false;
  try {
    const body = new URLSearchParams({ secret: process.env.TURNSTILE_SECRET_KEY ?? "", response: token });
    if (ip) body.set("remoteip", ip);
    const res = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", { method: "POST", body, signal: AbortSignal.timeout(8_000) });
    const data = (await res.json()) as { success?: boolean };
    return data.success === true;
  } catch (error) {
    console.error("[inquiry] Turnstile verification failed:", error instanceof Error ? error.message : error);
    return false;
  }
}
