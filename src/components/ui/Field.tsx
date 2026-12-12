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
      {/* data-lenis-prevent: Lenis takes over the wheel for the whole page, so
          without this a scroll gesture inside the textarea moves the page
          instead of the text. overscroll-contain then stops the scroll from
          chaining to the page once the textarea hits its top or bottom. */}
      <textarea
        id={id}
        name={name}
        value={value}
        rows={rows}
        required={required}
        placeholder={placeholder}
        data-lenis-prevent
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? errorId : undefined}
        onChange={(e) => onChange(e.target.value)}
        className={`${control} resize-none overscroll-contain ${error ? "border-accent" : ""}`}
      />
      <Error id={errorId} message={error} />
    </div>
  );
}

type CheckboxProps = {
  name: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
  children: ReactNode;
  error?: string;
};

/**
 * A real checkbox with `appearance-none` rather than a hidden input behind a
 * fake box — it keeps native keyboard behaviour and the correct role, and only
 * the painting is ours. The box is a small square with a 3px radius, echoing
 * the square dot in the wordmark; the tick is a sibling SVG revealed by
 * `peer-checked`, so it can be drawn in --accent-on over the accent fill.
 */
export function Checkbox({ name, checked, onChange, children, error }: CheckboxProps) {
  const id = useId();
  const errorId = `${id}-error`;

  return (
    <div>
      <div className="flex items-start gap-3">
        <span className="relative mt-0.5 flex shrink-0">
          <input
            id={id}
            name={name}
            type="checkbox"
            checked={checked}
            onChange={(e) => onChange(e.target.checked)}
            aria-invalid={error ? true : undefined}
            aria-describedby={error ? errorId : undefined}
            className="peer size-[18px] cursor-pointer appearance-none rounded-[3px] border border-ink-500 bg-transparent transition-colors duration-200 checked:border-accent checked:bg-accent hover:border-bone-faint checked:hover:border-accent"
          />
          <svg
            aria-hidden="true"
            viewBox="0 0 12 12"
            fill="none"
            className="pointer-events-none absolute top-1/2 left-1/2 size-3 -translate-x-1/2 -translate-y-1/2 scale-75 text-accent-on opacity-0 transition-[transform,opacity] duration-200 peer-checked:scale-100 peer-checked:opacity-100"
          >
            <path
              d="M2.5 6.2 4.8 8.5 9.5 3.8"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </span>

        <label
          htmlFor={id}
          className="cursor-pointer text-sm leading-relaxed text-bone-dim"
        >
          {children}
        </label>
      </div>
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
