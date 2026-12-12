import { forward } from "@/content/site";
import { RevealText, Rise } from "@/components/ui/Reveal";

/**
 * Forward development. The method first, then where the market is going, then
 * the team and the rules we hold ourselves to. Ledger rows and hairlines, the
 * same grammar as Approach, so the page reads as one system.
 */
export function Forward() {
  return (
    <section id="forward" className="gutter border-t border-ink-600 py-24 sm:py-36">
      <div className="grid gap-8 lg:grid-cols-12 lg:gap-16">
        <h2 className="text-title max-w-[15ch] font-semibold text-balance lg:col-span-7">
          <RevealText text={forward.title} accentWords={["forward,"]} />
        </h2>
        <Rise delay={160} className="lg:col-span-4 lg:col-start-9 lg:self-end">
          <p className="measure text-base leading-relaxed text-bone-dim">{forward.lead}</p>
        </Rise>
      </div>

      {/* Method: four stages, one per column on wide screens. */}
      <ol className="mt-16 grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:mt-24 lg:grid-cols-4">
        {forward.stages.map((stage, i) => (
          <li key={stage.n}>
            <Rise delay={i * 100}>
              <div className="hairline-t pt-8">
                <span className="font-mono text-sm text-bone-faint">{stage.n}</span>
                <h3 className="mt-6 text-3xl font-medium tracking-[-0.03em] sm:text-4xl">
                  {stage.verb}
                </h3>
                <span className="kicker mt-3 block">{stage.note}</span>
                <p className="measure mt-5 text-[0.9375rem] leading-relaxed text-bone-dim sm:text-base">
                  {stage.body}
                </p>
              </div>
            </Rise>
          </li>
        ))}
      </ol>

      {/* Market direction and team, side by side on wide screens. */}
      <div className="mt-24 grid gap-16 lg:mt-32 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-6">
          <p className="kicker">{forward.trends.title}</p>
          <dl className="mt-8">
            {forward.trends.items.map((item, i) => (
              <Rise key={item.title} delay={i * 120}>
                <div className="grid gap-3 border-t border-ink-600 py-8 sm:grid-cols-12 sm:gap-8">
                  <dt className="sm:col-span-4">
                    <span className="block text-2xl font-medium tracking-[-0.02em]">
                      {item.value}
                    </span>
                  </dt>
                  <dd className="sm:col-span-8">
                    <p className="text-lg font-medium text-balance">{item.title}</p>
                    <p className="measure mt-3 text-[0.9375rem] leading-relaxed text-bone-dim">
                      {item.body}
                    </p>
                  </dd>
                </div>
              </Rise>
            ))}
          </dl>
        </div>

        <Rise delay={140} className="lg:col-span-5 lg:col-start-8">
          <div className="lg:sticky lg:top-32">
            <h3 className="text-3xl font-medium tracking-[-0.03em] sm:text-4xl">
              {forward.team.title}
            </h3>
            <p className="measure mt-6 text-base leading-relaxed text-bone-dim">
              {forward.team.body}
            </p>
            <ul className="mt-10">
              {forward.team.practices.map((practice) => (
                <li
                  key={practice}
                  className="hairline-t flex items-start gap-4 py-4 text-[0.9375rem] text-bone-dim sm:text-base"
                >
                  <span aria-hidden="true" className="mt-2.5 size-1.5 shrink-0 bg-accent" />
                  {practice}
                </li>
              ))}
            </ul>
          </div>
        </Rise>
      </div>

      {/* The rules we hold ourselves to, stated as commitments. */}
      <div className="mt-24 grid gap-10 border-t border-ink-600 pt-12 md:grid-cols-3 md:gap-8 lg:mt-32">
        {forward.principles.map((principle, i) => (
          <Rise key={principle.title} delay={i * 100}>
            <p className="text-lg font-medium text-balance">{principle.title}</p>
            <p className="measure mt-3 text-sm leading-relaxed text-bone-dim sm:text-[0.9375rem]">
              {principle.body}
            </p>
          </Rise>
        ))}
      </div>
    </section>
  );
}
