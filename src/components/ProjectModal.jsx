import { useEffect, useRef } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, ExternalLink, X } from 'lucide-react';
import { Github } from './ui/BrandIcons';

export function ProjectModal({ project, onClose }) {
  const panel = useRef(null);
  const closeBtn = useRef(null);

  useEffect(() => {
    if (!project) return;
    const prevFocus = document.activeElement;
    document.body.style.overflow = 'hidden';
    closeBtn.current?.focus();

    const onKey = (e) => {
      if (e.key === 'Escape') {
        onClose();
        return;
      }
      if (e.key !== 'Tab' || !panel.current) return;
      const focusables = panel.current.querySelectorAll(
        'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
      );
      if (!focusables.length) return;
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };

    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
      prevFocus?.focus?.();
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          className="fixed inset-0 z-[120] flex items-end justify-center p-0 sm:items-center sm:p-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
        >
          <div
            className="absolute inset-0 bg-ink/85 backdrop-blur-md"
            onClick={onClose}
            aria-hidden="true"
          />

          <motion.div
            ref={panel}
            role="dialog"
            aria-modal="true"
            aria-labelledby="modal-title"
            initial={{ opacity: 0, y: 40, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 30, scale: 0.98 }}
            transition={{ duration: 0.38, ease: [0.16, 1, 0.3, 1] }}
            className="relative max-h-[92svh] w-full max-w-3xl overflow-y-auto rounded-t-3xl border border-line bg-ink-2 shadow-[0_40px_120px_-40px_rgba(0,0,0,1)] sm:rounded-3xl"
          >
            {/* header */}
            <div className="sticky top-0 z-10 flex items-start justify-between gap-4 border-b border-line bg-ink-2/95 px-6 py-5 backdrop-blur-sm sm:px-8">
              <div className="min-w-0">
                <p className="mono-label text-amber">{project.category}</p>
                <h3
                  id="modal-title"
                  className="mt-1.5 font-display text-xl font-bold tracking-tight text-chalk sm:text-2xl"
                >
                  {project.name}
                </h3>
              </div>
              <button
                ref={closeBtn}
                type="button"
                onClick={onClose}
                aria-label="Close project details"
                className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-line text-mist transition-colors hover:border-amber/60 hover:text-amber"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <div className="space-y-8 px-6 py-7 sm:px-8">
              {/* architecture strip (screenshot stand-in) */}
              <div className="relative overflow-hidden rounded-2xl border border-line bg-gradient-to-br from-ink-3 to-ink p-6">
                <div
                  aria-hidden="true"
                  className="absolute inset-0 opacity-30"
                  style={{
                    backgroundImage:
                      'linear-gradient(to right, #1e293b 1px, transparent 1px), linear-gradient(to bottom, #1e293b 1px, transparent 1px)',
                    backgroundSize: '26px 26px',
                  }}
                />
                <p className="mono-label relative text-mist/60">architecture</p>
                <ol className="relative mt-4 flex flex-wrap items-center gap-2">
                  {project.arch.map((node, i) => (
                    <li key={node} className="flex items-center gap-2">
                      <span className="rounded-lg border border-amber/30 bg-amber/10 px-3 py-1.5 font-mono text-xs text-amber">
                        {node}
                      </span>
                      {i < project.arch.length - 1 && (
                        <ArrowRight className="h-3.5 w-3.5 text-cyan" aria-hidden="true" />
                      )}
                    </li>
                  ))}
                </ol>
              </div>

              {/* metrics */}
              <dl className="grid grid-cols-3 gap-px overflow-hidden rounded-xl border border-line bg-line">
                {project.metrics.map((m) => (
                  <div key={m.k} className="bg-ink-2 px-3 py-4 text-center">
                    <dd className="font-display text-base font-bold text-cyan sm:text-lg">{m.v}</dd>
                    <dt className="mono-label mt-1 text-mist/70">{m.k}</dt>
                  </div>
                ))}
              </dl>

              <section>
                <h4 className="mono-label text-amber">the problem</h4>
                <p className="mt-2.5 text-[0.9375rem] leading-relaxed text-mist">{project.problem}</p>
              </section>

              <section>
                <h4 className="mono-label text-amber">how it works</h4>
                <p className="mt-2.5 text-[0.9375rem] leading-relaxed text-mist">
                  {project.architecture}
                </p>
              </section>

              <section>
                <h4 className="mono-label text-amber">what we learned</h4>
                <ul className="mt-3 space-y-2.5">
                  {project.learned.map((l) => (
                    <li key={l} className="flex gap-3 text-[0.9375rem] leading-relaxed text-mist">
                      <span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan" />
                      {l}
                    </li>
                  ))}
                </ul>
              </section>

              <section>
                <h4 className="mono-label text-amber">stack</h4>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {project.stack.map((s) => (
                    <li
                      key={s}
                      className="rounded-full border border-line bg-white/[0.03] px-3 py-1.5 font-mono text-xs text-mist"
                    >
                      {s}
                    </li>
                  ))}
                </ul>
              </section>

              <div className="flex flex-wrap gap-3 border-t border-line pt-6">
                {project.github && (
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="inline-flex items-center gap-2 rounded-full border border-line px-5 py-2.5 font-display text-sm font-semibold text-chalk transition-colors hover:border-cyan/60 hover:text-cyan"
                  >
                    <Github className="h-4 w-4" aria-hidden="true" />
                    Source
                  </a>
                )}
                {project.demo && (
                  <a
                    href={project.demo}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="inline-flex items-center gap-2 rounded-full bg-amber px-5 py-2.5 font-display text-sm font-semibold text-ink transition-colors hover:bg-amber-soft"
                  >
                    <ExternalLink className="h-4 w-4" aria-hidden="true" />
                    Live demo
                  </a>
                )}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
