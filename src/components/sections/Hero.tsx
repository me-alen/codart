"use client";

import Image from "next/image";
import { useState } from "react";
import { hero, work, type Project } from "@/content/site";
import { ButtonLink } from "@/components/ui/Button";
import { RevealText, Rise } from "@/components/ui/Reveal";

type Shot = Project & { image: string; status: string };

/* Real shipped work is the hero's visual: proof instead of decoration. */
const shots: Shot[] = hero.showcase.flatMap((name) => {
  for (const group of work.groups) {
    const item = (group.items as readonly Project[]).find((p) => p.name === name);
    if (item?.image) return [{ ...item, image: item.image, status: group.label }];
  }
  return [];
});

function host(href?: string) {
  return href ? new URL(href).host.replace(/^www\./, "") : "In development";
}

export function Hero() {
  const [active, setActive] = useState(0);
  const current = shots[active];

  return (
    <section id="top" className="relative overflow-hidden pt-32 sm:pt-40">
      <div className="gutter">
        <h1 className="text-display max-w-[14ch] font-semibold text-balance">
          <RevealText text={hero.headline.join(" ")} />{" "}
          <RevealText
            text={hero.headlineAccent}
            accentWords={[hero.headlineAccent]}
            startIndex={hero.headline.length}
          />
        </h1>

        <div className="mt-10 grid gap-8 lg:mt-14 lg:grid-cols-12 lg:items-end lg:gap-16">
          <Rise delay={220} className="lg:col-span-6">
            <p className="text-lead max-w-[52ch] text-bone-dim text-pretty">{hero.lead}</p>
          </Rise>
          <Rise
            delay={340}
            className="flex flex-wrap items-center gap-3 lg:col-span-5 lg:col-start-8 lg:justify-end"
          >
            <ButtonLink href={hero.primary.href}>{hero.primary.label}</ButtonLink>
            <ButtonLink href={hero.secondary.href} variant="outline" withArrow={false}>
              {hero.secondary.label}
            </ButtonLink>
          </Rise>
        </div>
      </div>

      {current ? (
        <Rise delay={460} className="gutter mt-16 sm:mt-24">
          <figure>
            {/* Switcher: plain toggle buttons, so every project stays reachable by keyboard. */}
            <div className="flex items-end justify-between gap-6 pb-5">
              <p className="kicker max-sm:hidden">Recent work</p>
              <div className="flex gap-6 overflow-x-auto sm:gap-8" data-lenis-prevent>
                {shots.map((shot, i) => (
                  <button
                    key={shot.name}
                    type="button"
                    aria-pressed={i === active}
                    onClick={() => setActive(i)}
                    className={`shrink-0 border-b pb-2 text-left text-sm transition-colors duration-300 ${
                      i === active
                        ? "border-accent text-bone"
                        : "border-transparent text-bone-faint hover:text-bone-dim"
                    }`}
                  >
                    {shot.name}
                    <span className="ml-2 font-mono text-xs text-bone-faint">{shot.kind}</span>
                  </button>
                ))}
              </div>
            </div>

            <div className="overflow-hidden rounded-t-2xl border border-b-0 border-ink-600 bg-ink-900">
              <div className="flex h-11 items-center gap-4 border-b border-ink-600 px-4">
                <span aria-hidden="true" className="flex gap-1.5">
                  <span className="size-2.5 rounded-full bg-ink-600" />
                  <span className="size-2.5 rounded-full bg-ink-600" />
                  <span className="size-2.5 rounded-full bg-ink-600" />
                </span>
                <span className="flex-1 truncate text-center font-mono text-xs text-bone-faint">
                  {host(current.href)}
                </span>
                <span aria-hidden="true" className="w-[46px]" />
              </div>

              <div className="relative aspect-[16/10] sm:aspect-[16/9]">
                {shots.map((shot, i) => (
                  <Image
                    key={shot.name}
                    src={shot.image}
                    alt={`${shot.name} — ${shot.kind.toLowerCase()} built by Codart`}
                    aria-hidden={i !== active}
                    fill
                    preload={i === 0}
                    sizes="(min-width: 1024px) 90vw, 100vw"
                    className={`object-cover object-top transition-opacity duration-500 ease-[var(--ease-out-quart)] ${
                      i === active ? "opacity-100" : "opacity-0"
                    }`}
                  />
                ))}
              </div>
            </div>

            <figcaption className="sr-only">
              {current.name}, {current.kind}. {current.status}.
            </figcaption>
          </figure>
        </Rise>
      ) : null}
    </section>
  );
}
