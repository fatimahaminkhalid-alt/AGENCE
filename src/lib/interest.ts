/**
 * The "register your interest" form: the data, the checks, and the sending.
 *
 * Sending: INTEREST_ENDPOINT is empty until the storage service is chosen (Google Sheets, Formspree or Supabase).
 * While it is empty, the form works (choosing, checks, messages) but saves nothing, and shows "registration opens soon".
 * When the service is ready, only this file changes.
 */

export type Role = "client" | "agency" | "freelancer";
export const ROLES: Role[] = ["client", "agency", "freelancer"];

export type InterestData = {
  role: Role | "";
  email: string;
};

export type InterestErrors = Partial<Record<keyof InterestData, string>>;

/** The address the form sends to. Empty = not connected yet */
export const INTEREST_ENDPOINT = "";

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function validateInterest(data: InterestData, m: { role: string; email: string; emailInvalid: string }): InterestErrors {
  const errors: InterestErrors = {};
  if (!data.role) errors.role = m.role;
  const email = data.email.trim();
  if (!email) errors.email = m.email;
  else if (!EMAIL.test(email)) errors.email = m.emailInvalid;
  return errors;
}

/** Where the visit came from (the campaign's utm_ links), saved with the registration */
export function visitSource(): string {
  if (typeof window === "undefined") return "";
  const q = new URLSearchParams(window.location.search);
  return ["utm_source", "utm_medium", "utm_campaign"]
    .map((k) => q.get(k))
    .filter(Boolean)
    .join(" / ")
    .slice(0, 120);
}

export type SendResult = "ok" | "duplicate" | "error" | "not-ready";

/**
 * Sends one registration. The answer:
 * ok = saved · duplicate = this email is already on the list · error = it didn't reach us · not-ready = no service yet
 */
export async function sendInterest(payload: { role: Role; email: string; locale: string; source: string }): Promise<SendResult> {
  if (!INTEREST_ENDPOINT) return "not-ready";
  try {
    const res = await fetch(INTEREST_ENDPOINT, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...payload, email: payload.email.trim().toLowerCase() }),
    });
    if (!res.ok) return "error";
    const body = (await res.json().catch(() => ({}))) as { status?: string };
    return body.status === "duplicate" ? "duplicate" : "ok";
  } catch {
    return "error";
  }
}