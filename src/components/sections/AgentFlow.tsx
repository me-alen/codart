"use client";

import { useEffect, useState } from "react";
import { forward } from "@/content/site";
import { useInView, useReducedMotion } from "@/lib/hooks";

const LINE_MS = 650;
const HOLD_MS = 2800;

type Who = (typeof forward.stages)[number]["log"][number]["who"];

const whoClass: Record<Who, string> = {
  agent: "text-bone-faint",
  engineer: "text-accent-text",
  monitor: "text-signal",
};

/**
 * The agentic workflow as something you can watch: pick a stage and its log
 * types out line by line, ending with the engineer's call. Plays through the
 * stages on its own while in view; once the visitor picks one, it stays put.
 *
 * Every line is in the DOM from the start (unrevealed ones are only faded), so
 * screen readers get the whole log without a chatty live region. Reduced
 * motion shows each log complete and never auto-advances.
 */
export function AgentFlow() {
  const stages = forward.stages;
  const { ref, inView } = useInView<HTMLDivElement>();
  const reduced = useReducedMotion();
  const [active, setActive] = useState(0);
  const [shown, setShown] = useState(0);
  const [picked, setPicked] = useState(false);
  const [hovering, setHovering] = useState(false);

  const lines = stages[active].log;
  const visible = reduced ? lines.length : shown;

  useEffect(() => {
    if (!inView || reduced) return;

    if (shown < lines.length) {
      const t = setTimeout(() => setShown((s) => s + 1), shown === 0 ? 300 : LINE_MS);
      return () => clearTimeout(t);
    }

    if (picked || hovering) return;
    const t = setTimeout(() => {
      setActive((a) => (a + 1) % stages.length);
      setShown(0);
    }, HOLD_MS);
    return () => clearTimeout(t);
  }, [inView, reduced, shown, lines.length, picked, hovering, stages.length]);

  const select = (i: number) => {
    setActive(i);
    setShown(0);
    setPicked(true);
  };

  return (
    <div ref={ref} className="grid gap-8 lg:grid-cols-12 lg:gap-16">
      <div
        role="tablist"
        aria-label="Workflow stages"
        className="flex gap-5 overflow-x-auto lg:col-span-4 lg:flex-col lg:gap-0 lg:overflow-visible"
      >
        {stages.map((stage, i) => {
          const isActive = i === active;
          return (
            <button
              key={stage.n}
              type="button"
              role="tab"
              id={`flow-tab-${i}`}
              aria-selected={isActive}
              aria-controls="flow-panel"
              onClick={() => select(i)}
              className={`shrink-0 border-b py-3 text-left transition-colors duration-400 lg:py-6 ${
                isActive ? "border-accent" : "border-ink-600 hover:border-ink-500"
              }`}
            >
              <span className="flex items-baseline gap-4">
                <span className="hidden font-mono text-sm text-bone-faint lg:inline">
                  {stage.n}
                </span>
                <span
                  className={`text-lg font-medium tracking-[-0.02em] transition-colors duration-400 lg:text-3xl ${
                    isActive ? "text-bone" : "text-bone-faint"
                  }`}
                >
                  {stage.verb}
                </span>
              </span>
              <span className="kicker mt-2 hidden pl-9 lg:block">{stage.note}</span>
            </button>
          );
        })}
      </div>

      <div
        id="flow-panel"
        role="tabpanel"
        aria-labelledby={`flow-tab-${active}`}
        onPointerEnter={() => setHovering(true)}
        onPointerLeave={() => setHovering(false)}
        className="self-start overflow-hidden lg:self-center rounded-lg border border-ink-600 bg-ink-900 lg:col-span-8"
      >
        <div className="flex items-center justify-between border-b border-ink-600 px-5 py-3 sm:px-7">
          <span className="kicker">workflow / {stages[active].verb.toLowerCase()}</span>
          <span
            className={`kicker transition-colors duration-400 ${
              visible === lines.length ? "text-accent-text" : ""
            }`}
          >
            {visible === lines.length ? "done" : "running"}
          </span>
        </div>

        {/* The brief the agents were given, so the log reads as work on a job. */}
        <div className="flex items-baseline justify-between gap-4 border-b border-ink-600 px-5 py-4 sm:px-7">
          <p className="text-[0.9375rem] text-bone">
            <span className="kicker mr-3">task</span>
            {stages[active].task}
          </p>
          <span className="kicker shrink-0">Illustration</span>
        </div>

        <ol className="space-y-4 px-5 py-7 font-mono text-[0.8125rem] leading-relaxed sm:px-7 sm:py-9 sm:text-sm">
          {lines.map((line, i) => (
            <li
              key={`${active}-${i}`}
              className={`flex gap-4 transition-[opacity,translate] duration-500 ease-[var(--ease-out-expo)] ${
                i < visible ? "translate-y-0 opacity-100" : "translate-y-1 opacity-0"
              }`}
            >
              <span className={`w-18 shrink-0 sm:w-20 ${whoClass[line.who]}`}>{line.who}</span>
              <span className={line.who === "engineer" ? "text-bone" : "text-bone-dim"}>
                {line.text}
                {"result" in line ? (
                  <span className="text-bone-faint"> → {line.result}</span>
                ) : null}
              </span>
            </li>
          ))}
        </ol>

        {/* Stage progress: fills as the log types out. */}
        <div aria-hidden="true" className="h-px bg-ink-600">
          <div
            className="h-px origin-left bg-accent transition-transform duration-500 ease-[var(--ease-out-expo)]"
            style={{ transform: `scaleX(${visible / lines.length})` }}
          />
        </div>
      </div>
    </div>
  );
}
