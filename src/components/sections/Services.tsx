"use client";

import { useState } from "react";
import { services } from "@/content/site";
import { RevealText, Rise } from "@/components/ui/Reveal";

/**
 * An index rather than a card grid. Hovering (or focusing, or tapping) a row
 * promotes it: the accent rule draws across, the title lifts to full bone, and
 * the detail panel cross-fades to match.
 *
 * The panel is presentational — every row carries its own detail text in the
 * DOM for small screens and assistive tech, so nothing depends on hover.
 */
export function Services() {
  const [active, setActive] = useState(0);
  const current = services[active];

  return (
    <section id="services" className="gutter border-t border-ink-600 py-24 sm:py-36">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <h2 className="text-title max-w-[12ch] font-semibold">
          <RevealText text="What we do" />
        </h2>
        <Rise delay={120}>
          <p className="max-w-[34ch] text-sm text-bone-dim sm:text-right">
            Four service lines. Most projects use more than one of them.
          </p>
        </Rise>
      </div>

      <div className="mt-14 grid gap-12 lg:mt-20 lg:grid-cols-12 lg:gap-16">
        {/* Index */}
        <div className="lg:col-span-7">
          <ul className="hairline-t">
            {services.map((service, i) => {
              const isActive = i === active;

              return (
                <li key={service.id} className="hairline-b">
                  <button
                    type="button"
                    onMouseEnter={() => setActive(i)}
                    onFocus={() => setActive(i)}
                    onClick={() => setActive(i)}
                    aria-current={isActive}
                    className="group block w-full py-7 text-left sm:py-9"
                  >
                    <span className="flex items-baseline gap-5">
                      <span
                        aria-hidden="true"
                        className={`block h-px w-12 shrink-0 origin-left transition-[transform,background-color] duration-500 ease-[var(--ease-out-expo)] sm:w-16 ${
                          isActive ? "scale-x-100 bg-accent" : "scale-x-[0.25] bg-ink-500"
                        }`}
                      />
                      <span
                        className={`text-2xl font-medium tracking-[-0.03em] transition-colors duration-400 sm:text-3xl ${
                          isActive ? "text-bone" : "text-bone-faint"
                        }`}
                      >
                        {service.title}
                      </span>
                    </span>

                    <span
                      className={`mt-2 block pl-9 text-sm transition-colors duration-400 sm:pl-21 ${
                        isActive ? "text-bone-dim" : "text-bone-faint"
                      }`}
                    >
                      {service.summary}
                    </span>

                    {/* Small screens have no hover, so the tapped row expands
                        inline. Collapsed rows keep their text in the DOM. */}
                    <span
                      className={`grid pl-9 transition-[grid-template-rows,opacity] duration-500 ease-[var(--ease-out-expo)] lg:hidden ${
                        isActive ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                      }`}
                    >
                      <span className="block overflow-hidden">
                        <span className="block pt-4 text-[0.9375rem] leading-relaxed text-bone-dim">
                          {service.detail}
                        </span>
                        <span className="mt-4 flex flex-wrap gap-x-4 gap-y-2">
                          {service.items.map((item) => (
                            <span key={item} className="kicker">
                              {item}
                            </span>
                          ))}
                        </span>
                      </span>
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
        </div>

        {/* Detail panel — desktop only, mirrors the active row. */}
        <div className="hidden lg:col-span-4 lg:col-start-9 lg:block">
          <div className="sticky top-32" aria-hidden="true">
            {/* Keyed so React remounts it on change and the entrance replays. */}
            <div key={current.id} className="animate-fade-up">
              <p className="kicker">Includes</p>
              <p className="mt-6 text-base leading-relaxed text-bone-dim">
                {current.detail}
              </p>
              <ul className="mt-8">
                {current.items.map((item) => (
                  <li
                    key={item}
                    className="hairline-b flex items-center gap-3 py-3 text-sm text-bone"
                  >
                    <span className="size-1 shrink-0 rounded-full bg-bone-faint" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
