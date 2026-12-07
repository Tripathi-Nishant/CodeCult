import { useEffect, useRef, useState } from 'react';
import { useMotionOK } from '../../hooks/useMotionOK';

/**
 * Dot + trailing ring. Pointer-fine devices only; hidden for reduced motion.
 * Written with direct transform writes inside a single rAF loop so it never
 * triggers React re-renders while moving.
 */
export function Cursor() {
  const ok = useMotionOK();
  const [fine, setFine] = useState(false);
  const dot = useRef(null);
  const ring = useRef(null);

  useEffect(() => {
    const mq = window.matchMedia('(hover: hover) and (pointer: fine)');
    const sync = () => setFine(mq.matches);
    sync();
    mq.addEventListener('change', sync);
    return () => mq.removeEventListener('change', sync);
  }, []);

  useEffect(() => {
    if (!ok || !fine) return;

    const target = { x: window.innerWidth / 2, y: window.innerHeight / 2 };
    const pos = { ...target };
    let grown = false;
    let raf;

    const onMove = (e) => {
      target.x = e.clientX;
      target.y = e.clientY;
      if (dot.current) {
        dot.current.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0) translate(-50%,-50%)`;
      }
      const interactive = e.target.closest?.(
        'a, button, [role="button"], input, textarea, select, [data-cursor="grow"]',
      );
      const next = Boolean(interactive);
      if (next !== grown) {
        grown = next;
        ring.current?.classList.toggle('is-grown', grown);
      }
    };

    const loop = () => {
      pos.x += (target.x - pos.x) * 0.16;
      pos.y += (target.y - pos.y) * 0.16;
      if (ring.current) {
        ring.current.style.transform = `translate3d(${pos.x}px, ${pos.y}px, 0) translate(-50%,-50%)`;
      }
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);

    window.addEventListener('pointermove', onMove, { passive: true });
    return () => {
      window.removeEventListener('pointermove', onMove);
      cancelAnimationFrame(raf);
    };
  }, [ok, fine]);

  if (!ok || !fine) return null;

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[100] hidden md:block">
      <div
        ref={dot}
        className="absolute left-0 top-0 h-1.5 w-1.5 rounded-full bg-amber will-change-transform"
      />
      <div
        ref={ring}
        className="cc-ring absolute left-0 top-0 h-8 w-8 rounded-full border border-amber/55 will-change-transform"
      />
      <style>{`
        .cc-ring { transition: width .3s cubic-bezier(.16,1,.3,1), height .3s cubic-bezier(.16,1,.3,1), background-color .3s, border-color .3s; }
        .cc-ring.is-grown { width: 3.25rem; height: 3.25rem; background-color: rgba(34,211,238,.09); border-color: rgba(34,211,238,.7); }
      `}</style>
    </div>
  );
}
