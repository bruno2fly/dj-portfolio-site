/**
 * ─────────────────────────────────────────────────────────────
 *  ALL SITE CONTENT LIVES IN THIS FILE.
 *  Edit the values below; you never need to touch a component.
 *  Everything here is PLACEHOLDER content. Replace it with yours.
 * ─────────────────────────────────────────────────────────────
 */

export type Track = {
  /** Timestamp in the mix, e.g. "00:12:30" */
  time: string;
  artist: string;
  title: string;
  label?: string;
};

export type Mix = {
  id: string;
  title: string;
  /** ISO date, YYYY-MM-DD */
  date: string;
  /** Display duration, e.g. "1:02:14" */
  duration: string;
  bpm?: string;
  recordedAt?: string;
  platform: "soundcloud" | "mixcloud";
  /** Public URL of the mix on SoundCloud or Mixcloud */
  url: string;
  /**
   * Optional self-hosted audio file (mp3) in /public/audio.
   * When set, the bottom player streams this file directly. This is the
   * fastest and most reliable option on phones. Without it, the player
   * falls back to the SoundCloud widget.
   */
  audioSrc?: string;
  tracklist: Track[];
};

export type Gig = {
  /** ISO date, YYYY-MM-DD. Gigs move to "Past" automatically the day after. */
  date: string;
  venue: string;
  event?: string;
  city: string;
  country: string;
  ticketUrl?: string;
};

export type Photo = {
  /** Web version, in /public/photos */
  src: string;
  /** Hi-res version for press, in /public/press */
  hires: string;
  alt: string;
  credit: string;
  width: number;
  height: number;
};

export type SocialPlatform =
  | "instagram"
  | "soundcloud"
  | "ra"
  | "beatport"
  | "spotify"
  | "youtube"
  | "mixcloud"
  | "bandcamp";

export type Social = {
  platform: SocialPlatform;
  label: string;
  url: string;
};

