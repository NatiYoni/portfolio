import { Aurora } from "@/components/layout/Aurora";
import { JudgeCard } from "@/components/hero/JudgeCard";
import { hero, person } from "@/data/portfolio";

export function Hero() {
  return (
    <section id="hero" aria-labelledby="hero-title" className="relative isolate overflow-hidden pt-28 pb-12 sm:pt-36 sm:pb-20">
      <Aurora />
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-6 sm:px-8 lg:grid-cols-12">
        <div className="min-w-0 lg:col-span-7">
          <h1 id="hero-title" className="type-display max-w-[8ch] text-[clamp(3.5rem,9vw,7rem)] text-text">
            {person.name}
          </h1>
          <p className="mt-6 max-w-[28ch] text-2xl leading-tight font-medium text-honey sm:text-3xl">{hero.role}</p>
          <p className="mt-4 max-w-[48ch] text-lg text-muted">{hero.intro}</p>
          <div className="mt-7 flex flex-wrap items-center gap-6">
            <a href={hero.primaryCta.href} className="rounded-button bg-honey px-5 py-3 font-semibold text-ink hover:brightness-110">
              {hero.primaryCta.label}
            </a>
            <a href={hero.secondaryCta.href} className="py-3 font-medium text-text underline decoration-honey underline-offset-4">
              {hero.secondaryCta.label}
            </a>
          </div>
        </div>
        <div className="min-w-0 lg:col-span-5">
          <JudgeCard startDelay={0} />
        </div>
      </div>
    </section>
  );
}
