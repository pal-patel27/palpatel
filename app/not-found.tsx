import type { Metadata } from "next";
import Link from "next/link";
import { LostPenguin } from "@/components/penguins";
import { ArrowRightIcon } from "@/components/icons";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false },
};

export default function NotFound() {
  return (
    <div className="mx-auto flex min-h-[calc(100svh-16rem)] max-w-3xl flex-col items-center justify-center px-4 py-16 text-center sm:px-6">
      <LostPenguin className="h-56 w-auto sm:h-64" />
      <p className="mt-6 font-mono text-xs font-semibold uppercase tracking-[0.2em] text-accent">Error 404 · altitude unknown</p>
      <h1 className="mt-3 text-4xl font-bold text-plum sm:text-5xl">This page skydived off the map.</h1>
      <p className="mt-4 max-w-md text-plum-soft">
        Our penguin pulled the cord a little late and got tangled. The page you&apos;re looking for doesn&apos;t exist, or it
        drifted somewhere else.
      </p>
      <Link
        href="/"
        className="group mt-8 inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3 text-sm font-semibold text-white shadow-soft transition hover:-translate-y-0.5 hover:bg-accent-deep hover:shadow-lift"
      >
        Back to the dashboard
        <ArrowRightIcon width={16} height={16} className="transition group-hover:translate-x-1" />
      </Link>
    </div>
  );
}
