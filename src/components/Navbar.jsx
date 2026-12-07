import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useScroll } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { nav, site } from '../data/content';
import { useMotionOK } from '../hooks/useMotionOK';

export function Navbar() {
  const ok = useMotionOK();
  const { scrollY } = useScroll();
  const [hidden, setHidden] = useState(false);
  const [solid, setSolid] = useState(false);
  const [open, setOpen] = useState(false);
  const last = useRef(0);
  const panelRef = useRef(null);
  const toggleRef = useRef(null);

  useEffect(() => {
    const unsub = scrollY.on('change', (y) => {
      setSolid(y > 24);
      const delta = y - last.current;
      if (Math.abs(delta) > 8) {
        setHidden(delta > 0 && y > 160);
        last.current = y;
      }
    });
    return unsub;
  }, [scrollY]);

  // lock scroll + escape to close + focus management on mobile panel
  useEffect(() => {
    if (!open) return;
    document.body.style.overflow = 'hidden';
    const onKey = (e) => {
      if (e.key === 'Escape') {
        setOpen(false);
        toggleRef.current?.focus();
      }
    };
    window.addEventListener('keydown', onKey);
    panelRef.current?.querySelector('a')?.focus();
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [open]);

  return (
    <motion.header
      animate={{ y: hidden && !open ? '-110%' : '0%' }}
      transition={ok ? { duration: 0.42, ease: [0.16, 1, 0.3, 1] } : { duration: 0 }}
      className="fixed inset-x-0 top-0 z-[80] will-change-transform"
    >
      <nav
        aria-label="Primary"
        className={`mx-auto mt-3 flex max-w-6xl items-center justify-between gap-4 rounded-2xl px-4 py-3 transition-all duration-500 sm:px-5 ${
          solid || open
            ? 'glass border border-white/[0.07] shadow-[0_18px_60px_-28px_rgba(0,0,0,0.9)]'
            : 'border border-transparent'
        }`}
        style={{ marginInline: 'max(0.75rem, calc((100vw - 76rem) / 2))' }}
      >
        <a
          href="#top"
          className="group flex items-center gap-2.5 font-display text-lg font-bold tracking-tight"
        >
          <span className="relative grid h-8 w-8 place-items-center rounded-lg bg-gradient-to-br from-amber to-amber-soft text-ink">
            <svg viewBox="0 0 24 24" className="h-4 w-4" aria-hidden="true" fill="currentColor">
              <path d="M6.5 9.5 3 12l3.5 2.5M17.5 9.5 21 12l-3.5 2.5M14 5l-4 14" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" fill="none" />
            </svg>
            <span className="absolute inset-0 -z-10 rounded-lg bg-amber blur-md opacity-0 transition-opacity duration-300 group-hover:opacity-60" />
          </span>
          <span>
            <span className="text-chalk">Code</span>
            <span className="text-amber">Cult</span>
          </span>
          <span className="sr-only">— home</span>
        </a>

        <ul className="hidden items-center gap-1 md:flex">
          {nav.map((item) => (
            <li key={item.href}>
              <a
                href={item.href}
                className="relative rounded-full px-3.5 py-2 text-sm font-medium text-mist transition-colors duration-300 hover:text-chalk"
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="hidden md:block">
          <a
            href="#join"
            data-cursor="grow"
            className="group inline-flex items-center gap-1.5 rounded-full border border-amber/35 bg-amber/10 px-4 py-2 font-display text-sm font-semibold text-amber transition-all duration-300 hover:border-amber hover:bg-amber hover:text-ink"
          >
            Join us
            <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
        </div>

        <button
          ref={toggleRef}
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? 'Close menu' : 'Open menu'}
          className="relative grid h-10 w-10 place-items-center rounded-xl border border-line text-chalk md:hidden"
        >
          <span className="flex h-3.5 w-5 flex-col justify-between">
            <motion.span
              animate={open ? { rotate: 45, y: 6 } : { rotate: 0, y: 0 }}
              transition={{ duration: 0.28 }}
              className="block h-[2px] w-full rounded bg-current"
            />
            <motion.span
              animate={open ? { opacity: 0, scaleX: 0.4 } : { opacity: 1, scaleX: 1 }}
              transition={{ duration: 0.2 }}
              className="block h-[2px] w-full origin-left rounded bg-current"
            />
            <motion.span
              animate={open ? { rotate: -45, y: -6 } : { rotate: 0, y: 0 }}
              transition={{ duration: 0.28 }}
              className="block h-[2px] w-full rounded bg-current"
            />
          </span>
        </button>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            ref={panelRef}
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="glass mx-3 mt-2 overflow-hidden rounded-2xl border border-white/[0.07] p-3 md:hidden"
          >
            <ul className="flex flex-col">
              {nav.map((item, i) => (
                <motion.li
                  key={item.href}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.05 + i * 0.05, duration: 0.3 }}
                >
                  <a
                    href={item.href}
                    onClick={() => setOpen(false)}
                    className="flex items-center justify-between rounded-xl px-4 py-3.5 font-display text-base font-medium text-chalk transition-colors hover:bg-white/[0.04]"
                  >
                    {item.label}
                    <span className="mono-label text-mist/60">
                      0{i + 1}
                    </span>
                  </a>
                </motion.li>
              ))}
            </ul>
            <a
              href={`mailto:${site.email}`}
              onClick={() => setOpen(false)}
              className="mt-2 block rounded-xl bg-amber px-4 py-3.5 text-center font-display font-semibold text-ink"
            >
              {site.email}
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
