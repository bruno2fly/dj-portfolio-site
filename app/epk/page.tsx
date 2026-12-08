import type { Metadata } from "next";
import type { ReactNode } from "react";
import Image from "next/image";
import { artist, siteUrl } from "@/content/artist";
import { catalog, shortDate } from "@/lib/gigs";
import { CopyButton, PrintButton } from "@/components/EpkActions";

export const metadata: Metadata = {
  title: "Press kit (EPK)",
  description: `Electronic press kit for ${artist.name}: bio, press photos, mixes, tech rider and booking contact.`,
  alternates: { canonical: "/epk" },
};

function Block({
  n,
  title,
  action,
  children,
}: {
  n: number;
  title: string;
  action?: ReactNode;
  children: ReactNode;
}) {
  return (
    <section className="grid grid-cols-4 gap-x-4 gap-y-4 border-t border-line py-10 md:grid-cols-12 md:py-14 print:py-6">
      <div className="col-span-4 flex items-start justify-between gap-4 md:col-span-3 md:block">
        <div>
          <p className="meta text-accent">{catalog(n)}</p>
          <h2 className="mt-1 text-2xl font-extrabold uppercase leading-none tracking-[-0.04em] md:text-3xl print:text-xl">
            {title}
          </h2>
        </div>
        {action && <div className="md:mt-4">{action}</div>}
      </div>
      <div className="col-span-4 md:col-span-9">{children}</div>
    </section>
  );
}

function List({ items }: { items: string[] }) {
  return (
    <ul className="border-t border-line">
      {items.map((item) => (
        <li key={item} className="border-b border-line/60 py-3 text-base print:py-1.5 print:text-sm">
          {item}
        </li>
      ))}
    </ul>
  );
}

