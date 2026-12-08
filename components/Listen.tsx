"use client";

import { useId, useState } from "react";
import { AnimatePresence, m } from "framer-motion";
import type { Mix } from "@/content/artist";
import { catalog, shortDate } from "@/lib/gigs";
import { Reveal } from "./Motion";
import { PlayButton } from "./PlayButton";
import { usePlayer } from "./Player";

function embedSrc(mix: Mix, accent: string) {
  if (mix.platform === "mixcloud") {
    const feed = new URL(mix.url).pathname;
    return `https://player-widget.mixcloud.com/widget/iframe/?hide_cover=1&dark=1&autoplay=1&feed=${encodeURIComponent(feed)}`;
  }
  return `https://w.soundcloud.com/player/?url=${encodeURIComponent(mix.url)}&color=${encodeURIComponent(
    accent,
  )}&auto_play=true&hide_related=true&show_comments=false&show_teaser=false&visual=false`;
}

function MixRow({ mix, index, accent }: { mix: Mix; index: number; accent: string }) {
  const [open, setOpen] = useState(false);
  const [embed, setEmbed] = useState(false);
  const panelId = useId();
  const { pause } = usePlayer();
  const platform = mix.platform === "mixcloud" ? "Mixcloud" : "SoundCloud";

  return (
    <li className="border-b border-line py-8 first:pt-0">
      <Reveal>
        <div className="flex flex-wrap items-start justify-between gap-x-6 gap-y-4">
          <div className="min-w-0">
            <p className="meta text-muted">
              M—{catalog(index + 1)} · {shortDate(mix.date)}
              {mix.recordedAt ? ` · ${mix.recordedAt}` : ""}
            </p>
            <h3 className="mt-2 text-2xl font-bold leading-none tracking-[-0.03em] md:text-4xl">
              {mix.title}
            </h3>
            <p className="meta mt-3 text-muted">
              {mix.duration}
              {mix.bpm ? ` · ${mix.bpm} BPM` : ""} · {platform}
            </p>
          </div>
          <PlayButton mix={mix} />
        </div>

        <div className="mt-6 flex flex-wrap gap-x-6 gap-y-1">
          <button
            type="button"
            aria-expanded={open}
            aria-controls={panelId}
            onClick={() => setOpen((v) => !v)}
            className="meta py-3 text-muted transition-colors duration-500 hover:text-fg"
          >
            {open ? "− Hide" : "+ Show"} tracklist ({mix.tracklist.length})
          </button>
          {!embed && (
            <button
              type="button"
              onClick={() => {
                pause();
                setEmbed(true);
              }}
              className="meta py-3 text-muted transition-colors duration-500 hover:text-fg"
            >
              + Load {platform} player
            </button>
          )}
          <a
            href={mix.url}
            target="_blank"
            rel="noreferrer"
            className="meta py-3 text-muted transition-colors duration-500 hover:text-fg"
          >
            Open on {platform} ↗
          </a>
        </div>

        {embed && (
          <iframe
            src={embedSrc(mix, accent)}
            title={`${mix.title} on ${platform}`}
            allow="autoplay"
            loading="lazy"
            className="mt-4 w-full border border-line"
            height={mix.platform === "mixcloud" ? 120 : 166}
          />
        )}

        <AnimatePresence initial={false}>
          {open && (
            <m.div
              id={panelId}
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="overflow-hidden"
            >
              <ol className="mt-4 border-t border-line">
                {mix.tracklist.map((t) => (
                  <li
                    key={t.time}
                    className="grid grid-cols-[5.5rem_1fr] gap-x-4 border-b border-line/60 py-3 md:grid-cols-[7rem_1fr_auto]"
                  >
                    <span className="meta text-muted">{t.time}</span>
                    <span className="text-sm">
                      {t.artist} <span className="text-muted">—</span> {t.title}
                    </span>
                    {t.label && (
                      <span className="meta col-start-2 text-muted md:col-start-3">{t.label}</span>
                    )}
                  </li>
                ))}
              </ol>
            </m.div>
          )}
        </AnimatePresence>
      </Reveal>
    </li>
  );
}

export function Listen({ mixes, accent }: { mixes: Mix[]; accent: string }) {
  return (
    <ul>
      {mixes.map((mix, i) => (
        <MixRow key={mix.id} mix={mix} index={i} accent={accent} />
      ))}
    </ul>
  );
}
