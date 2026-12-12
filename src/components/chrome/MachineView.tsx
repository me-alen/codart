"use client";

import { useEffect, useRef, useState } from "react";
import { buildLlmsTxt } from "@/lib/llms";

// Same text that /llms.txt serves; built from the content module, never fetched.
const text = buildLlmsTxt();

/**
 * Human / Machine switch. Machine shows the page the way an AI agent reads it:
 * the llms.txt markdown, full screen, with a link to the raw file. For a studio
 * that sells agentic delivery, this is the claim made checkable.
 *
 * The pill sits above the overlay (z-70 over z-60) so switching back is always
 * one click. Escape also returns to Human.
 */
export function MachineView() {
  const [machine, setMachine] = useState(false);
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!machine) return;
    closeRef.current?.focus();
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setMachine(false);
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [machine]);

  const option = (active: boolean) =>
    `min-h-11 rounded-full px-4 sm:min-h-0 sm:px-3.5 sm:py-1.5 transition-colors duration-300 ${
      active ? "bg-bone text-ink-950" : "text-bone-faint hover:text-bone"
    }`;

  return (
    <>
      <div
        role="group"
        aria-label="View this page as"
        className="z-[70] mx-auto my-6 flex w-fit rounded-full sm:fixed sm:bottom-5 sm:left-1/2 sm:my-0 sm:-translate-x-1/2 border border-ink-600 bg-ink-900/90 p-1 font-mono text-xs backdrop-blur-md"
      >
        <button type="button" aria-pressed={!machine} onClick={() => setMachine(false)} className={option(!machine)}>
          Human
        </button>
        <button type="button" aria-pressed={machine} onClick={() => setMachine(true)} className={option(machine)}>
          Machine
        </button>
      </div>

      {machine ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Machine view: this page as llms.txt"
          className="fixed inset-0 z-[60] flex flex-col bg-ink-950"
        >
          <div className="gutter flex items-center justify-between gap-4 border-b border-ink-600 py-4">
            <p className="kicker">llms.txt · what an AI agent reads on this site</p>
            <div className="flex items-center gap-5">
              <a href="/llms.txt" className="kicker transition-colors duration-300 hover:text-bone">
                Open raw file
              </a>
              <button
                ref={closeRef}
                type="button"
                onClick={() => setMachine(false)}
                className="kicker transition-colors duration-300 hover:text-bone"
              >
                Close
              </button>
            </div>
          </div>
          <pre
            data-lenis-prevent
            className="gutter flex-1 overflow-auto py-8 pb-28 font-mono text-[0.8125rem] leading-relaxed whitespace-pre-wrap text-bone-dim"
          >
            {text}
          </pre>
        </div>
      ) : null}
    </>
  );
}
