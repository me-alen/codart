"use client";

import { useEffect, useRef } from "react";
import { useReducedMotion } from "@/lib/hooks";

type Node = {
  /** Home position — the node always wants to return here. */
  hx: number;
  hy: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
};

const SPACING = 46; // px between nodes at rest
const REACH = 165; // cursor influence radius
const LINK = 62; // draw a link below this distance
const MAX_DPR = 2;

/**
 * The hero's interactive lattice.
 *
 * A grid of nodes held by a spring to their home position. The pointer pushes
 * them outward with a smooth falloff and the links between displaced neighbours
 * brighten toward the accent — so the structure visibly deforms and re-settles
 * rather than just twinkling.
 *
 * Bounded on purpose: DPR is capped, the node count scales with viewport area,
 * the loop is paused by IntersectionObserver when the hero leaves the screen,
 * and the whole effect is skipped under prefers-reduced-motion.
 */
export function VectorField() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || reduced) return;

    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return;

    let nodes: Node[] = [];
    let cols = 0;
    let rows = 0;
    let width = 0;
    let height = 0;
    let dpr = 1;
    let raf = 0;
    let running = true;

    /* The canvas cannot use CSS variables directly, so it reads them once and
       again whenever the theme changes — otherwise the lattice would stay bone
       coloured on a paper background and vanish. */
    let accent = "255, 90, 31";
    let ink = "240, 237, 230";

    const readVar = (name: string, fallback: string) => {
      const hex = getComputedStyle(document.documentElement)
        .getPropertyValue(name)
        .trim()
        .replace("#", "");
      if (hex.length !== 6) return fallback;
      return [0, 2, 4].map((i) => parseInt(hex.slice(i, i + 2), 16)).join(", ");
    };

    const readTokens = () => {
      accent = readVar("--accent", accent);
      ink = readVar("--bone", ink);
    };

    const pointer = { x: -9999, y: -9999, active: false };

    const build = () => {
      const rect = canvas.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      dpr = Math.min(window.devicePixelRatio || 1, MAX_DPR);

      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      // Widen the spacing on small screens so phones draw far fewer nodes.
      const spacing = width < 640 ? SPACING * 1.5 : SPACING;
      cols = Math.ceil(width / spacing) + 1;
      rows = Math.ceil(height / spacing) + 1;

      nodes = [];
      for (let row = 0; row < rows; row++) {
        for (let col = 0; col < cols; col++) {
          // Stagger alternate rows so the lattice reads as a weave, not a grid.
          const hx = col * spacing + (row % 2 ? spacing / 2 : 0);
          const hy = row * spacing;
          nodes.push({ hx, hy, x: hx, y: hy, vx: 0, vy: 0 });
        }
      }
    };

    const draw = () => {
      ctx.clearRect(0, 0, width, height);

      for (const node of nodes) {
        // Pointer repulsion with a squared falloff.
        if (pointer.active) {
          const dx = node.x - pointer.x;
          const dy = node.y - pointer.y;
          const distance = Math.hypot(dx, dy);

          if (distance < REACH && distance > 0.001) {
            const falloff = (1 - distance / REACH) ** 2;
            const push = falloff * 5.5;
            node.vx += (dx / distance) * push;
            node.vy += (dy / distance) * push;
          }
        }

        // Spring home, with damping.
        node.vx += (node.hx - node.x) * 0.055;
        node.vy += (node.hy - node.y) * 0.055;
        node.vx *= 0.86;
        node.vy *= 0.86;
        node.x += node.vx;
        node.y += node.vy;
      }

      // Links. The nodes are a known lattice, so instead of testing every pair
      // (O(n²) — ~165k checks a frame at desktop size) each node only links to
      // the three neighbours ahead of it in the grid. Each edge is still drawn
      // exactly once, and the cost is linear in the node count.
      ctx.lineWidth = 1;

      for (let row = 0; row < rows; row++) {
        for (let col = 0; col < cols; col++) {
          const a = nodes[row * cols + col];
          const heat = Math.min(Math.hypot(a.x - a.hx, a.y - a.hy) / 22, 1);

          // Odd rows are offset right, so their downward diagonal leans the
          // other way.
          const shift = row % 2 ? 1 : -1;
          const neighbours = [
            col + 1 < cols ? nodes[row * cols + col + 1] : null,
            row + 1 < rows ? nodes[(row + 1) * cols + col] : null,
            row + 1 < rows && col + shift >= 0 && col + shift < cols
              ? nodes[(row + 1) * cols + col + shift]
              : null,
          ];

          for (const b of neighbours) {
            if (!b) continue;

            const distance = Math.hypot(a.x - b.x, a.y - b.y);
            if (distance > LINK) continue;

            const proximity = 1 - distance / LINK;
            const bHeat = Math.min(Math.hypot(b.x - b.hx, b.y - b.hy) / 22, 1);
            const warmth = Math.max(heat, bHeat);

            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.strokeStyle =
              warmth > 0.02
                ? `rgba(${accent}, ${proximity * warmth * 0.6})`
                : `rgba(${ink}, ${proximity * 0.12})`;
            ctx.stroke();
          }

          // Node itself.
          ctx.beginPath();
          ctx.arc(a.x, a.y, heat > 0.15 ? 1.6 : 1.1, 0, Math.PI * 2);
          ctx.fillStyle =
            heat > 0.02
              ? `rgba(${accent}, ${0.3 + heat * 0.65})`
              : `rgba(${ink}, 0.26)`;
          ctx.fill();
        }
      }

      raf = requestAnimationFrame(draw);
    };

    const onPointerMove = (event: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      pointer.x = event.clientX - rect.left;
      pointer.y = event.clientY - rect.top;
      pointer.active = true;
    };

    const onPointerLeave = () => {
      pointer.active = false;
      pointer.x = -9999;
      pointer.y = -9999;
    };

    const start = () => {
      if (running) return;
      running = true;
      raf = requestAnimationFrame(draw);
    };

    const stop = () => {
      running = false;
      cancelAnimationFrame(raf);
    };

    readTokens();
    build();
    raf = requestAnimationFrame(draw);

    const resizeObserver = new ResizeObserver(build);
    resizeObserver.observe(canvas);

    // Stop painting entirely once the hero is off screen.
    const io = new IntersectionObserver(
      ([entry]) => (entry.isIntersecting ? start() : stop()),
      { threshold: 0 },
    );
    io.observe(canvas);

    // ...and while the tab is in the background.
    const onVisibility = () => (document.hidden ? stop() : start());

    // The theme toggle flips data-theme on <html>; re-read the tokens.
    const themeObserver = new MutationObserver(readTokens);
    themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-theme"],
    });

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    document.addEventListener("pointerleave", onPointerLeave);
    document.addEventListener("visibilitychange", onVisibility);

    return () => {
      stop();
      resizeObserver.disconnect();
      io.disconnect();
      themeObserver.disconnect();
      window.removeEventListener("pointermove", onPointerMove);
      document.removeEventListener("pointerleave", onPointerLeave);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, [reduced]);

  if (reduced) return null;

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 size-full"
    />
  );
}
