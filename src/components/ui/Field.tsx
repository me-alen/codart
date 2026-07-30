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
  type?: "text" | "email";
  placeholder?: string;
  autoComplete?: string;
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

type Option = { value: string; label: string };

type ChoiceProps = BaseProps & {
  options: readonly Option[];
  value: string;
  onChange: (value: string) => void;
};

/**
 * Radio group rendered as pills. Native inputs are kept in the DOM (visually
 * hidden, not display:none) so keyboard arrow-key navigation and screen-reader
 * grouping work exactly as they would with a stock control.
 */
export function ChoiceGroup({
  label,
  name,
  options,
  value,
  onChange,
  error,
  required,
}: ChoiceProps) {
  const id = useId();
  const errorId = `${id}-error`;

  return (
    <fieldset aria-describedby={error ? errorId : undefined}>
      <legend className="kicker mb-3">
        {label}
        {!required ? <span className="text-bone-faint"> (optional)</span> : null}
      </legend>
      <div className="flex flex-wrap gap-2">
        {options.map((option, i) => {
          const optionId = `${id}-${option.value}`;
          const checked = value === option.value;

          return (
            <span key={option.value} className="relative">
              <input
                id={optionId}
                type="radio"
                name={name}
                value={option.value}
                checked={checked}
                onChange={() => onChange(option.value)}
                /* Marking the first radio invalid gives the form's
                   focus-first-error pass something to land on when the group
                   itself is what is missing. */
                aria-invalid={error && i === 0 ? true : undefined}
                aria-describedby={error && i === 0 ? errorId : undefined}
                className="peer absolute size-0 opacity-0"
              />
              <label
                htmlFor={optionId}
                className={`block cursor-pointer rounded-full border px-4 py-2 text-sm transition-colors duration-300 peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-offset-3 peer-focus-visible:outline-accent-text ${
                  checked
                    ? "border-accent bg-accent text-accent-on"
                    : "border-ink-500 text-bone-dim hover:border-bone-faint hover:text-bone"
                }`}
              >
                {option.label}
              </label>
            </span>
          );
        })}
      </div>
      <Error id={errorId} message={error} />
    </fieldset>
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
