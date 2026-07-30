"use client";

import { hero, site } from "@/content/site";
import { VectorField } from "@/components/canvas/VectorField";
import { MagneticLink } from "@/components/ui/Button";
import { RevealText, Rise } from "@/components/ui/Reveal";

export function Hero() {
  return (
    <section
      id="top"
      className="relative flex min-h-[100svh] flex-col justify-between overflow-hidden pt-28 pb-8 sm:pt-32"
    >
      {/* The lattice sits behind everything and is the first thing the visitor
          touches — the page reacts before they have read a word. */}
      <VectorField />

      {/* Falls off toward the fold so the headline never competes with the field. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(120%_90%_at_50%_0%,transparent_20%,var(--ink-950)_100%)]"
      />

      <div className="gutter relative flex flex-1 flex-col justify-center">
        <h1 className="text-display max-w-[16ch] font-semibold text-balance">
          <RevealText text={hero.headline.join(" ")} />{" "}
          <RevealText
            text={hero.headlineAccent}
            accentWords={[hero.headlineAccent]}
            startIndex={hero.headline.length}
          />
        </h1>

        <Rise delay={220} className="mt-8 max-w-[52ch] sm:mt-10">
          <p className="text-lead text-bone-dim text-pretty">{hero.lead}</p>
        </Rise>

        <Rise delay={340} className="mt-10 flex flex-wrap items-center gap-3 sm:mt-12">
          <MagneticLink href={hero.primary.href}>{hero.primary.label}</MagneticLink>
          <MagneticLink href={hero.secondary.href} variant="outline" withArrow={false}>
            {hero.secondary.label}
          </MagneticLink>
        </Rise>
      </div>

      {/* Three verifiable facts, not invented metrics. */}
      <Rise delay={460} className="gutter relative">
        <dl className="hairline-t grid grid-cols-1 gap-px pt-8 sm:grid-cols-3">
          {hero.facts.map((fact) => (
            <div key={fact.value} className="flex items-baseline gap-3 sm:flex-col sm:gap-1.5">
              <dt className="text-lg font-medium tracking-[-0.02em] text-bone">
                {fact.value}
              </dt>
              <dd className="text-sm text-bone-dim">{fact.label}</dd>
            </div>
          ))}
        </dl>

        <p className="mt-8 hidden text-xs text-bone-faint sm:block">
          <a
            href={`mailto:${site.email}`}
            className="transition-colors hover:text-bone-dim"
          >
            {site.email}
          </a>
        </p>
      </Rise>
    </section>
  );
}
