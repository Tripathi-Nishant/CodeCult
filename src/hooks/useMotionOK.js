import { useReducedMotion } from 'framer-motion';

/** true when it is OK to run decorative animation. */
export function useMotionOK() {
  return !useReducedMotion();
}
