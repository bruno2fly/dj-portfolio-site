"use client";

import { useEffect, useRef } from "react";

/** Faint 12-column grid (4 on mobile) drawn behind every page. */
export function GridOverlay() {
  return (
    <div aria-hidden className="no-print pointer-events-none fixed inset-0 z-0">
      <div className="shell h-full">
        <div className="grid h-full grid-cols-4 border-r border-line/50 md:grid-cols-12">
          {Array.from({ length: 12 }, (_, i) => (
            <div key={i} className={`border-l border-line/50 ${i > 3 ? "hidden md:block" : ""}`} />
          ))}
        </div>
      </div>
    </div>
  );
}

/** Custom crosshair cursor. Desktop pointers only; off for reduced motion. */
export function Crosshair() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const fine = window.matchMedia("(pointer: fine)").matches;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const el = ref.current;
    if (!fine || reduced || !el) return;

    document.documentElement.classList.add("has-crosshair");
    let raf = 0;
    let x = -100;
    let y = -100;
    let hot = false;

    const draw = () => {
      raf = 0;
      el.style.transform = `translate3d(${x}px, ${y}px, 0) scale(${hot ? 1.8 : 1})`;
      el.style.opacity = "1";
    };
    const move = (e: PointerEvent) => {
      x = e.clientX;
      y = e.clientY;
      hot = Boolean((e.target as Element | null)?.closest?.("a, button, summary, [role='button']"));
      const text = Boolean((e.target as Element | null)?.closest?.("input, textarea, select"));
      el.style.visibility = text ? "hidden" : "visible";
      if (!raf) raf = requestAnimationFrame(draw);
    };
    const leave = () => {
      el.style.opacity = "0";
    };

    window.addEventListener("pointermove", move, { passive: true });
    document.documentElement.addEventListener("pointerleave", leave);
    return () => {
      window.removeEventListener("pointermove", move);
      document.documentElement.removeEventListener("pointerleave", leave);
      document.documentElement.classList.remove("has-crosshair");
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div
      ref={ref}
      aria-hidden
      className="no-print pointer-events-none fixed left-0 top-0 z-[70] -ml-3 -mt-3 h-6 w-6 opacity-0 mix-blend-difference transition-[opacity] duration-300"
    >
      <span className="absolute left-1/2 top-0 h-full w-px -translate-x-1/2 bg-white" />
      <span className="absolute left-0 top-1/2 h-px w-full -translate-y-1/2 bg-white" />
    </div>
  );
}
