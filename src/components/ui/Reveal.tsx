"use client";

import { createElement, type ElementType, type ReactNode } from "react";
import { useInView } from "@/lib/hooks";

type RevealTextProps = {
  /** Plain text — split per word so each can ride its own mask. */
  text: string;
  as?: ElementType;
  className?: string;
  /** Words rendered in the accent, matched case-sensitively. */
  accentWords?: readonly string[];
  /** Offsets the stagger when several blocks share one reveal. */
  startIndex?: number;
};

/**
 * Word-mask reveal. Each word sits in an overflow-hidden box and slides up on a
 * stagger. The text is real text in the DOM — it is only the transform that is
 * animated — so it stays selectable, searchable and readable to a screen reader.
 */
export function RevealText({
  text,
  as = "span",
  className = "",
  accentWords = [],
  startIndex = 0,
}: RevealTextProps) {
  const { ref, inView } = useInView<HTMLElement>();
  const words = text.split(" ");

  return createElement(
    as,
    {
      ref,
      className,
      "data-reveal": inView ? "in" : "pending",
    },
    words.map((word, i) => {
      const isAccent = accentWords.includes(word);
      return (
        <span key={`${word}-${i}`}>
          <span
            className="reveal-word"
            style={{ "--i": startIndex + i } as React.CSSProperties}
          >
            <span className={isAccent ? "text-accent-text" : undefined}>{word}</span>
          </span>
          {i < words.length - 1 ? " " : null}
        </span>
      );
    }),
  );
}

type RiseProps = {
  children: ReactNode;
  className?: string;
  delay?: number;
  as?: ElementType;
};

/** Shared entrance for everything that is not a headline. */
export function Rise({ children, className = "", delay = 0, as = "div" }: RiseProps) {
  const { ref, inView } = useInView<HTMLElement>();

  return createElement(
    as,
    {
      ref,
      className,
      "data-rise": inView ? "in" : "pending",
      style: { "--rise-delay": `${delay}ms` } as React.CSSProperties,
    },
    children,
  );
}
