"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { contact, site } from "@/content/site";
import {
  submitEnquiry,
  validate,
  type EnquiryPayload,
  type FieldErrors,
} from "@/lib/contact";
import { Button, ButtonLink } from "@/components/ui/Button";
import { Checkbox, Honeypot, TextArea, TextField } from "@/components/ui/Field";
import { RevealText } from "@/components/ui/Reveal";

type Status = "idle" | "submitting" | "success" | "error";

const empty = {
  name: "",
  email: "",
  phone: "",
  company: "",
  message: "",
  consent: false,
  _hp: "",
};

/** A filled value renders in full contrast; an unfilled one stays a prompt. */
function Slot({ value, placeholder }: { value?: string; placeholder: string }) {
  const filled = Boolean(value?.trim());
  return (
    <span
      className={`transition-colors duration-500 ${
        filled ? "font-medium text-bone" : "text-bone-faint"
      }`}
    >
      {filled ? value : placeholder}
    </span>
  );
}

export function Contact() {
  const [values, setValues] = useState(empty);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [status, setStatus] = useState<Status>("idle");
  const [failure, setFailure] = useState<string>("");
  const formRef = useRef<HTMLFormElement>(null);
  const focusOnError = useRef(false);

  /* Move focus to the first problem after validation. This has to happen in an
     effect: querying for [aria-invalid] straight after setErrors runs before
     React has committed the attributes, so it would find nothing. */
  useEffect(() => {
    if (!focusOnError.current) return;
    focusOnError.current = false;
    const first = formRef.current?.querySelector<HTMLElement>('[aria-invalid="true"]');
    first?.focus();
    first?.scrollIntoView({ block: "center", behavior: "smooth" });
  }, [errors]);

  const set = <K extends keyof typeof empty>(key: K, value: (typeof empty)[K]) => {
    setValues((v) => ({ ...v, [key]: value }));
    // Clear a field's error the moment the visitor starts fixing it.
    if (errors[key as keyof FieldErrors]) {
      setErrors((e) => ({ ...e, [key]: undefined }));
    }
  };

  const onSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    if (status === "submitting") return;

    const found = validate(values);
    if (Object.keys(found).length > 0) {
      focusOnError.current = true;
      setErrors(found);
      setStatus("idle");
      return;
    }

    setErrors({});
    setStatus("submitting");

    const result = await submitEnquiry(values as EnquiryPayload);

    if (result.ok) {
      setStatus("success");
      setValues(empty);
    } else {
      setStatus("error");
      setFailure(result.error);
    }
  };

  return (
    <section id="contact" className="border-t border-ink-600 bg-ink-900">
      <div className="gutter py-24 sm:py-36">
        <div className="grid gap-16 lg:grid-cols-12 lg:gap-20">
          {/* The enquiry card — the form talking back as it is filled in. */}
          <div className="lg:col-span-5">
            <h2 className="text-title max-w-[12ch] font-semibold text-balance">
              <RevealText text={contact.title} accentWords={["building"]} />
            </h2>
            <p className="measure mt-6 text-base text-bone-dim">{contact.lead}</p>

            <div
              aria-hidden="true"
              className="mt-12 border-l border-accent pl-6 sm:mt-16"
            >
              <p className="kicker">What we will receive</p>
              <p className="mt-5 text-2xl leading-tight font-medium tracking-[-0.025em] text-pretty">
                <Slot value={values.name} placeholder="Your name" />
              </p>
              <p className="mt-2 text-base text-bone-dim">
                <Slot value={values.company} placeholder="Your company" />
              </p>
              <p className="mt-5 flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-sm">
                <Slot value={values.email} placeholder="you@company.com" />
                <span className="text-bone-faint">·</span>
                <Slot value={values.phone} placeholder="your number" />
              </p>
              <p className="measure mt-5 text-[0.9375rem] leading-relaxed text-bone-dim">
                <Slot
                  value={values.message}
                  placeholder="What you are building, in a sentence or two."
                />
              </p>
            </div>

            <div className="mt-12 flex flex-col gap-2 text-sm text-bone-dim">
              <p>
                {contact.fallback}{" "}
                <a
                  href={`mailto:${site.email}`}
                  className="py-3.5 text-accent-text underline decoration-1 underline-offset-4 transition-opacity hover:opacity-70"
                >
                  {site.email}
                </a>
              </p>
              <p>
                Or reach us on{" "}
                <a
                  href={`https://wa.me/${site.whatsapp}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="py-3.5 text-accent-text underline decoration-1 underline-offset-4 transition-opacity hover:opacity-70"
                >
                  WhatsApp
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>{" "}
                or call{" "}
                <a
                  href={`tel:${site.phone}`}
                  className="py-3.5 text-accent-text underline decoration-1 underline-offset-4 transition-opacity hover:opacity-70"
                >
                  {site.phoneDisplay}
                </a>
                .
              </p>
              <p className="text-bone-faint">
                {site.location.display} — {site.reach.toLowerCase()}.
              </p>
            </div>
          </div>

          {/* Form */}
          <div className="lg:col-span-6 lg:col-start-7">
            {status === "success" ? (
              <div
                role="status"
                className="flex h-full min-h-80 flex-col items-start justify-center border border-ink-600 p-10"
              >
                <span className="flex items-center gap-3">
                  <span className="size-2 rounded-full bg-signal" />
                  <span className="kicker text-signal">Message sent</span>
                </span>
                <p className="mt-6 text-2xl font-medium tracking-[-0.025em]">
                  Thanks — we have got it.
                </p>
                <p className="measure mt-3 text-bone-dim">
                  You will hear back from one of us, usually within one working day.
                </p>
                <button
                  type="button"
                  onClick={() => setStatus("idle")}
                  className="mt-8 text-sm text-accent-text underline decoration-1 underline-offset-4 transition-opacity hover:opacity-70"
                >
                  Send another
                </button>
              </div>
            ) : (
              <form
                ref={formRef}
                onSubmit={onSubmit}
                noValidate
                className="flex flex-col gap-10"
              >
                <Honeypot value={values._hp} onChange={(v) => set("_hp", v)} />

                <TextField
                  label="Full name"
                  name="name"
                  required
                  autoComplete="name"
                  placeholder="Your name"
                  value={values.name}
                  onChange={(v) => set("name", v)}
                  error={errors.name}
                />

                <div className="grid gap-10 sm:grid-cols-2">
                  <TextField
                    label="Email"
                    name="email"
                    type="email"
                    required
                    autoComplete="email"
                    placeholder="you@company.com"
                    value={values.email}
                    onChange={(v) => set("email", v)}
                    error={errors.email}
                  />
                  <TextField
                    label="Phone"
                    name="phone"
                    type="tel"
                    required
                    autoComplete="tel"
                    inputMode="tel"
                    placeholder="+91 98765 43210"
                    value={values.phone}
                    onChange={(v) => set("phone", v)}
                    error={errors.phone}
                  />
                </div>

                <TextField
                  label="Company"
                  name="company"
                  autoComplete="organization"
                  placeholder="Where you work"
                  value={values.company}
                  onChange={(v) => set("company", v)}
                />

                <TextArea
                  label="Project details"
                  name="message"
                  rows={5}
                  placeholder="What the software needs to do, and what is prompting it now."
                  value={values.message}
                  onChange={(v) => set("message", v)}
                />

                <Checkbox
                  name="consent"
                  checked={values.consent}
                  onChange={(v) => set("consent", v)}
                  error={errors.consent}
                >
                  I agree that Codart may store these details and contact me about
                  this enquiry. See our{" "}
                  <Link
                    href="/privacy"
                    className="py-3.5 text-accent-text underline decoration-1 underline-offset-4 transition-opacity hover:opacity-70"
                  >
                    privacy policy
                  </Link>
                  .
                </Checkbox>

                <div className="flex flex-wrap items-center gap-x-6 gap-y-4">
                  <Button type="submit" disabled={status === "submitting"}>
                    {status === "submitting" ? "Sending…" : "Send enquiry"}
                  </Button>

                  {status === "error" ? (
                    <p role="alert" className="text-sm text-bone-dim">
                      {failure}{" "}
                      <a
                        href={`mailto:${site.email}`}
                        className="text-accent-text underline decoration-1 underline-offset-4"
                      >
                        Email us instead
                      </a>
                      .
                    </p>
                  ) : null}
                </div>
              </form>
            )}
          </div>
        </div>
      </div>

      {/* Accent band — the one region where the accent owns the surface. */}
      <div className="bg-accent">
        <div className="gutter flex flex-col items-start justify-between gap-6 py-10 sm:flex-row sm:items-center">
          <p className="text-2xl font-semibold tracking-[-0.03em] text-accent-on sm:text-3xl">
            Still deciding? Talk it through with us first.
          </p>
          <ButtonLink href={`mailto:${site.email}`} variant="onAccent">
            {site.email}
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
