import type { Transition, Variants } from "motion/react";

export const easeOutExpo = [0.16, 1, 0.3, 1] as const;

export const revealTransition: Transition = {
  duration: 0.6,
  ease: easeOutExpo,
};

/** Fade in while rising a little. Used for every scroll reveal on the page. */
export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 14 },
  visible: { opacity: 1, y: 0, transition: revealTransition },
};

/** Parent variant that staggers `fadeUp` children. */
export const stagger = (staggerChildren = 0.07, delayChildren = 0): Variants => ({
  hidden: {},
  visible: { transition: { staggerChildren, delayChildren } },
});

/** Word-by-word entrance for the hero name. */
export const wordRise: Variants = {
  hidden: { opacity: 0, y: "0.6em" },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: easeOutExpo },
  },
};

/** Vertical roll used by the rotating role line. */
export const roll: Variants = {
  enter: { opacity: 0, y: "60%", filter: "blur(6px)" },
  center: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 0.5, ease: easeOutExpo },
  },
  exit: {
    opacity: 0,
    y: "-60%",
    filter: "blur(6px)",
    transition: { duration: 0.35, ease: "easeIn" },
  },
};
