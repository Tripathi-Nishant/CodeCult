import { useEffect, useRef, useState } from 'react';
import { useInView } from 'framer-motion';
import { stats } from '../data/content';
import { Reveal } from './ui/Reveal';
import { useMotionOK } from '../hooks/useMotionOK';

function Counter({ to, suffix }) {
  const ok = useMotionOK();
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.5 });
  const [n, setN] = useState(ok ? 0 : to);

  useEffect(() => {
    if (!ok || !inView) return;
    const duration = 1500;
    const start = performance.now();
    let raf;
    const step = (now) => {
      const t = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      setN(Math.round(to * eased));
      if (t < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [inView, ok, to]);

  return (
    <span ref={ref} className="tabular-nums">
      {n}
      {suffix}
    </span>
  );
}

export function Stats() {
  return (
    <section aria-label="CodeCult by the numbers" className="relative py-6">
      <div className="container-x">
        <Reveal
          stagger={0.08}
          as="dl"
          className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-line bg-line lg:grid-cols-4"
        >
          {stats.map((s) => (
            <Reveal.Item
              key={s.label}
              className="group relative bg-ink-2/80 px-5 py-8 text-center transition-colors duration-300 hover:bg-ink-3/80 sm:px-6 sm:py-10"
            >
              <dt className="sr-only">{s.label}</dt>
              <dd>
                <span className="block font-display text-4xl font-bold tracking-tight text-chalk sm:text-5xl">
                  <span className="bg-gradient-to-b from-chalk to-mist/60 bg-clip-text text-transparent transition-all duration-500 group-hover:from-amber group-hover:to-cyan">
                    <Counter to={s.value} suffix={s.suffix} />
                  </span>
                </span>
                <span className="mono-label mt-3 block text-mist">{s.label}</span>
              </dd>
              <span
                aria-hidden="true"
                className="absolute inset-x-6 bottom-0 h-px scale-x-0 bg-gradient-to-r from-transparent via-amber to-transparent transition-transform duration-500 group-hover:scale-x-100"
              />
            </Reveal.Item>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
