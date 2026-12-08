import type { CSSProperties, ReactNode } from "react";
import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { artist, siteUrl } from "@/content/artist";
import { Crosshair, GridOverlay } from "@/components/Chrome";
import { Footer } from "@/components/Footer";
import { Providers } from "@/components/Motion";
import { Nav } from "@/components/Nav";
import { PlayerBar } from "@/components/Player";
import "./globals.css";

// Fonts are self-hosted (SIL Open Font License), so builds never depend on Google Fonts.
const grotesk = localFont({
  src: "./fonts/InterTight-Variable.woff2",
  variable: "--font-grotesk",
  weight: "100 900",
  display: "swap",
});
const code = localFont({
  src: "./fonts/JetBrainsMono-Variable.woff2",
  variable: "--font-code",
  weight: "100 800",
  display: "swap",
  preload: false,
});

const title = `${artist.name} · ${artist.genre} DJ, ${artist.city}`;

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: title, template: `%s · ${artist.name}` },
  description: artist.oneLiner,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: "/",
    siteName: artist.name,
    title,
    description: artist.oneLiner,
  },
  twitter: { card: "summary_large_image", title, description: artist.oneLiner },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#0a0a0a",
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": ["MusicGroup", "Person"],
  name: artist.name,
  description: artist.oneLiner,
  url: siteUrl,
  image: `${siteUrl}${artist.photos[0]?.src ?? ""}`,
  genre: [artist.genre, artist.subStyle],
  jobTitle: "DJ",
  homeLocation: { "@type": "Place", name: `${artist.city}, ${artist.country}` },
  email: artist.bookingEmail,
  sameAs: artist.socials.map((s) => s.url),
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html
      lang="en"
      className={`${grotesk.variable} ${code.variable}`}
      style={{ "--color-accent": artist.theme.accent } as CSSProperties}
    >
      <body className="min-h-screen bg-bg text-fg">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
        />
        <Providers>
          <GridOverlay />
          <Nav />
          <main id="main" className="relative z-10">
            {children}
          </main>
          <Footer />
          <PlayerBar />
          {artist.theme.crosshairCursor && <Crosshair />}
        </Providers>
        <div aria-hidden className="grain-page" />
      </body>
    </html>
  );
}