export const artist = {
  /* ── Identity ─────────────────────────────────────────── */
  name: "Halden",
  genre: "Minimal / Techno",
  subStyle: "Hypnotic, deep minimal",
  city: "Miami",
  country: "US",
  coordinates: "25.7617° N, 80.1918° W",
  /** IANA timezone, used to decide when a gig becomes "past" */
  timezone: "America/New_York",
  oneLiner:
    "Miami-based DJ playing hypnotic, stripped-back minimal for late-night floors.",
  /** One-line positioning used on the EPK */
  positioning:
    "Long-form, low-light minimal techno: patient blends, dry drums and a floor that stays locked until close.",
  bookingEmail: "booking@your-domain.com",
  /** Used when NEXT_PUBLIC_SITE_URL is not set */
  siteUrl: "https://www.your-domain.com",

  /* ── Look ─────────────────────────────────────────────── */
  theme: {
    /** The single accent colour. Acid green "#C6FF00" or signal red "#FF3B1F". */
    accent: "#C6FF00",
    /** Custom crosshair cursor on desktop */
    crosshairCursor: true,
  },

  /* ── Bio ──────────────────────────────────────────────── */
  bio: {
    /** ~60 words */
    short:
      "Halden plays minimal techno the slow way: long blends, dry percussion and basslines that move a room without raising their voice. Based in Miami and shaped by years of after-hours sets, the sound sits between hypnotic loop techno and deep rominimal. Recent seasons include a residency at Kiln and guest slots across Europe and Latin America.",
    /** Each string is one paragraph */
    long: [
      "Halden plays minimal techno the slow way: long blends, dry percussion and basslines that move a room without raising their voice. Based in Miami and shaped by years of after-hours sets, the sound sits between hypnotic loop techno and deep rominimal.",
      "A resident at Kiln since 2024, Halden is known for extended closing sets, often four hours or more, built almost entirely from vinyl-only pressings, unreleased edits and tool tracks that rarely leave the booth. The approach is functional rather than showy: three decks, minimal effects, and a preference for letting two records run together for minutes at a time.",
      "Outside the residency, recent dates have included guest slots in Berlin, Barcelona, Amsterdam and Bogotá, a monthly show on Low Tide Radio, and a first EP of loop-driven club tracks on Halde Records. A second record is due in 2027.",
    ],
  },

  highlights: [
    "Resident, Kiln (Miami), 2024 to present",
    "Closing set, Unterdeck (Berlin), 2026",
    "Support for label showcases at Sala Norte (Barcelona) and Hall B (Amsterdam)",
    "\"Static Drift\" EP, Halde Records (HLD 004), 2026",
    "Monthly show on Low Tide Radio since 2025",
  ],

  /** Venue / club names shown as social proof in About */
  venues: [
    "Kiln",
    "Unterdeck",
    "Sala Norte",
    "Hall B",
    "Basement 9",
    "Club Pendel",
    "Máquina",
  ],

  /* ── Mixes ────────────────────────────────────────────── */
  /** The FIRST mix is the "latest mix" played from the hero button. */
  mixes: [
    {
      id: "kiln-closing",
      title: "Kiln Closing Set",
      date: "2026-11-14",
      duration: "1:58:40",
      bpm: "126–129",
      recordedAt: "Kiln, Miami",
      platform: "soundcloud",
      url: "https://soundcloud.com/your-handle/kiln-closing-set",
      audioSrc: "/audio/placeholder-loop.mp3",
      tracklist: [
        { time: "00:00:00", artist: "Orlen", title: "Paper Room", label: "Halde" },
        { time: "00:07:45", artist: "M. Sarto", title: "Untitled B2", label: "Vinyl only" },
        { time: "00:15:20", artist: "Davor Ilic", title: "Slow Machine", label: "Kontur" },
        { time: "00:24:10", artist: "ID", title: "ID" },
        { time: "00:33:05", artist: "Nuria Vale", title: "Dry Season (Tool)", label: "Pendel" },
        { time: "00:42:30", artist: "Halden", title: "Static Drift", label: "Halde" },
      ],
    },
    {
      id: "low-tide-017",
      title: "Low Tide Radio 017",
      date: "2026-10-02",
      duration: "1:00:12",
      bpm: "125",
      recordedAt: "Studio mix",
      platform: "soundcloud",
      url: "https://soundcloud.com/your-handle/low-tide-radio-017",
      audioSrc: "/audio/placeholder-loop.mp3",
      tracklist: [
        { time: "00:00:00", artist: "Teodor K", title: "Glass Loop", label: "Rille" },
        { time: "00:09:15", artist: "Ansel Roy", title: "Half Light", label: "Kontur" },
        { time: "00:18:40", artist: "ID", title: "ID" },
        { time: "00:27:55", artist: "Halden", title: "Low Ceiling", label: "Halde" },
      ],
    },
    {
      id: "unterdeck-live",
      title: "Live at Unterdeck",
      date: "2026-06-21",
      duration: "2:14:03",
      bpm: "127–131",
      recordedAt: "Unterdeck, Berlin",
      platform: "mixcloud",
      url: "https://www.mixcloud.com/your-handle/live-at-unterdeck/",
      audioSrc: "/audio/placeholder-loop.mp3",
      tracklist: [
        { time: "00:00:00", artist: "Ines Marr", title: "Corridor", label: "Vinyl only" },
        { time: "00:11:30", artist: "Davor Ilic", title: "Pulse Width", label: "Kontur" },
        { time: "00:22:10", artist: "Orlen", title: "Nine Rooms", label: "Halde" },
        { time: "00:34:45", artist: "ID", title: "ID" },
      ],
    },
  ] as Mix[],

  /* ── Dates ────────────────────────────────────────────── */
  /** Any order. Upcoming / past are sorted and split automatically. */
  gigs: [
    { date: "2027-03-13", venue: "Sala Norte", event: "Kontur Label Night", city: "Barcelona", country: "ES", ticketUrl: "https://ra.co/" },
    { date: "2027-02-06", venue: "Hall B", city: "Amsterdam", country: "NL", ticketUrl: "https://ra.co/" },
    { date: "2027-01-16", venue: "Basement 9", city: "New York", country: "US", ticketUrl: "https://ra.co/" },
    { date: "2026-12-31", venue: "Kiln", event: "NYE, all night long", city: "Miami", country: "US", ticketUrl: "https://ra.co/" },
    { date: "2026-12-19", venue: "Kiln", event: "Residency", city: "Miami", country: "US" },
    { date: "2026-11-14", venue: "Kiln", event: "Residency", city: "Miami", country: "US" },
    { date: "2026-10-24", venue: "Máquina", city: "Bogotá", country: "CO" },
    { date: "2026-09-12", venue: "Club Pendel", city: "Zürich", country: "CH" },
    { date: "2026-08-01", venue: "Kiln", event: "Residency", city: "Miami", country: "US" },
    { date: "2026-06-21", venue: "Unterdeck", city: "Berlin", country: "DE" },
    { date: "2026-05-09", venue: "Hall B", city: "Amsterdam", country: "NL" },
    { date: "2026-03-28", venue: "Sala Norte", city: "Barcelona", country: "ES" },
    { date: "2026-02-14", venue: "Basement 9", city: "New York", country: "US" },
  ] as Gig[],

  /* ── Video ────────────────────────────────────────────── */
  video: {
    platform: "youtube" as "youtube" | "vimeo",
    /** The video ID only, not the full URL */
    id: "VIDEO_ID_HERE",
    title: "Live at Kiln, Miami",
    meta: "Closing set / November 2026",
    poster: "/photos/video-poster.jpg",
  },

  /* ── Photos ───────────────────────────────────────────── */
  /** 4–6 photos. Colour photos are rendered black-and-white automatically. */
  photos: [
    { src: "/photos/press-01.jpg", hires: "/press/press-01-hires.jpg", alt: "Placeholder press photo 1", credit: "Photographer Name", width: 1600, height: 1200 },
    { src: "/photos/press-02.jpg", hires: "/press/press-02-hires.jpg", alt: "Placeholder press photo 2", credit: "Photographer Name", width: 1200, height: 1500 },
    { src: "/photos/press-03.jpg", hires: "/press/press-03-hires.jpg", alt: "Placeholder press photo 3", credit: "Photographer Name", width: 1200, height: 1500 },
    { src: "/photos/press-04.jpg", hires: "/press/press-04-hires.jpg", alt: "Placeholder press photo 4", credit: "Photographer Name", width: 1600, height: 1067 },
    { src: "/photos/press-05.jpg", hires: "/press/press-05-hires.jpg", alt: "Placeholder press photo 5", credit: "Photographer Name", width: 1200, height: 1500 },
    { src: "/photos/press-06.jpg", hires: "/press/press-06-hires.jpg", alt: "Placeholder press photo 6", credit: "Photographer Name", width: 1600, height: 1200 },
  ] as Photo[],

  /* ── Links ────────────────────────────────────────────── */
  socials: [
    { platform: "instagram", label: "Instagram", url: "https://instagram.com/your-handle" },
    { platform: "soundcloud", label: "SoundCloud", url: "https://soundcloud.com/your-handle" },
    { platform: "ra", label: "Resident Advisor", url: "https://ra.co/dj/your-handle" },
    { platform: "beatport", label: "Beatport", url: "https://www.beatport.com/artist/your-handle/000000" },
    { platform: "spotify", label: "Spotify", url: "https://open.spotify.com/artist/your-id" },
    { platform: "youtube", label: "YouTube", url: "https://youtube.com/@your-handle" },
  ] as Social[],

  /* ── Press kit ────────────────────────────────────────── */
  press: {
    logos: [
      { label: "Logo, white (SVG)", src: "/press/logo-white.svg" },
      { label: "Logo, black (SVG)", src: "/press/logo-black.svg" },
    ],
  },

  rider: {
    equipment: [
      "3 × Pioneer CDJ-3000 (latest firmware, linked)",
      "1 × Pioneer DJM-V10 or Allen & Heath Xone:96",
      "2 × Technics SL-1210 MK2 / MK7 with isolation (on request)",
      "2 × booth monitors, separate volume control at the mixer",
    ],
    booth: [
      "Stable, vibration-free table, minimum 2 m wide, 1 m high",
      "Space to the right of the mixer for a record bag",
      "Low, dimmable booth lighting. No strobes aimed at the booth.",
    ],
    hospitality: [
      "Still water at the booth",
      "Ground transport between airport, hotel and venue",
    ],
    notes:
      "A sound check or line check before doors is appreciated for sets longer than three hours.",
  },
};

export type Artist = typeof artist;

export const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL || artist.siteUrl
).replace(/\/$/, "");
