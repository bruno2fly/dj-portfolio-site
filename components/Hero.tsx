import Image from "next/image";
import { artist } from "@/content/artist";
import { shortDate } from "@/lib/gigs";
import { PlayButton } from "./PlayButton";
import { Pulse } from "./Pulse";

export function Hero() {
  const latest = artist.mixes[0];
  // Fit the name to the viewport width whatever its length — kept smaller/tighter now that a photo sits behind it.
  const vw = Math.min(15, 95 / Math.max(artist.name.length, 3));
  const heroPhoto = artist.photos[1] ?? artist.photos[0];

  return (
    <section
      aria-label="Introduction"
      className="shell relative flex min-h-[100svh] flex-col justify-between overflow-hidden pb-6 pt-[calc(var(--nav-h)+1.25rem)]"
    >
      {heroPhoto && (
        <div className="pointer-events-none absolute inset-0 -z-10">
          <div className="grain relative h-full w-full overflow-hidden">
            <Image
              src={heroPhoto.src}
              alt={heroPhoto.alt}
              fill
              priority
              sizes="100vw"
              className="object-cover object-[75%_20%] grayscale contrast-125 opacity-45"
            />
          </div>
          {/* Dark gradient so copy on the left stays fully legible, photo reveals more toward the right */}
          <div className="absolute inset-0 bg-gradient-to-r from-bg via-bg/85 to-bg/20" />
          <div className="absolute inset-0 bg-gradient-to-t from-bg via-transparent to-bg/40" />
        </div>
      )}

      <div className="meta flex justify-between gap-4 text-muted">
        <p>
          {artist.city}, {artist.country}
          <span className="hidden sm:inline"> · {artist.coordinates}</span>
        </p>
        <p className="text-right">
          {artist.genre}
          <span className="hidden sm:inline"> · {artist.subStyle}</span>
        </p>
      </div>

      <div>
        <h1
          className="display -ml-[0.04em] whitespace-nowrap"
          style={{ fontSize: `min(${vw.toFixed(2)}vw, 24rem)` }}
        >
          {artist.name}
        </h1>

        <Pulse className="mt-6 h-10 md:mt-8 md:h-16" />

        <div className="mt-6 grid grid-cols-4 gap-x-4 gap-y-6 md:mt-8 md:grid-cols-12">
          <p className="col-span-4 max-w-[28ch] text-xl font-medium leading-tight tracking-tight md:col-span-6 md:text-3xl">
            {artist.oneLiner}
          </p>
          <div className="col-span-4 flex flex-col items-start gap-3 md:col-span-5 md:col-start-8 md:items-end">
            {latest && (
              <>
                <PlayButton mix={latest} variant="hero" label="Play latest mix" />
                <p className="meta text-muted md:text-right">
                  {latest.title} · {shortDate(latest.date)} · {latest.duration}
                </p>
              </>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
