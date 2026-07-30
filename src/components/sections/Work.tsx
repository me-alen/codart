import { work, site } from "@/content/site";
import { RevealText, Rise } from "@/components/ui/Reveal";

/**
 * PLACEHOLDER SECTION.
 *
 * No real client work has been supplied, so this does not pretend otherwise.
 * It describes the *kinds* of projects truthfully and is explicitly labelled as
 * in preparation — no client names, no invented metrics, no fake logos.
 *
 * Replace `work.items` in src/content/site.ts with real case studies before
 * launch, or delete this section from src/app/page.tsx.
 */
export function Work() {
  return (
    <section id="work" className="gutter border-t border-ink-600 py-24 sm:py-36">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <h2 className="text-title max-w-[12ch] font-semibold">
          <RevealText text={work.title} />
        </h2>
        <Rise delay={120}>
          <p className="flex items-center gap-2.5 text-sm text-bone-faint">
            <span aria-hidden="true" className="size-1.5 rounded-full bg-ink-500" />
            {work.note}
          </p>
        </Rise>
      </div>

      <ul className="mt-14 lg:mt-20">
        {work.items.map((item, i) => (
          <Rise key={item.title} delay={i * 100}>
            <li className="hairline-t py-8 sm:py-10">
              <div className="grid gap-4 sm:grid-cols-12 sm:gap-8">
                <p className="kicker sm:col-span-2 sm:pt-1.5">{item.kind}</p>
                <h3 className="text-xl font-medium tracking-[-0.025em] text-balance sm:col-span-5 sm:text-2xl">
                  {item.title}
                </h3>
                <p className="text-[0.9375rem] leading-relaxed text-bone-dim sm:col-span-5">
                  {item.body}
                </p>
              </div>
            </li>
          </Rise>
        ))}
      </ul>

      <Rise delay={200}>
        <p className="hairline-t measure pt-8 text-sm text-bone-dim">
          Detailed write-ups are in preparation. If you want specifics on work
          relevant to your project,{" "}
          <a
            href={`mailto:${site.email}`}
            className="text-accent-text underline decoration-1 underline-offset-4 transition-opacity hover:opacity-70"
          >
            ask us directly
          </a>
          .
        </p>
      </Rise>
    </section>
  );
}
