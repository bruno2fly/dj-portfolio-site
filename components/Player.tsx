"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { AnimatePresence, m } from "framer-motion";
import type { Mix } from "@/content/artist";
import { Pulse } from "./Pulse";

/* ── SoundCloud Widget API (loaded only if a mix has no audioSrc) ── */
type SCWidget = {
  bind: (event: string, cb: (e: { currentPosition: number }) => void) => void;
  load: (url: string, opts: { auto_play: boolean }) => void;
  play: () => void;
  pause: () => void;
  seekTo: (ms: number) => void;
  getDuration: (cb: (ms: number) => void) => void;
};
declare global {
  interface Window {
    SC?: {
      Widget: ((el: HTMLIFrameElement) => SCWidget) & {
        Events: Record<"READY" | "PLAY" | "PAUSE" | "FINISH" | "PLAY_PROGRESS", string>;
      };
    };
  }
}

let scApi: Promise<void> | null = null;
function loadScApi() {
  if (window.SC) return Promise.resolve();
  scApi ??= new Promise<void>((resolve, reject) => {
    const s = document.createElement("script");
    s.src = "https://w.soundcloud.com/player/api.js";
    s.async = true;
    s.onload = () => resolve();
    s.onerror = () => reject(new Error("SoundCloud API failed to load"));
    document.head.appendChild(s);
  });
  return scApi;
}

/** Can this mix play in the bottom bar (vs. opening the platform page)? */
export function isPlayable(mix: Mix) {
  return Boolean(mix.audioSrc) || mix.platform === "soundcloud";
}

type PlayerState = {
  current: Mix | null;
  playing: boolean;
  loading: boolean;
  position: number;
  duration: number;
  play: (mix: Mix) => void;
  toggle: () => void;
  pause: () => void;
  seek: (fraction: number) => void;
  close: () => void;
};

const PlayerContext = createContext<PlayerState | null>(null);

export function usePlayer() {
  const ctx = useContext(PlayerContext);
  if (!ctx) throw new Error("usePlayer must be used inside <PlayerProvider>");
  return ctx;
}

function fmt(seconds: number) {
  if (!Number.isFinite(seconds) || seconds < 0) seconds = 0;
  const h = Math.floor(seconds / 3600);
  const m = Math.floor((seconds % 3600) / 60);
  const s = Math.floor(seconds % 60);
  const mm = h ? String(m).padStart(2, "0") : String(m);
  return `${h ? `${h}:` : ""}${mm}:${String(s).padStart(2, "0")}`;
}

export function PlayerProvider({ children }: { children: ReactNode }) {
  const [current, setCurrent] = useState<Mix | null>(null);
  const [playing, setPlaying] = useState(false);
  const [loading, setLoading] = useState(false);
  const [position, setPosition] = useState(0);
  const [duration, setDuration] = useState(0);
  const [scSrc, setScSrc] = useState<string | null>(null);

  const audioRef = useRef<HTMLAudioElement>(null);
  const iframeRef = useRef<HTMLIFrameElement>(null);
  const widgetRef = useRef<SCWidget | null>(null);
  const currentRef = useRef<Mix | null>(null);
  currentRef.current = current;

  const usesAudio = (mix: Mix | null) => Boolean(mix?.audioSrc);

  const pause = useCallback(() => {
    audioRef.current?.pause();
    widgetRef.current?.pause();
  }, []);

  const toggle = useCallback(() => {
    const mix = currentRef.current;
    if (!mix) return;
    if (usesAudio(mix)) {
      const a = audioRef.current;
      if (!a) return;
      if (a.paused) void a.play().catch(() => setLoading(false));
      else a.pause();
    } else {
      const w = widgetRef.current;
      if (!w) return;
      if (playing) w.pause();
      else w.play();
    }
  }, [playing]);

  const play = useCallback(
    (mix: Mix) => {
      if (currentRef.current?.id === mix.id) return toggle();
      pause();
      setCurrent(mix);
      setPosition(0);
      setDuration(0);
      setPlaying(false);
      setLoading(true);

      if (mix.audioSrc) {
        const a = audioRef.current;
        if (!a) return;
        a.src = mix.audioSrc;
        // Called inside the tap handler, so mobile browsers allow playback.
        void a.play().catch(() => setLoading(false));
      } else if (mix.platform === "soundcloud") {
        if (widgetRef.current) widgetRef.current.load(mix.url, { auto_play: true });
        else
          setScSrc(
            `https://w.soundcloud.com/player/?url=${encodeURIComponent(mix.url)}&auto_play=true`,
          );
      }
    },
    [pause, toggle],
  );

  const seek = useCallback(
    (fraction: number) => {
      const mix = currentRef.current;
      if (!mix || !duration) return;
      const t = Math.max(0, Math.min(1, fraction)) * duration;
      if (usesAudio(mix)) {
        if (audioRef.current) audioRef.current.currentTime = t;
      } else widgetRef.current?.seekTo(t * 1000);
      setPosition(t);
    },
    [duration],
  );

  const close = useCallback(() => {
    pause();
    setCurrent(null);
    setPlaying(false);
    setLoading(false);
  }, [pause]);

  // Bind the SoundCloud widget once its iframe exists.
  useEffect(() => {
    if (!scSrc || !iframeRef.current || widgetRef.current) return;
    let cancelled = false;
    loadScApi()
      .then(() => {
        if (cancelled || !iframeRef.current || !window.SC) return;
        const w = window.SC.Widget(iframeRef.current);
        const E = window.SC.Widget.Events;
        widgetRef.current = w;
        w.bind(E.READY, () => {
          setLoading(false);
          w.getDuration((ms) => setDuration(ms / 1000));
          w.play();
        });
        w.bind(E.PLAY, () => {
          setPlaying(true);
          setLoading(false);
          w.getDuration((ms) => setDuration(ms / 1000));
        });
        w.bind(E.PAUSE, () => setPlaying(false));
        w.bind(E.FINISH, () => setPlaying(false));
        w.bind(E.PLAY_PROGRESS, (e) => setPosition(e.currentPosition / 1000));
      })
      .catch(() => setLoading(false));
    return () => {
      cancelled = true;
    };
  }, [scSrc]);

  const value = useMemo(
    () => ({ current, playing, loading, position, duration, play, toggle, pause, seek, close }),
    [current, playing, loading, position, duration, play, toggle, pause, seek, close],
  );

  return (
    <PlayerContext.Provider value={value}>
      {children}
      {/* eslint-disable-next-line jsx-a11y/media-has-caption */}
      <audio
        ref={audioRef}
        preload="none"
        onPlay={() => {
          setPlaying(true);
          setLoading(false);
        }}
        onPause={() => setPlaying(false)}
        onEnded={() => setPlaying(false)}
        onWaiting={() => setLoading(true)}
        onPlaying={() => setLoading(false)}
        onTimeUpdate={(e) => setPosition(e.currentTarget.currentTime)}
        onDurationChange={(e) => setDuration(e.currentTarget.duration)}
        onError={() => setLoading(false)}
      />
      {scSrc && (
        <iframe
          ref={iframeRef}
          src={scSrc}
          title="SoundCloud audio engine"
          allow="autoplay"
          aria-hidden
          tabIndex={-1}
          className="pointer-events-none fixed bottom-0 left-0 h-px w-px opacity-0"
        />
      )}
    </PlayerContext.Provider>
  );
}

