import type { SpotifyTrack } from "@/content/artist";
import { Reveal } from "./Motion";

/**
 * Individual released tracks (not mixes) via Spotify's official embed —
 * full track plays for any listener, no login wall to start, real stream
 * counts. Beatport gets a "Buy" link instead of a player (DJ purchase tool,
 * not a public listening widget).
 */
export function Tracks({ tracks }: { tracks: SpotifyTrack[] }) {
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
    </ul>
  );
}
