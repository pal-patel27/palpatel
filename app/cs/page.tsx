import type { Metadata } from "next";
import Reveal from "@/components/Reveal";
import { CrossLink, SideHero } from "@/components/SideParts";
import { Bullets, ButtonLink, Card, CertList, EducationCard, PillList, Section, Tag } from "@/components/ui";
import { ArrowUpRightIcon, GitHubIcon } from "@/components/icons";
import { LaptopPenguin, SuitPenguin } from "@/components/penguins";
import { business, cs, links } from "@/data/content";
import { SHOW_DRAFTS, isTodo } from "@/lib/todo";

export const metadata: Metadata = {
  title: "CS",
  description: "Pal Patel's computer science side: Waterloo BCS, projects like LocalRewards and Numberle, hackathons and technical skills.",
};

const filled = (v?: string) => !!v && (SHOW_DRAFTS || !isTodo(v));

export default function CsPage() {
  const hackathons = cs.hackathons.filter((h) => SHOW_DRAFTS || !h.placeholder);

  return (
    <>
      <SideHero eyebrow="// CS Pal" title="Computer Science" intro={cs.intro} penguin={<LaptopPenguin className="h-52 w-auto" />}>
        <a
          href={links.github}
          target="_blank"
          rel="noopener noreferrer"
          className="group inline-flex items-center gap-3 rounded-full bg-plum py-2.5 pl-3 pr-5 text-sm font-semibold text-white shadow-soft transition hover:-translate-y-0.5 hover:bg-accent hover:shadow-lift"
        >
          <span className="grid h-8 w-8 place-items-center rounded-full bg-white/15">
            <GitHubIcon width={18} height={18} />
          </span>
          View my GitHub
          <ArrowUpRightIcon width={16} height={16} className="transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          <span className="sr-only">(opens in a new tab)</span>
        </a>
        <ButtonLink href="#projects" variant="outline">
          See projects
        </ButtonLink>
      </SideHero>

      <Section id="education" eyebrow="Education" title="Where I study">
        <EducationCard edu={cs.education} />
      </Section>

      <Section id="projects" eyebrow="Projects" title="Things I've built">
        <div className="grid gap-6 lg:grid-cols-2">
          {cs.projects.map((p, i) => (
            <Reveal key={p.name} delay={i * 0.08}>
              <Card className="flex h-full flex-col">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5">
                      <h3 className="text-2xl font-bold text-plum">{p.name}</h3>
                      {p.status && (
                        <span className="inline-flex items-center gap-1.5 rounded-full border border-accent/30 bg-lilac px-2.5 py-0.5 text-xs font-semibold text-accent">
                          <span aria-hidden className="relative flex h-2 w-2">
                            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-60" />
                            <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
                          </span>
                          {p.status}
                        </span>
                      )}
                    </div>
                    {p.subtitle && <p className="font-medium text-accent">{p.subtitle}</p>}
                  </div>
                  <span className="shrink-0 rounded-full bg-lavender px-3 py-1 text-xs font-semibold text-plum-soft">{p.dates}</span>
                </div>
                <div className="mt-5 flex-1">
                  <Bullets items={p.bullets} />
                </div>
                <ul className="mt-6 flex flex-wrap gap-2" aria-label="Tech stack">
                  {p.stack.map((t) => (
                    <li key={t}>
                      <Tag>{t}</Tag>
                    </li>
                  ))}
                </ul>
                {p.link && (
                  <a href={p.link} target="_blank" rel="noopener noreferrer" className="mt-5 inline-flex items-center gap-1 text-sm font-semibold text-accent hover:underline">
                    View project <ArrowUpRightIcon width={14} height={14} />
                  </a>
                )}
              </Card>
            </Reveal>
          ))}
        </div>
      </Section>

      <Section id="hackathons" eyebrow="Hackathons" title="Hackathon log">
        {hackathons.length === 0 ? (
          <Reveal>
            <p className="rounded-3xl border border-dashed border-primary bg-card/60 p-8 text-center text-plum-soft">
              Hackathon log coming soon. Currently caffeinating. ☕
            </p>
          </Reveal>
        ) : (
          <ol className="relative space-y-6 border-l-2 border-lilac pl-6 sm:pl-10">
            {hackathons.map((h, i) => (
              <li key={i} className="relative">
                <span aria-hidden className="absolute -left-[33px] top-7 h-4 w-4 rounded-full border-4 border-lavender bg-accent sm:-left-[49px]" />
                <Reveal delay={i * 0.06}>
                  <div
                    className={`rounded-3xl bg-card p-6 shadow-soft transition hover:-translate-y-1 hover:shadow-lift ${
                      h.placeholder ? "border-2 border-dashed border-primary" : "border border-lilac"
                    }`}
                  >
                    {h.placeholder && (
                      <p className="mb-3 inline-block rounded-full bg-lilac px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider text-accent">
                        Placeholder · edit data/content.ts (hidden in production)
                      </p>
                    )}
                    <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
                      <h3 className="text-xl font-bold text-plum">{h.name}</h3>
                      {filled(h.date) && <p className="text-sm font-medium text-plum-soft">{h.date}</p>}
                    </div>
                    <dl className={`mt-4 grid gap-3 ${filled(h.project) ? "sm:grid-cols-2" : ""}`}>
                      {filled(h.project) && (
                        <div className="rounded-2xl bg-lavender px-4 py-3">
                          <dt className="text-xs font-semibold uppercase tracking-wider text-plum-soft">Built</dt>
                          <dd className="mt-0.5 font-medium text-plum">{h.project}</dd>
                        </div>
                      )}
                      <div className="rounded-2xl bg-lavender px-4 py-3">
                        <dt className="text-xs font-semibold uppercase tracking-wider text-plum-soft">Result</dt>
                        <dd className="mt-0.5 font-medium text-accent">{h.result}</dd>
                      </div>
                    </dl>
                    {h.takeaway && (
                      <p className="mt-4 border-l-2 border-primary pl-4 leading-relaxed text-plum-soft">{h.takeaway}</p>
                    )}
                    {h.link && (
                      <a href={h.link} target="_blank" rel="noopener noreferrer" className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-accent hover:underline">
                        View project <ArrowUpRightIcon width={14} height={14} />
                      </a>
                    )}
                  </div>
                </Reveal>
              </li>
            ))}
          </ol>
        )}
      </Section>

      <Section id="skills" eyebrow="Toolbox" title="Skills & certifications">
        <div className="grid gap-10 lg:grid-cols-2">
          <Reveal>
            <h3 className="mb-4 text-lg font-semibold text-plum">Technical skills</h3>
            <PillList items={cs.skills} />
          </Reveal>
          <Reveal delay={0.08}>
            <h3 className="mb-4 text-lg font-semibold text-plum">Certifications</h3>
            <CertList items={cs.certifications} />
          </Reveal>
        </div>
      </Section>

      <Section>
        <CrossLink href="/business" label={business.label} blurb={business.blurb} penguin={<SuitPenguin title="" className="h-16 w-auto sm:h-20" />} />
      </Section>
    </>
  );
}
