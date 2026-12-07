import { motion } from 'framer-motion';
import { useMotionOK } from '../../hooks/useMotionOK';

/**
 * Scroll reveal: fade + rise + blur-to-sharp.
 * Wrap a group in <Reveal stagger> and children in <Reveal.Item>.
 */
export function Reveal({
  children,
  delay = 0,
  y = 24,
  blur = 5,
  as = 'div',
  stagger = 0,
  amount = 0.25,
  className = '',
  ...rest
}) {
  const ok = useMotionOK();
  const Tag = motion[as] ?? motion.div;

  if (!ok) {
    const Plain = as;
    return (
      <Plain className={className} {...rest}>
        {children}
      </Plain>
    );
  }

  return (
    <Tag
      className={className}
      initial="hidden"
      whileInView="shown"
      viewport={{ once: true, amount }}
      variants={{
        hidden: { opacity: 0, y, filter: `blur(${blur}px)` },
        shown: {
          opacity: 1,
          y: 0,
          filter: 'blur(0px)',
          transition: {
            duration: 0.66,
            delay,
            ease: [0.16, 1, 0.3, 1],
            ...(stagger ? { staggerChildren: stagger, delayChildren: delay } : {}),
          },
        },
      }}
      {...rest}
    >
      {children}
    </Tag>
  );
}

/* Items deliberately animate only opacity + transform. Those two are handled
   on the compositor; `filter: blur()` is not, and a grid of 6 cards all
   blurring at once while the wheel is moving is what made scrolling stutter.
   The container below keeps a short blur, so the effect is still there. */
const itemVariants = {
  hidden: { opacity: 0, y: 22 },
  shown: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] },
  },
};

Reveal.Item = function RevealItem({ children, as = 'div', className = '', ...rest }) {
  const ok = useMotionOK();
  const Tag = motion[as] ?? motion.div;
  if (!ok) {
    const Plain = as;
    return (
      <Plain className={className} {...rest}>
        {children}
      </Plain>
    );
  }
  return (
    <Tag className={className} variants={itemVariants} {...rest}>
      {children}
    </Tag>
  );
};
