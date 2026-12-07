import { services } from '../data/content';

function Row({ reverse = false, items }) {
  return (
    <div className="group flex overflow-hidden">
      <ul
        className={`flex w-max shrink-0 items-center gap-3 pr-3 ${
          reverse ? 'animate-marquee-rev' : 'animate-marquee'
        } group-hover:[animation-play-state:paused]`}
      >
        {[...items, ...items].map((name, i) => (
          <li key={`${name}-${i}`} aria-hidden={i >= items.length ? 'true' : undefined}>
            <span className="flex items-center gap-2 whitespace-nowrap rounded-full border border-line bg-ink-2/70 px-4 py-2 font-mono text-[0.78rem] text-mist transition-colors duration-300 hover:border-amber/50 hover:bg-amber/[0.07] hover:text-amber">
              <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-cyan/60" />
              {name}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function Marquee() {
  const half = Math.ceil(services.length / 2);
  return (
    <section aria-label="AWS services we have used" className="relative py-16 sm:py-20">
      <p className="mono-label container-x mb-6 flex items-center gap-3 text-mist/60">
        <span aria-hidden="true" className="h-px flex-1 bg-gradient-to-r from-transparent to-line" />
        {services.length} AWS services shipped to production
        <span aria-hidden="true" className="h-px flex-1 bg-gradient-to-l from-transparent to-line" />
      </p>

      <div
        className="relative flex flex-col gap-3"
        style={{
          maskImage: 'linear-gradient(to right, transparent, #000 9%, #000 91%, transparent)',
          WebkitMaskImage: 'linear-gradient(to right, transparent, #000 9%, #000 91%, transparent)',
        }}
      >
        <Row items={services.slice(0, half)} />
        <Row items={services.slice(half)} reverse />
      </div>
    </section>
  );
}
