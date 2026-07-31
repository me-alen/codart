"use client";

import { useEffect, useRef } from "react";
import { useReducedMotion } from "@/lib/hooks";

/**
 * A bone dot that tracks the pointer exactly, plus a ring that lags behind it.
 * Both use mix-blend-mode: difference, so the cursor inverts whatever it crosses
 * and stays visible on the accent band as well as on black.
 *
 * Only mounted for fine pointers. The native cursor is hidden via the
 * data-cursor attribute this component sets, so a browser that never runs the
 * effect keeps its normal cursor.
 */
/**
 * How long the pointer must be still before it starts pulsing. Two seconds was
 * the first instinct, but most people move again before it fires; 1.4s reads as
 * "settled" without being twitchy.
 */
const IDLE_DELAY = 1400;

export function Cursor() {
  const rootRef = useRef<HTMLDivElement>(null);
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    if (reduced) return;
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;

    const root = rootRef.current;
    const dot = dotRef.current;
    const ring = ringRef.current;
    if (!root || !dot || !ring) return;

    document.body.dataset.cursor = "on";

    const pointer = { x: window.innerWidth / 2, y: window.innerHeight / 2 };
    const ringPos = { ...pointer };
    let scale = 1;
    let targetScale = 1;
    let raf = 0;
    let idleTimer: ReturnType<typeof setTimeout>;

    /* The pulse is CSS; this only decides when it is allowed to run. Any
       movement cancels it immediately and restarts the countdown, so it never
       animates under a moving pointer. */
    const wake = () => {
      if (root.dataset.idle === "true") root.dataset.idle = "false";
      clearTimeout(idleTimer);
      idleTimer = setTimeout(() => {
        root.dataset.idle = "true";
      }, IDLE_DELAY);
    };

    const onMove = (event: PointerEvent) => {
      pointer.x = event.clientX;
      pointer.y = event.clientY;
      wake();

      // Grow over anything the visitor can actually act on.
      const interactive = (event.target as HTMLElement)?.closest?.(
        'a, button, input, textarea, select, label, [role="button"], [data-cursor-grow]',
      );
      targetScale = interactive ? 2.1 : 1;
    };

    const onDown = () => {
      wake();
      targetScale *= 0.75;
    };
    const onUp = () => (targetScale = targetScale < 1.5 ? 1 : 2.1);

    const tick = () => {
      dot.style.transform = `translate3d(${pointer.x}px, ${pointer.y}px, 0)`;

      ringPos.x += (pointer.x - ringPos.x) * 0.16;
      ringPos.y += (pointer.y - ringPos.y) * 0.16;
      scale += (targetScale - scale) * 0.14;

      ring.style.transform = `translate3d(${ringPos.x}px, ${ringPos.y}px, 0) translate(-50%, -50%) scale(${scale.toFixed(3)})`;

      raf = requestAnimationFrame(tick);
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerdown", onDown, { passive: true });
    window.addEventListener("pointerup", onUp, { passive: true });
    // Scrolling moves the pointer across the page even when the mouse is still.
    window.addEventListener("scroll", wake, { passive: true });
    raf = requestAnimationFrame(tick);
    wake();

    return () => {
      delete document.body.dataset.cursor;
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointerup", onUp);
      window.removeEventListener("scroll", wake);
      clearTimeout(idleTimer);
      cancelAnimationFrame(raf);
    };
  }, [reduced]);

  if (reduced) return null;

  return (
    <div
      ref={rootRef}
      aria-hidden="true"
      data-idle="false"
      className="pointer-events-none fixed inset-0 z-[100] hidden mix-blend-difference [@media(hover:hover)_and_(pointer:fine)]:block"
    >
      {/* Positioned exactly on the pointer. The dot and the pulse are centred
          inside it, so the pulse expands from the dot rather than from a
          corner — and neither needs its own position bookkeeping. */}
      <div ref={dotRef} className="absolute top-0 left-0">
        <span className="block size-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-bone" />
        <span className="cursor-pulse absolute top-0 left-0 size-8 rounded-full border border-bone" />
      </div>

      <div
        ref={ringRef}
        className="absolute top-0 left-0 size-8 rounded-full border border-bone/60"
      />
    </div>
  );
}
