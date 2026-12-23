"use client";

import { motion, useScroll, useSpring, useReducedMotion } from "framer-motion";

/**
 * Subtle GPU-composited scroll progress indicator along the top edge.
 */
export default function ScrollProgressBar() {
  const prefersReducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  if (prefersReducedMotion) return null;

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX }}
      className="fixed top-0 left-0 right-0 h-[2.5px] origin-left z-[60] pointer-events-none bg-gradient-to-r from-[#BF3131] via-rose-400 to-[#7D0A0A] dark:from-rose-500 dark:via-red-400 dark:to-rose-700"
    />
  );
}
