import { motion } from 'framer-motion';
import { ChevronDown, FolderCode, Users } from 'lucide-react';
import { site } from '../data/content';
import { MagneticButton } from './ui/MagneticButton';
import { ParticleField } from './ui/ParticleField';
import { Terminal } from './ui/Terminal';
import { useMotionOK } from '../hooks/useMotionOK';

const rise = {
  hidden: { opacity: 0, y: 28, filter: 'blur(10px)' },
  shown: { opacity: 1, y: 0, filter: 'blur(0px)' },
};

export function Hero() {
  const ok = useMotionOK();

  return (
    <section
      id="top"
      className="relative flex min-h-[100svh] items-center overflow-hidden pb-20 pt-32 sm:pt-36"
    >
      <ParticleField />

      <div className="container-x relative z-10">
        <motion.div
          initial={ok ? 'hidden' : false}
          animate="shown"
          transition={{ staggerChildren: 0.11, delayChildren: ok ? 1.3 : 0 }}
          className="grid items-center gap-12 lg:grid-cols-[1.08fr_1fr] lg:gap-10"
        >
          <div className="flex flex-col items-start gap-7">
            <motion.p
              variants={rise}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
              className="mono-label inline-flex items-center gap-2.5 rounded-full border border-line bg-white/[0.03] px-3.5 py-1.5 text-mist"
            >
              <span className="relative flex h-1.5 w-1.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-amber opacity-75" />
                <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-amber" />
              </span>
              AWS student collective · {site.college}
            </motion.p>

            <motion.h1
              variants={rise}
              transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
              className="font-display text-[2.6rem] font-bold leading-[1.04] tracking-[-0.03em] text-chalk sm:text-6xl lg:text-[4.1rem]"
            >
              We don’t just{' '}
              <span className="relative whitespace-nowrap">
                <span className="text-mist/70 line-through decoration-amber/70 decoration-[3px]">learn</span>
              </span>{' '}
              the cloud.
              <br />
              We <span className="text-grad">build</span> on it.
            </motion.h1>

            <motion.p
              variants={rise}
              transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
              className="max-w-xl text-base leading-relaxed text-mist sm:text-[1.0625rem]"
            >
              {site.name} is a group of students at {site.college} building real-world AWS projects —
              hands-on, in public, one deployment at a time.
            </motion.p>

            <motion.div
              variants={rise}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-wrap items-center gap-3"
            >
              <MagneticButton href="#projects" variant="primary">
                <FolderCode className="h-4 w-4" aria-hidden="true" />
                Explore Projects
              </MagneticButton>
              <MagneticButton href="#team" variant="outline">
                <Users className="h-4 w-4" aria-hidden="true" />
                Meet the Team
              </MagneticButton>
            </motion.div>
          </div>

          <motion.div
            variants={rise}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
            className="flex justify-center lg:justify-end"
          >
            <Terminal />
          </motion.div>
        </motion.div>
      </div>

      <a
        href="#about"
        aria-label="Scroll to About"
        className="absolute bottom-7 left-1/2 z-10 hidden -translate-x-1/2 flex-col items-center gap-2 text-mist/60 transition-colors hover:text-amber sm:flex"
      >
        <span className="mono-label">scroll</span>
        <ChevronDown className="h-4 w-4 animate-bounce-slow" aria-hidden="true" />
      </a>

      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-ink to-transparent" />
    </section>
  );
}
