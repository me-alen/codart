import Link from "next/link";
import { site } from "@/content/site";
import { MagneticLink } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <main
      id="main"
      className="gutter flex min-h-[100svh] flex-col items-start justify-center"
    >
      <p className="kicker">Error 404</p>
      <h1 className="text-display mt-6 max-w-[14ch] font-semibold text-balance">
        This page does not exist<span className="text-accent-text">.</span>
      </h1>
      <p className="measure mt-6 text-lead text-bone-dim">
        The link is broken or the page has moved. Everything {site.name} does is on
        the home page.
      </p>

      <div className="mt-10 flex flex-wrap items-center gap-3">
        <MagneticLink href="/">Back to the home page</MagneticLink>
        <Link
          href={`mailto:${site.email}`}
          className="px-2 text-sm text-bone-dim underline decoration-1 underline-offset-4 transition-colors hover:text-bone"
        >
          {site.email}
        </Link>
      </div>
    </main>
  );
}
