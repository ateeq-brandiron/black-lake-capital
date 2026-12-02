"use server";

import { headers } from "next/headers";
import { sendInquiry } from "@/lib/email";
import { type InquiryState, validateInquiry } from "@/lib/inquiry";
import { turnstileEnabled, verifyTurnstile } from "@/lib/turnstile";

const MIN_FILL_MS = 3000;

/**
 * Contact form on /investors/. Honeypot + time trap; silently "succeeds" for bots.
 * startedAt is set by JS, so a no-JS submission (no timestamp) skips only the time trap.
 * With Turnstile configured (lib/turnstile.ts), every submission must also pass Cloudflare's bot check.
 */
export async function submitInquiry(_prev: InquiryState, form: FormData): Promise<InquiryState> {
  const startedAt = Number(form.get("startedAt"));
  if (form.get("website")) return { status: "success" };
  if (startedAt && Date.now() - startedAt < MIN_FILL_MS) return { status: "success" };

  if (turnstileEnabled()) {
    const ip = (await headers()).get("x-forwarded-for")?.split(",")[0]?.trim();
    const human = await verifyTurnstile(String(form.get("cf-turnstile-response") ?? ""), ip);
    if (!human) return { status: "error", message: "Please complete the security check and try again." };
  }

  const result = validateInquiry(form);
  if ("errors" in result) return { status: "error", message: "Please check the highlighted fields.", errors: result.errors };

  const sent = await sendInquiry(result.inquiry);
  if (!sent) return { status: "error", message: "Sorry, something went wrong. Please email us instead." };
  return { status: "success" };
}
