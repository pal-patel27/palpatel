"use client";

import { motion, useMotionValueEvent, useScroll, useSpring, useTransform } from "framer-motion";
import { useRef, useState } from "react";
import { FlipCard } from "../about/FunFacts";
import { SkydiverPenguin } from "../penguins";
import { MailIcon } from "../icons";
import JumpLog from "./JumpLog";
import { about, funFacts, links } from "@/data/content";
import { SHOW_DRAFTS } from "@/lib/todo";

const START_FT = 13000;
const CLOUDS = [
  { top: "4%", left: "6%", w: 110 },
  { top: "22%", left: "78%", w: 90 },
  { top: "45%", left: "2%", w: 80 },
  { top: "63%", left: "84%", w: 120 },
  { top: "82%", left: "12%", w: 95 },
];
const fmt = (n: number) => n.toLocaleString("en-US");

/**
 * The dashboard's centre line continues down the page. A skydiving penguin rides it
 * as you scroll (13,000 ft → 0 ft), passing the fun facts, and lands on the ground.
 */
export default function SkydiveSection() {
  const track = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: track, offset: ["start 40%", "end 85%"] });
  const smooth = useSpring(scrollYProgress, { stiffness: 140, damping: 26, mass: 0.4 });
  const top = useTransform(smooth, (v) => `calc(${v * 100}% - ${v} * var(--ph))`);
  const [alt, setAlt] = useState(START_FT);
  useMotionValueEvent(scrollYProgress, "change", (v) => setAlt(Math.max(0, Math.round(((1 - v) * START_FT) / 50) * 50)));

  const facts = funFacts.filter((f) => SHOW_DRAFTS || !f.placeholder);
  const factAlt = (i: number) => Math.round((START_FT * (1 - (i + 1) / (facts.length + 1))) / 500) * 500;
  const landed = alt <= 100;

  return (
    <section id="get-to-know-me" aria-labelledby="gtkm-title" className="relative mx-auto max-w-6xl scroll-mt-16 overflow-x-clip px-4 sm:px-6">
      {/* Heading box sitting on the line */}
      <div className="relative flex flex-col items-center">
        <div aria-hidden className="absolute bottom-0 left-1/2 top-0 w-[1.5px] -translate-x-1/2 bg-plum" />
        <div className="relative z-10 mt-20 max-w-md rounded-lg border-[1.5px] border-plum bg-lavender px-6 py-5 text-center">
          <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-accent">13,000 ft · door open</p>
          <h2 id="gtkm-title" className="mt-1 text-3xl font-bold text-plum sm:text-4xl">
            Get to Know Me
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-plum-soft">{about.intro}</p>
        </div>
        <div className="relative z-10 mt-12 w-full">
          <JumpLog />
        </div>
      </div>

      {/* The jump */}
      <div ref={track} className="relative pb-[calc(var(--ph)+3rem)] pt-16 [--ph:84px] md:[--ph:150px]">
        <div aria-hidden className="absolute bottom-0 left-1/2 top-0 w-[1.5px] -translate-x-1/2 bg-plum" />

        {/* Solid clouds drifting past */}
        {CLOUDS.map((c, i) => (
          <svg
            key={i}
            aria-hidden
            viewBox="0 0 120 50"
            className="cloud pointer-events-none absolute z-0"
            style={{ top: c.top, left: c.left, width: c.w, animationDelay: `${-i * 4}s` }}
          >
            <path
              d="M20 44 H100 A16 16 0 0 0 98 13 A22 22 0 0 0 58 8 A18 18 0 0 0 26 20 A12 12 0 0 0 20 44 Z"
              fill="#FFFFFF"
              stroke="#2A1B4D"
              strokeWidth="1.2"
            />
          </svg>
        ))}

        {/* Rider */}
        <motion.div aria-hidden className="absolute left-1/2 z-0 -translate-x-1/2" style={{ top }}>
          <SkydiverPenguin title="" className="h-[var(--ph)] w-auto" />
          <span className="absolute left-full top-1/3 ml-2 whitespace-nowrap rounded-md border-[1.5px] border-plum bg-card px-2 py-0.5 font-mono text-[11px] font-semibold tabular-nums text-accent">
            {landed ? "landed · 0 ft" : `↓ ${fmt(alt)} ft`}
          </span>
        </motion.div>

        <ol className="relative z-10 flex flex-col gap-24 md:gap-10">
          {facts.map((f, i) => {
            const right = i % 2 === 1;
            return (
              <li key={`${f.front}-${i}`} className={`relative md:w-1/2 ${right ? "md:ml-auto md:pl-28" : "md:pr-28"}`}>
                {/* tick on the line */}
                <span
                  aria-hidden
                  className={`absolute top-1/2 hidden h-3 w-3 -translate-y-1/2 rounded-full border-[1.5px] border-plum bg-lavender md:block ${
                    right ? "-left-[6px]" : "-right-[6px]"
                  }`}
                />
                <p className={`mb-2 font-mono text-[11px] font-semibold tracking-[0.15em] text-accent ${right ? "" : "md:text-right"}`}>
                  {fmt(factAlt(i))} ft
                </p>
                <FlipCard fact={f} />
              </li>
            );
          })}
        </ol>
      </div>

      {/* Ground + landing */}
      <div className="relative border-t-[1.5px] border-plum pb-8 pt-10 text-center">
        <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-accent">0 ft · touchdown</p>
        <p className="mt-2 font-display text-2xl font-bold text-plum sm:text-3xl">You have landed. Let&apos;s connect!</p>
        <a
          href={`mailto:${links.email}`}
          className="mt-5 inline-flex items-center gap-2 rounded-lg border-[1.5px] border-plum bg-card px-5 py-2.5 font-display font-semibold text-plum transition hover:-translate-y-0.5 hover:bg-accent hover:text-white hover:shadow-lift"
        >
          <MailIcon width={18} height={18} /> let&apos;s chat
        </a>
      </div>
    </section>
  );
}
