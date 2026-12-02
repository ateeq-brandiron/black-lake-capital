import type { Inquiry } from "@/lib/inquiry";

/**
 * Submits the inquiry to Black Lake's existing ActiveCampaign form ("form 2", the one on the
 * WordPress site), the same way its embed script does. No API key is needed, and the form's own
 * settings in ActiveCampaign (list, tags, notification emails, automations) still apply.
 * Values come from the form's embed code; update them if the form is rebuilt in ActiveCampaign.
 */
const ACCOUNT = "https://blacklakecapital.activehosted.com";
const FORM = { u: "2", f: "2", s: "", c: "0", m: "0", act: "sub", v: "2", or: "d1b77652-cbee-436c-84e3-e20b2218bdd7" };
// Custom field IDs from the embed code. field[31] ($6M revenue question) is no longer asked.
const FIELDS = { tech: "field[30]", region: "field[29]", company: "field[25]", services: "field[26]", description: "field[27]" } as const;

const yesNo = (v: string) => (v === "yes" ? "Yes" : v === "no" ? "No" : "");

// The ActiveCampaign form has no revenue or EBITDA fields yet, so the estimates lead the Description field.
// Once custom fields exist there, map them in FIELDS instead.
const withFinancials = (i: Inquiry) =>
  [i.revenue && `Estimated current-year revenue: ${i.revenue}`, i.ebitda && `Estimated current-year EBITDA: ${i.ebitda}`, i.description].filter(Boolean).join("\n");

export async function submitActiveCampaignForm(inquiry: Inquiry): Promise<void> {
  const params = new URLSearchParams({ ...FORM, fullname: inquiry.name, email: inquiry.email, phone: inquiry.phone });
  for (const [key, name] of Object.entries(FIELDS)) {
    const value = key === "tech" || key === "region" ? yesNo(inquiry[key]) : key === "description" ? withFinancials(inquiry) : inquiry[key as keyof typeof FIELDS];
    if (value) params.set(name, value);
  }
  params.set("jsonp", "true");

  const res = await fetch(`${ACCOUNT}/proc.php?${params}`, { signal: AbortSignal.timeout(10_000) });
  const reply = await res.text();
  // The reply is JavaScript for the embed: _show_thank_you(...) on success, _show_error(...) otherwise.
  if (!res.ok || reply.includes("_show_error") || reply.includes("_show_field_error")) {
    throw new Error(`form responded ${res.status}: ${reply.slice(0, 300)}`);
  }
}

/**
 * Private API route (preferred once keys are set): no public form endpoint for bots to hit.
 * Set AC_API_URL (e.g. https://blacklakecapital.api-us1.com), AC_API_KEY and AC_LIST_ID
 * (the "A - Investors" list); AC_TAG_ID is optional. Field IDs are the same custom fields as FIELDS.
 * Automations triggered by "subscribes to list" still run; the old form 2 notification emails do not.
 */
export function activeCampaignApiConfigured() {
  return Boolean(process.env.AC_API_URL && process.env.AC_API_KEY && process.env.AC_LIST_ID);
}

async function ac(path: string, body: unknown) {
  const res = await fetch(`${process.env.AC_API_URL!.replace(/\/$/, "")}/api/3/${path}`, {
    method: "POST",
    headers: { "Api-Token": process.env.AC_API_KEY!, "Content-Type": "application/json" },
    body: JSON.stringify(body),
    signal: AbortSignal.timeout(10_000),
  });
  if (!res.ok) throw new Error(`${path} responded ${res.status}: ${(await res.text()).slice(0, 300)}`);
  return res.json();
}

export async function submitActiveCampaignApi(inquiry: Inquiry): Promise<void> {
  const [firstName, ...rest] = inquiry.name.split(/\s+/);
  const fieldValues = Object.entries(FIELDS)
    .map(([key, name]) => {
      const value = key === "tech" || key === "region" ? yesNo(inquiry[key]) : key === "description" ? withFinancials(inquiry) : inquiry[key as keyof typeof FIELDS];
      return { field: name.match(/\d+/)![0], value };
    })
    .filter((f) => f.value);
  const { contact } = (await ac("contact/sync", { contact: { email: inquiry.email, firstName, lastName: rest.join(" "), phone: inquiry.phone, fieldValues } })) as { contact: { id: string } };
  await ac("contactLists", { contactList: { list: process.env.AC_LIST_ID, contact: contact.id, status: 1 } });
  if (process.env.AC_TAG_ID) await ac("contactTags", { contactTag: { contact: contact.id, tag: process.env.AC_TAG_ID } });
}
