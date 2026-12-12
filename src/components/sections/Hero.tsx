"use client";

import { hero, process, site } from "@/content/site";
import { VectorField } from "@/components/canvas/VectorField";
import { ButtonLink } from "@/components/ui/Button";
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

      <div className="gutter relative grid flex-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="flex flex-col justify-center lg:col-span-7">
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
            <ButtonLink href={hero.primary.href}>{hero.primary.label}</ButtonLink>
            <ButtonLink href={hero.secondary.href} variant="outline" withArrow={false}>
              {hero.secondary.label}
            </ButtonLink>
          </Rise>
        </div>

        {/* The method, as the site describes it. Desktop only, so the mobile hero keeps its length. */}
        <Rise delay={420} className="hidden lg:col-span-5 lg:block">
          <aside
            aria-label={process.title}
            className="rounded-2xl border border-ink-600 bg-ink-900 p-7"
          >
            <p className="kicker">{process.title}</p>
            <ol className="mt-6 divide-y divide-ink-600">
              {process.steps.map((step, i) => (
                <li key={step.n} className="flex items-baseline gap-5 py-5 first:pt-0 last:pb-0">
                  <span
                    className={`w-6 shrink-0 font-mono text-sm tabular-nums ${
                      i === 0 ? "text-accent-text" : "text-bone-faint"
                    }`}
                  >
                    {step.n}
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-lg font-medium text-bone">{step.title}</span>
                    <span className="mt-1 block text-sm text-bone-dim">{step.duration}</span>
                  </span>
                </li>
              ))}
            </ol>
          </aside>
        </Rise>
      </div>

      {/* Three verifiable facts, not invented metrics. */}
      <Rise delay={460} className="gutter relative">
        <dl className="hairline-t grid grid-cols-1 gap-px pt-8 sm:grid-cols-3">
          {hero.facts.map((fact) => (
            <div key={fact.value} className="flex items-baseline gap-3 sm:flex-col sm:gap-1.5">
              <dt className="text-lg font-medium tabular-nums text-bone">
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
