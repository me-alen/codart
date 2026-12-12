"use client";

import { useEffect, useRef, useState } from "react";
import { nav, site, work } from "@/content/site";
import { ButtonLink } from "@/components/ui/Button";
import { Wordmark } from "@/components/ui/Wordmark";
import { ThemeToggle } from "@/components/chrome/ThemeToggle";

/** Shown as a mono count beside "Work": a label that names a value. */
const workCount = work.groups.reduce((n, group) => n + group.items.length, 0);

function HomeLink({ className = "" }: { className?: string }) {
  return (
    <a
      href="#top"
      aria-label={`${site.name} — back to top`}
      className={`text-[1.0625rem] font-semibold transition-colors duration-300 hover:text-accent-text ${className}`}
    >
      <Wordmark />
    </a>
  );
}

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const progressRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
      // Written straight to the element so scrolling never re-renders the nav.
      const max = document.documentElement.scrollHeight - window.innerHeight;
      progressRef.current?.style.setProperty(
        "transform",
        `scaleX(${max > 0 ? Math.min(window.scrollY / max, 1) : 0})`,
      );
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Lock the page behind the mobile overlay and restore on close.
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-colors duration-500 ${
          scrolled
            ? "border-b border-ink-600 bg-ink-950/80 backdrop-blur-md"
            : "border-b border-transparent"
        }`}
      >
        {/* Reading progress: a single accent hairline along the header's edge. */}
        <span
          ref={progressRef}
          aria-hidden="true"
          className="absolute inset-x-0 -bottom-px h-px origin-left scale-x-0 bg-accent"
        />
        <div className="gutter flex h-16 items-center justify-between sm:h-20">
          <HomeLink />

          <nav aria-label="Primary" className="hidden items-center gap-9 xl:flex">
            {nav.links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="relative text-sm text-bone-dim transition-colors duration-300 hover:text-bone"
              >
                {link.label}
                {link.href === "#work" ? (
                  <sup className="ml-1 font-mono text-[0.6875rem] text-bone-faint">{workCount}</sup>
                ) : null}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-4">
            <span className="hidden items-center gap-2.5 md:flex">
              <span className="relative flex size-1.5">
                <span className="absolute inline-flex size-full animate-ping rounded-full bg-signal opacity-60" />
                <span className="relative inline-flex size-1.5 rounded-full bg-signal" />
              </span>
              <span className="kicker">{nav.status}</span>
            </span>

            <ThemeToggle />

            {/* max-sm:hidden, not `hidden sm:inline-flex` — the button's base
                class already sets inline-flex, and Tailwind orders display
                utilities in the stylesheet rather than by attribute order, so a
                bare `hidden` loses. A media-query variant wins cleanly. */}
            <ButtonLink href={nav.cta.href} className="max-sm:hidden">
              {nav.cta.label}
            </ButtonLink>

            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              className="relative z-50 flex size-11 flex-col items-center justify-center gap-1.5 xl:hidden"
            >
              <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
              <span
                aria-hidden="true"
                className={`block h-px w-6 bg-bone transition-transform duration-400 ease-[var(--ease-out-expo)] ${
                  open ? "translate-y-[3.5px] rotate-45" : ""
                }`}
              />
              <span
                aria-hidden="true"
                className={`block h-px w-6 bg-bone transition-transform duration-400 ease-[var(--ease-out-expo)] ${
                  open ? "-translate-y-[3.5px] -rotate-45" : ""
                }`}
              />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile overlay. Clipped rather than unmounted so it can animate out. */}
      <div
        id="mobile-menu"
        inert={!open}
        className={`fixed inset-0 z-40 bg-ink-950 transition-[clip-path] duration-700 ease-[var(--ease-out-expo)] xl:hidden ${
          open ? "[clip-path:inset(0_0_0%_0)]" : "[clip-path:inset(0_0_100%_0)]"
        }`}
      >
        <div className="gutter flex h-full flex-col justify-between pt-28 pb-10">
          <nav aria-label="Mobile" className="flex flex-col">
            {nav.links.map((link, i) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                style={{ transitionDelay: open ? `${140 + i * 60}ms` : "0ms" }}
                className={`hairline-b py-5 text-3xl font-medium transition-[transform,opacity] duration-700 ease-[var(--ease-out-expo)] ${
                  open ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"
                }`}
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex flex-col gap-6">
            <a
              href={`mailto:${site.email}`}
              className="py-2 text-lg text-bone-dim transition-colors hover:text-accent-text"
            >
              {site.email}
            </a>
            <ButtonLink
              href={nav.cta.href}
              className="w-full justify-center"
            >
              {nav.cta.label}
            </ButtonLink>
          </div>
        </div>
      </div>
    </>
  );
}
