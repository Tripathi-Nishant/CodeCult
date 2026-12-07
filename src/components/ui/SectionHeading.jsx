import { Reveal } from './Reveal';

export function SectionHeading({ kicker, title, sub, align = 'left', id }) {
  const center = align === 'center';
  return (
    <Reveal
      stagger={0.09}
      className={`flex flex-col gap-4 ${center ? 'items-center text-center' : 'items-start'}`}
    >
      {kicker && (
        <Reveal.Item
          as="p"
          className="mono-label flex items-center gap-2 text-amber"
        >
          <span aria-hidden="true" className="h-px w-8 bg-gradient-to-r from-amber to-transparent" />
          {kicker}
        </Reveal.Item>
      )}
      <Reveal.Item as="h2" id={id}>
        <span className="block font-display text-3xl font-bold leading-[1.1] tracking-tight text-chalk sm:text-4xl md:text-[2.75rem]">
          {title}
        </span>
      </Reveal.Item>
      {sub && (
        <Reveal.Item
          as="p"
          className={`max-w-2xl text-[0.975rem] leading-relaxed text-mist ${center ? 'mx-auto' : ''}`}
        >
          {sub}
        </Reveal.Item>
      )}
    </Reveal>
  );
}
