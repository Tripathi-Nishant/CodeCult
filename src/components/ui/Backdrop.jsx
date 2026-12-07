/**
 * Fixed decorative layer: soft radial glow blobs + film grain.
 * Purely presentational, never interactive.
 */
export function Backdrop() {
  return (
    // Promoted to its own compositor layer and contained, so the heavy blurs
    // below are rasterised once instead of on every scroll frame.
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
      style={{ transform: 'translateZ(0)', contain: 'layout paint style' }}
    >
      {/* glow blobs */}
      <div className="absolute -left-40 -top-40 h-[34rem] w-[34rem] rounded-full bg-amber/[0.07] blur-[120px]" />
      <div className="absolute -right-32 top-1/3 h-[30rem] w-[30rem] rounded-full bg-cyan/[0.06] blur-[130px]" />
      <div className="absolute bottom-0 left-1/3 h-[26rem] w-[26rem] rounded-full bg-amber/[0.04] blur-[140px]" />

      {/* grid */}
      <div
        className="absolute inset-0 opacity-[0.22]"
        style={{
          backgroundImage:
            'linear-gradient(to right, #1e293b 1px, transparent 1px), linear-gradient(to bottom, #1e293b 1px, transparent 1px)',
          backgroundSize: '64px 64px',
          maskImage: 'radial-gradient(ellipse 80% 60% at 50% 0%, #000 20%, transparent 75%)',
          WebkitMaskImage: 'radial-gradient(ellipse 80% 60% at 50% 0%, #000 20%, transparent 75%)',
        }}
      />

      {/* grain */}
      {/* No mix-blend-mode: blending a full-screen fixed layer re-composites
          everything underneath it each frame. Plain opacity reads the same
          here and costs nothing to scroll past. */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage:
            "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='160' height='160' filter='url(%23n)'/%3E%3C/svg%3E\")",
        }}
      />
    </div>
  );
}
