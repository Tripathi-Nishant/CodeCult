import { ArrowUp, Mail, MessageCircle } from 'lucide-react';
import { Github, Linkedin } from './ui/BrandIcons';
import { nav, site, socials } from '../data/content';

const YEAR = new Date().getFullYear();

const ICONS = [
  { icon: Github, href: socials.github, label: 'GitHub' },
  { icon: Linkedin, href: socials.linkedin, label: 'LinkedIn' },
  { icon: MessageCircle, href: socials.discord, label: 'Discord' },
  { icon: Mail, href: socials.email, label: 'Email' },
];

export function Footer() {
  return (
    <footer className="relative mt-10 overflow-hidden border-t border-line/60">
      {/* animated gradient line */}
      <div aria-hidden="true" className="absolute inset-x-0 top-0 h-px overflow-hidden">
        <div className="h-full w-[200%] animate-marquee bg-[linear-gradient(90deg,transparent,#FF9900,#22d3ee,transparent,transparent,#FF9900,#22d3ee,transparent)]" />
      </div>

      <div className="container-x py-14">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div className="lg:col-span-2">
            <a href="#top" className="inline-flex items-center gap-2.5 font-display text-lg font-bold tracking-tight">
              <span className="grid h-8 w-8 place-items-center rounded-lg bg-gradient-to-br from-amber to-amber-soft text-ink">
                <svg viewBox="0 0 24 24" className="h-4 w-4" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M6.5 9.5 3 12l3.5 2.5M17.5 9.5 21 12l-3.5 2.5M14 5l-4 14" />
                </svg>
              </span>
              <span>
                <span className="text-chalk">Code</span>
                <span className="text-amber">Cult</span>
              </span>
            </a>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-mist">
              {site.description}
            </p>
            <p className="mono-label mt-5 text-mist/50">
              Built &amp; deployed on AWS by {site.name} ☁️
            </p>
          </div>

          <nav aria-label="Footer">
            <h2 className="mono-label text-mist/50">Navigate</h2>
            <ul className="mt-4 space-y-2.5">
              {nav.map((n) => (
                <li key={n.href}>
                  <a
                    href={n.href}
                    className="text-sm text-mist transition-colors duration-300 hover:text-amber"
                  >
                    {n.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h2 className="mono-label text-mist/50">Elsewhere</h2>
            <ul className="mt-4 flex flex-wrap gap-2">
              {ICONS.map(({ icon: Icon, href, label }) => (
                <li key={label}>
                  <a
                    href={href}
                    target={href.startsWith('mailto') ? undefined : '_blank'}
                    rel="noreferrer noopener"
                    aria-label={label}
                    className="grid h-10 w-10 place-items-center rounded-xl border border-line text-mist transition-colors duration-300 hover:border-amber/50 hover:text-amber"
                  >
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-line/60 pt-7 sm:flex-row">
          <p className="font-mono text-[0.72rem] text-mist/50">
            © {YEAR} {site.name}. Student-run, free-tier-funded.
          </p>
          <a
            href="#top"
            className="group inline-flex items-center gap-2 font-mono text-[0.72rem] text-mist/60 transition-colors hover:text-amber"
          >
            back to top
            <ArrowUp className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5" aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
}
