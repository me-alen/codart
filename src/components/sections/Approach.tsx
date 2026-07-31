import { approach } from "@/content/site";
import { RevealText, Rise } from "@/components/ui/Reveal";

/**
 * The argument section. Deliberately not a three-card grid — it reads as a
 * statement followed by a ledger, because the three points are the evidence for
 * the claim above them rather than three peer features.
 *
 * The copy speaks in the first person throughout and makes no comparison to
 * anyone else: this is a commitment, not a complaint about the market.
 */
export function Approach() {
  return (
    <section id="approach" className="gutter py-24 sm:py-36">
      <div className="grid gap-14 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-5">
          <h2 className="text-title max-w-[14ch] font-semibold text-balance">
            <RevealText text={approach.title} accentWords={["build."]} />
          </h2>
          <Rise delay={160}>
            <p className="measure mt-7 text-base leading-relaxed text-bone-dim">
              {approach.body}
            </p>
          </Rise>
        </div>

        <div className="lg:col-span-6 lg:col-start-7">
          <dl>
            {approach.points.map((point, i) => (
              <Rise key={point.title} delay={i * 120}>
                <div className="hairline-t py-8 first:border-t-0 first:pt-0 sm:py-10">
                  <dt className="flex gap-5">
                    <span
                      aria-hidden="true"
                      className="mt-1.5 h-px w-8 shrink-0 bg-accent"
                    />
                    <span className="text-xl font-medium tracking-[-0.025em] text-balance">
                      {point.title}
                    </span>
                  </dt>
                  <dd className="measure mt-4 pl-13 text-[0.9375rem] leading-relaxed text-bone-dim">
                    {point.body}
                  </dd>
                </div>
              </Rise>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
