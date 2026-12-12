"use client";

import { useEffect, useRef } from "react";
import { marquee } from "@/content/site";
import { useReducedMotion, useScrollVelocity } from "@/lib/hooks";

/**
 * Capability ticker. It drifts on its own, but scrolling accelerates it and
 * reverses its direction — so the strip behaves like something with mass that
 * the page is dragging past, rather than a looping GIF.
 *
 * Under reduced motion it renders as a static wrapped list of the same words.
 */
export function Marquee() {
  const trackRef = useRef<HTMLDivElement>(null);
  const { velocity, direction } = useScrollVelocity();
  const reduced = useReducedMotion();

  useEffect(() => {
    const track = trackRef.current;
    if (!track || reduced) return;

    let offset = 0;
    let raf = 0;
    let skew = 0;

    const tick = () => {
      // Half the track is a duplicate, so wrapping at 50% is seamless.
      const span = track.scrollWidth / 2;
      const boost = Math.min(velocity.current * 0.7, 26);
      offset += (0.55 + boost) * direction.current;

      if (span > 0) {
        if (offset >= span) offset -= span;
        if (offset <= -span) offset += span;
      }

      const targetSkew = Math.min(velocity.current * 0.16, 5) * -direction.current;
      skew += (targetSkew - skew) * 0.1;

      track.style.transform = `translate3d(${-offset}px, 0, 0) skewX(${skew.toFixed(2)}deg)`;
      raf = requestAnimationFrame(tick);
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [velocity, direction, reduced]);

  if (reduced) {
    return (
      <section aria-label="What we build" className="hairline-y gutter border-y border-ink-600 py-8">
        <ul className="flex flex-wrap gap-x-8 gap-y-3">
          {marquee.map((item) => (
            <li key={item} className="text-lg text-bone-dim">
              {item}
            </li>
          ))}
        </ul>
      </section>
    );
  }

  return (
    <section
      aria-label="What we build"
      className="relative overflow-hidden border-y border-ink-600 py-7 sm:py-9"
    >
      <div ref={trackRef} className="flex w-max will-change-transform">
        {/* Duplicated for the wrap; the copy is hidden from assistive tech. */}
        {[0, 1].map((copy) => (
          <ul
            key={copy}
            aria-hidden={copy === 1}
            className="flex shrink-0 items-center"
          >
            {marquee.map((item) => (
              <li
                key={item}
                className="flex shrink-0 items-center gap-8 px-8 text-2xl font-medium tracking-[-0.025em] whitespace-nowrap text-bone sm:text-3xl"
              >
                {item}
                <span aria-hidden="true" className="size-1.5 rounded-full bg-ink-500" />
              </li>
            ))}
          </ul>
        ))}
      </div>
    </section>
  );
}