/** The persistent bar docked to the bottom of the viewport. */
export function PlayerBar() {
  const { current, playing, loading, position, duration, toggle, seek, close } = usePlayer();
  const pct = duration ? (position / duration) * 100 : 0;

  return (
    <AnimatePresence>
      {current && (
        <m.div
          role="region"
          aria-label="Audio player"
          initial={{ y: "100%" }}
          animate={{ y: 0 }}
          exit={{ y: "100%" }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="no-print fixed inset-x-0 bottom-0 z-50 border-t border-line bg-bg pb-[env(safe-area-inset-bottom)]"
        >
          <input
            type="range"
            min={0}
            max={1000}
            value={Math.round(pct * 10)}
            onChange={(e) => seek(Number(e.target.value) / 1000)}
            aria-label="Seek"
            aria-valuetext={`${fmt(position)} of ${fmt(duration)}`}
            className="seek absolute inset-x-0 -top-2"
            style={{ ["--p" as string]: `${pct}%` }}
          />
          <div className="shell flex h-14 items-center gap-4">
            <button
              type="button"
              onClick={toggle}
              aria-label={playing ? "Pause" : "Play"}
              className="grid h-11 w-11 shrink-0 place-items-center border border-line text-accent transition-colors duration-500 hover:border-accent"
            >
              {playing ? (
                <svg width="12" height="12" viewBox="0 0 12 12" aria-hidden>
                  <rect x="1" width="3.5" height="12" fill="currentColor" />
                  <rect x="7.5" width="3.5" height="12" fill="currentColor" />
                </svg>
              ) : (
                <svg width="12" height="12" viewBox="0 0 12 12" aria-hidden>
                  <path d="M1 0l10 6-10 6z" fill="currentColor" />
                </svg>
              )}
            </button>

            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-semibold tracking-tight">{current.title}</p>
              <p className="meta truncate text-muted" aria-live="polite">
                {loading ? "Loading…" : `${fmt(position)} / ${duration ? fmt(duration) : current.duration}`}
                {current.bpm ? ` · ${current.bpm} BPM` : ""}
              </p>
            </div>

            <Pulse bars={24} className="hidden h-6 w-40 sm:flex" />

            <a
              href={current.url}
              target="_blank"
              rel="noreferrer"
              className="meta hidden text-muted transition-colors duration-500 hover:text-fg md:block"
            >
              Full mix ↗
            </a>
            <button
              type="button"
              onClick={close}
              aria-label="Close player"
              className="grid h-11 w-11 shrink-0 place-items-center text-muted transition-colors duration-500 hover:text-fg"
            >
              <svg width="12" height="12" viewBox="0 0 12 12" aria-hidden>
                <path d="M1 1l10 10M11 1L1 11" stroke="currentColor" strokeWidth="1" />
              </svg>
            </button>
          </div>
        </m.div>
      )}
    </AnimatePresence>
  );
}
