import { approach } from "@/content/site";
import { RevealText, Rise } from "@/components/ui/Reveal";

/**
 * Commitments. The statement first, then a ledger: each row leads with the
 * one-word fact it proves, so the facts that used to sit under the hero are
 * said once, next to the reason they are true.
 */
export function Approach() {
  return (
    <section id="approach" className="gutter border-t border-ink-600 py-24 sm:py-36">
      <div className="grid gap-8 lg:grid-cols-12 lg:gap-16">
        <h2 className="text-title max-w-[14ch] font-semibold text-balance lg:col-span-6">
          <RevealText text={approach.title} accentWords={["build."]} />
        </h2>
        <Rise delay={160} className="lg:col-span-5 lg:col-start-8 lg:self-end">
          <p className="measure text-base leading-relaxed text-bone-dim">{approach.body}</p>
        </Rise>
      </div>

      <dl className="mt-16 lg:mt-24">
        {approach.points.map((point, i) => (
          <Rise key={point.title} delay={i * 120}>
            <div className="grid gap-4 border-t border-ink-600 py-10 sm:py-12 lg:grid-cols-12 lg:gap-16">
              <dt className="lg:col-span-5">
                <span className="block text-5xl font-medium tracking-[-0.03em] sm:text-6xl">
                  {point.value}
                </span>
                <span className="kicker mt-3 block">{point.note}</span>
              </dt>
              <dd className="lg:col-span-6 lg:col-start-7">
                <p className="text-xl font-medium text-balance">{point.title}</p>
                <p className="measure mt-4 text-[0.9375rem] leading-relaxed text-bone-dim sm:text-base">
                  {point.body}
                </p>
              </dd>
            </div>
          </Rise>
        ))}
      </dl>
    </section>
  );
}
