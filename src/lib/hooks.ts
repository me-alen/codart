"use client";

import { useEffect, useRef, useState } from "react";

/** Tracks the user's motion preference live, not just at mount. */
export function useReducedMotion(): boolean {
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduced(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  return reduced;
}

/** True once the element has entered the viewport. Fires once, then unobserves. */
export function useInView<T extends HTMLElement>(rootMargin = "-12% 0px -12% 0px") {
  const ref = useRef<T>(null);
  /* Always starts false, on both server and client — anything conditional here
     renders differently in the two and breaks hydration. The case where
     IntersectionObserver is missing is handled upstream: the inline script in
     layout.tsx only adds `html.js` when the API exists, and without that class
     no start state is hidden in the first place. */
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") return;

    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          io.disconnect();
        }
      },
      { rootMargin },
    );

    io.observe(el);
    return () => io.disconnect();
  }, [rootMargin]);

  return { ref, inView };
}

/**
 * Scroll velocity in px/frame, smoothed. Drives the marquee's speed and skew.
 * Returns a ref rather than state so consumers can read it inside their own
 * RAF loop without re-rendering on every frame.
 */
export function useScrollVelocity() {
  const velocity = useRef(0);
  const direction = useRef<1 | -1>(1);

  useEffect(() => {
    let last = window.scrollY;
    let raf = 0;

    const tick = () => {
      const current = window.scrollY;
      const delta = current - last;
      last = current;

      if (delta !== 0) direction.current = delta > 0 ? 1 : -1;
      // Ease toward the new delta so a single jumpy frame cannot spike it.
      velocity.current += (Math.abs(delta) - velocity.current) * 0.12;

      raf = requestAnimationFrame(tick);
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  return { velocity, direction };
}

/**
 * Pulls an element toward the cursor within `radius`, releasing with a spring.
 * Disabled on coarse pointers and under reduced motion.
 */
export function useMagnetic<T extends HTMLElement>(strength = 0.35, radius = 90) {
  const ref = useRef<T>(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    const el = ref.current;
    if (!el || reduced) return;
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;

    let raf = 0;
    const target = { x: 0, y: 0 };
    const current = { x: 0, y: 0 };

    const onMove = (e: PointerEvent) => {
      const rect = el.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const dx = e.clientX - cx;
      const dy = e.clientY - cy;
      const distance = Math.hypot(dx, dy);
      const reach = radius + Math.max(rect.width, rect.height) / 2;

      if (distance < reach) {
        target.x = dx * strength;
        target.y = dy * strength;
      } else {
        target.x = 0;
        target.y = 0;
      }
    };

    const onLeave = () => {
      target.x = 0;
      target.y = 0;
    };

    const tick = () => {
      current.x += (target.x - current.x) * 0.15;
      current.y += (target.y - current.y) * 0.15;

      // Park the transform entirely once it is visually settled.
      if (Math.abs(current.x) < 0.01 && Math.abs(current.y) < 0.01) {
        current.x = 0;
        current.y = 0;
        el.style.transform = "";
      } else {
        el.style.transform = `translate3d(${current.x.toFixed(2)}px, ${current.y.toFixed(2)}px, 0)`;
      }

      raf = requestAnimationFrame(tick);
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerleave", onLeave, { passive: true });
    raf = requestAnimationFrame(tick);

    return () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerleave", onLeave);
      cancelAnimationFrame(raf);
      el.style.transform = "";
    };
  }, [strength, radius, reduced]);

  return ref;
}
