"use client";

import { useId, type ReactNode } from "react";

const control =
  "w-full border-b border-ink-500 bg-transparent pb-3 text-base text-bone " +
  "placeholder:text-bone-faint transition-colors duration-300 " +
  "hover:border-ink-500 focus:border-accent focus:outline-none";

function Label({ htmlFor, children }: { htmlFor: string; children: ReactNode }) {
  return (
    <label htmlFor={htmlFor} className="kicker mb-3 block">
      {children}
    </label>
  );
}

function Error({ id, message }: { id: string; message?: string }) {
  if (!message) return null;
  return (
    <p id={id} role="alert" className="mt-2 text-xs text-accent-text">
      {message}
    </p>
  );
}

type BaseProps = {
  label: string;
  name: string;
  error?: string;
  required?: boolean;
};

type TextFieldProps = BaseProps & {
  value: string;
  onChange: (value: string) => void;
  type?: "text" | "email" | "tel";
  placeholder?: string;
  autoComplete?: string;
  /** Surfaces the right keypad on mobile — `tel` for phone numbers. */
  inputMode?: "text" | "email" | "tel";
};

export function TextField({
  label,
  name,
  value,
  onChange,
  error,
  required,
  type = "text",
  placeholder,
  autoComplete,
  inputMode,
}: TextFieldProps) {
  const id = useId();
  const errorId = `${id}-error`;

  return (
    <div>
      <Label htmlFor={id}>
        {label}
        {!required ? <span className="text-bone-faint"> (optional)</span> : null}
      </Label>
      <input
        id={id}
        name={name}
        type={type}
        value={value}
        required={required}
        placeholder={placeholder}
        autoComplete={autoComplete}
        inputMode={inputMode}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? errorId : undefined}
        onChange={(e) => onChange(e.target.value)}
        className={`${control} ${error ? "border-accent" : ""}`}
      />
      <Error id={errorId} message={error} />
    </div>
  );
}

type TextAreaProps = BaseProps & {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  rows?: number;
};

export function TextArea({
  label,
  name,
  value,
  onChange,
  error,
  required,
  placeholder,
  rows = 4,
}: TextAreaProps) {
  const id = useId();
  const errorId = `${id}-error`;

  return (
    <div>
      <Label htmlFor={id}>{label}</Label>
      <textarea
        id={id}
        name={name}
        value={value}
        rows={rows}
        required={required}
        placeholder={placeholder}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? errorId : undefined}
        onChange={(e) => onChange(e.target.value)}
        className={`${control} resize-none ${error ? "border-accent" : ""}`}
      />
      <Error id={errorId} message={error} />
    </div>
  );
}

/** Off-screen honeypot. Hidden from sighted users and assistive tech alike. */
export function Honeypot({
  value,
  onChange,
}: {
  value: string;
  onChange: (value: string) => void;
}) {
  return (
    <div aria-hidden="true" className="absolute left-[-9999px] h-0 w-0 overflow-hidden">
      <label htmlFor="company-website">Company website</label>
      <input
        id="company-website"
        name="company-website"
        type="text"
        tabIndex={-1}
        autoComplete="off"
        value={value}
        onChange={(e) => onChange(e.target.value)}
      />
    </div>
  );
}
