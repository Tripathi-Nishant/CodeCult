import { Github, Linkedin } from './ui/BrandIcons';
import { team } from '../data/content';
import { Reveal } from './ui/Reveal';
import { SectionHeading } from './ui/SectionHeading';

const GRADIENTS = [
  'from-amber to-amber-soft',
  'from-cyan to-sky-400',
  'from-amber via-rose-400 to-cyan',
  'from-violet-400 to-cyan',
  'from-amber-soft to-emerald-400',
  'from-cyan via-indigo-400 to-amber',
];

function initials(name) {
  return name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0])
    .join('')
    .toUpperCase();
}

function Avatar({ member, index }) {
  if (member.photo) {
    return (
      <img
        src={member.photo}
        alt={`${member.name}, ${member.role}`}
        loading="lazy"
        decoding="async"
        width="64"
        height="64"
        className="h-16 w-16 shrink-0 rounded-2xl object-cover ring-1 ring-white/10"
      />
    );
  }
  return (
    <span
      aria-hidden="true"
      className={`grid h-16 w-16 shrink-0 place-items-center rounded-2xl bg-gradient-to-br ${
        GRADIENTS[index % GRADIENTS.length]
      } font-display text-xl font-bold text-ink ring-1 ring-white/10`}
    >
      {initials(member.name)}
    </span>
  );
}

export function Team() {
  return (
    <section id="team" aria-labelledby="team-title" className="relative py-24 sm:py-32">
      <div className="container-x">
        <SectionHeading
          id="team-title"
          kicker="the cult"
          title="Who’s behind the deployments"
          sub="Leads who run the tracks, mentor the labs and answer the 2am “why is my IAM policy denying me” message."
        />

        <Reveal stagger={0.08} delay={0.05} as="ul" className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {team.map((m, i) => (
            <Reveal.Item as="li" key={m.name} className="h-full">
              <article className="grad-border group relative h-full overflow-hidden rounded-2xl border border-line bg-ink-2/60 p-6 transition-[transform,border-color,box-shadow] duration-400 hover:-translate-y-1.5 hover:border-white/10 hover:shadow-[0_30px_70px_-45px_rgba(255,153,0,0.5)]">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-16 -top-16 h-40 w-40 rounded-full bg-amber/[0.07] blur-3xl opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                />

                <div className="flex items-start gap-4">
                  <Avatar member={m} index={i} />
                  <div className="min-w-0 pt-0.5">
                    <h3 className="font-display text-base font-semibold tracking-tight text-chalk">
                      {m.name}
                    </h3>
                    <p className="mt-0.5 text-sm text-amber/90">{m.role}</p>
                    <p className="mono-label mt-2 text-mist/60">{m.focus}</p>
                  </div>
                </div>

                <ul className="mt-5 flex flex-wrap gap-1.5">
                  {m.certs.map((c) => (
                    <li
                      key={c}
                      className="flex items-center gap-1.5 rounded-md border border-cyan/25 bg-cyan/[0.07] px-2 py-1 font-mono text-[0.68rem] text-cyan"
                    >
                      <svg viewBox="0 0 24 24" className="h-3 w-3" fill="currentColor" aria-hidden="true">
                        <path d="M9 16.17 4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z" />
                      </svg>
                      {c}
                    </li>
                  ))}
                </ul>

                {/* socials: slide up on hover / focus */}
                <div className="mt-5 flex translate-y-2 items-center gap-2 opacity-0 transition-all duration-400 ease-out group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:translate-y-0 group-focus-within:opacity-100 motion-reduce:translate-y-0 motion-reduce:opacity-100">
                  <a
                    href={m.github}
                    target="_blank"
                    rel="noreferrer noopener"
                    aria-label={`${m.name} on GitHub`}
                    className="grid h-9 w-9 place-items-center rounded-lg border border-line text-mist transition-colors hover:border-chalk/30 hover:text-chalk"
                  >
                    <Github className="h-4 w-4" aria-hidden="true" />
                  </a>
                  <a
                    href={m.linkedin}
                    target="_blank"
                    rel="noreferrer noopener"
                    aria-label={`${m.name} on LinkedIn`}
                    className="grid h-9 w-9 place-items-center rounded-lg border border-line text-mist transition-colors hover:border-cyan/50 hover:text-cyan"
                  >
                    <Linkedin className="h-4 w-4" aria-hidden="true" />
                  </a>
                </div>
              </article>
            </Reveal.Item>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