export default function EpkPage() {
  const longBio = artist.bio.long.join("\n\n");
  const host = siteUrl.replace(/^https?:\/\//, "");

  return (
    <div className="shell pb-24 pt-[calc(var(--nav-h)+2rem)] print:pt-0">
      <header className="pb-10 print:pb-6">
        <div className="meta flex flex-wrap justify-between gap-x-6 gap-y-1 text-muted">
          <p>Electronic press kit</p>
          <p>
            {artist.genre} · {artist.city}, {artist.country}
          </p>
        </div>
        <h1 className="display mt-6 text-[clamp(4rem,14vw,12rem)] print:mt-3 print:text-7xl">
          {artist.name}
        </h1>
        <p className="mt-6 max-w-[34ch] text-xl font-medium leading-tight tracking-tight md:text-3xl print:mt-3 print:text-lg">
          {artist.positioning}
        </p>
        <div className="mt-8 flex flex-wrap items-center gap-4">
          <PrintButton />
          <a
            href={`mailto:${artist.bookingEmail}`}
            className="meta link-line py-3"
          >
            {artist.bookingEmail}
          </a>
        </div>
      </header>

      <Block n={1} title="Short bio" action={<CopyButton text={artist.bio.short} label="Copy short bio" />}>
        <p className="max-w-[62ch] text-lg leading-relaxed print:text-sm">{artist.bio.short}</p>
      </Block>

      <Block n={2} title="Long bio" action={<CopyButton text={longBio} label="Copy long bio" />}>
        <div className="max-w-[62ch] space-y-4 text-base leading-relaxed print:space-y-2 print:text-sm">
          {artist.bio.long.map((p) => (
            <p key={p.slice(0, 24)}>{p}</p>
          ))}
        </div>
      </Block>

      <Block n={3} title="Highlights">
        <List items={artist.highlights} />
      </Block>

      <Block n={4} title="Top mixes">
        <ul className="border-t border-line">
          {artist.mixes.map((mix) => (
            <li
              key={mix.id}
              className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 border-b border-line/60 py-3 print:py-1.5"
            >
              <a
                href={mix.url}
                target="_blank"
                rel="noreferrer"
                data-print-url={mix.url.replace(/^https?:\/\/(www\.)?/, "")}
                className="text-lg font-bold tracking-[-0.02em] transition-colors duration-500 hover:text-accent print:text-sm"
              >
                {mix.title}
                <span className="no-print"> ↗</span>
              </a>
              <span className="meta text-muted">
                {shortDate(mix.date)} · {mix.duration}
                {mix.bpm ? ` · ${mix.bpm} BPM` : ""}
              </span>
            </li>
          ))}
        </ul>
      </Block>

      <Block n={5} title="Press photos">
        <ul className="grid grid-cols-2 gap-x-4 gap-y-8 md:grid-cols-3 print:grid-cols-3 print:gap-y-4">
          {artist.photos.map((p, i) => (
            <li key={p.src}>
              <figure>
                <div className="grain relative aspect-[4/5] overflow-hidden bg-line">
                  <Image
                    src={p.src}
                    alt={p.alt}
                    fill
                    sizes="(min-width: 768px) 25vw, 50vw"
                    className="object-cover grayscale contrast-125"
                  />
                </div>
                <figcaption className="meta mt-2 text-muted">
                  P—{String(i + 1).padStart(2, "0")} · Photo: {p.credit}
                  <span className="no-print mt-1 flex gap-4">
                    <a href={p.src} download className="link-line py-2 text-fg">
                      Web ↓<span className="sr-only"> photo {i + 1}</span>
                    </a>
                    <a href={p.hires} download className="link-line py-2 text-fg">
                      Hi-res ↓<span className="sr-only"> photo {i + 1}</span>
                    </a>
                  </span>
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
        <p className="meta mt-6 text-muted">
          Please credit the photographer when publishing.
          <span className="hidden print:inline"> Hi-res files: {host}/epk</span>
        </p>
      </Block>

      <Block n={6} title="Logo">
        <ul className="flex flex-wrap gap-4">
          {artist.press.logos.map((logo) => (
            <li key={logo.src}>
              <a
                href={logo.src}
                download
                className="meta inline-flex h-11 items-center border border-line px-4 transition-colors duration-500 hover:border-accent hover:text-accent print:border-0 print:px-0"
              >
                {logo.label}
                <span className="no-print">&nbsp;↓</span>
              </a>
            </li>
          ))}
        </ul>
      </Block>

      <Block n={7} title="Tech rider">
        <div className="grid gap-x-4 gap-y-8 md:grid-cols-2 print:grid-cols-2 print:gap-y-4">
          <div className="md:col-span-2 print:col-span-2">
            <h3 className="meta mb-2 text-muted">Equipment</h3>
            <List items={artist.rider.equipment} />
          </div>
          <div>
            <h3 className="meta mb-2 text-muted">Booth</h3>
            <List items={artist.rider.booth} />
          </div>
          <div>
            <h3 className="meta mb-2 text-muted">Hospitality</h3>
            <List items={artist.rider.hospitality} />
          </div>
        </div>
        <p className="mt-6 max-w-[62ch] text-sm leading-relaxed text-muted">{artist.rider.notes}</p>
      </Block>

      <Block n={8} title="Booking">
        <p className="text-2xl font-bold tracking-[-0.03em] md:text-4xl print:text-xl">
          <a href={`mailto:${artist.bookingEmail}`} className="transition-colors duration-500 hover:text-accent">
            {artist.bookingEmail}
          </a>
        </p>
        <p className="meta mt-3 text-muted">
          {host} · Based in {artist.city}, {artist.country} · Available worldwide
        </p>
        <ul className="meta mt-6 grid gap-x-4 text-muted sm:grid-cols-2 print:grid-cols-2">
          {artist.socials.map((s) => (
            <li key={s.platform} className="border-b border-line/60 py-2">
              <a href={s.url} target="_blank" rel="noreferrer" className="hover:text-fg">
                <span className="text-fg">{s.label}</span>{" "}
                <span className="normal-case tracking-normal">{s.url.replace(/^https?:\/\/(www\.)?/, "")}</span>
              </a>
            </li>
          ))}
        </ul>
      </Block>
    </div>
  );
}
