import type { Gig } from "@/content/artist";
import { dateParts, shortDate } from "@/lib/gigs";
import { Reveal } from "./Motion";

export function Dates({ upcoming, past }: { upcoming: Gig[]; past: Gig[] }) {
  return (
    <div>
      <h3 className="meta text-muted">Upcoming</h3>
      {upcoming.length === 0 ? (
        <p className="mt-4 border-y border-line py-8 text-xl tracking-tight">
          No public dates announced right now.{" "}
          <a href="#booking" className="link-line">
            Booking is open.
          </a>
        </p>
      ) : (
        <ul className="mt-4 border-t border-line">
          {upcoming.map((g, i) => {
            const d = dateParts(g.date);
            return (
              <li key={`${g.date}-${g.venue}`} className="border-b border-line">
                <Reveal
                  delay={Math.min(i, 5) * 0.06}
                  className="grid grid-cols-[4.5rem_1fr_auto] items-center gap-x-4 py-5 md:grid-cols-[9rem_1fr_12rem_8rem] md:py-6"
                >
                  <time dateTime={g.date} className="meta text-fg">
                    <span className="block text-muted">{d.weekday}</span>
                    {d.day} {d.month}
                    <span className="block text-muted md:inline"> {d.year}</span>
                  </time>
                  <div className="min-w-0">
                    <p className="truncate text-xl font-bold leading-tight tracking-[-0.03em] md:text-3xl">
                      {g.venue}
                    </p>
                    <p className="meta mt-1 text-muted">
                      {g.event}
                      <span className="md:hidden">
                        {g.event ? " · " : ""}
                        {g.city}, {g.country}
                      </span>
                    </p>
                  </div>
                  <p className="meta hidden text-muted md:block">
                    {g.city}, {g.country}
                  </p>
                  {g.ticketUrl ? (
                    <a
                      href={g.ticketUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="meta justify-self-end py-3 text-accent transition-opacity duration-500 hover:opacity-70"
                    >
                      Tickets ↗
                      <span className="sr-only">
                        {" "}
                        for {g.venue}, {d.day} {d.month}
                      </span>
                    </a>
                  ) : (
                    <span className="meta justify-self-end text-muted">Door only</span>
                  )}
                </Reveal>
              </li>
            );
          })}
        </ul>
      )}

      {past.length > 0 && (
        <Reveal className="mt-16">
          <h3 className="meta text-muted">Past</h3>
          <ul className="mt-4 grid gap-x-4 border-t border-line sm:grid-cols-2">
            {past.map((g) => (
              <li
                key={`${g.date}-${g.venue}`}
                className="meta flex gap-4 border-b border-line/60 py-3 text-muted"
              >
                <time dateTime={g.date} className="w-[4.75rem] shrink-0">
                  {shortDate(g.date)}
                </time>
                <span className="min-w-0 truncate">
                  <span className="text-fg">{g.venue}</span> · {g.city}, {g.country}
                </span>
              </li>
            ))}
          </ul>
        </Reveal>
      )}
    </div>
  );
}
