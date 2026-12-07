import { BookOpen, GraduationCap, MapPin } from 'lucide-react';
import { mentor } from '../data/content';
import { Github, Linkedin } from './ui/BrandIcons';
import { Reveal } from './ui/Reveal';
import { SectionHeading } from './ui/SectionHeading';

const LINKS = [
  { key: 'linkedin', icon: Linkedin, label: 'LinkedIn', hover: 'hover:border-cyan/50 hover:text-cyan' },
  { key: 'github', icon: Github, label: 'GitHub', hover: 'hover:border-chalk/30 hover:text-chalk' },
  { key: 'blog', icon: BookOpen, label: 'Blog', hover: 'hover:border-amber/50 hover:text-amber' },
];

function monogram(name) {
  return name
    .replace(/^Dr\.?\s+/i, '')
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0])
    .join('')
    .toUpperCase();
}

export function Mentor() {
  return (
    <section id="mentor" aria-labelledby="mentor-title" className="relative py-24 sm:py-32">
      <div className="container-x">
        <SectionHeading
          id="mentor-title"
          kicker="under guidance"
          title="The professor who signs off on our architecture"
          sub="Every track we run has a faculty mentor behind it — reviewing designs, breaking our assumptions, and pointing out the bill we forgot to read."
        />

        <Reveal className="mt-14" amount={0.15}>
          <article className="grad-border relative overflow-hidden rounded-3xl border border-line bg-gradient-to-br from-ink-2/80 to-ink-3/40 p-7 sm:p-10">
            {/* corner wash — static, so it costs nothing to scroll past */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full bg-amber/[0.06] blur-3xl"
            />

            <div className="relative flex flex-col gap-8 md:flex-row md:items-start md:gap-10">
              {/* monogram */}
              <div className="flex shrink-0 items-center gap-5 md:flex-col md:items-start">
                {mentor.photo ? (
                  <img
                    src={mentor.photo}
                    alt={`${mentor.name}, ${mentor.role}`}
                    loading="lazy"
                    decoding="async"
                    width="128"
                    height="128"
                    className="h-24 w-24 rounded-2xl object-cover ring-1 ring-white/10 sm:h-32 sm:w-32"
                  />
                ) : (
                  <span
                    aria-hidden="true"
                    className="grid h-24 w-24 shrink-0 place-items-center rounded-2xl bg-gradient-to-br from-amber via-amber-soft to-cyan font-display text-3xl font-bold text-ink ring-1 ring-white/10 sm:h-32 sm:w-32 sm:text-4xl"
                  >
                    {monogram(mentor.name)}
                  </span>
                )}

                <span className="mono-label inline-flex items-center gap-2 rounded-full border border-amber/30 bg-amber/[0.07] px-3 py-1.5 text-amber md:mt-1">
                  <GraduationCap className="h-3.5 w-3.5" aria-hidden="true" />
                  Faculty mentor
                </span>
              </div>

              {/* body */}
              <div className="min-w-0 flex-1">
                <h3 className="font-display text-2xl font-bold tracking-tight text-chalk sm:text-3xl">
                  {mentor.name}
                </h3>
                <p className="mt-1.5 text-[0.975rem] text-amber/90">{mentor.role}</p>
                <p className="mono-label mt-1 text-mist/60">{mentor.title}</p>

                <p className="mt-2.5 flex items-center gap-1.5 text-sm text-mist/70">
                  <MapPin className="h-3.5 w-3.5 shrink-0 text-cyan/70" aria-hidden="true" />
                  {mentor.location}
                </p>

                <p className="mt-5 max-w-2xl text-[0.975rem] leading-relaxed text-mist">
                  {mentor.bio}
                </p>

                <h4 className="sr-only">Areas of expertise</h4>
                <ul className="mt-6 flex flex-wrap gap-2">
                  {mentor.expertise.map((skill) => (
                    <li
                      key={skill}
                      className="rounded-lg border border-cyan/25 bg-cyan/[0.07] px-2.5 py-1 font-mono text-[0.72rem] text-cyan"
                    >
                      {skill}
                    </li>
                  ))}
                </ul>

                <div className="mt-7 flex flex-wrap items-center gap-2.5 border-t border-line/60 pt-6">
                  {LINKS.map(({ key, icon: Icon, label, hover }) => {
                    const href = mentor.links[key];
                    if (!href) return null;
                    return (
                      <a
                        key={key}
                        href={href}
                        target="_blank"
                        rel="noreferrer noopener"
                        className={`inline-flex items-center gap-2 rounded-lg border border-line px-3.5 py-2 font-mono text-[0.75rem] text-mist transition-colors ${hover}`}
                      >
                        <Icon className="h-4 w-4" aria-hidden="true" />
                        {label}
                        <span className="sr-only"> — {mentor.name}</span>
                      </a>
                    );
                  })}
                </div>
              </div>
            </div>
          </article>
        </Reveal>
      </div>
    </section>
  );
}
