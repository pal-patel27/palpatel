"use client";

import { animate, useInView, useReducedMotion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import type { Stat } from "@/data/content";

const fmt = (n: number) => Math.round(n).toLocaleString("en-US");

/** A big number that counts up the first time it scrolls into view. */
export default function StatCounter({ stat, delay = 0 }: { stat: Stat; delay?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -40px 0px" });
  const reduce = useReducedMotion();
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!inView) return;
    if (reduce) {
      setValue(stat.value);
      return;
    }
    const controls = animate(0, stat.value, {
      duration: stat.value > 1000 ? 2.2 : 1.6,
      delay,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: setValue,
    });
    return () => controls.stop();
  }, [inView, reduce, stat.value, delay]);

  const full = `${stat.prefix ?? ""}${fmt(stat.value)}${stat.suffix ?? ""}`;

  return (
    <div
      ref={ref}
      className="group relative overflow-hidden rounded-3xl border border-lilac bg-card p-6 shadow-soft transition duration-300 hover:-translate-y-1 hover:border-primary hover:shadow-lift sm:p-7"
    >
      <p className="relative font-display text-4xl font-bold tabular-nums tracking-tight text-accent sm:text-5xl">
        <span aria-hidden>
          {stat.prefix}
          {fmt(value)}
          {stat.suffix}
        </span>
        <span className="sr-only">{full}</span>
      </p>
      <p className="relative mt-2 text-sm font-medium leading-snug text-plum-soft sm:text-base">{stat.label}</p>
    </div>
  );
}
