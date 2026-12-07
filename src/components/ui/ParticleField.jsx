import { useEffect, useRef } from 'react';
import { useMotionOK } from '../../hooks/useMotionOK';

/**
 * Drifting network of glowing service nodes joined by lines.
 * Canvas-based so it never touches layout. Pauses when offscreen or when
 * the tab is hidden, and is skipped entirely for prefers-reduced-motion.
 */
export function ParticleField({ density = 0.00009 }) {
  const ok = useMotionOK();
  const canvasRef = useRef(null);

  useEffect(() => {
    if (!ok) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx) return;

    let w = 0;
    let h = 0;
    let dpr = 1;
    let nodes = [];
    let raf = null;
    let running = true;
    const pointer = { x: -9999, y: -9999, active: false };
    const LINK = 150;
    const LINK2 = LINK * LINK;
    const POINTER_LINK = 190;
    const POINTER_LINK2 = POINTER_LINK * POINTER_LINK;

    /* `ctx.shadowBlur` is re-computed by the rasteriser for every single node
       on every single frame, and it was the most expensive thing on the page.
       The glow is identical if we bake it into a small sprite once and blit
       that instead. */
    const sprite = (rgb, radius) => {
      const pad = radius * 4;
      const size = Math.ceil(pad * 2);
      const c = document.createElement('canvas');
      c.width = size;
      c.height = size;
      const g = c.getContext('2d');
      if (!g) return c;
      const grad = g.createRadialGradient(pad, pad, 0, pad, pad, pad);
      grad.addColorStop(0, `rgba(${rgb},1)`);
      grad.addColorStop(0.28, `rgba(${rgb},0.85)`);
      grad.addColorStop(0.55, `rgba(${rgb},0.18)`);
      grad.addColorStop(1, `rgba(${rgb},0)`);
      g.fillStyle = grad;
      g.beginPath();
      g.arc(pad, pad, pad, 0, Math.PI * 2);
      g.fill();
      return c;
    };
    const sprites = { hub: sprite('255,153,0', 3.4), node: sprite('34,211,238', 2.4) };

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      w = rect.width;
      h = rect.height;
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const count = Math.min(52, Math.max(18, Math.round(w * h * density)));
      nodes = Array.from({ length: count }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.17,
        vy: (Math.random() - 0.5) * 0.17,
        r: Math.random() * 1.5 + 0.9,
        hub: Math.random() > 0.84,
      }));
    };

    const draw = () => {
      ctx.clearRect(0, 0, w, h);

      for (const n of nodes) {
        n.x += n.vx;
        n.y += n.vy;
        if (n.x < -20) n.x = w + 20;
        if (n.x > w + 20) n.x = -20;
        if (n.y < -20) n.y = h + 20;
        if (n.y > h + 20) n.y = -20;

        if (pointer.active) {
          const dx = n.x - pointer.x;
          const dy = n.y - pointer.y;
          const d2 = dx * dx + dy * dy;
          if (d2 < 26000 && d2 > 1) {
            const f = (1 - d2 / 26000) * 0.5;
            const d = Math.sqrt(d2);
            n.x += (dx / d) * f;
            n.y += (dy / d) * f;
          }
        }
      }

      // links -- reject on squared distance so the ~95% of pairs that are out
      // of range never pay for a sqrt
      ctx.lineWidth = 0.6;
      ctx.strokeStyle = 'rgba(100,150,190,0.3)';
      ctx.beginPath();
      for (let i = 0; i < nodes.length; i++) {
        const a = nodes[i];
        for (let j = i + 1; j < nodes.length; j++) {
          const b = nodes[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const d2 = dx * dx + dy * dy;
          if (d2 > LINK2) continue;
          ctx.globalAlpha = 1 - Math.sqrt(d2) / LINK;
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
        }
      }
      ctx.globalAlpha = 1;
      ctx.stroke();

      // pointer links
      if (pointer.active) {
        ctx.lineWidth = 0.75;
        for (const n of nodes) {
          const dx = n.x - pointer.x;
          const dy = n.y - pointer.y;
          const d2 = dx * dx + dy * dy;
          if (d2 > POINTER_LINK2) continue;
          ctx.strokeStyle = `rgba(255,153,0,${((1 - Math.sqrt(d2) / POINTER_LINK) * 0.42).toFixed(3)})`;
          ctx.beginPath();
          ctx.moveTo(n.x, n.y);
          ctx.lineTo(pointer.x, pointer.y);
          ctx.stroke();
        }
      }

      // nodes -- one blit each, no per-node shadow pass
      for (const n of nodes) {
        const img = n.hub ? sprites.hub : sprites.node;
        const scale = (n.hub ? n.r + 1.1 : n.r) / (n.hub ? 3.4 : 2.4);
        const size = img.width * scale;
        ctx.globalAlpha = n.hub ? 0.95 : 0.68;
        ctx.drawImage(img, n.x - size / 2, n.y - size / 2, size, size);
      }
      ctx.globalAlpha = 1;

      if (running) raf = requestAnimationFrame(draw);
    };

    const onMove = (e) => {
      const rect = canvas.getBoundingClientRect();
      pointer.x = e.clientX - rect.left;
      pointer.y = e.clientY - rect.top;
      pointer.active =
        pointer.x >= 0 && pointer.y >= 0 && pointer.x <= rect.width && pointer.y <= rect.height;
    };
    const onLeave = () => {
      pointer.active = false;
    };

    const start = () => {
      if (raf) return;
      running = true;
      raf = requestAnimationFrame(draw);
    };
    const stop = () => {
      running = false;
      if (raf) cancelAnimationFrame(raf);
      raf = null;
    };

    resize();
    start();

    const ro = new ResizeObserver(resize);
    ro.observe(canvas);

    const io = new IntersectionObserver(
      ([entry]) => (entry.isIntersecting ? start() : stop()),
      { threshold: 0 },
    );
    io.observe(canvas);

    const onVis = () => (document.hidden ? stop() : start());

    window.addEventListener('pointermove', onMove, { passive: true });
    window.addEventListener('pointerleave', onLeave);
    document.addEventListener('visibilitychange', onVis);

    return () => {
      stop();
      ro.disconnect();
      io.disconnect();
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerleave', onLeave);
      document.removeEventListener('visibilitychange', onVis);
    };
  }, [ok, density]);

  if (!ok) return null;

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="absolute inset-0 h-full w-full"
      style={{ maskImage: 'radial-gradient(ellipse 75% 70% at 50% 45%, #000 35%, transparent 100%)', WebkitMaskImage: 'radial-gradient(ellipse 75% 70% at 50% 45%, #000 35%, transparent 100%)' }}
    />
  );
}
