"use client";

import { motion, useMotionValue, useSpring } from "motion/react";
import type { PointerEvent, ReactNode } from "react";
import { cn } from "@/lib/cn";
import { useFinePointer, usePrefersReducedMotion } from "@/lib/useMediaQuery";

type MagneticButtonProps = {
  href: string;
  children: ReactNode;
  variant?: "primary" | "secondary";
  className?: string;
  /** How strongly the button follows the pointer (0 = not at all). */
  pull?: number;
  external?: boolean;
  ariaLabel?: string;
};

const base =
  "relative inline-flex min-h-12 items-center justify-center gap-2 rounded-button px-6 text-[0.95rem] font-semibold transition-[filter,background-color,border-color] duration-300";

const variants = {
  primary: "bg-accent text-ink hover:brightness-110",
  secondary: "glass text-text hover:border-white/20 hover:bg-white/[0.07]",
};

/**
 * Link styled as a button that leans towards the pointer while hovered.
 * The pull is disabled on touch devices and for reduced-motion visitors.
 */
export function MagneticButton({
  href,
  children,
  variant = "primary",
  className,
  pull = 0.28,
  external,
  ariaLabel,
}: MagneticButtonProps) {
  const reduce = usePrefersReducedMotion();
  const finePointer = useFinePointer();
  const interactive = finePointer && !reduce && pull > 0;

  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const spring = { stiffness: 260, damping: 18, mass: 0.5 };
  const sx = useSpring(x, spring);
  const sy = useSpring(y, spring);

  function handleMove(event: PointerEvent<HTMLAnchorElement>) {
    if (!interactive) return;
    const rect = event.currentTarget.getBoundingClientRect();
    x.set((event.clientX - rect.left - rect.width / 2) * pull);
    y.set((event.clientY - rect.top - rect.height / 2) * pull);
  }

  function handleLeave() {
    x.set(0);
    y.set(0);
  }

  return (
    <motion.a
      href={href}
      aria-label={ariaLabel}
      target={external ? "_blank" : undefined}
      rel={external ? "noopener noreferrer" : undefined}
      className={cn(base, variants[variant], className)}
      style={interactive ? { x: sx, y: sy } : undefined}
      whileTap={interactive ? { scale: 0.97 } : undefined}
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
    >
      {children}
    </motion.a>
  );
}
