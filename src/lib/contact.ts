/**
 * ============================================================================
 * THE INTEGRATION SEAM
 * ============================================================================
 *
 * This is the only file that knows how an enquiry leaves the browser. The form
 * UI depends on `submitEnquiry` and nothing else, so pointing the site at your
 * own backend means editing this one function — no component changes.
 *
 * Default behaviour: POST JSON to `NEXT_PUBLIC_CONTACT_ENDPOINT`.
 * Set it in `.env.local` for development and in the Vercel project settings
 * for production:
 *
 *   NEXT_PUBLIC_CONTACT_ENDPOINT=https://api.example.com/enquiries
 *
 * With no endpoint configured the form fails cleanly and the UI surfaces the
 * mailto: fallback, so a lead is never silently lost.
 */

export type ProjectType = "web" | "mobile" | "ai" | "cloud" | "other";

export type EnquiryPayload = {
  name: string;
  email: string;
  company?: string;
  projectType: ProjectType;
  budget?: string;
  timeline?: string;
  message: string;
  /** Honeypot. Real users never fill this; a non-empty value is a bot. */
  _hp?: string;
};

export type SubmitResult = { ok: true } | { ok: false; error: string };

const ENDPOINT = process.env.NEXT_PUBLIC_CONTACT_ENDPOINT;

export async function submitEnquiry(payload: EnquiryPayload): Promise<SubmitResult> {
  // Silently succeed for bots: no error message to learn from, no email sent.
  if (payload._hp) return { ok: true };

  if (!ENDPOINT) {
    return {
      ok: false,
      error: "The contact endpoint is not configured yet.",
    };
  }

  // Abort rather than leaving the button spinning forever on a dead endpoint.
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 15_000);

  try {
    // Built field by field rather than spreading, so the honeypot can never
    // reach the backend and the wire format stays obvious.
    const body = {
      name: payload.name.trim(),
      email: payload.email.trim(),
      company: payload.company?.trim() || undefined,
      projectType: payload.projectType,
      budget: payload.budget || undefined,
      timeline: payload.timeline || undefined,
      message: payload.message.trim(),
      source: "codart.in",
      submittedAt: new Date().toISOString(),
    };

    const response = await fetch(ENDPOINT, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
      signal: controller.signal,
    });

    if (!response.ok) {
      return {
        ok: false,
        error: `The server rejected the message (${response.status}).`,
      };
    }

    return { ok: true };
  } catch (error) {
    if (error instanceof DOMException && error.name === "AbortError") {
      return { ok: false, error: "The request timed out." };
    }
    return { ok: false, error: "We could not reach the server." };
  } finally {
    clearTimeout(timeout);
  }
}

/* -------------------------------------------------------------------------- */
/* Validation — shared by the field-level and submit-level checks.             */
/* -------------------------------------------------------------------------- */

export type FieldErrors = Partial<Record<keyof EnquiryPayload, string>>;

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function validate(payload: Partial<EnquiryPayload>): FieldErrors {
  const errors: FieldErrors = {};

  if (!payload.name?.trim()) {
    errors.name = "Please tell us your name.";
  }

  if (!payload.email?.trim()) {
    errors.email = "We need an email address to reply to.";
  } else if (!EMAIL.test(payload.email.trim())) {
    errors.email = "That does not look like a complete email address.";
  }

  if (!payload.projectType) {
    errors.projectType = "Pick the closest match.";
  }

  const message = payload.message?.trim() ?? "";
  if (!message) {
    errors.message = "A sentence or two about the project is enough.";
  } else if (message.length < 20) {
    errors.message = "A little more detail will get you a more useful reply.";
  }

  return errors;
}
