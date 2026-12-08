import type { ReactNode } from "react";
import { catalog } from "@/lib/gigs";
import { Hairline, Reveal } from "./Motion";

/** A numbered section: catalogue number + title on the left, content on the right. */
export function Section({
  id,
  index,
  title,
  aside,
  children,
}: {
  id: string;
  index: number;
  title: string;
  aside?: ReactNode;
  children: ReactNode;
}) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="relative">
      <Hairline />
      <div className="shell grid grid-cols-4 gap-x-4 gap-y-8 py-16 md:grid-cols-12 md:py-28">
        <Reveal className="col-span-4 md:col-span-3">
          <p className="meta text-accent">{catalog(index)}</p>
          <h2
            id={`${id}-title`}
            className="display mt-2 text-[clamp(2.25rem,4vw,4rem)]"
          >
            {title}
          </h2>
          {aside && <div className="meta mt-4 text-muted">{aside}</div>}
        </Reveal>
        <div className="col-span-4 md:col-span-9">{children}</div>
      </div>
    </section>
  );
}
