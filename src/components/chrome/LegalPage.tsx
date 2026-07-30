import Link from "next/link";
import type { ReactNode } from "react";
import { site } from "@/content/site";
import { Footer } from "@/components/chrome/Footer";

/**
 * Shared shell for the legal routes. Read mode, not Persuade — the same world,
 * but composed for comprehension: a single measured column, no canvas, no
 * choreography.
 */
export function LegalPage({
  title,
  updated,
  children,
}: {
  title: string;
  updated: string;
  children: ReactNode;
}) {
  return (
    <>
      <header className="gutter hairline-b flex h-16 items-center justify-between sm:h-20">
        <Link
          href="/"
          className="text-[1.0625rem] font-semibold tracking-[-0.03em] transition-colors hover:text-accent-text"
        >
          {site.name}
          <span className="text-accent-text">.</span>
        </Link>
        <Link
          href="/"
          className="text-sm text-bone-dim transition-colors hover:text-bone"
        >
          Back to site
        </Link>
      </header>

      <main id="main" className="gutter py-20 sm:py-28">
        <div className="measure">
          <p className="kicker">Last updated {updated}</p>
          <h1 className="text-title mt-5 font-semibold">{title}</h1>

          <div
            className="mt-14 flex flex-col gap-8
              [&_a]:text-accent-text [&_a]:underline [&_a]:decoration-1 [&_a]:underline-offset-4
              [&_h2]:text-lg [&_h2]:font-medium [&_h2]:tracking-[-0.02em] [&_h2]:text-bone
              [&_p]:text-[0.9375rem] [&_p]:leading-relaxed [&_p]:text-bone-dim
              [&_h2+p]:-mt-4"
          >
            {children}
          </div>
        </div>
      </main>

      <Footer />
    </>
  );
}
