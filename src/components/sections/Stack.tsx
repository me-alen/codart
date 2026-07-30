import { stack } from "@/content/site";
import { RevealText, Rise } from "@/components/ui/Reveal";
import { Spotlight } from "@/components/ui/Spotlight";

export function Stack() {
  return (
    <section id="stack" className="gutter border-t border-ink-600 py-24 sm:py-36">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <h2 className="text-title max-w-[12ch] font-semibold">
          <RevealText text={stack.title} />
        </h2>
        <Rise delay={120}>
          <p className="max-w-[36ch] text-sm text-bone-dim sm:text-right">{stack.lead}</p>
        </Rise>
      </div>

      <div className="mt-14 grid gap-px overflow-hidden rounded-lg border border-ink-600 bg-ink-600 sm:grid-cols-2 lg:mt-20 lg:grid-cols-4">
        {stack.groups.map((group, i) => (
          <Rise key={group.label} delay={i * 90}>
            <Spotlight className="h-full bg-ink-900 p-7 sm:p-8">
              <h3 className="kicker">{group.label}</h3>
              <ul className="mt-6 flex flex-col gap-3">
                {group.items.map((item) => (
                  <li
                    key={item}
                    className="font-mono text-sm text-bone-dim transition-colors duration-300 group-hover/spot:text-bone"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </Spotlight>
          </Rise>
        ))}
      </div>
    </section>
  );
}
