"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useEffect, useState } from "react";
import { nowOnRepeat } from "@/data/content";
import { SHOW_DRAFTS, isTodo, orFallback } from "@/lib/todo";
import { PauseIcon, PlayIcon, SkipIcon } from "../icons";

const ROTATE_MS = 7000;
/** Solid label colours for the record, one per artist (no gradients, no album art). */
const LABELS = ["#6B4EE6", "#B79CFF", "#4F35C2", "#2A1B4D", "#8E72F2", "#5B4A80", "#C9B6FF"];

/** Compact "Now playing" card that rotates through the artists in data/content.ts. */
export default function NowPlaying() {
  const reduce = useReducedMotion();
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(true);
  const songs = SHOW_DRAFTS ? nowOnRepeat : nowOnRepeat.filter((s) => !isTodo(s.song));

  useEffect(() => {
    if (reduce) setPlaying(false);
  }, [reduce]);

  useEffect(() => {
    if (!playing) return;
    const id = window.setTimeout(() => setIndex((i) => (i + 1) % songs.length), ROTATE_MS);
    return () => window.clearTimeout(id);
  }, [playing, index, songs.length]);

  const go = (d: number) => setIndex((i) => (i + d + songs.length) % songs.length);
  const track = songs[index];
  const label = LABELS[index % LABELS.length];
  const title = orFallback(track.song, "Track TBA");

  return (
    <div className="w-[168px] rounded-2xl border-[1.5px] border-plum bg-card p-3.5 shadow-soft">
      <p className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.18em] text-accent">
        <span className="flex h-2.5 items-end gap-[2px]" aria-hidden>
          {[0, 1, 2].map((b) => (
            <span
              key={b}
              className="w-[3px] rounded-full bg-accent"
              style={{ height: playing ? undefined : 3, animation: playing ? `eq 0.9s ease-in-out ${b * 0.15}s infinite alternate` : "none" }}
            />
          ))}
        </span>
        Now playing
      </p>

      {/* Record */}
      <div className="mt-2.5 flex justify-center" aria-hidden>
        <svg
          viewBox="0 0 80 80"
          className="h-[72px] w-[72px] animate-[spin_4s_linear_infinite]"
          style={{ animationPlayState: playing ? "running" : "paused" }}
        >
          <circle cx="40" cy="40" r="39" fill="#2A1B4D" />
          {[33, 28, 23].map((r) => (
            <circle key={r} cx="40" cy="40" r={r} fill="none" stroke="#3B2A6E" strokeWidth="1" />
          ))}
          <path d="M 14 26 A 30 30 0 0 1 30 12" stroke="#5B4A80" strokeWidth="2" fill="none" strokeLinecap="round" />
          <circle cx="40" cy="40" r="15" fill={label} style={{ transition: "fill 0.4s" }} />
          <circle cx="40" cy="40" r="2.5" fill="#F5F0FF" />
        </svg>
      </div>

      <div aria-live="polite" className="mt-2 h-[38px] text-center">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div key={index} initial={{ opacity: 0, y: 4 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -4 }} transition={{ duration: 0.25 }}>
            <p className="truncate font-display text-sm font-bold leading-tight text-plum" title={title}>
              {title}
            </p>
            <p className="truncate text-xs text-plum-soft">{track.artist}</p>
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="mt-1.5 flex items-center justify-center gap-2">
        <button type="button" onClick={() => go(-1)} aria-label="Previous song" className="grid h-7 w-7 place-items-center rounded-full text-plum transition hover:bg-lilac hover:text-accent">
          <SkipIcon back width={13} height={13} />
        </button>
        <button
          type="button"
          onClick={() => setPlaying((p) => !p)}
          aria-label={playing ? "Pause" : "Play"}
          className="grid h-8 w-8 place-items-center rounded-full bg-accent text-white transition hover:scale-105 hover:bg-accent-deep"
        >
          {playing ? <PauseIcon width={14} height={14} /> : <PlayIcon width={14} height={14} />}
        </button>
        <button type="button" onClick={() => go(1)} aria-label="Next song" className="grid h-7 w-7 place-items-center rounded-full text-plum transition hover:bg-lilac hover:text-accent">
          <SkipIcon width={13} height={13} />
        </button>
      </div>
      {track.spotifyUrl && (
        <a href={track.spotifyUrl} target="_blank" rel="noopener noreferrer" className="mt-1 block text-center text-[11px] font-semibold text-accent hover:underline">
          Open in Spotify<span className="sr-only"> (opens in a new tab)</span>
        </a>
      )}
    </div>
  );
}
