"use client";

import type { Mix } from "@/content/artist";
import { isPlayable, usePlayer } from "./Player";

type Props = {
  mix: Mix;
  /** "hero" = large primary button, "row" = compact button in the mix list */
  variant?: "hero" | "row";
  label?: string;
};

export function PlayButton({ mix, variant = "row", label = "Play" }: Props) {
  const { current, playing, play } = usePlayer();
  const active = current?.id === mix.id && playing;

  const base =
    variant === "hero"
      ? "h-14 gap-4 border border-fg px-6 text-fg hover:border-accent hover:text-accent"
      : "h-11 gap-3 border border-line px-4 text-fg hover:border-accent hover:text-accent";
  const cls = `meta inline-flex shrink-0 items-center transition-colors duration-500 ${base}`;

  if (!isPlayable(mix)) {
    return (
      <a href={mix.url} target="_blank" rel="noreferrer" className={cls}>
        Listen ↗<span className="sr-only">: {mix.title}</span>
      </a>
    );
  }

  return (
    <button type="button" onClick={() => play(mix)} aria-pressed={active} className={cls}>
      <span
        className={`block h-2 w-2 rounded-full ${active ? "beat-dot bg-accent" : "beat-dot bg-current"}`}
        aria-hidden
      />
      {active ? "Pause" : label}
      <span className="sr-only">: {mix.title}</span>
    </button>
  );
}
