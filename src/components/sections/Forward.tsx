import { forward } from "@/content/site";
import { RevealText, Rise } from "@/components/ui/Reveal";
import { AgentFlow } from "@/components/sections/AgentFlow";

/**
 * Forward development. The workflow is shown, not described: an interactive
 * log carries the four stages, so the prose around it stays short. One heading,
 * one demo: commitments live in Approach, the stages' timings in Process.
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
    </section>
  );
}
