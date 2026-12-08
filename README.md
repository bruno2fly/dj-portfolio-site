# DJ portfolio + booking site

A one-page portfolio and a printable press kit (`/epk`) for an electronic music artist.
Built with Next.js (App Router), TypeScript, Tailwind CSS and Framer Motion. Deploys to Vercel as is.

> Everything you see on first run is **placeholder content**: the artist "Halden", the venues,
> mixes, tracklists, photos, logo and the 60-second audio loop are all invented. Replace them in
> `content/artist.ts` and `/public` before going live.

## Setup

Requires Node.js 20.9 or newer.

```bash
npm install
cp .env.example .env.local   # then fill in the values (see "Booking form")
npm run dev                  # http://localhost:3000
```

Other commands: `npm run build` (production build), `npm start` (serve the build), `npm run typecheck`.

## Editing content

**All content lives in one file: [`content/artist.ts`](content/artist.ts).** You never need to open a component.

| What | Where in `artist.ts` | Notes |
|---|---|---|
| Name, city, genre, one-liner | top of the file | The hero name scales to fit any length. |
| Accent colour | `theme.accent` | `#C6FF00` (acid green) or `#FF3B1F` (signal red). One value changes the whole site. |
| Crosshair cursor | `theme.crosshairCursor` | `true` / `false`. Desktop only. |
| Bio | `bio.short`, `bio.long` | `long` is a list of paragraphs. |
| Mixes | `mixes` | The **first** mix is the one the hero "Play latest mix" button plays. |
| Gigs | `gigs` | Any order. Dates use `YYYY-MM-DD`. Upcoming/past are sorted and split automatically. |
| Venues row | `venues` | Shown under "Played at". |
| Video | `video` | `platform` (`youtube` or `vimeo`) and the video `id` only. |
| Photos | `photos` | See "Photos" below. |
| Socials | `socials` | Remove any you don't use. |
| Rider, highlights, logos | `rider`, `highlights`, `press.logos` | Shown on `/epk`. |
| Booking email | `bookingEmail` | Shown as the fallback next to the form. |

### Mixes and the bottom player

Each mix has a `url` (its SoundCloud or Mixcloud page) and an optional `audioSrc`.

- **With `audioSrc`** (an mp3 in `/public/audio`, e.g. `"/audio/latest-mix.mp3"`): the bottom player streams the
  file directly. This starts instantly on phones and is the recommended setup for at least the first mix.
  A 128 kbps mp3 is fine; for a 2-hour set, a 10 to 15 minute excerpt keeps the file small.
- **Without `audioSrc`**: SoundCloud mixes play through a hidden SoundCloud widget. That works on desktop, but
  iOS Safari often blocks widget playback that starts outside the widget, so the visitor may have to tap twice.
  Mixcloud mixes without `audioSrc` open on Mixcloud instead.

Delete `/public/audio/placeholder-loop.mp3` once you have your own audio.

### Gigs

A gig stays under "Upcoming" through the end of its date in the `timezone` set in `artist.ts`, then moves to
"Past" by itself. The home page is regenerated at most once an hour, so no redeploy is needed.

### Photos

1. Put web versions (about 1600 px on the long edge, JPG) in `/public/photos`.
2. Put hi-res versions in `/public/press`.
3. List each one in `photos` with its `width`, `height`, `alt` text and photographer `credit`.

Photos are shown black-and-white with a grain overlay automatically, so colour originals are fine.
Also replace `/public/photos/video-poster.jpg` and the two logo files in `/public/press`.

## Booking form

The form posts to `/api/booking`, which sends the request by email. Configure **one** provider in
`.env.local` (and in Vercel, see below):

**Resend**
1. Create an account at resend.com and verify your domain.
2. Set `RESEND_API_KEY`, and `BOOKING_FROM_EMAIL` to an address on that domain.
3. Optional: `BOOKING_TO_EMAIL` (defaults to `bookingEmail` in `artist.ts`).

**Formspree**
1. Create a form at formspree.io.
2. Set `FORMSPREE_ENDPOINT` to its URL (`https://formspree.io/f/...`).

If both are set, Resend is used. If neither is set, the form shows an error with the booking email in
production; in `npm run dev` it logs the request to the terminal and shows the success state so you can
preview it.

## Deploying on Vercel with a custom domain

1. Push the project to a GitHub repository.
2. In Vercel: **Add New → Project**, import the repository. The defaults are correct (framework: Next.js).
3. Under **Environment Variables**, add `NEXT_PUBLIC_SITE_URL` (e.g. `https://www.your-domain.com`) and your
   booking provider variables from `.env.example`. Deploy.
4. In the project: **Settings → Domains → Add**, enter your domain.
5. At your domain registrar, add the DNS records Vercel shows you (typically an `A` record for the root
   domain and a `CNAME` for `www`). HTTPS is issued automatically once DNS resolves.
6. Redeploy after changing environment variables so they take effect.

`NEXT_PUBLIC_SITE_URL` drives the canonical URLs, sitemap, Open Graph image links and JSON-LD.

## SEO

- Metadata and Open Graph/Twitter tags: `app/layout.tsx`
- Open Graph image, generated from `artist.ts`: `app/opengraph-image.tsx`
- JSON-LD (`MusicGroup` + `Person`): `app/layout.tsx`
- `sitemap.xml` and `robots.txt`: `app/sitemap.ts`, `app/robots.ts`

## Press kit (`/epk`)

"Download EPK as PDF" opens the browser print dialog; choose **Save as PDF**. The print stylesheet
(bottom of `app/globals.css`) switches to black on white, hides navigation and buttons, and prints link URLs.

## Design tokens

Colours, fonts and the 128 BPM beat length are defined at the top of `app/globals.css`.
Small metadata text uses `#8F8F8F` rather than the palette's `#6B6B6B`, because `#6B6B6B` on
`#0A0A0A` fails WCAG AA contrast at small sizes; `#6B6B6B` is kept for decorative elements.
All motion is disabled for visitors with `prefers-reduced-motion`.

Fonts (Inter Tight, JetBrains Mono; SIL Open Font License) are self-hosted in `app/fonts`.
Social links are two-letter tiles (IG, SC, RA…) rather than brand logos.

## File tree

```
app/
  layout.tsx            fonts, metadata, JSON-LD, nav, footer, player
  page.tsx              home page (sections in order)
  globals.css           design tokens, pulse animation, grain, print stylesheet
  epk/page.tsx          press kit
  api/booking/route.ts  booking form endpoint (Resend / Formspree)
  opengraph-image.tsx   generated OG image
  sitemap.ts  robots.ts
  fonts/                self-hosted variable fonts
components/
  Hero.tsx  Section.tsx  Listen.tsx  Dates.tsx  About.tsx
  Video.tsx  Gallery.tsx  BookingForm.tsx  Footer.tsx  Nav.tsx
  Player.tsx            audio engine + persistent bottom bar
  PlayButton.tsx  Pulse.tsx
  Motion.tsx            providers, scroll reveal, hairline, magnetic hover
  Chrome.tsx            grid overlay, crosshair cursor
  EpkActions.tsx        copy + print buttons
content/
  artist.ts             ← ALL CONTENT
lib/
  gigs.ts               date helpers, upcoming/past split
  booking.ts            form validation shared by client and server
public/
  audio/  photos/  press/  grain.png
```
