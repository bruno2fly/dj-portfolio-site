"use client";

import { useState } from "react";
import Image from "next/image";
import type { ExternalTrack, SpotifyTrack } from "@/content/artist";
import { Reveal } from "./Motion";

/**
 * Spotify tracks: same cover-art card as everything else, but it's a button
 * — tap it and the card swaps in-place for the real Spotify player (full
 * track, no login wall to start). Lyra tracks stay plain link-out cards:
 * Lyra has no embeddable player to swap in.
 */
function SpotifyCard({ t }: { t: SpotifyTrack }) {
  const [playing, setPlaying] = useState(false);

  if (playing) {
    return (
      <iframe
        title={t.title}
        src={`https://open.spotify.com/embed/track/${t.id}?utm_source=generator&autoplay=1`}
        width="100%"
        height="80"
        frameBorder={0}
        allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
        loading="lazy"
        style={{ borderRadius: 12 }}
      />
    );
  }

  return (
    <button
      type="button"
      onClick={() => setPlaying(true)}
      className="group flex w-full items-center gap-3 border border-line p-2 text-left transition-colors duration-500 hover:border-accent"
      style={{ height: 80 }}
    >
      <span className="relative block h-14 w-14 shrink-0 overflow-hidden">
        <Image src={t.cover} alt="" fill sizes="56px" className="object-cover" unoptimized />
        <span className="absolute inset-0 grid place-items-center bg-black/30 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
          <svg width="14" height="14" viewBox="0 0 12 12" aria-hidden>
            <path d="M1 0l10 6-10 6z" fill="white" />
          </svg>
        </span>
      </span>
      <span className="min-w-0">
        <span className="block truncate text-sm font-semibold leading-tight">{t.title}</span>
        <span className="meta mt-0.5 block truncate text-muted">{t.artist}</span>
        <span className="meta mt-0.5 block text-accent">Play preview</span>
      </span>
    </button>
  );
}

function ExternalCard({ t }: { t: ExternalTrack }) {
  return (
    <a
      href={t.url}
      target="_blank"
      rel="noreferrer"
      className="flex items-center gap-3 border border-line p-2 transition-colors duration-500 hover:border-accent"
      style={{ height: 80 }}
    >
      <span className="relative block h-14 w-14 shrink-0 overflow-hidden">
        <Image src={t.cover} alt="" fill sizes="56px" className="object-cover" unoptimized />
      </span>
      <span className="min-w-0">
        <span className="block truncate text-sm font-semibold leading-tight">{t.title}</span>
        <span className="meta mt-0.5 block truncate text-muted">{t.artist}</span>
        <span className="meta mt-0.5 block text-accent">Listen on Lyra ↗</span>
      </span>
    </a>
  );
}

export function Tracks({
  tracks,
  externalTracks = [],
}: {
  tracks: SpotifyTrack[];
  externalTracks?: ExternalTrack[];
}) {
  return (
    <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2">
      {tracks.map((t) => (
        <li key={t.id}>
          <Reveal>
            <SpotifyCard t={t} />
          </Reveal>
        </li>
      ))}
      {externalTracks.map((t) => (
        <li key={t.url}>
          <Reveal>
            <ExternalCard t={t} />
          </Reveal>
        </li>
      ))}
    </ul>
  );
}
