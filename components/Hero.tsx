import Image from "next/image";
import { artist } from "@/content/artist";
import { shortDate } from "@/lib/gigs";
import { BrandSocials } from "./BrandSocials";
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
          {/* Smaller framed photo, right side only — masked on its left edge so it blends into the dark background instead of a hard cut */}
          <div
            className="grain absolute right-0 top-[8%] h-[62%] w-[34%] min-w-[260px] overflow-hidden md:top-[6%] md:h-[72%]"
            style={{
              WebkitMaskImage: "linear-gradient(to right, transparent, black 38%)",
              maskImage: "linear-gradient(to right, transparent, black 38%)",
            }}
          >
            <Image
              src={heroPhoto.src}
              alt={heroPhoto.alt}
              fill
              priority
              sizes="34vw"
              className="object-cover object-[50%_22%] grayscale contrast-125 opacity-90"
            />
            {/* Gentle overlay fx mixing with the picture itself, darker at the very top/bottom edges */}
            <div className="absolute inset-0 bg-gradient-to-b from-bg/35 via-transparent to-bg/50" />
          </div>
          {/* Solid dark field behind the name / left side of the hero */}
          <div className="absolute inset-0 bg-gradient-to-r from-bg from-55% via-bg/70 to-transparent" />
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
          <div className="col-span-4 md:col-span-12">
            <BrandSocials />
          </div>
        </div>
      </div>
    </section>
  );
}
