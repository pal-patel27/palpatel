import Link from "next/link";
import type { ReactNode } from "react";
import Reveal from "./Reveal";
import { ArrowRightIcon } from "./icons";

/** Hero banner at the top of the CS / Business pages. */
export function SideHero({
  eyebrow,
  title,
  intro,
  penguin,
  children,
}: {
  eyebrow: string;
  title: string;
  intro: string;
  penguin: ReactNode;
  children?: ReactNode;
}) {
  return (
    <div className="relative overflow-hidden">
      <div className="mx-auto grid max-w-6xl items-center gap-8 px-4 pb-6 pt-10 sm:px-6 sm:pt-16 md:grid-cols-[1fr_auto]">
        <Reveal>
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-accent">{eyebrow}</p>
          <h1 className="mt-3 text-5xl font-bold leading-[1.02] text-plum sm:text-7xl">{title}</h1>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-plum-soft">{intro}</p>
          {children && <div className="mt-7 flex flex-wrap gap-3">{children}</div>}
        </Reveal>
        <Reveal delay={0.1} className="hidden justify-self-center md:block">
          <div className="grid h-64 w-64 place-items-center rounded-full bg-card shadow-soft lg:h-72 lg:w-72">{penguin}</div>
        </Reveal>
      </div>
    </div>
  );
}

/** "Switch sides" card at the bottom of each side page. */
export function CrossLink({ href, label, blurb, penguin }: { href: string; label: string; blurb: string; penguin: ReactNode }) {
  return (
    <Reveal>
      <Link
        href={href}
        className="group flex items-center gap-5 rounded-[2rem] border border-lilac bg-card p-5 shadow-soft transition hover:-translate-y-1 hover:border-primary hover:shadow-lift sm:p-7"
      >
        <span className="grid h-20 w-20 shrink-0 place-items-center rounded-2xl bg-lavender sm:h-24 sm:w-24">{penguin}</span>
        <span className="flex-1">
          <span className="block text-xs font-semibold uppercase tracking-[0.2em] text-plum-soft">Switch sides</span>
          <span className="mt-1 block font-display text-2xl font-bold text-plum sm:text-3xl">Meet {label}</span>
          <span className="block text-plum-soft">{blurb}</span>
        </span>
        <ArrowRightIcon className="h-6 w-6 shrink-0 text-accent transition group-hover:translate-x-1" />
      </Link>
    </Reveal>
  );
}
