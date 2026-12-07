import { useEffect } from 'react';
import Lenis from '@studio-freight/lenis';

/**
 * Lenis smooth scrolling.
 *
 * Disabled entirely for prefers-reduced-motion and on touch devices, where
 * the native momentum scrolling is better than anything we can fake. The
 * companion CSS lives in index.css under "---- Lenis ----" and is required:
 * Lenis puts `lenis` / `lenis-smooth` on <html> and relies on those rules to
 * switch the browser's own scroll animation off.
 */
export function useSmoothScroll(enabled = true) {
  useEffect(() => {
    if (!enabled) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (window.matchMedia('(hover: none)').matches) return;

    const lenis = new Lenis({
      // A shorter ramp with a gentler tail. The old expo-out curve spent most
      // of its 1.05s creeping through the last few pixels, which reads as lag.
      duration: 0.85,
      easing: (t) => 1 - Math.pow(1 - t, 3),
      smoothWheel: true,
      // `smoothTouch` was removed in Lenis 1.x -- the old config silently did
      // nothing. Touch is excluded by the media query above anyway.
      syncTouch: false,
      wheelMultiplier: 1,
      touchMultiplier: 1.5,
      autoResize: true,
    });

    let raf = null;
    const loop = (time) => {
      lenis.raf(time);
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);

    // Pause the loop while the tab is hidden so we are not burning a frame
    // callback in the background.
    const onVisibility = () => {
      if (document.hidden) {
        if (raf) cancelAnimationFrame(raf);
        raf = null;
      } else if (!raf) {
        raf = requestAnimationFrame(loop);
      }
    };
    document.addEventListener('visibilitychange', onVisibility);

    // Route in-page anchors through Lenis so they share one easing.
    const onClick = (e) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey) return;
      const a = e.target.closest?.('a[href^="#"]');
      if (!a) return;
      const id = a.getAttribute('href');
      if (!id || id === '#') return;
      const el = document.querySelector(id);
      if (!el) return;
      e.preventDefault();
      lenis.scrollTo(el, { offset: -72, duration: 1.1 });
    };
    document.addEventListener('click', onClick);

    return () => {
      document.removeEventListener('click', onClick);
      document.removeEventListener('visibilitychange', onVisibility);
      if (raf) cancelAnimationFrame(raf);
      lenis.destroy();
    };
  }, [enabled]);
}
