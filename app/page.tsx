import { artist } from "@/content/artist";
import { splitGigs } from "@/lib/gigs";
import { About } from "@/components/About";
import { BookingForm } from "@/components/BookingForm";
import { Dates } from "@/components/Dates";
import { Gallery } from "@/components/Gallery";
import { Hero } from "@/components/Hero";
import { Listen } from "@/components/Listen";
import { Section } from "@/components/Section";
import { Video } from "@/components/Video";

// Re-render at most once an hour so gigs move from "Upcoming" to "Past" on their own.
export const revalidate = 3600;

export default function Home() {
  const { upcoming, past } = splitGigs(artist.gigs, artist.timezone);

  return (
    <>
      <Hero />

      <Section id="listen" index={1} title="Listen" aside={`${artist.mixes.length} mixes`}>
        <Listen mixes={artist.mixes.slice(0, 3)} accent={artist.theme.accent} />
      </Section>

      <Section id="dates" index={2} title="Dates" aside={`${upcoming.length} upcoming`}>
        <Dates upcoming={upcoming} past={past} />
      </Section>

      <Section id="about" index={3} title="About" aside={`${artist.city}, ${artist.country}`}>
        <About short={artist.bio.short} long={artist.bio.long} venues={artist.venues} />
      </Section>

      <Section id="video" index={4} title="Video" aside={`${artist.videos.length} clips`}>
        <div className="flex flex-col gap-12">
          {artist.videos.map((clip) => (
            <Video key={clip.id} {...clip} />
          ))}
        </div>
      </Section>

      <Section id="gallery" index={5} title="Gallery" aside={`${artist.photos.length} photos`}>
        <Gallery photos={artist.photos} />
      </Section>

      <Section
        id="booking"
        index={6}
        title="Booking"
        aside={
          <>
            Worldwide
            <br />
            Reply within 48h
          </>
        }
      >
        <BookingForm email={artist.bookingEmail} />
      </Section>
    </>
  );
}
