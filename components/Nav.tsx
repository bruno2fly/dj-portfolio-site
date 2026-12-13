import Link from "next/link";
import { artist } from "@/content/artist";
import { catalog } from "@/lib/gigs";
import { Magnetic } from "./Motion";

export const SECTIONS = [
  { id: "listen", label: "Listen" },
  { id: "tracks", label: "Tracks" },
  { id: "about", label: "About" },
  { id: "video", label: "Video" },
  { id: "gallery", label: "Gallery" },
  { id: "booking", label: "Booking" },
] as const;

export function Nav() {
  return (
    <header className="no-print fixed inset-x-0 top-0 z-40 border-b border-line bg-bg">
      <a
        href="#main"
        className="meta sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:z-50 focus:bg-accent focus:px-3 focus:py-2 focus:text-bg"
      >
        Skip to content
      </a>
      <nav aria-label="Main" className="shell flex h-14 items-center justify-between gap-6">
        <Link href="/" className="text-lg font-extrabold uppercase tracking-[-0.04em]">
          {artist.name}
        </Link>

        <ul className="hidden items-center gap-6 lg:flex">
          {SECTIONS.slice(0, 5).map((s, i) => (
            <li key={s.id}>
              <Magnetic>
                <Link
                  href={`/#${s.id}`}
                  className="meta block py-2 text-muted transition-colors duration-500 hover:text-fg"
                >
                  <span className="text-dim">{catalog(i + 1)}</span> {s.label}
                </Link>
              </Magnetic>
            </li>
          ))}
          <li>
            <Magnetic>
              <Link
                href="/epk"
                className="meta block py-2 text-muted transition-colors duration-500 hover:text-fg"
              >
                EPK
              </Link>
            </Magnetic>
          </li>
        </ul>

        <div className="flex items-center gap-4">
          <Link
            href="/epk"
            className="meta py-3 text-muted transition-colors duration-500 hover:text-fg lg:hidden"
          >
            EPK
          </Link>
          <Magnetic strength={0.2}>
            <Link
              href="/#booking"
              className="meta inline-flex h-11 items-center bg-accent px-5 font-semibold text-bg transition-opacity duration-500 hover:opacity-80"
            >
              Book
            </Link>
          </Magnetic>
        </div>
      </nav>
    </header>
  );
}
