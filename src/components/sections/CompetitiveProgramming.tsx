import { LuArrowUpRight } from "react-icons/lu";
import { Icon } from "@/components/icons";
import { Section } from "@/components/layout/Section";
import { Counter } from "@/components/ui/Counter";
import { GlassCard } from "@/components/ui/GlassCard";
import { Reveal, RevealItem } from "@/components/ui/Reveal";
import { cpSection, platforms, practice } from "@/data/portfolio";

export function CompetitiveProgramming() {
  return (
    <Section id="competitive-programming" title={cpSection.title} lede={cpSection.lede}>
      <Reveal as="ul" className="grid gap-5 md:grid-cols-3" staggerChildren={0.1}>
        {platforms.map((platform) => (
          <RevealItem key={platform.name} as="li" className="min-w-0">
            <GlassCard as="article" className="flex h-full flex-col p-6 sm:p-7">
              <div className="flex items-center gap-3.5">
                <span className="glass flex size-11 shrink-0 items-center justify-center rounded-button text-text">
                  <Icon name={platform.icon} className="size-5" />
                </span>
                <div className="min-w-0">
                  <h3 className="type-heading text-lg text-text">{platform.name}</h3>
                  <p className="truncate font-mono text-sm text-muted">{platform.handle}</p>
                </div>
              </div>

              <p className="mt-5 mb-6 text-[0.95rem] leading-relaxed text-muted">{platform.summary}</p>

              {platform.stats.length > 0 && (
                <dl className="mt-auto grid grid-cols-3 gap-3 border-t border-white/6 pt-6">
                  {platform.stats.map((stat) => (
                    <div key={stat.label} className="flex flex-col-reverse gap-1">
                      <dt className="text-xs leading-snug text-muted">{stat.label}</dt>
                      <dd className="type-heading text-2xl text-text tabular-nums">
                        <Counter value={stat.value} suffix={stat.suffix} />
                      </dd>
                    </div>
                  ))}
                </dl>
              )}

              {platform.stats.length === 0 && platform.highlights && platform.highlights.length > 0 && (
                <ul className="mt-auto flex flex-wrap gap-2 border-t border-white/6 pt-6" aria-label="Highlights">
                  {platform.highlights.map((highlight) => (
                    <li key={highlight} className="rounded-full bg-white/6 px-2.5 py-1 text-xs font-medium text-text/80">
                      {highlight}
                    </li>
                  ))}
                </ul>
              )}

              <a
                href={platform.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 pt-7 text-sm font-medium text-text transition-colors duration-300 hover:text-honey"
              >
                <LuArrowUpRight className="size-4" aria-hidden="true" />
                {cpSection.handlesLabel}
                <span className="sr-only">
                  {" "}
                  on {platform.name} (opens in a new tab)
                </span>
              </a>
            </GlassCard>
          </RevealItem>
        ))}
      </Reveal>

      <Reveal className="mt-20">
        <h3 className="type-heading text-2xl text-text">{practice.title}</h3>
        <p className="mt-2 max-w-2xl text-muted">{practice.description}</p>
        <ul className="glass mt-7 divide-y divide-white/6 rounded-panel">
          {practice.repos.map((repo) => (
            <li key={repo.href} className="first:rounded-t-panel last:rounded-b-panel">
              <a
                href={repo.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex flex-col gap-3 rounded-[inherit] px-6 py-5 transition-colors duration-300 hover:bg-white/[0.04] sm:flex-row sm:items-center sm:gap-6"
              >
                <div className="min-w-0 flex-1">
                  <p className="font-medium text-text transition-colors duration-300 group-hover:text-honey">
                    {repo.name}
                    <span className="sr-only"> (opens in a new tab)</span>
                  </p>
                  <p className="mt-0.5 text-sm text-muted">{repo.description}</p>
                </div>
                <span className="w-fit rounded-full bg-white/6 px-2.5 py-1 text-xs font-medium text-text/80">
                  {repo.language}
                </span>
                <Icon name="github" className="hidden size-4 shrink-0 text-muted sm:block" />
              </a>
            </li>
          ))}
        </ul>
      </Reveal>
    </Section>
  );
}
