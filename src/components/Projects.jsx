import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, ExternalLink } from 'lucide-react';
import { Github } from './ui/BrandIcons';
import { filters, projects } from '../data/content';
import { Reveal } from './ui/Reveal';
import { SectionHeading } from './ui/SectionHeading';
import { ProjectModal } from './ProjectModal';
import { useMotionOK } from '../hooks/useMotionOK';

function ProjectCard({ project, onOpen }) {
  const ok = useMotionOK();

  return (
    <motion.li
      layout={ok}
      initial={ok ? { opacity: 0, scale: 0.96, y: 16 } : false}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={ok ? { opacity: 0, scale: 0.95, y: -8 } : undefined}
      transition={{ duration: 0.42, ease: [0.16, 1, 0.3, 1] }}
      className="h-full"
    >
      <article className="grad-border group relative flex h-full flex-col rounded-2xl border border-line bg-ink-2/60 p-6 transition-[transform,border-color,box-shadow] duration-300 hover:-translate-y-1.5 hover:border-white/10 hover:shadow-[0_34px_80px_-48px_rgba(34,211,238,0.6)]">
        <div className="flex items-start justify-between gap-3">
          <span className="mono-label rounded-md border border-cyan/25 bg-cyan/[0.08] px-2 py-1 text-cyan">
            {project.category}
          </span>
          <div className="flex items-center gap-1.5">
            {project.github && (
              <a
                href={project.github}
                target="_blank"
                rel="noreferrer noopener"
                aria-label={`${project.name} source on GitHub`}
                className="grid h-8 w-8 place-items-center rounded-lg border border-line text-mist transition-colors hover:border-chalk/30 hover:text-chalk"
              >
                <Github className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            )}
            {project.demo && (
              <a
                href={project.demo}
                target="_blank"
                rel="noreferrer noopener"
                aria-label={`${project.name} live demo`}
                className="grid h-8 w-8 place-items-center rounded-lg border border-line text-mist transition-colors hover:border-amber/50 hover:text-amber"
              >
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            )}
          </div>
        </div>

        <h3 className="mt-5 font-display text-lg font-semibold leading-snug tracking-tight text-chalk">
          <button
            type="button"
            onClick={() => onOpen(project)}
            className="text-left transition-colors duration-300 group-hover:text-amber"
          >
            {project.name}
            <span className="absolute inset-0 rounded-2xl" aria-hidden="true" />
            <span className="sr-only"> — open details</span>
          </button>
        </h3>

        <p className="mt-2.5 text-sm leading-relaxed text-mist">{project.blurb}</p>

        {/* mini architecture line, revealed on hover/focus */}
        <div className="pointer-events-none mt-4 max-h-0 overflow-hidden opacity-0 transition-all duration-400 ease-out group-hover:max-h-12 group-hover:opacity-100 group-focus-within:max-h-12 group-focus-within:opacity-100">
          <p className="flex flex-wrap items-center gap-1.5 rounded-lg border border-line/70 bg-ink/60 px-3 py-2 font-mono text-[0.7rem] text-mist">
            {project.arch.map((node, i) => (
              <span key={node} className="flex items-center gap-1.5">
                <span className="text-amber/90">{node}</span>
                {i < project.arch.length - 1 && (
                  <ArrowRight className="h-3 w-3 text-cyan/80" aria-hidden="true" />
                )}
              </span>
            ))}
          </p>
        </div>

        <ul className="mt-auto flex flex-wrap gap-1.5 pt-5">
          {project.stack.slice(0, 4).map((s) => (
            <li
              key={s}
              className="rounded-md border border-line bg-white/[0.02] px-2 py-1 font-mono text-[0.68rem] text-mist/80"
            >
              {s}
            </li>
          ))}
          {project.stack.length > 4 && (
            <li className="rounded-md px-2 py-1 font-mono text-[0.68rem] text-mist/50">
              +{project.stack.length - 4}
            </li>
          )}
        </ul>
      </article>
    </motion.li>
  );
}

export function Projects() {
  const [active, setActive] = useState('All');
  const [open, setOpen] = useState(null);
  const ok = useMotionOK();

  const shown = useMemo(
    () => (active === 'All' ? projects : projects.filter((p) => p.category === active)),
    [active],
  );

  return (
    <section id="projects" aria-labelledby="projects-title" className="relative py-24 sm:py-32">
      <div className="container-x">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            id="projects-title"
            kicker="the work"
            title="Things we built and actually deployed"
            sub="Every one of these has infrastructure as code, a cost note and a postmortem. Click any card for the architecture and what went wrong first."
          />
        </div>

        {/* filters */}
        <Reveal className="mt-10">
          <div
            role="tablist"
            aria-label="Filter projects by category"
            className="flex flex-wrap gap-2"
          >
            {filters.map((f) => {
              const selected = f === active;
              return (
                <button
                  key={f}
                  role="tab"
                  type="button"
                  aria-selected={selected}
                  onClick={() => setActive(f)}
                  className={`relative rounded-full px-4 py-2 font-display text-sm font-medium transition-colors duration-300 ${
                    selected ? 'text-ink' : 'text-mist hover:text-chalk'
                  }`}
                >
                  {selected && (
                    <motion.span
                      layoutId={ok ? 'filter-pill' : undefined}
                      transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                      className="absolute inset-0 -z-10 rounded-full bg-amber"
                      aria-hidden="true"
                    />
                  )}
                  {!selected && (
                    <span
                      aria-hidden="true"
                      className="absolute inset-0 -z-10 rounded-full border border-line"
                    />
                  )}
                  {f}
                </button>
              );
            })}
          </div>
        </Reveal>

        <motion.ul
          layout={ok}
          className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3"
        >
          <AnimatePresence mode="popLayout">
            {shown.map((p) => (
              <ProjectCard key={p.id} project={p} onOpen={setOpen} />
            ))}
          </AnimatePresence>
        </motion.ul>

        <p aria-live="polite" className="sr-only">
          {shown.length} projects shown in {active}
        </p>
      </div>

      <ProjectModal project={open} onClose={() => setOpen(null)} />
    </section>
  );
}
