"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion, useReducedMotion } from "framer-motion";
import { useState, type MouseEvent } from "react";
import { LaptopPenguin, SuitPenguin } from "./penguins";
import { ArrowRightIcon, LinkedInIcon } from "./icons";
import KnowMeCircle from "./home/KnowMeCircle";
import SkydiveChat from "./home/SkydiveChat";
import { business, cs, links, site } from "@/data/content";

type Side = "cs" | "business";
type Expanding = { side: Side; rect: DOMRect } | null;

const HOVER_BG: Record<Side, string> = { cs: "#FFFFFF", business: "#E9E0FF" };

/**
 * Landing dashboard (matches the hand sketch):
 * one frame, split by a vertical centre line. CS on the left, Business on the right.
 * On the line: LinkedIn box (top), "Get to know me" circle with Now Playing (middle),
 * envelope "let's chat" (bottom). The line continues below the frame into the skydive.
 */
export default function Dashboard() {
  const router = useRouter();
  const reduce = useReducedMotion();
  const [expanding, setExpanding] = useState<Expanding>(null);

  const enter = (e: MouseEvent<HTMLAnchorElement>, side: Side) => {
    if (reduce || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    const href = side === "cs" ? "/cs" : "/business";
    setExpanding({ side, rect: e.currentTarget.getBoundingClientRect() });
    router.prefetch(href);
    window.setTimeout(() => {
      window.scrollTo(0, 0);
      router.push(href);
    }, 520);
  };

  const half =
    "group relative z-0 flex flex-col items-center px-3 pb-6 pt-6 text-center transition-colors duration-300 sm:px-6 md:row-span-3 md:row-start-1 md:pb-10 md:pt-10";

  return (
    <div className="mx-auto w-full max-w-6xl px-4 pt-4 sm:px-6 sm:pt-6">
      {/* Name line */}
      <motion.header
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="mb-4 flex flex-col items-center gap-1 text-center sm:mb-5 sm:flex-row sm:items-end sm:justify-between sm:text-left"
      >
        <h1 className="text-4xl font-bold leading-none text-plum sm:text-5xl">{site.name}</h1>
        <p className="font-display text-base text-plum-soft sm:text-lg">
          CS <span className="font-semibold text-accent">×</span> Business · {site.subtagline}
        </p>
      </motion.header>

      {/* The frame */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.1 }}
        className="relative grid grid-cols-2 overflow-hidden rounded-2xl border-[1.5px] border-plum bg-lavender md:min-h-[calc(100svh-10.5rem)] md:grid-cols-[1fr_minmax(300px,340px)_1fr] md:grid-rows-[auto_1fr_auto]"
      >
        {/* centre line */}
        <div aria-hidden className="pointer-events-none absolute bottom-0 left-1/2 top-0 z-[1] w-[1.5px] -translate-x-1/2 bg-plum" />

        {/* LinkedIn box (top of the line) */}
        <div className="relative z-10 col-span-2 flex justify-center pt-6 md:col-span-1 md:col-start-2 md:row-start-1 md:pt-8">
          <a
            href={links.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-lg border-[1.5px] border-plum bg-lavender px-5 py-2.5 font-display text-base font-semibold text-plum transition hover:-translate-y-0.5 hover:bg-accent hover:text-white hover:shadow-lift"
          >
            <LinkedInIcon width={18} height={18} /> LinkedIn
            <span className="sr-only">(opens in a new tab)</span>
          </a>
        </div>

        {/* CS half */}
        <Link
          href="/cs"
          onClick={(e) => enter(e, "cs")}
          aria-label={`Enter the CS side: ${cs.blurb}`}
          className={`${half} col-start-1 hover:bg-card focus-visible:bg-card`}
        >
          <h2 className="text-[1.9rem] font-bold leading-none text-plum min-[400px]:text-4xl sm:text-6xl lg:text-7xl">CS</h2>
          <p className="mt-3 font-display text-base font-bold leading-tight text-accent sm:text-xl">{cs.school}</p>
          <p className="mt-1 text-xs font-medium text-plum sm:text-sm">{cs.program}</p>
          <p className="text-xs text-plum-soft sm:text-sm">Class of {cs.gradYear}</p>
          <p className="mt-2 hidden max-w-[16rem] text-sm text-plum-soft sm:block">{cs.blurb}</p>
          <LaptopPenguin
            title=""
            className="pointer-events-none my-auto h-36 w-auto pt-4 transition duration-500 group-hover:-translate-y-1.5 group-hover:scale-105 sm:h-56 md:h-64"
          />
          <span className="mt-2 inline-flex items-center gap-1.5 text-sm font-semibold text-accent">
            Enter <ArrowRightIcon width={15} height={15} className="transition group-hover:translate-x-1" />
          </span>
        </Link>

        {/* Business half */}
        <Link
          href="/business"
          onClick={(e) => enter(e, "business")}
          aria-label={`Enter the Business side: ${business.blurb}`}
          className={`${half} col-start-2 hover:bg-lilac focus-visible:bg-lilac md:col-start-3`}
        >
          <h2 className="text-[1.9rem] font-bold leading-none text-plum min-[400px]:text-4xl sm:text-6xl lg:text-7xl">Business</h2>
          <p className="mt-3 font-display text-base font-bold leading-tight text-accent sm:text-xl">{business.school}</p>
          <p className="mt-1 text-xs font-medium text-plum sm:text-sm">{business.program}</p>
          <p className="text-xs text-plum-soft sm:text-sm">Class of {business.gradYear}</p>
          <p className="mt-2 hidden max-w-[16rem] text-sm text-plum-soft sm:block">{business.blurb}</p>
          <SuitPenguin
            title=""
            className="pointer-events-none my-auto h-36 w-auto pt-4 transition duration-500 group-hover:-translate-y-1.5 group-hover:scale-105 sm:h-56 md:h-64"
          />
          <span className="mt-2 inline-flex items-center gap-1.5 text-sm font-semibold text-accent">
            Enter <ArrowRightIcon width={15} height={15} className="transition group-hover:translate-x-1" />
          </span>
        </Link>

        {/* Get to know me circle (middle of the line) */}
        <div className="relative z-10 col-span-2 flex items-center justify-center py-6 md:col-span-1 md:col-start-2 md:row-start-2 md:py-4">
          <KnowMeCircle />
        </div>

        {/* Skydiving penguin + let's chat (bottom of the line) */}
        <div className="relative z-10 col-span-2 flex justify-center pb-8 md:col-span-1 md:col-start-2 md:row-start-3 md:pb-10">
          <SkydiveChat />
        </div>
      </motion.div>

      {/* Expand-to-fill transition */}
      {expanding && (
        <motion.div
          aria-hidden
          className="fixed z-[70] grid place-items-center overflow-hidden"
          initial={{
            top: expanding.rect.top,
            left: expanding.rect.left,
            width: expanding.rect.width,
            height: expanding.rect.height,
            backgroundColor: HOVER_BG[expanding.side],
          }}
          animate={{ top: 0, left: 0, width: "100vw", height: "100vh", backgroundColor: "#F5F0FF" }}
          transition={{ duration: 0.5, ease: [0.65, 0, 0.35, 1] }}
        >
          <motion.div initial={{ scale: 1, opacity: 1 }} animate={{ scale: 1.3, opacity: 0 }} transition={{ duration: 0.5, ease: "easeIn" }}>
            {expanding.side === "cs" ? <LaptopPenguin title="" className="h-56 w-auto" /> : <SuitPenguin title="" className="h-56 w-auto" />}
          </motion.div>
        </motion.div>
      )}
    </div>
  );
}
