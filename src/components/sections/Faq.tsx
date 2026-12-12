import { faq, site } from "@/content/site";
import { Accordion } from "@/components/ui/Accordion";
import { RevealText, Rise } from "@/components/ui/Reveal";

export function Faq() {
  return (
    <section id="faq" className="gutter border-t border-ink-600 py-24 sm:py-36">
      <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-4">
          <div className="lg:sticky lg:top-32">
            <h2 className="text-title max-w-[10ch] font-semibold text-balance">
              <RevealText text={faq.title} />
            </h2>
            <Rise delay={140}>
              <p className="mt-6 max-w-[30ch] text-sm text-bone-dim">
                Anything not covered here,{" "}
                <a
                  href={`mailto:${site.email}`}
                  className="py-3.5 text-accent-text underline decoration-1 underline-offset-4 transition-opacity hover:opacity-70"
                >
                  just ask
                </a>
                .
              </p>
            </Rise>
          </div>
        </div>

        <div className="lg:col-span-7 lg:col-start-6">
          <Accordion items={faq.items} />
        </div>
      </div>
    </section>
  );
}
