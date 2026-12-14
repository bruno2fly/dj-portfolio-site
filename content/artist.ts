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

export type SpotifyTrack = {
  /** The Spotify track ID only, not the full URL */
  id: string;
  title: string;
  /** Artist credit shown under the title, e.g. "Bruno Limma" */
  artist: string;
  /** Public cover art URL (from Spotify's oEmbed thumbnail) */
  cover: string;
  /** Optional Beatport purchase link, shown as a "Buy" CTA next to the player */
  beatportUrl?: string;
};

export type ExternalTrack = {
  title: string;
  /** e.g. "Bruno Limma" or the VA compilation credit */
  artist: string;
  /** Public store/listen page (no embeddable player available) */
  url: string;
  /** Public cover art URL */
  cover: string;
  source: "lyra";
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

export type VideoClip = {
  platform: "youtube" | "vimeo";
  /** The video ID only, not the full URL */
  id: string;
  title: string;
  meta: string;
  poster: string;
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
  name: "Bruno Limma",
  genre: "Deep, hypnotic electronic", // TODO Bruno: confirm an exact genre tag (Techno/House/Minimal/etc) — not stated in your bio, paraphrased for now
  subStyle: "Precise selection, immersive floors",
  city: "New York",
  country: "US",
  coordinates: "40.7128° N, 74.0060° W",
  /** IANA timezone, used to decide when a gig becomes "past" */
  timezone: "America/New_York",
  oneLiner:
    "Brazilian-born, New York-based DJ and producer playing deep, hypnotic sets across South America, Europe and the USA.",
  /** One-line positioning used on the EPK */
  positioning:
    "Deep, hypnotic grooves with precise selection — immersive sets built for discerning dance floors worldwide.",
  bookingEmail: "booking@your-domain.com", // TODO Bruno: send me the real booking inbox to use
  /** Used when NEXT_PUBLIC_SITE_URL is not set */
  siteUrl: "https://dj-site-three.vercel.app",

  /* ── Look ─────────────────────────────────────────────── */
  theme: {
    /** The single accent colour. Acid green "#C6FF00" or signal red "#FF3B1F". */
    accent: "#C6FF00",
    /** Custom crosshair cursor on desktop */
    crosshairCursor: false,
  },

  /* ── Bio ──────────────────────────────────────────────── */
  bio: {
    /** ~60 words */
    short:
      "Bruno Limma is a DJ, producer and vinyl collector, born and raised in Brazil and now based in New York. His sets blend deep, hypnotic grooves with precise selection, performing across Brazil, Argentina, Berlin and beyond at some of the most respected clubs and events in South America, Europe and the USA.",
    /** Each string is one paragraph, verbatim from Bruno */
    long: [
      "Bruno Limma is a DJ, producer, and vinyl collector. Born and raised in Brazil, he became captivated with electronic music production and DJ’ing at an early age. Before long, Bruno had a bag full of original tracks, performing regularly across Brazil, Argentina, and Berlin.",
      "Now based in New York, Bruno continues to produce and perform at some of the most respected clubs and events across South America, Europe, and the USA. His sets blend deep, hypnotic grooves with precise selection, creating immersive experiences for dance floors worldwide.",
      "With acclaimed releases on respected labels and a relentless dedication to his craft, Bruno’s passion and hard work have inspired audiences everywhere. Whether behind the decks or in the studio, he delivers unforgettable music for the most discerning crowds.",
    ],
  },

  // TODO Bruno: highlights are placeholder-free for now — send real residencies/releases/press mentions to add here
  highlights: [] as string[],

  /** Venue / club names shown as social proof in About. TODO Bruno: send more real venues to add */
  venues: [
    "Open Air Club",
  ],

  /* ── Mixes ────────────────────────────────────────────── */
  /** The FIRST mix is the "latest mix" played from the hero button. */
  mixes: [
    {
      id: "troally-038",
      title: "038: Bruno Limma",
      date: "2015-07-08",
      duration: "59:52",
      platform: "soundcloud",
      url: "https://soundcloud.com/troally/bruno-limma",
      tracklist: [],
    },
    {
      id: "mothership-d-edge",
      title: "Bruno Limma - Mothership (D-EDGE)",
      date: "2014-10-11",
      recordedAt: "Oct 4, 2014 · D-EDGE, São Paulo",
      duration: "1:54:00",
      platform: "soundcloud",
      url: "https://soundcloud.com/brunolimma/bruno-limma-mothership-d-edge-04102014",
      tracklist: [],
    },
  ] as Mix[],

  /* ── Tracks (individual releases) ───────────────────────── */
  /** Spotify embeds for individual released tracks (not mixes). */
  tracks: [
    {
      id: "0RPHZpm6CqjnINykO0E98Y",
      title: "Silence - Elizabeth Vocal Mix",
      artist: "Bruno Limma",
      cover: "https://image-cdn-ak.spotifycdn.com/image/ab67616d00001e0277a7a580671d9898e83d04e7",
    },
    {
      id: "6Vh0kNPdoXDo7fjfQqyfEM",
      title: "Jhon 316 - Original Mix",
      artist: "Bruno Limma",
      cover: "https://image-cdn-ak.spotifycdn.com/image/ab67616d00001e024101f22227f8c43e509a2198",
    },
    {
      id: "31ewahhxr7Iu3Xp5kaU8nY",
      title: "Little Helper 169-3",
      artist: "Bruno Limma",
      cover: "https://i.scdn.co/image/7e23d703737894ad65f55d0c7ee2173a2e766927",
    },
    {
      id: "4YUey31FFa5MzkKgDqyLcS",
      title: "Luv Kik",
      artist: "Bruno Limma",
      cover: "https://image-cdn-ak.spotifycdn.com/image/ab67616d00001e023d9724452b0a6498e230ac27",
    },
    {
      id: "1vFyuRok4GimSyvM6YpE5e",
      title: "Charlie - Original Mix",
      artist: "Bruno Limma",
      cover: "https://image-cdn-fa.spotifycdn.com/image/ab67616d00001e02fca8f494e339fb4407ac4812",
    },
    {
      id: "05JA8viWFPIdjaaSQKpeDI",
      title: "Zone 1 - Bruno Limma Remix",
      artist: "Antony PL, Bruno Limma",
      cover: "https://image-cdn-fa.spotifycdn.com/image/ab67616d00001e025ebb8c738a7d1f8705d05d23",
    },
  ] as SpotifyTrack[], // TODO Bruno: send Beatport links per track if you want a "Buy" button next to each

  /** Tracks only available on Lyra (no embeddable player there — "Listen" links out). */
  externalTracks: [
    {
      title: "More or Less",
      artist: "Bruno Limma",
      url: "https://www.lyramusic.io/artist/bruno-limma/album/more-or-less/track/a1-more-or-less",
      cover: "https://dq3pcifhwpeh3.cloudfront.net/90ed9c04-ef77-4e6c-9955-af245f61b5fb/image/788a8591d0939e5d5967d17e74feb87e48a09b53.jpg",
      source: "lyra",
    },
    {
      title: "Less Is More",
      artist: "Bruno Limma",
      url: "https://www.lyramusic.io/artist/bruno-limma/album/more-or-less/track/b2-less-is-more",
      cover: "https://dq3pcifhwpeh3.cloudfront.net/90ed9c04-ef77-4e6c-9955-af245f61b5fb/image/788a8591d0939e5d5967d17e74feb87e48a09b53.jpg",
      source: "lyra",
    },
    {
      title: "Brasileiridade",
      artist: "Bruno Limma (on Del Sur 001 VA, Kaminantes)",
      url: "https://www.lyramusic.io/artist/kaminantes/album/del-sur-001-va/track/20-bruno-limma-brasileiridade-master-1-2",
      cover: "https://dq3pcifhwpeh3.cloudfront.net/1ca23d6e-a35f-477e-90cf-d9d9cc6bed77/image/0f8fd3c3aaa471a7b54f2d75e409711872dcc1a1.jpg",
      source: "lyra",
    },
  ] as ExternalTrack[],

  /* ── Dates ────────────────────────────────────────────── */
  /** Any order. Upcoming / past are sorted and split automatically. */
  gigs: [] as Gig[], // TODO Bruno: empty for now — send real upcoming/past gig dates

  /* ── Video ────────────────────────────────────────────── */
  /** Any number of clips. First one shows first. */
  videos: [
    {
      platform: "youtube",
      id: "7Q3j7GsvtZw",
      title: "Live Set",
      meta: "", // TODO Bruno: send venue/date for this clip if you want it labeled
      poster: "/photos/video-poster.jpg",
    },
    {
      platform: "youtube",
      id: "dHX56vtmkoc",
      title: "Bruno Limma — ar:kive in-store",
      meta: "1:33:38",
      poster: "/photos/video-poster-2.jpg",
    },
    {
      platform: "youtube",
      id: "ot2deUKwmuQ",
      title: "Live DJ Set — Mad Radio New York",
      meta: "1:47:03 · House, Deep House",
      poster: "/photos/video-poster-3.jpg",
    },
  ] as VideoClip[],

  /* ── Photos ───────────────────────────────────────────── */
  /** 4–6 photos. Colour photos are rendered black-and-white automatically. */
  photos: [
    { src: "/photos/press-01.jpg", hires: "/press/press-01-hires.jpg", alt: "Bruno Limma performing live", credit: "TODO: photographer credit", width: 1365, height: 2048 },
    { src: "/photos/press-02.jpg", hires: "/press/press-02-hires.jpg", alt: "Bruno Limma portrait", credit: "TODO: photographer credit", width: 1320, height: 1728 },
    { src: "/photos/press-03.jpg", hires: "/press/press-03-hires.jpg", alt: "Bruno Limma digging through vinyl", credit: "TODO: photographer credit", width: 2048, height: 1365 },
  ] as Photo[],

  /* ── Links ────────────────────────────────────────────── */
  socials: [
    { platform: "soundcloud", label: "SoundCloud", url: "https://soundcloud.com/brunolimma" },
    { platform: "ra", label: "Resident Advisor", url: "https://ra.co/dj/brunolimma" },
    { platform: "instagram", label: "Instagram", url: "https://www.instagram.com/brunolimmamusik/" },
    { platform: "spotify", label: "Spotify", url: "https://open.spotify.com/artist/0Nd4mLD7BODMSr4dfWDQBH" },
  ] as Social[], // TODO Bruno: send Beatport/YouTube handles if you want those added too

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
