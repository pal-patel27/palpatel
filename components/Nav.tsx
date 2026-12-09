"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";
import { CloseIcon, MenuIcon } from "./icons";
import { site } from "@/data/content";

export const navLinks = [
  { href: "/", label: "Home" },
  { href: "/cs", label: "CS" },
  { href: "/business", label: "Business" },
  { href: "/#get-to-know-me", label: "Get to Know Me" },
];

/** Segmented CS ↔ Business switch. */
function SideToggle({ pathname, onNavigate }: { pathname: string; onNavigate?: () => void }) {
  const sides = [
    { href: "/cs", label: "CS" },
    { href: "/business", label: "Business" },
  ];
  return (
    <div role="group" aria-label="Switch side" className="relative flex rounded-full border border-lilac bg-lavender p-1 text-sm">
      {sides.map((s) => {
        const active = pathname.startsWith(s.href);
        return (
          <Link
            key={s.href}
            href={s.href}
            onClick={onNavigate}
            aria-current={active ? "page" : undefined}
            className={`relative z-10 rounded-full px-3.5 py-1.5 font-semibold transition-colors ${
              active ? "text-white" : "text-plum-soft hover:text-accent"
            }`}
          >
            {active && (
              <motion.span
                layoutId="side-toggle-pill"
                className="absolute inset-0 -z-10 rounded-full bg-accent shadow-soft"
                transition={{ type: "spring", stiffness: 420, damping: 34 }}
              />
            )}
            {s.label}
          </Link>
        );
      })}
    </div>
  );
}

export default function Nav() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close the mobile menu on route change / Escape.
  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const isActive = (href: string) => (href === "/" ? pathname === "/" : !href.includes("#") && pathname.startsWith(href));

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled || open ? "border-b border-lilac bg-lavender/80 backdrop-blur-xl" : "border-b border-transparent"
      }`}
    >
      <nav aria-label="Main" className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
        <Link href="/" className="group flex items-center gap-2.5 font-display text-lg font-bold text-plum">
          <span
            aria-hidden
            className="grid h-8 w-8 place-items-center rounded-xl bg-accent text-xs font-bold text-white transition group-hover:rotate-6"
          >
            PP
          </span>
          <span>{site.name}</span>
        </Link>

        <div className="hidden items-center gap-1 md:flex">
          {navLinks.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              aria-current={isActive(l.href) ? "page" : undefined}
              className={`relative rounded-full px-3.5 py-2 text-sm font-medium transition-colors ${
                isActive(l.href) ? "text-accent" : "text-plum-soft hover:text-plum"
              }`}
            >
              {l.label}
              {isActive(l.href) && (
                <motion.span
                  layoutId="nav-underline"
                  className="absolute inset-x-3.5 -bottom-0.5 h-0.5 rounded-full bg-accent"
                  transition={{ type: "spring", stiffness: 420, damping: 34 }}
                />
              )}
            </Link>
          ))}
          <span aria-hidden className="mx-2 h-5 w-px bg-lilac" />
          <SideToggle pathname={pathname} />
        </div>

        <button
          type="button"
          className="grid h-10 w-10 place-items-center rounded-full text-plum transition hover:bg-lilac md:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((o) => !o)}
        >
          {open ? <CloseIcon /> : <MenuIcon />}
        </button>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="overflow-hidden md:hidden"
          >
            <div className="flex flex-col gap-1 px-4 pb-5">
              {navLinks.map((l) => (
                <Link
                  key={l.href}
                  href={l.href}
                  aria-current={isActive(l.href) ? "page" : undefined}
                  className={`rounded-2xl px-4 py-3 font-medium ${
                    isActive(l.href) ? "bg-lilac text-accent" : "text-plum hover:bg-lilac/60"
                  }`}
                >
                  {l.label}
                </Link>
              ))}
              <div className="mt-3 flex items-center justify-between rounded-2xl bg-card px-4 py-3">
                <span className="text-sm font-medium text-plum-soft">Jump to</span>
                <SideToggle pathname={pathname} onNavigate={() => setOpen(false)} />
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
