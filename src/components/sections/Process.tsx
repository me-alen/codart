"use client";

import { useEffect, useRef, useState } from "react";
import { process } from "@/content/site";
import { RevealText, Rise } from "@/components/ui/Reveal";

/**
 * The one place section numbers are legitimate: these four stages are a
 * sequence, and their order is the information.
 *
 * The heading and a progress rail pin while the stages scroll past. The active
 * stage is derived from which card is nearest the viewport centre.
 */
export function Process() {
  const [active, setActive] = useState(0);
  const stepsRef = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const index = Number((entry.target as HTMLElement).dataset.index);
            setActive(index);
          }
        }
      },
      // A narrow band across the middle of the viewport.
      { rootMargin: "-45% 0px -45% 0px" },
    );

    for (const el of stepsRef.current) if (el) io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <section id="process" className="gutter border-t border-ink-600 py-24 sm:py-36">
      <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
        {/* Pinned column */}
        <div className="lg:col-span-4">
          <div className="lg:sticky lg:top-32">
            <h2 className="text-title max-w-[11ch] font-semibold text-balance">
              <RevealText text={process.title} accentWords={["runs"]} />
            </h2>
            <Rise delay={140}>
              <p className="mt-6 max-w-[32ch] text-base text-bone-dim">{process.lead}</p>
            </Rise>

            {/* Progress rail — desktop only; it duplicates the visible sequence. */}
            <div aria-hidden="true" className="mt-12 hidden lg:block">
              {process.steps.map((step, i) => (
                <div key={step.n} className="flex items-center gap-4 py-2">
                  <span
                    className={`block h-px w-10 origin-left transition-[transform,background-color] duration-600 ease-[var(--ease-out-expo)] ${
                      i === active ? "scale-x-100 bg-accent" : "scale-x-50 bg-ink-500"
                    }`}
                  />
                  <span
                    className={`font-mono text-xs transition-colors duration-400 ${
                      i === active ? "text-bone" : "text-bone-faint"
                    }`}
                  >
                    {step.title}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Stages */}
        <ol className="lg:col-span-7 lg:col-start-6">
          {process.steps.map((step, i) => (
            <li key={step.n}>
              <div
                ref={(el) => {
                  stepsRef.current[i] = el;
                }}
                data-index={i}
                className="hairline-t py-10 first:border-t-0 first:pt-0 sm:py-14"
              >
                <div className="flex items-baseline justify-between gap-6">
                  <span
                    className={`font-mono text-sm transition-colors duration-500 ${
                      i === active ? "text-accent-text" : "text-bone-faint"
                    }`}
                  >
                    {step.n}
                  </span>
                  <span className="kicker">{step.duration}</span>
                </div>

                <h3 className="mt-5 text-3xl font-medium tracking-[-0.03em] sm:text-4xl">
                  {step.title}
                </h3>
                <p className="measure mt-4 text-[0.9375rem] leading-relaxed text-bone-dim sm:text-base">
                  {step.body}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
