"use client";

import { motion, useReducedMotion } from "framer-motion";
import { usePathname } from "next/navigation";
import { EASE_SMOOTH } from "./MotionPrimitives";

/**
 * Lightweight route entrance wrapper that gently fades and lifts content
 * on navigation while never blocking scrolling or sticky descendants.
 */
export default function RouteTransition({ children, className = "" }) {
  const pathname = usePathname();
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      key={pathname}
      className={className}
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.32, ease: EASE_SMOOTH }}
    >
      {children}
    </motion.div>
  );
}
