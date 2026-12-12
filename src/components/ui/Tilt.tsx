"use client";

import type { PointerEvent, ReactNode } from "react";

/* At most 5 degrees each way: enough to feel the screenshot respond to the
   pointer, not enough to read as a gimmick. */
const MAX = 5;

function move(event: PointerEvent<HTMLDivElement>) {
  if (event.pointerType !== "mouse") return;
  const el = event.currentTarget;
  const r = el.getBoundingClientRect();
  const x = (event.clientX - r.left) / r.width - 0.5;
  const y = (event.clientY - r.top) / r.height - 0.5;
  el.style.setProperty("--ry", `${(x * MAX * 2).toFixed(2)}deg`);
  el.style.setProperty("--rx", `${(-y * MAX * 2).toFixed(2)}deg`);
}

function reset(event: PointerEvent<HTMLDivElement>) {
  event.currentTarget.style.setProperty("--rx", "0deg");
  event.currentTarget.style.setProperty("--ry", "0deg");
}

/** Tilts its child toward a mouse pointer. Element-local; no window listeners. */
export function Tilt({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <div
      onPointerMove={move}
      onPointerLeave={reset}
      className={`transition-transform duration-500 ease-[var(--ease-out-expo)] [transform:perspective(900px)_rotateX(var(--rx,0deg))_rotateY(var(--ry,0deg))] motion-reduce:[transform:none] ${className}`}
    >
      {children}
    </div>
  );
}
