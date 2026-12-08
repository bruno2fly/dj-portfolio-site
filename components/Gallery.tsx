import Image from "next/image";
import type { Photo } from "@/content/artist";
import { Reveal } from "./Motion";

/** Asymmetric layout slots: [grid placement, aspect ratio]. Repeats after six. */
const SLOTS = [
  ["col-span-6 md:col-span-7", "aspect-[4/3]"],
  ["col-span-4 col-start-3 md:col-span-4 md:col-start-9 md:mt-24", "aspect-[4/5]"],
  ["col-span-4 md:col-span-4 md:col-start-2", "aspect-[4/5]"],
  ["col-span-6 md:col-span-6 md:col-start-7 md:mt-16", "aspect-[3/2]"],
  ["col-span-5 col-start-2 md:col-span-4 md:col-start-1", "aspect-[4/5]"],
  ["col-span-6 md:col-span-7 md:col-start-6 md:-mt-12", "aspect-[4/3]"],
] as const;

export function Gallery({ photos }: { photos: Photo[] }) {
  return (
    <ul className="grid grid-cols-6 gap-x-4 gap-y-10 md:grid-cols-12 md:gap-y-16">
      {photos.map((p, i) => {
        const [place, aspect] = SLOTS[i % SLOTS.length];
        return (
          <li key={p.src} className={place}>
            <Reveal>
              <figure>
                <div className={`grain relative overflow-hidden bg-line ${aspect}`}>
                  <Image
                    src={p.src}
                    alt={p.alt}
                    fill
                    sizes="(min-width: 768px) 45vw, 100vw"
                    className="object-cover grayscale contrast-125"
                  />
                </div>
                <figcaption className="meta mt-2 flex justify-between gap-4 text-muted">
                  <span>P—{String(i + 1).padStart(2, "0")}</span>
                  <span>Photo: {p.credit}</span>
                </figcaption>
              </figure>
            </Reveal>
          </li>
        );
      })}
    </ul>
  );
}
