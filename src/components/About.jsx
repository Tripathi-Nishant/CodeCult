import { useRef } from 'react';
import { BadgeCheck, FlaskConical, Rocket, Users } from 'lucide-react';
import { features } from '../data/content';
import { Reveal } from './ui/Reveal';
import { SectionHeading } from './ui/SectionHeading';
import { useMotionOK } from '../hooks/useMotionOK';

const ICONS = { FlaskConical, Rocket, Users, BadgeCheck };

function FeatureCard({ item }) {
  const ok = useMotionOK();
  const ref = useRef(null);
  const Icon = ICONS[item.icon] ?? Rocket;

  const onMove = (e) => {
    if (!ok || !ref.current) return;
    const r = ref.current.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width - 0.5;
    const py = (e.clientY - r.top) / r.height - 0.5;
    ref.current.style.transform = `perspective(900px) rotateY(${px * 9}deg) rotateX(${-py * 9}deg) translateY(-6px)`;
    ref.current.style.setProperty('--mx', `${(px + 0.5) * 100}%`);
    ref.current.style.setProperty('--my', `${(py + 0.5) * 100}%`);
  };
  const reset = () => {
    if (ref.current) ref.current.style.transform = '';
  };

  return (
    <Reveal.Item as="li" className="h-full">
      <article
        ref={ref}
        onPointerMove={onMove}
        onPointerLeave={reset}
        className="grad-border group relative flex h-full flex-col gap-4 rounded-2xl border border-line bg-ink-2/60 p-6 transition-[transform,border-color,box-shadow] duration-300 ease-out will-change-transform hover:border-white/10 hover:shadow-[0_30px_70px_-45px_rgba(255,153,0,0.55)]"
        style={{ transformStyle: 'preserve-3d' }}
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-2xl opacity-0 transition-opacity duration-300 group-hover:opacity-100"
          style={{
            background:
              'radial-gradient(420px circle at var(--mx,50%) var(--my,50%), rgba(255,153,0,0.07), transparent 65%)',
          }}
        />
        <div className="flex items-center justify-between">
          <span className="grid h-11 w-11 place-items-center rounded-xl border border-amber/25 bg-amber/10 text-amber transition-colors duration-300 group-hover:border-amber/50 group-hover:bg-amber/15">
            <Icon className="h-5 w-5" aria-hidden="true" />
          </span>
          <span className="mono-label text-mist/40 transition-colors duration-300 group-hover:text-cyan/70">
            {item.tag}
          </span>
        </div>
        <h3 className="font-display text-lg font-semibold tracking-tight text-chalk">
          {item.title}
        </h3>
        <p className="text-sm leading-relaxed text-mist">{item.body}</p>
      </article>
    </Reveal.Item>
  );
}

export function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="relative py-24 sm:py-32">
      <div className="container-x">
        <SectionHeading
          id="about-title"
          kicker="what we do"
          title="A club that measures itself in deployments"
          sub="No passive lectures, no certificate-collecting for its own sake. We pick a problem, design an architecture, ship it to a public URL, then write down what it cost us and what it taught us."
        />

        <Reveal
          stagger={0.1}
          delay={0.08}
          as="ul"
          className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4"
        >
          {features.map((item) => (
            <FeatureCard key={item.title} item={item} />
          ))}
        </Reveal>
      </div>
    </section>
  );
}
