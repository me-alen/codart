import Link from "next/link";
import type { ComponentPropsWithoutRef, ReactNode } from "react";

/* Variants are a closed set rather than something callers patch through
   className: Tailwind orders utilities of the same property in the stylesheet,
   not by attribute order, so a colour passed in from outside silently loses to
   the variant's own. `onAccent` exists for exactly that reason — it is the
   button as it appears on the accent band. */
type Variant = "solid" | "outline" | "onAccent";

/* Motion here is deliberately small: a colour transition, the arrow stepping
   forward, and a press state. No cursor-following — see the note in lib/hooks. */
const base =
  "group relative inline-flex items-center gap-3 rounded-full px-6 py-3.5 text-sm font-medium " +
  "transition-[color,background-color,border-color,transform] duration-300 ease-[var(--ease-out-quart)] " +
  "active:scale-[0.98] disabled:pointer-events-none disabled:opacity-50";

const variants: Record<Variant, string> = {
  solid: "bg-accent text-accent-on hover:bg-accent-deep",
  outline: "border border-ink-500 text-bone hover:border-bone hover:bg-ink-800",
  onAccent:
    "border border-accent-on/35 text-accent-on hover:border-accent-on hover:bg-accent-on/10",
};

/** The one motion the button owns — it steps forward on hover. */
function Arrow() {
  return (
    <svg
      aria-hidden="true"
      width="14"
      height="14"
      viewBox="0 0 14 14"
      fill="none"
      className="transition-transform duration-300 ease-[var(--ease-out-expo)] group-hover:translate-x-1"
    >
      <path
        d="M1 7h11M7.5 2.5 12 7l-4.5 4.5"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

type ButtonLinkProps = {
  href: string;
  children: ReactNode;
  variant?: Variant;
  className?: string;
  withArrow?: boolean;
};

export function ButtonLink({
  href,
  children,
  variant = "solid",
  className = "",
  withArrow = true,
}: ButtonLinkProps) {
  const isInternal = href.startsWith("/") || href.startsWith("#");

  const content = (
    <>
      {children}
      {withArrow ? <Arrow /> : null}
    </>
  );

  if (isInternal) {
    return (
      <Link href={href} className={`${base} ${variants[variant]} ${className}`}>
        {content}
      </Link>
    );
  }

  return (
    <a href={href} className={`${base} ${variants[variant]} ${className}`}>
      {content}
    </a>
  );
}

type ButtonProps = ComponentPropsWithoutRef<"button"> & {
  variant?: Variant;
  withArrow?: boolean;
};

export function Button({
  variant = "solid",
  withArrow = true,
  className = "",
  children,
  ...props
}: ButtonProps) {
  return (
    <button className={`${base} ${variants[variant]} ${className}`} {...props}>
      {children}
      {withArrow ? <Arrow /> : null}
    </button>
  );
}
