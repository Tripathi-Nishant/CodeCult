import { useRef } from 'react';
import { motion, useScroll, useSpring, useTransform } from 'framer-motion';
import { milestones } from '../data/content';
import { SectionHeading } from './ui/SectionHeading';
import { useMotionOK } from '../hooks/useMotionOK';

function Milestone({ item, index }) {
  const ok = useMotionOK();
  const left = index % 2 === 0;

  return (
    <li className="relative pl-14 md:pl-0">
      <div
        className={`md:flex md:items-center md:gap-8 ${left ? '' : 'md:flex-row-reverse'}`}
      >
        {/* card */}
        <motion.article
          initial={ok ? { opacity: 0, x: left ? -40 : 40, filter: 'blur(8px)' } : false}
          whileInView={{ opacity: 1, x: 0, filter: 'blur(0px)' }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className={`grad-border group relative rounded-2xl border border-line bg-ink-2/60 p-5 transition-colors duration-300 hover:border-white/10 md:w-[calc(50%-2rem)] ${
            left ? 'md:text-right' : ''
          }`}
        >
          <div
            className={`flex items-center gap-2.5 ${left ? 'md:justify-end' : ''}`}
          >
            <span className="mono-label rounded-md border border-amber/25 bg-amber/10 px-2 py-1 text-amber">
              {item.date}
            </span>
            <span className="mono-label text-mist/40">{item.tag}</span>
          </div>
          <h3 className="mt-3 font-display text-lg font-semibold tracking-tight text-chalk">
            {item.title}
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-mist">{item.body}</p>
        </motion.article>

        {/* node */}
        <div className="absolute left-0 top-6 flex h-6 w-6 items-center justify-center md:static md:left-auto md:top-auto md:order-none">
          <motion.span
            initial={ok ? { scale: 0 } : false}
            whileInView={{ scale: 1 }}
            viewport={{ once: true, amount: 0.8 }}
            transition={{ duration: 0.45, ease: [0.34, 1.56, 0.64, 1] }}
            className="relative grid h-3.5 w-3.5 place-items-center rounded-full bg-amber ring-4 ring-ink"
          >
            <span className="absolute h-full w-full rounded-full bg-amber/60 blur-[6px]" />
          </motion.span>
        </div>

        <div className="hidden md:block md:w-[calc(50%-2rem)]" aria-hidden="true" />
      </div>
    </li>
  );
}

export function Timeline() {
  const ok = useMotionOK();
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start 0.72', 'end 0.55'],
  });
  const raw = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.4 });
  const scaleY = useTransform(raw, (v) => (ok ? v : 1));

  return (
    <section id="journey" aria-labelledby="journey-title" className="relative py-24 sm:py-32">
      <div className="container-x">
        <SectionHeading
          id="journey-title"
          kicker="journey"
          title="From one shared account to a club that ships"
          sub="Two years of labs, bills, broken IAM policies and things that eventually worked."
          align="center"
        />

        <div ref={ref} className="relative mt-16">
          {/* track */}
          <div
            aria-hidden="true"
            className="absolute left-[11px] top-0 h-full w-px bg-line md:left-1/2 md:-translate-x-1/2"
          />
          {/* drawn line */}
          <motion.div
            aria-hidden="true"
            style={{ scaleY }}
            className="absolute left-[11px] top-0 h-full w-px origin-top bg-gradient-to-b from-amber via-amber-soft to-cyan md:left-1/2 md:-translate-x-1/2"
          />

          <ol className="relative space-y-10 md:space-y-12">
            {milestones.map((m, i) => (
              <Milestone key={m.title} item={m} index={i} />
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
