import { useRef } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';
import { useMotionOK } from '../../hooks/useMotionOK';

/**
 * A button/link that drifts slightly toward the cursor.
 * Renders an <a> when `href` is supplied, otherwise a <button>.
 */
export function MagneticButton({
  children,
  href,
  variant = 'primary',
  className = '',
  strength = 0.26,
  ...rest
}) {
  const ok = useMotionOK();
  const ref = useRef(null);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const x = useSpring(mx, { stiffness: 260, damping: 18, mass: 0.4 });
  const y = useSpring(my, { stiffness: 260, damping: 18, mass: 0.4 });

  const onMove = (e) => {
    if (!ok || !ref.current) return;
    const r = ref.current.getBoundingClientRect();
    mx.set((e.clientX - (r.left + r.width / 2)) * strength);
    my.set((e.clientY - (r.top + r.height / 2)) * strength);
  };
  const reset = () => {
    mx.set(0);
    my.set(0);
  };

  const base =
    'group relative inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 font-display text-sm font-semibold tracking-tight transition-colors duration-300 will-change-transform';

  const styles = {
    primary:
      'bg-amber text-ink shadow-[0_0_0_0_rgba(255,153,0,0.5)] hover:bg-amber-soft hover:shadow-[0_8px_40px_-6px_rgba(255,153,0,0.65)]',
    outline:
      'border border-line bg-white/[0.02] text-chalk hover:border-cyan/60 hover:text-cyan hover:shadow-[0_8px_40px_-10px_rgba(34,211,238,0.45)]',
    ghost: 'text-mist hover:text-chalk',
  }[variant];

  const Tag = href ? motion.a : motion.button;

  return (
    <Tag
      ref={ref}
      href={href}
      data-cursor="grow"
      style={ok ? { x, y } : undefined}
      onPointerMove={onMove}
      onPointerLeave={reset}
      whileTap={ok ? { scale: 0.96 } : undefined}
      className={`${base} ${styles} ${className}`}
      {...rest}
    >
      {children}
    </Tag>
  );
}
