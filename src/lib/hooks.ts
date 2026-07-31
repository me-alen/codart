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

/*
 * There was a useMagnetic hook here that pulled buttons toward the cursor.
 * It was removed deliberately: it is the most template-like interaction in this
 * category, it moves the target away from where the visitor aimed, and every
 * instance held a window pointermove listener plus a RAF loop that never idled
 * (seven of them across the page). The buttons keep their colour transition and
 * the arrow that steps forward on hover, which is enough.
 */
