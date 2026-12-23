"use client";

import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";
import { roll } from "@/lib/motion";
import { usePrefersReducedMotion } from "@/lib/useMediaQuery";

type RoleRotatorProps = {
  roles: string[];
  /** Milliseconds each role stays on screen. */
  interval?: number;
  /** Seconds to wait before the first swap, so the name can land first. */
  startDelay?: number;
  className?: string;
};

/**
 * Rolls through a list of roles, one at a time. Reduced-motion visitors see
 * the first role as static text.
 */
export function RoleRotator({ roles, interval = 2600, startDelay = 1.2, className }: RoleRotatorProps) {
  const reduce = usePrefersReducedMotion();
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (reduce || roles.length < 2) return;
    let timer: ReturnType<typeof setInterval> | undefined;
    const start = setTimeout(() => {
      timer = setInterval(() => setIndex((i) => (i + 1) % roles.length), interval);
    }, startDelay * 1000);
    return () => {
      clearTimeout(start);
      if (timer) clearInterval(timer);
    };
  }, [reduce, roles.length, interval, startDelay]);

  const current = roles[reduce ? 0 : index];

  return (
    <div className={className}>
      <span className="sr-only">{roles.join(", ")}</span>
      <div aria-hidden="true" className="relative h-[1.3em] overflow-hidden">
        <AnimatePresence initial={false}>
          <motion.span
            key={current}
            variants={roll}
            initial="enter"
            animate="center"
            exit="exit"
            className="text-accent absolute inset-x-0 top-0 block whitespace-nowrap leading-[1.3]"
          >
            {current}
          </motion.span>
        </AnimatePresence>
      </div>
    </div>
  );
}
