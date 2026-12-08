import Link from "next/link";
import { artist, type SocialPlatform } from "@/content/artist";
import { Magnetic } from "./Motion";

/**
 * Two-letter monogram tiles instead of brand logos: they suit the
 * record-sleeve look and avoid shipping third-party trademarks.
 */
const GLYPH: Record<SocialPlatform, string> = {
  instagram: "IG",
  soundcloud: "SC",
  ra: "RA",
  beatport: "BP",
  spotify: "SP",
  youtube: "YT",
  mixcloud: "MC",
  bandcamp: "BC",
};

export function SocialLinks() {
  return (
    <ul className="flex flex-wrap gap-2">
      {artist.socials.map((s) => (
        <li key={s.platform}>
          <Magnetic>
            <a
              href={s.url}
              target="_blank"
              rel="me noreferrer"
              title={s.label}
              className="meta grid h-11 w-11 place-items-center border border-line text-fg transition-colors duration-500 hover:border-accent hover:text-accent"
            >
              {GLYPH[s.platform]}
              <span className="sr-only"> {s.label}</span>
            </a>
          </Magnetic>
        </li>
      ))}
    </ul>
  );
}

export function Footer() {
  const ra = artist.socials.find((s) => s.platform === "ra");
  return (
    <footer className="no-print relative border-t border-line">
      <div className="shell grid grid-cols-4 gap-x-4 gap-y-8 pb-28 pt-10 md:grid-cols-12">
        <div className="col-span-4 md:col-span-6">
          <SocialLinks />
        </div>
        <div className="meta col-span-4 flex flex-col gap-2 text-muted md:col-span-3">
          {ra && (
            <a href={ra.url} target="_blank" rel="noreferrer" className="py-1 transition-colors duration-500 hover:text-fg">
              Resident Advisor ↗
            </a>
          )}
          <Link href="/epk" className="py-1 transition-colors duration-500 hover:text-fg">
            Press kit (EPK) →
          </Link>
          <a href={`mailto:${artist.bookingEmail}`} className="py-1 transition-colors duration-500 hover:text-fg">
            {artist.bookingEmail}
          </a>
        </div>
        <p className="meta col-span-4 text-muted md:col-span-3 md:text-right">
          © {new Date().getFullYear()} {artist.name}
          <br />
          {artist.city}, {artist.country}
        </p>
      </div>
    </footer>
  );
}
