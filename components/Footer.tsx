import { GitHubIcon, LinkedInIcon, MailIcon } from "./icons";
import { links, site } from "@/data/content";

export const socials = [
  { href: links.linkedin, label: "LinkedIn", Icon: LinkedInIcon, external: true },
  { href: links.github, label: "GitHub", Icon: GitHubIcon, external: true },
  { href: `mailto:${links.email}`, label: "Email", Icon: MailIcon, external: false },
];

export default function Footer() {
  return (
    <footer className="mt-10 border-t border-lilac">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 px-4 py-10 sm:flex-row sm:px-6">
        <div className="text-center sm:text-left">
          <p className="font-display text-lg font-bold text-plum">{site.name}</p>
          <p className="text-sm text-plum-soft">
            {site.tagline} · <a className="underline-offset-4 hover:text-accent hover:underline" href={`mailto:${links.email}`}>{links.email}</a>
          </p>
        </div>
        <ul className="flex items-center gap-2">
          {socials.map(({ href, label, Icon, external }) => (
            <li key={label}>
              <a
                href={href}
                aria-label={external ? `${label} (opens in a new tab)` : label}
                {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                className="grid h-11 w-11 place-items-center rounded-full border border-lilac bg-card text-plum shadow-soft transition hover:-translate-y-0.5 hover:border-primary hover:text-accent"
              >
                <Icon />
              </a>
            </li>
          ))}
        </ul>
      </div>
      <p className="pb-8 text-center text-xs text-plum-soft">
        © {new Date().getFullYear()} {site.name} · Made with purple & penguins 🐧
      </p>
    </footer>
  );
}
