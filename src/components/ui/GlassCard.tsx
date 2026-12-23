"use client";

import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useSpring,
  useTransform,
} from "motion/react";
import type { PointerEvent, ReactNode } from "react";
import { cn } from "@/lib/cn";
import { useFinePointer, usePrefersReducedMotion } from "@/lib/useMediaQuery";

type GlassCardProps = {
  children: ReactNode;
  className?: string;
  /** Maximum tilt in degrees while the pointer moves over the card. */
  tilt?: number;
  /** Lift on hover, in pixels. */
  lift?: number;
  as?: "div" | "article" | "li";
};

const tags = { div: motion.div, article: motion.article, li: motion.li } as const;

/**
 * Translucent card that lifts, tilts towards the pointer and carries a soft
 * accent glow under the cursor. Pointer effects switch off on touch devices
 * and for visitors who prefer reduced motion.
 */
export function GlassCard({ children, className, tilt = 4, lift = 4, as = "div" }: GlassCardProps) {
  const reduce = usePrefersReducedMotion();
  const finePointer = useFinePointer();
  const interactive = finePointer && !reduce;
  const Component = tags[as];

  // Pointer position as a fraction of the card (0..1) and in pixels.
  const fx = useMotionValue(0.5);
  const fy = useMotionValue(0.5);
  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const glow = useMotionValue(0);

  const spring = { stiffness: 220, damping: 22, mass: 0.6 };
  const rotateX = useSpring(useTransform(fy, [0, 1], [tilt, -tilt]), spring);
  const rotateY = useSpring(useTransform(fx, [0, 1], [-tilt, tilt]), spring);
  const glowOpacity = useSpring(glow, { stiffness: 180, damping: 26 });

  const spotlight = useMotionTemplate`radial-gradient(420px circle at ${px}px ${py}px, rgb(246 184 91 / 0.14), transparent 65%)`;
  const edge = useMotionTemplate`radial-gradient(260px circle at ${px}px ${py}px, rgb(246 184 91 / 0.55), rgb(240 100 126 / 0.25) 45%, transparent 75%)`;

  function handleMove(event: PointerEvent<HTMLElement>) {
    if (!interactive) return;
    const rect = event.currentTarget.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;
    px.set(x);
    py.set(y);
    fx.set(x / rect.width);
    fy.set(y / rect.height);
    glow.set(1);
  }

  function handleLeave() {
    fx.set(0.5);
    fy.set(0.5);
    glow.set(0);
  }

  return (
    <Component
      className={cn(
        "glass relative isolate rounded-card transition-colors duration-300 hover:border-white/15",
        className,
      )}
      style={
        interactive
          ? { rotateX, rotateY, transformPerspective: 1000, transformStyle: "preserve-3d" }
          : undefined
      }
      whileHover={interactive ? { y: -lift } : undefined}
      transition={{ type: "spring", stiffness: 260, damping: 24 }}
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
    >
      {interactive && (
        <>
          <motion.span
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 -z-10 rounded-[inherit]"
            style={{ backgroundImage: spotlight, opacity: glowOpacity }}
          />
          <motion.span
            aria-hidden="true"
            className="mask-ring pointer-events-none absolute -inset-px -z-10 rounded-[inherit] p-px"
            style={{ backgroundImage: edge, opacity: glowOpacity }}
          />
        </>
      )}
      {children}
    </Component>
  );
}
