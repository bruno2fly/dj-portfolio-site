"use client";

import { useState } from "react";
import Image from "next/image";
import { Reveal } from "./Motion";
import { usePlayer } from "./Player";

type Props = {
  platform: "youtube" | "vimeo";
  id: string;
  title: string;
  meta: string;
  poster: string;
};

/** Poster first; the YouTube/Vimeo iframe is only requested after a tap. */
export function Video({ platform, id, title, meta, poster }: Props) {
  const [loaded, setLoaded] = useState(false);
  const { pause } = usePlayer();
  const src =
    platform === "vimeo"
      ? `https://player.vimeo.com/video/${id}?autoplay=1&color=ededed&title=0&byline=0&portrait=0`
      : `https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0&modestbranding=1`;

  return (
    <Reveal>
      <div className="grain relative aspect-video w-full overflow-hidden border border-line bg-black">
        {loaded ? (
          <iframe
            src={src}
            title={title}
            allow="autoplay; fullscreen; picture-in-picture; encrypted-media"
            allowFullScreen
            className="absolute inset-0 z-10 h-full w-full"
          />
        ) : (
          <button
            type="button"
            onClick={() => {
              pause();
              setLoaded(true);
            }}
            className="group absolute inset-0 z-10 block h-full w-full text-left"
          >
            <Image
              src={poster}
              alt=""
              fill
              sizes="(min-width: 768px) 70vw, 100vw"
              className="object-cover grayscale contrast-125 transition-transform duration-[2000ms] ease-out group-hover:scale-[1.02]"
            />
            <span className="absolute inset-0 bg-black/30" aria-hidden />
            <span className="absolute left-1/2 top-1/2 grid h-20 w-20 -translate-x-1/2 -translate-y-1/2 place-items-center border border-fg text-fg transition-colors duration-500 group-hover:border-accent group-hover:text-accent">
              <svg width="18" height="18" viewBox="0 0 12 12" aria-hidden>
                <path d="M1 0l10 6-10 6z" fill="currentColor" />
              </svg>
            </span>
            <span className="meta absolute bottom-4 left-4 text-fg">Play video: {title}</span>
          </button>
        )}
      </div>
      <p className="meta mt-3 flex justify-between gap-4 text-muted">
        <span>{title}</span>
        <span>{meta}</span>
      </p>
    </Reveal>
  );
}
