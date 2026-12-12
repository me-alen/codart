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

/*
 * There was a useMagnetic hook here that pulled buttons toward the cursor.
 * It was removed deliberately: it is the most template-like interaction in this
 * category, it moves the target away from where the visitor aimed, and every
 * instance held a window pointermove listener plus a RAF loop that never idled
 * (seven of them across the page). The buttons keep their colour transition and
 * the arrow that steps forward on hover, which is enough.
 */
