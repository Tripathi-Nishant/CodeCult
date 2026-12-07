import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { useMotionOK } from '../hooks/useMotionOK';

const BOOT = [
  'initialising codecult runtime…',
  'assuming role: cult/builder',
  'region → ap-south-1',
  'ready.',
];

export function Loader({ onDone }) {
  const ok = useMotionOK();
  const [open, setOpen] = useState(true);
  const [step, setStep] = useState(0);

  useEffect(() => {
    if (!ok) {
      setOpen(false);
      onDone?.();
      return;
    }
    document.body.style.overflow = 'hidden';
    const timers = BOOT.map((_, i) => setTimeout(() => setStep(i + 1), 170 + i * 240));
    const end = setTimeout(() => {
      setOpen(false);
      document.body.style.overflow = '';
      onDone?.();
    }, 1350);
    return () => {
      timers.forEach(clearTimeout);
      clearTimeout(end);
      document.body.style.overflow = '';
    };
  }, [ok, onDone]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          key="loader"
          role="status"
          aria-live="polite"
          aria-label="Loading CodeCult"
          exit={{ opacity: 0, filter: 'blur(10px)' }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="fixed inset-0 z-[200] flex flex-col items-center justify-center gap-7 bg-ink"
        >
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="font-display text-3xl font-bold tracking-tight sm:text-4xl"
          >
            <span className="text-chalk">Code</span>
            <span className="text-grad">Cult</span>
            <motion.span
              animate={{ opacity: [1, 0.15, 1] }}
              transition={{ duration: 1, repeat: Infinity }}
              className="ml-1 inline-block h-7 w-[3px] translate-y-0.5 bg-amber align-middle"
            />
          </motion.div>

          <div className="h-24 w-[min(22rem,84vw)] font-mono text-[0.72rem] leading-relaxed text-mist">
            {BOOT.slice(0, step).map((line, i) => (
              <motion.p
                key={line}
                initial={{ opacity: 0, x: -6 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.25 }}
                className="truncate"
              >
                <span className="text-cyan">$</span>{' '}
                <span className={i === BOOT.length - 1 ? 'text-amber' : ''}>{line}</span>
              </motion.p>
            ))}
          </div>

          <div className="h-px w-[min(22rem,84vw)] overflow-hidden bg-line">
            <motion.div
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 1.25, ease: 'easeInOut' }}
              className="h-full origin-left bg-gradient-to-r from-amber to-cyan"
            />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
