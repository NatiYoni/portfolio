"use client";

import { motion } from "motion/react";
import { Aurora } from "@/components/layout/Aurora";
import { JudgeCard } from "@/components/hero/JudgeCard";
import { RoleRotator } from "@/components/hero/RoleRotator";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { SocialLinks } from "@/components/ui/SocialLinks";
import { hero, person } from "@/data/portfolio";
import { easeOutExpo, stagger, wordRise } from "@/lib/motion";

// One page-load sequence: name, role, intro, actions, then the judge card.
// Reduced-motion visitors get fades only (see MotionProvider).
const enter = (delay: number) => ({
  initial: { opacity: 0, y: 14 },
  animate: { opacity: 1, y: 0 },
  transition: { delay, duration: 0.7, ease: easeOutExpo },
});

const nameStagger = stagger(0.12, 0.1);

export function Hero() {
  return (
    <section id="hero" className="relative isolate overflow-hidden pt-36 pb-20 sm:pt-44 sm:pb-28">
      <Aurora />
      <div className="mx-auto grid w-full max-w-6xl gap-14 px-6 sm:px-8 lg:grid-cols-12 lg:items-center lg:gap-10">
        <div className="lg:col-span-7">
          <motion.h1
            className="type-display text-[clamp(3.25rem,10vw,7rem)] text-text"
            variants={nameStagger}
            initial="hidden"
            animate="visible"
          >
            {[person.firstName, person.lastName].map((word) => (
              <span key={word} className="block overflow-hidden pb-[0.08em]">
                <motion.span className="block" variants={wordRise}>
                  {word}
                </motion.span>
              </span>
            ))}
          </motion.h1>

          <motion.div {...enter(0.55)}>
            <RoleRotator
              roles={hero.roles}
              startDelay={1.6}
              className="type-heading mt-6 text-[clamp(1.25rem,5.5vw,2.25rem)]"
            />
          </motion.div>

          <motion.p className="mt-6 max-w-[34rem] text-lg text-muted" {...enter(0.7)}>
            {hero.intro}
          </motion.p>

          <motion.div className="mt-9 flex flex-wrap items-center gap-3" {...enter(0.85)}>
            <MagneticButton href={hero.primaryCta.href}>{hero.primaryCta.label}</MagneticButton>
            <MagneticButton href={hero.secondaryCta.href} variant="secondary">
              {hero.secondaryCta.label}
            </MagneticButton>
          </motion.div>

          <motion.div className="mt-9" {...enter(1)}>
            <SocialLinks />
          </motion.div>
        </div>

        <motion.div
          className="lg:col-span-5"
          initial={{ opacity: 0, y: 28, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ delay: 0.6, duration: 0.9, ease: easeOutExpo }}
        >
          <JudgeCard startDelay={1.5} />
        </motion.div>
      </div>
    </section>
  );
}
