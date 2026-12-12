import { forward } from "@/content/site";
import { RevealText, Rise } from "@/components/ui/Reveal";
import { AgentFlow } from "@/components/sections/AgentFlow";

/**
 * Forward development. The workflow is shown, not described: an interactive
 * log carries the four stages, so the prose around it stays short. Then the
 * market direction and the team in one row, and three commitments.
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

      <Rise delay={120} className="mt-16 lg:mt-24">
        <AgentFlow />
      </Rise>

      <div className="mt-24 grid gap-16 lg:mt-32 lg:grid-cols-12">
        <div className="lg:col-span-6">
          <p className="kicker">{forward.trends.title}</p>
          <dl className="mt-6">
            {forward.trends.items.map((item, i) => (
              <Rise key={item.title} delay={i * 100}>
                <div className="grid gap-2 border-t border-ink-600 py-6 sm:grid-cols-12 sm:gap-8">
                  <dt className="text-xl font-medium tracking-[-0.02em] sm:col-span-4">
                    {item.value}
                  </dt>
                  <dd className="text-base text-bone-dim sm:col-span-8">{item.title}</dd>
                </div>
              </Rise>
            ))}
          </dl>
        </div>

        <Rise delay={140} className="lg:col-span-5 lg:col-start-8">
          <h3 className="text-3xl font-medium tracking-[-0.03em] sm:text-4xl">
            {forward.team.title}
          </h3>
          <p className="measure mt-5 text-base leading-relaxed text-bone-dim">
            {forward.team.body}
          </p>
          <ul className="mt-8">
            {forward.team.practices.map((practice) => (
              <li
                key={practice}
                className="hairline-t flex items-start gap-4 py-3.5 text-[0.9375rem] text-bone-dim"
              >
                <span aria-hidden="true" className="mt-2 size-1.5 shrink-0 bg-accent" />
                {practice}
              </li>
            ))}
          </ul>
        </Rise>
      </div>

      <div className="mt-20 grid gap-8 border-t border-ink-600 pt-10 md:grid-cols-3 lg:mt-28">
        {forward.principles.map((principle, i) => (
          <Rise key={principle.title} delay={i * 100}>
            <p className="text-lg font-medium">{principle.title}</p>
            <p className="mt-2 text-sm leading-relaxed text-bone-dim sm:text-[0.9375rem]">
              {principle.body}
            </p>
          </Rise>
        ))}
      </div>
    </section>
  );
}
