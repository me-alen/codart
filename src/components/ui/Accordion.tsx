"use client";

import { useId, useState } from "react";

type Item = { q: string; a: string };

/**
 * Disclosure list. One panel open at a time, height animated from the measured
 * scroll height so the transition is smooth without hard-coding a size.
 * Uses real buttons with aria-expanded/aria-controls rather than div handlers.
 */
export function Accordion({ items }: { items: readonly Item[] }) {
  const [open, setOpen] = useState<number | null>(0);
  const baseId = useId();

  return (
    <div className="hairline-t">
      {items.map((item, i) => {
        const isOpen = open === i;
        const panelId = `${baseId}-panel-${i}`;
        const buttonId = `${baseId}-button-${i}`;

        return (
          <div key={item.q} className="hairline-b">
            <h3>
              <button
                id={buttonId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpen(isOpen ? null : i)}
                className="group flex w-full items-start justify-between gap-6 py-6 text-left transition-colors duration-300 hover:text-accent-text sm:py-7"
              >
                <span className="text-lg font-medium tracking-[-0.02em] sm:text-xl">
                  {item.q}
                </span>
                <span
                  aria-hidden="true"
                  className="relative mt-2 block size-3.5 shrink-0"
                >
                  <span className="absolute top-1/2 left-0 h-px w-full -translate-y-1/2 bg-current" />
                  <span
                    className={`absolute top-1/2 left-0 h-px w-full -translate-y-1/2 bg-current transition-transform duration-400 ease-[var(--ease-out-expo)] ${
                      isOpen ? "rotate-0" : "rotate-90"
                    }`}
                  />
                </span>
              </button>
            </h3>

            {/* Animated with grid-template-rows rather than `hidden`, which would
                snap. `inert` keeps the collapsed panel out of the tab order and
                the accessibility tree without killing the transition. */}
            <div
              id={panelId}
              role="region"
              aria-labelledby={buttonId}
              inert={!isOpen}
              className="grid transition-[grid-template-rows] duration-500 ease-[var(--ease-out-expo)]"
              style={{ gridTemplateRows: isOpen ? "1fr" : "0fr" }}
            >
              <div className="overflow-hidden">
                <p className="measure pb-7 text-[0.9375rem] leading-relaxed text-bone-dim sm:text-base">
                  {item.a}
                </p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
