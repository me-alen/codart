import Image from "next/image";
import { work } from "@/content/site";
import { RevealText, Rise } from "@/components/ui/Reveal";
import { Wordmark } from "@/components/ui/Wordmark";

/** Only drawn for rows that actually go somewhere. */
function LinkArrow() {
  return (
    <svg
      aria-hidden="true"
      width="13"
      height="13"
      viewBox="0 0 13 13"
      fill="none"
      className="shrink-0 translate-y-px transition-transform duration-300 ease-[var(--ease-out-expo)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
    >
      <path
        d="M3 10 10 3M4.5 3H10v5.5"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/**
 * Screenshots are wide, and the part worth seeing is the top of the page, so
 * they are cropped to a consistent 16:9 from the top edge rather than centred.
 * A project with no shot yet gets the Codart mark instead of a gap.
 */
function Thumb({ src, name }: { src?: string; name: string }) {
  if (!src) {
    return (
      <div
        aria-hidden="true"
        className="flex aspect-[16/9] items-center justify-center overflow-hidden rounded-sm border border-ink-600 bg-ink-800"
      >
        <Wordmark className="text-lg font-semibold tracking-[-0.03em] text-ink-500 select-none" />
      </div>
    );
  }

  return (
    <div className="relative aspect-[16/9] overflow-hidden rounded-sm border border-ink-600 bg-ink-800">
      <Image
        src={src}
        alt={`${name} — screenshot`}
        fill
        /* Matches the grid: 3/12 at lg, 4/12 at sm, full width below. */
        sizes="(min-width: 1024px) 25vw, (min-width: 640px) 33vw, 100vw"
        className="object-cover object-top transition-transform duration-700 ease-[var(--ease-out-expo)] group-hover/row:scale-[1.03]"
      />
    </div>
  );
}

function Row({
  name,
  kind,
  body,
  href,
  image,
}: {
  name: string;
  kind: string;
  body: string;
  href?: string;
  image?: string;
}) {
  const heading = (
    <span className="flex items-baseline gap-2">
      {name}
      {href ? <LinkArrow /> : null}
    </span>
  );

  return (
    <div className="group/row grid gap-5 sm:grid-cols-12 sm:gap-8">
      <div className="sm:col-span-4 lg:col-span-3">
        {href ? (
          <a href={href} target="_blank" rel="noopener noreferrer" tabIndex={-1}>
            <Thumb src={image} name={name} />
          </a>
        ) : (
          <Thumb src={image} name={name} />
        )}
      </div>

      <div className="sm:col-span-8 lg:col-span-4">
        <p className="kicker">{kind}</p>
        <h4 className="mt-3 text-xl font-medium tracking-[-0.025em] sm:text-2xl">
          {href ? (
            <a
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex transition-colors duration-300 hover:text-accent-text"
            >
              {heading}
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          ) : (
            heading
          )}
        </h4>
      </div>

      <p className="text-[0.9375rem] leading-relaxed text-bone-dim sm:col-span-12 lg:col-span-5">
        {body}
      </p>
    </div>
  );
}

export function Work() {
  return (
    <section id="work" className="gutter border-t border-ink-600 py-24 sm:py-36">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <h2 className="text-title max-w-[12ch] font-semibold">
          <RevealText text={work.title} />
        </h2>
        <Rise delay={120}>
          <p className="max-w-[42ch] text-sm text-bone-dim sm:text-right">{work.lead}</p>
        </Rise>
      </div>

      <div className="mt-14 flex flex-col gap-16 lg:mt-20 lg:gap-20">
        {work.groups.map((group) => (
          <div key={group.label}>
            <Rise>
              <div className="flex items-baseline gap-3">
                <span
                  aria-hidden="true"
                  className={`block size-1.5 shrink-0 translate-y-[-2px] ${
                    group.status === "public" ? "bg-accent" : "bg-ink-500"
                  }`}
                />
                <h3 className="text-sm font-medium text-bone">{group.label}</h3>
                <p className="text-sm text-bone-faint">{group.note}</p>
              </div>
            </Rise>

            <ul className="mt-6">
              {group.items.map((item, i) => (
                <Rise key={item.name} delay={i * 90}>
                  <li className="hairline-t py-8 sm:py-10">
                    <Row {...item} />
                  </li>
                </Rise>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
