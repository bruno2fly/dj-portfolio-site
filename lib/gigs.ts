import type { Gig } from "@/content/artist";

/** Today's date as YYYY-MM-DD in the given IANA timezone. */
export function todayIn(timezone: string, now: Date = new Date()): string {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: timezone,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(now);
}

/** Splits gigs into upcoming (soonest first) and past (most recent first). */
export function splitGigs(gigs: Gig[], timezone: string, now?: Date) {
  const today = todayIn(timezone, now);
  const upcoming = gigs
    .filter((g) => g.date >= today)
    .sort((a, b) => a.date.localeCompare(b.date));
  const past = gigs
    .filter((g) => g.date < today)
    .sort((a, b) => b.date.localeCompare(a.date));
  return { upcoming, past };
}

const MONTHS = ["JAN", "FEB", "MAR", "APR", "MAY", "JUN", "JUL", "AUG", "SEP", "OCT", "NOV", "DEC"];
const DAYS = ["SUN", "MON", "TUE", "WED", "THU", "FRI", "SAT"];

/** "2027-01-16" → { day: "16", month: "JAN", year: "2027", weekday: "SAT" } */
export function dateParts(iso: string) {
  const [y, m, d] = iso.split("-").map(Number);
  const weekday = DAYS[new Date(Date.UTC(y, m - 1, d)).getUTCDay()];
  return {
    day: String(d).padStart(2, "0"),
    month: MONTHS[m - 1],
    year: String(y),
    weekday,
  };
}

/** "2027-01-16" → "16.01.27" */
export function shortDate(iso: string) {
  const [y, m, d] = iso.split("-");
  return `${d}.${m}.${y.slice(2)}`;
}

/** 1 → "001" */
export function catalog(n: number) {
  return String(n).padStart(3, "0");
}
