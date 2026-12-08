"use client";

import { useId, useState } from "react";
import { AnimatePresence, m } from "framer-motion";
import { Reveal } from "./Motion";

export function About({
  short,
  long,
  venues,
}: {
  short: string;
  long: string[];
  venues: string[];
}) {
  const [open, setOpen] = useState(false);
  const id = useId();

  return (
    <div>
      <Reveal>
        <p className="max-w-[38ch] text-2xl font-medium leading-[1.15] tracking-[-0.02em] md:text-4xl">
          {short}
        </p>

        <button
          type="button"
          aria-expanded={open}
          aria-controls={id}
          onClick={() => setOpen((v) => !v)}
          className="meta mt-6 py-3 text-muted transition-colors duration-500 hover:text-fg"
        >
          {open ? "− Close full bio" : "+ Read full bio"}
        </button>

        <AnimatePresence initial={false}>
          {open && (
            <m.div
              id={id}
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
              className="overflow-hidden"
            >
              <div className="max-w-[62ch] space-y-4 border-t border-line pt-6 text-base leading-relaxed text-fg/90 md:text-lg">
                {long.map((p) => (
                  <p key={p.slice(0, 24)}>{p}</p>
                ))}
              </div>
            </m.div>
          )}
        </AnimatePresence>
      </Reveal>

      <Reveal className="mt-16">
        <h3 className="meta text-muted">Played at</h3>
        <ul className="mt-4 flex flex-wrap border-l border-t border-line">
          {venues.map((v) => (
            <li
              key={v}
              className="grow border-b border-r border-line px-4 py-4 text-center text-lg font-bold uppercase tracking-[-0.03em] md:px-6 md:text-xl"
            >
              {v}
            </li>
          ))}
        </ul>
      </Reveal>
    </div>
  );
}
