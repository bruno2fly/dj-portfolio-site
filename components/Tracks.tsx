import Image from "next/image";
import type { ExternalTrack, SpotifyTrack } from "@/content/artist";
import { Reveal } from "./Motion";

/**
 * Individual released tracks (not mixes) via Spotify's official embed —
 * full track plays for any listener, no login wall to start, real stream
 * counts. Beatport gets a "Buy" link instead of a player (DJ purchase tool,
 * not a public listening widget). Tracks only on Lyra have no embeddable
 * player, so those render as a cover-art card linking out instead.
 */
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
            <iframe
              title={t.title}
              src={`https://open.spotify.com/embed/track/${t.id}?utm_source=generator`}
              width="100%"
              height="80"
              frameBorder={0}
              allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
              loading="lazy"
              style={{ borderRadius: 12 }}
            />
            {t.beatportUrl && (
              <a
                href={t.beatportUrl}
                target="_blank"
                rel="noreferrer"
                className="meta mt-2 inline-block text-muted transition-colors duration-500 hover:text-fg"
              >
                Buy on Beatport ↗
              </a>
            )}
          </Reveal>
        </li>
      ))}

      {externalTracks.map((t) => (
        <li key={t.url}>
          <Reveal>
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
          </Reveal>
        </li>
      ))}
    </ul>
  );
}
