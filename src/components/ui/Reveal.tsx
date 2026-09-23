"use client";

import { motion, type Variants } from "motion/react";
import type { ReactNode } from "react";
import { fadeUp, revealTransition, stagger } from "@/lib/motion";
import { usePrefersReducedMotion } from "@/lib/useMediaQuery";

const tags = {
  div: motion.div,
  section: motion.section,
  ul: motion.ul,
  li: motion.li,
  p: motion.p,
  article: motion.article,
} as const;

type Tag = keyof typeof tags;

type RevealProps = {
  children: ReactNode;
  className?: string;
  as?: Tag;
  /** Delay before this element (or its first child) starts, in seconds. */
  delay?: number;
  /** When set, children using `RevealItem` are staggered by this many seconds. */
  staggerChildren?: number;
  variants?: Variants;
  id?: string;
};

/**
 * Fades content in when it scrolls into view. Renders static markup when the
 * visitor prefers reduced motion.
 */
export function Reveal({
  children,
  className,
  as = "div",
  delay = 0,
  staggerChildren,
  variants,
  id,
}: RevealProps) {
  const reduce = usePrefersReducedMotion();
  const Component = tags[as];
  const resolved =
    variants ??
    (staggerChildren !== undefined
      ? stagger(staggerChildren, delay)
      : {
          hidden: fadeUp.hidden,
          visible: { opacity: 1, y: 0, transition: { ...revealTransition, delay } },
        });

  if (reduce) {
    const Static = as;
    return (
      <Static className={className} id={id}>
        {children}
      </Static>
    );
  }

  return (
    <Component
      id={id}
      className={className}
      variants={resolved}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "0px 0px -12% 0px" }}
    >
      {children}
    </Component>
  );
}

type RevealItemProps = {
  children: ReactNode;
  className?: string;
  as?: Tag;
  variants?: Variants;
};

/** A child of a staggered `Reveal`. */
export function RevealItem({ children, className, as = "div", variants = fadeUp }: RevealItemProps) {
  const reduce = usePrefersReducedMotion();
  const Component = tags[as];

  if (reduce) {
    const Static = as;
    return <Static className={className}>{children}</Static>;
  }

  return (
    <Component className={className} variants={variants}>
      {children}
    </Component>
  );
}
