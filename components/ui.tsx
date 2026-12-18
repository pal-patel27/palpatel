import type { ReactNode } from "react";
import Reveal from "./Reveal";
import { ArrowUpRightIcon } from "./icons";
import type { Education, Role } from "@/data/content";

/** Page section with consistent spacing + optional heading. */
export function Section({
  id,
  eyebrow,
  title,
  children,
  className = "",
}: {
  id?: string;
  eyebrow?: string;
  title?: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <section id={id} className={`mx-auto w-full ${className.includes("max-w-") ? "" : "max-w-6xl"} px-4 py-14 sm:px-6 sm:py-20 ${className}`} aria-labelledby={id && title ? `${id}-title` : undefined}>
      {title && (
        <Reveal>
          {eyebrow && <p className="text-xs font-semibold uppercase tracking-[0.22em] text-accent">{eyebrow}</p>}
          <h2 id={id ? `${id}-title` : undefined} className="mt-2 text-3xl font-bold text-plum sm:text-4xl">
            {title}
          </h2>
        </Reveal>
      )}
      <div className={title ? "mt-8 sm:mt-10" : ""}>{children}</div>
    </section>
  );
}

export function Tag({ children }: { children: ReactNode }) {
  return (
    <span className="inline-flex items-center rounded-full border border-primary/60 bg-lavender px-3 py-1 text-xs font-medium text-accent">
      {children}
    </span>
  );
}

export function Card({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <div
      className={`rounded-3xl border border-lilac bg-card p-6 shadow-soft transition duration-300 hover:-translate-y-1 hover:shadow-lift sm:p-8 ${className}`}
    >
      {children}
    </div>
  );
}

/** Renders **double-asterisk** parts of a content string in bold. */
export function RichText({ text }: { text: string }) {
  return (
    <>
      {text.split(/(\*\*[^*]+\*\*)/g).map((part, i) =>
        part.startsWith("**") && part.endsWith("**") ? (
          <strong key={i} className="font-semibold text-plum">
            {part.slice(2, -2)}
          </strong>
        ) : (
          part
        ),
      )}
    </>
  );
}

export function Bullets({ items }: { items: string[] }) {
  return (
    <ul className="space-y-2.5">
      {items.map((b) => (
        <li key={b} className="flex gap-3 leading-relaxed text-plum-soft">
          <span aria-hidden className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
          <span>
            <RichText text={b} />
          </span>
        </li>
      ))}
    </ul>
  );
}

export function EducationCard({ edu }: { edu: Education }) {
  return (
    <Reveal>
      <Card>
        <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
          <h3 className="text-2xl font-bold text-plum">{edu.school}</h3>
          <p className="text-sm font-medium text-plum-soft">{edu.expected}</p>
        </div>
        <p className="mt-1 font-medium text-accent">
          {edu.degree}
          {edu.detail && <span className="text-plum-soft"> · {edu.detail}</span>}
        </p>
        <p className="mt-6 text-xs font-semibold uppercase tracking-[0.18em] text-plum-soft">Relevant courses</p>
        <ul className="mt-3 grid gap-3 sm:grid-cols-3">
          {edu.courses.map((c) => (
            <li key={c.code} className="rounded-2xl bg-lavender px-4 py-3">
              <p className="font-display font-semibold text-accent">{c.code}</p>
              <p className="text-sm text-plum-soft">{c.name}</p>
            </li>
          ))}
        </ul>
      </Card>
    </Reveal>
  );
}

export function RoleCard({ role, index = 0 }: { role: Role; index?: number }) {
  return (
    <Reveal delay={index * 0.06}>
      <Card className="@container h-full">
        <div className="flex flex-col gap-1 @lg:flex-row @lg:items-start @lg:justify-between @lg:gap-6">
          <div>
            <h3 className="text-xl font-bold text-plum">{role.org}</h3>
            <p className="font-medium text-accent">{role.title}</p>
          </div>
          <div className="mt-1 text-sm text-plum-soft @lg:mt-0 @lg:text-right">
            <p className="font-medium">{role.dates}</p>
            {role.location && <p>{role.location}</p>}
          </div>
        </div>
        <div className="mt-5">
          <Bullets items={role.bullets} />
        </div>
      </Card>
    </Reveal>
  );
}

export function PillList({ items }: { items: string[] }) {
  return (
    <ul className="flex flex-wrap gap-2.5">
      {items.map((s) => (
        <li
          key={s}
          className="rounded-full border border-lilac bg-card px-4 py-2 text-sm font-medium text-plum shadow-soft transition hover:-translate-y-0.5 hover:border-primary"
        >
          {s}
        </li>
      ))}
    </ul>
  );
}

export function CertList({ items }: { items: { name: string; issuer?: string }[] }) {
  return (
    <ul className="grid gap-3 sm:grid-cols-2">
      {items.map((c) => (
        <li key={c.name} className="flex items-center gap-3 rounded-2xl border border-lilac bg-card px-4 py-3 shadow-soft">
          <span aria-hidden className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-lilac text-accent">
            ✓
          </span>
          <span>
            <span className="block font-medium text-plum">{c.name}</span>
            {c.issuer && <span className="block text-sm text-plum-soft">{c.issuer}</span>}
          </span>
        </li>
      ))}
    </ul>
  );
}

/** Pill button / link with the accent style. */
export function ButtonLink({
  href,
  children,
  variant = "solid",
  external,
  className = "",
}: {
  href: string;
  children: ReactNode;
  variant?: "solid" | "outline";
  external?: boolean;
  className?: string;
}) {
  const styles =
    variant === "solid"
      ? "bg-accent text-white hover:bg-accent-deep"
      : "border border-primary bg-card text-accent hover:border-accent";
  return (
    <a
      href={href}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className={`group inline-flex items-center gap-2 rounded-full px-5 py-3 text-sm font-semibold shadow-soft transition hover:-translate-y-0.5 hover:shadow-lift ${styles} ${className}`}
    >
      {children}
      {external && (
        <ArrowUpRightIcon width={16} height={16} className="transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
      )}
      {external && <span className="sr-only">(opens in a new tab)</span>}
    </a>
  );
}
