import Image from "next/image";
import type { ExternalTrack, SpotifyTrack } from "@/content/artist";
import { Reveal } from "./Motion";

type Card = {
  key: string;
  title: string;
  artist: string;
  cover: string;
  url: string;
  linkLabel: string;
};

/**
 * All individual tracks (Spotify or Lyra) render as one uniform cover-art
 * card — title, artist, "Listen on <platform>" link. No embedded players:
 * Lyra has none available, so Spotify tracks match that same plain style
 * for a consistent look across the whole row.
 */
export function Tracks({
  tracks,
  externalTracks = [],
}: {
  tracks: SpotifyTrack[];
  externalTracks?: ExternalTrack[];
}) {
  const cards: Card[] = [
    ...tracks.map((t) => ({
      key: t.id,
      title: t.title,
      artist: t.artist,
      cover: t.cover,
      url: `https://open.spotify.com/track/${t.id}`,
      linkLabel: "Listen on Spotify",
    })),
    ...externalTracks.map((t) => ({
      key: t.url,
      title: t.title,
      artist: t.artist,
      cover: t.cover,
      url: t.url,
      linkLabel: "Listen on Lyra",
    })),
  ];

  return (
    <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2">
      {cards.map((c) => (
        <li key={c.key}>
          <Reveal>
            <a
              href={c.url}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-3 border border-line p-2 transition-colors duration-500 hover:border-accent"
              style={{ height: 80 }}
            >
              <span className="relative block h-14 w-14 shrink-0 overflow-hidden">
                <Image src={c.cover} alt="" fill sizes="56px" className="object-cover" unoptimized />
              </span>
              <span className="min-w-0">
                <span className="block truncate text-sm font-semibold leading-tight">{c.title}</span>
                <span className="meta mt-0.5 block truncate text-muted">{c.artist}</span>
                <span className="meta mt-0.5 block text-accent">{c.linkLabel} ↗</span>
              </span>
            </a>
          </Reveal>
        </li>
      ))}
    </ul>
  );
}
