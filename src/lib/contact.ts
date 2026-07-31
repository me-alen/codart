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

export type EnquiryPayload = {
  name: string;
  email: string;
  phone: string;
  company?: string;
  message?: string;
  /** Explicit permission to store the details and reply. Must be true. */
  consent: boolean;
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
      phone: payload.phone.trim(),
      company: payload.company?.trim() || undefined,
      message: payload.message?.trim() || undefined,
      // Sent explicitly so there is a record of consent alongside the enquiry.
      consent: payload.consent === true,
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

/**
 * Deliberately permissive: international numbers vary far too much to validate
 * by shape, and rejecting a real number is worse than accepting a bad one. We
 * only insist on enough digits to be a plausible phone number.
 */
export function isPlausiblePhone(value: string): boolean {
  const digits = value.replace(/\D/g, "");
  return digits.length >= 7 && digits.length <= 15;
}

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

  if (!payload.phone?.trim()) {
    errors.phone = "We need a phone number to reach you on.";
  } else if (!isPlausiblePhone(payload.phone)) {
    errors.phone = "Please include the full number, with country code.";
  }

  if (!payload.consent) {
    errors.consent = "We need your permission before we can store these details.";
  }

  return errors;
}
