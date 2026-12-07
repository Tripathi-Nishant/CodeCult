import { useState } from 'react';
import { Backdrop } from './components/ui/Backdrop';
import { Cursor } from './components/ui/Cursor';
import { ScrollProgress } from './components/ui/ScrollProgress';
import { Loader } from './components/Loader';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Stats } from './components/Stats';
import { Marquee } from './components/Marquee';
import { Projects } from './components/Projects';
import { Mentor } from './components/Mentor';
import { Team } from './components/Team';
import { Timeline } from './components/Timeline';
import { Join } from './components/Join';
import { Footer } from './components/Footer';
import { useSmoothScroll } from './hooks/useSmoothScroll';

export default function App() {
  const [booted, setBooted] = useState(false);
  useSmoothScroll(booted);

  return (
    <>
      <Loader onDone={() => setBooted(true)} />
      <ScrollProgress />
      <Cursor />
      <Backdrop />

      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[150] focus:rounded-lg focus:bg-amber focus:px-4 focus:py-2 focus:font-display focus:text-sm focus:font-semibold focus:text-ink"
      >
        Skip to content
      </a>

      <Navbar />

      <main id="main" className="relative z-10">
        <Hero />
        <About />
        <Stats />
        <Marquee />
        <Projects />
        <Mentor />
        <Team />
        <Timeline />
        <Join />
      </main>

      <Footer />
    </>
  );
}
