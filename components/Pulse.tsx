"use client";

import type { CSSProperties } from "react";
import { usePlayer } from "./Player";

/** Deterministic pseudo-random bar heights so server and client render match. */
function shape(i: number) {
  const x = Math.sin(i * 12.9898) * 43758.5453;
  const r = x - Math.floor(x);
  const env = 0.55 + 0.45 * Math.sin(i * 0.21) ** 2;
  return Math.round((0.25 + r * 0.75) * env * 100);
}

/**
 * The 128 BPM waveform. Pure CSS transforms (see .pulse-bar in globals.css):
 * barely visible when idle, accent-coloured while audio is playing.
 */
export function Pulse({ bars = 64, className = "" }: { bars?: number; className?: string }) {
  const { playing } = usePlayer();
  return (
    <div
      aria-hidden
      className={`flex items-center justify-between transition-colors duration-1000 ${
        playing ? "text-accent" : "text-dim/60"
      } ${className}`}
    >
      {Array.from({ length: bars }, (_, i) => (
        <span
          key={i}
          className={`pulse-bar block w-px bg-current ${i % 2 ? "hidden md:block" : ""}`}
          style={{ height: `${shape(i)}%`, ["--i" as string]: i } as CSSProperties}
        />
      ))}
    </div>
  );
}
