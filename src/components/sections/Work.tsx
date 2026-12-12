import Image from "next/image";
import { work } from "@/content/site";
import { RevealText, Rise } from "@/components/ui/Reveal";
import { Wordmark } from "@/components/ui/Wordmark";
import { Tilt } from "@/components/ui/Tilt";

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
        <Wordmark className="text-lg font-semibold text-ink-500 select-none" />
      </div>
    );
  }

  return (
    <div className="relative aspect-[16/9] overflow-hidden rounded-sm border border-ink-600 bg-ink-800">
      <Image
        src={src}
        alt={`${name} — screenshot`}
        fill
        /* Matches the grid: half width from md, full width below. */
        sizes="(min-width: 768px) 45vw, 100vw"
        className="object-cover object-top"
      />
    </div>
  );
}

/**
 * One project: a large shot, then a mono line of facts we actually have (kind,
 * status, where it lives), then the name and one paragraph. Nothing invented:
 * no years or metrics that are not in the content.
 */
function Item({
  name,
  kind,
  body,
  href,
  image,
  status,
}: {
  name: string;
  kind: string;
  body: string;
  href?: string;
  image?: string;
  status: string;
}) {
  const heading = (
    <span className="flex items-baseline gap-2">
      {name}
      {href ? <LinkArrow /> : null}
    </span>
  );
  const facts = [kind, status, href ? new URL(href).host.replace(/^www\./, "") : null].filter(
    Boolean,
  );

  return (
    <div className="group/row">
      <Tilt>
        {href ? (
          <a href={href} target="_blank" rel="noopener noreferrer" tabIndex={-1}>
            <Thumb src={image} name={name} />
          </a>
        ) : (
          <Thumb src={image} name={name} />
        )}
      </Tilt>

      <p className="kicker mt-5">{facts.join(" · ")}</p>
      <h4 className="mt-2 text-xl font-medium sm:text-2xl">
        {href ? (
          <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex min-h-11 items-center transition-colors duration-300 hover:text-accent-text"
          >
            {heading}
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
        ) : (
          heading
        )}
      </h4>
      <p className="measure mt-2 text-[0.9375rem] leading-relaxed text-bone-dim">{body}</p>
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

            {/* Two shots a row: large enough to be proof, short enough to scan. */}
            <ul className="hairline-t mt-6 grid gap-x-8 gap-y-14 pt-8 md:grid-cols-2 sm:pt-10">
              {group.items.map((item, i) => (
                <Rise key={item.name} delay={i * 90} as="li">
                  <Item {...item} status={group.label} />
                </Rise>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
