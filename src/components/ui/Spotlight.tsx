"use client";

import { useRef, type ReactNode } from "react";

/**
 * A surface that lights up under the cursor. The pointer position is written to
 * CSS custom properties on the element itself, so the glow is painted by the
 * compositor and no React state changes on pointermove.
 *
 * The glow is a masked radial tint of the accent — not a shadow — so it reads as
 * light falling across the panel rather than a halo stuck to its edge.
 */
export function Spotlight({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const frame = useRef(0);

  const onPointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el) return;

    // Coalesce to one write per frame; pointermove can fire far faster.
    if (frame.current) return;
    const { clientX, clientY } = event;

    frame.current = requestAnimationFrame(() => {
      frame.current = 0;
      const rect = el.getBoundingClientRect();
      el.style.setProperty("--x", `${clientX - rect.left}px`);
      el.style.setProperty("--y", `${clientY - rect.top}px`);
    });
  };

  return (
    <div
      ref={ref}
      onPointerMove={onPointerMove}
      className={`group/spot relative isolate overflow-hidden ${className}`}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 opacity-0 transition-opacity duration-500 group-hover/spot:opacity-100"
        style={{
          background:
            "radial-gradient(320px circle at var(--x, 50%) var(--y, 50%), color-mix(in oklab, var(--accent) 14%, transparent), transparent 70%)",
        }}
      />
      {children}
    </div>
  );
}
