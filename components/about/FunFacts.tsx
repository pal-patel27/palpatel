"use client";

import { useState } from "react";
import Reveal from "../Reveal";
import type { FunFact } from "@/data/content";
import { SHOW_DRAFTS, orFallback } from "@/lib/todo";

export function FlipCard({ fact }: { fact: FunFact }) {
  const [flipped, setFlipped] = useState(false);
  const face = "absolute inset-0 flex flex-col items-center justify-center rounded-lg p-6 text-center [backface-visibility:hidden]";

  return (
    <button
      type="button"
      onClick={() => setFlipped((f) => !f)}
      aria-pressed={flipped}
      aria-label={`${fact.front}. ${flipped ? orFallback(fact.back, "Ask me about it!") : "Flip card to read more"}`}
      className="group block h-52 w-full rounded-lg text-left [perspective:1000px]"
    >
      <span
        className="relative block h-full w-full transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] [transform-style:preserve-3d]"
        style={{ transform: flipped ? "rotateY(180deg)" : undefined }}
      >
        <span
          className={`${face} bg-card shadow-soft transition group-hover:shadow-lift ${
            fact.placeholder ? "border-2 border-dashed border-primary" : "border-[1.5px] border-plum"
          }`}
        >
          <span className="text-5xl transition duration-300 group-hover:scale-110" aria-hidden>
            {fact.emoji}
          </span>
          <span className="mt-4 font-display text-xl font-bold text-plum">{fact.front}</span>
          <span className="mt-2 text-xs font-medium uppercase tracking-[0.18em] text-plum-soft">Tap to flip</span>
        </span>
        <span className={`${face} bg-accent text-white shadow-lift`} style={{ transform: "rotateY(180deg)" }}>
          <span className="text-2xl" aria-hidden>
            {fact.emoji}
          </span>
          <span className="mt-3 text-base font-medium leading-relaxed">{orFallback(fact.back, "Ask me about it! 👋")}</span>
        </span>
      </span>
    </button>
  );
}

export default function FunFacts({ facts }: { facts: FunFact[] }) {
  const visible = facts.filter((f) => SHOW_DRAFTS || !f.placeholder);
  return (
    <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {visible.map((f, i) => (
        <li key={`${f.front}-${i}`}>
          <Reveal delay={i * 0.05}>
            <FlipCard fact={f} />
          </Reveal>
        </li>
      ))}
    </ul>
  );
}
