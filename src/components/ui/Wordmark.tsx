import { site } from "@/content/site";

/**
 * The Codart wordmark, set in type.
 *
 * The dot is a real square rather than a typographic period, so the rendered
 * mark matches the outlined SVGs in /public/brand exactly. Its size and offset
 * are in `em`, derived from the same ratios used to generate those files
 * (dot = 0.26 × cap height, gap = 0.09em), so it stays correct at any font size.
 *
 * Use the SVGs for anything outside the app — favicons, social, print, decks.
 */
export function Wordmark({ className = "" }: { className?: string }) {
  return (
    <span className={className}>
      {site.name}
      <span
        aria-hidden="true"
        className="ml-[0.09em] inline-block size-[0.185em] bg-accent"
      />
    </span>
  );
}
