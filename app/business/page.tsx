import type { Metadata } from "next";
import Reveal from "@/components/Reveal";
import StatCounter from "@/components/StatCounter";
import { CrossLink, SideHero } from "@/components/SideParts";
import { ButtonLink, CertList, EducationCard, PillList, RoleCard, Section } from "@/components/ui";
import { LinkedInIcon } from "@/components/icons";
import { LaptopPenguin, SuitPenguin } from "@/components/penguins";
import { business, cs, links } from "@/data/content";

export const metadata: Metadata = {
  title: "Business",
  description:
    "Pal Patel's business side: Laurier BBA, operations and accounting experience, DECA top 8 global, Model UN president and nonprofit co-founder.",
};

export default function BusinessPage() {
  return (
    <>
      <SideHero
        eyebrow="/* Business Pal */"
        title="Business & Leadership"
        intro={business.intro}
        penguin={<SuitPenguin className="h-52 w-auto" />}
      >
        <ButtonLink href={links.linkedin} external>
          <LinkedInIcon width={18} height={18} /> Connect on LinkedIn
        </ButtonLink>
        <ButtonLink href="#leadership" variant="outline">
          See achievements
        </ButtonLink>
      </SideHero>

      <Section id="impact" eyebrow="By the numbers" title="Impact at a glance">
        <div className="grid grid-cols-1 gap-4 min-[420px]:grid-cols-2 lg:grid-cols-3">
          {business.stats.map((s, i) => (
            <StatCounter key={s.label} stat={s} delay={i * 0.08} />
          ))}
        </div>
      </Section>

      <Section id="education" eyebrow="Education" title="Where I study">
        <EducationCard edu={business.education} />
      </Section>

      <Section id="experience" eyebrow="Work" title="Experience">
        <div className="grid gap-6">
          {business.experience.map((r, i) => (
            <RoleCard key={r.org} role={r} index={i} />
          ))}
        </div>
      </Section>

      <Section id="leadership" eyebrow="Leadership" title="Leadership & achievements">
        <div className="grid gap-6 lg:grid-cols-3">
          {business.leadership.map((r, i) => (
            <RoleCard key={r.org} role={r} index={i} />
          ))}
        </div>
      </Section>

      <Section id="skills" eyebrow="Toolbox" title="Skills & certifications">
        <div className="grid gap-10 lg:grid-cols-2">
          <Reveal>
            <h3 className="mb-4 text-lg font-semibold text-plum">Business skills</h3>
            <PillList items={business.skills} />
          </Reveal>
          <Reveal delay={0.08}>
            <h3 className="mb-4 text-lg font-semibold text-plum">Certifications</h3>
            <CertList items={business.certifications} />
          </Reveal>
        </div>
      </Section>

      <Section>
        <CrossLink href="/cs" label={cs.label} blurb={cs.blurb} penguin={<LaptopPenguin title="" className="h-16 w-auto sm:h-20" />} />
      </Section>
    </>
  );
}
