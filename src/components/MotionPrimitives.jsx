"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion, useInView } from "framer-motion";

export const EASE_SMOOTH = [0.22, 1, 0.36, 1];

export const fadeInUpVariants = {
  hidden: { opacity: 0, y: 18 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.45, ease: EASE_SMOOTH },
  },
};

export const staggerContainerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.06, delayChildren: 0.04 },
  },
};

/**
 * Subtle fade + slide-up entrance when scrolled into view.
 * Uses amount: "some" so tall elements on mobile never stay stuck hidden.
 */
export function ScrollReveal({
  children,
  className = "",
  delay = 0,
  y = 18,
  duration = 0.48,
}) {
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: "some" }}
      transition={{ duration, delay, ease: EASE_SMOOTH }}
    >
      {children}
    </motion.div>
  );
}

/**
 * Staggered container for grids and lists (cards, stats, benefits).
 */
export function StaggerGrid({
  children,
  className = "",
  stagger = 0.06,
  inView = true,
}) {
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>;
  }

  const variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: stagger, delayChildren: 0.04 },
    },
  };

  if (inView) {
    return (
      <motion.div
        className={className}
        variants={variants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: "some" }}
      >
        {children}
      </motion.div>
    );
  }

  return (
    <motion.div
      className={className}
      variants={variants}
      initial="hidden"
      animate="visible"
    >
      {children}
    </motion.div>
  );
}

/**
 * Individual item inside a StaggerGrid.
 */
export function StaggerItem({ children, className = "" }) {
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div className={className} variants={fadeInUpVariants}>
      {children}
    </motion.div>
  );
}

/**
 * Gentle count-up animation for KPI stats and hero counters.
 * Respects reduced-motion and formats with tabular numerals to avoid layout shift.
 */
export function AnimatedCounter({
  value = 0,
  prefix = "",
  suffix = "",
  duration = 900,
  className = "",
}) {
  const numericValue = Number(value) || 0;
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: "some" });
  const prefersReducedMotion = useReducedMotion();
  const [animatedValue, setAnimatedValue] = useState(null);
  const prevValueRef = useRef(0);

  useEffect(() => {
    if (!isInView || prefersReducedMotion) return;

    const startValue = prevValueRef.current;
    const diff = numericValue - startValue;
    if (diff === 0) return;

    let frameId;
    const startTime = performance.now();

    const step = (now) => {
      const progress = Math.min((now - startTime) / duration, 1);
      // Ease-out cubic for natural deceleration
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = Math.round(startValue + diff * eased);
      setAnimatedValue(current);

      if (progress < 1) {
        frameId = window.requestAnimationFrame(step);
      } else {
        setAnimatedValue(numericValue);
        prevValueRef.current = numericValue;
      }
    };

    frameId = window.requestAnimationFrame(step);
    return () => window.cancelAnimationFrame(frameId);
  }, [numericValue, isInView, duration, prefersReducedMotion]);

  const displayValue =
    prefersReducedMotion || !isInView || animatedValue === null
      ? numericValue
      : animatedValue;

  const formatted = displayValue.toLocaleString(undefined, {
    maximumFractionDigits: 0,
  });

  return (
    <span ref={ref} className={`tabular-nums ${className}`}>
      {prefix}
      {formatted}
      {numericValue > 0 ? suffix : ""}
    </span>
  );
}
