import { Section } from "@/components/layout/Section";
import { Reveal, RevealItem } from "@/components/ui/Reveal";
import { about } from "@/data/portfolio";

export function About() {
  return (
    <Section id="about" title={about.title} lede={about.lede}>
      <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
        <Reveal className="space-y-6 lg:col-span-7" staggerChildren={0.1}>
          {about.paragraphs.map((paragraph) => (
            <RevealItem key={paragraph.slice(0, 24)} as="p" className="max-w-[62ch] text-[1.0625rem] leading-[1.7] text-text/85">
              {paragraph}
            </RevealItem>
          ))}
        </Reveal>

        <Reveal className="lg:col-span-5" delay={0.15}>
          <dl className="glass rounded-panel divide-y divide-white/6 px-7 py-2">
            {about.facts.map((fact) => (
              <div key={fact.label} className="grid gap-1 py-5 sm:grid-cols-[7.5rem_1fr] sm:gap-4">
                <dt className="text-sm text-muted">{fact.label}</dt>
                <dd className="font-medium text-text">{fact.value}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </Section>
  );
}
