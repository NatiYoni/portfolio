import { Icon } from "@/components/icons";
import { Section } from "@/components/layout/Section";
import { CopyButton } from "@/components/ui/CopyButton";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { Reveal, RevealItem } from "@/components/ui/Reveal";
import { contact, person } from "@/data/portfolio";

export function Contact() {
  return (
    <Section id="contact" title={contact.title} lede={contact.lede}>
      <Reveal className="glass rounded-panel px-6 py-8 sm:px-10 sm:py-12">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-7">
            <p className="text-sm text-muted">Email</p>
            <p className="mt-2 break-all text-[clamp(1.35rem,3.2vw,2rem)] font-semibold tracking-tight text-text">
              {person.email}
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <MagneticButton href={`mailto:${person.email}`} variant="primary">
                <Icon name="mail" className="size-[18px]" />
                {contact.emailCta}
              </MagneticButton>
              <CopyButton text={person.email} label={contact.copyLabel} copiedLabel={contact.copiedLabel} />
            </div>
          </div>

          <Reveal as="ul" className="grid gap-3 sm:grid-cols-3 lg:col-span-5 lg:grid-cols-1" staggerChildren={0.08} delay={0.15}>
            {contact.channels.map((channel) => (
              <RevealItem key={channel.href} as="li">
                <a
                  href={channel.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center gap-4 rounded-card border border-white/6 bg-white/[0.02] px-4 py-3.5 transition-colors duration-300 hover:border-white/14 hover:bg-white/[0.05]"
                >
                  <span className="glass flex size-10 shrink-0 items-center justify-center rounded-button text-text transition-colors duration-300 group-hover:text-honey">
                    <Icon name={channel.icon} className="size-[18px]" />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-xs text-muted">{channel.label}</span>
                    <span className="block truncate font-medium text-text">{channel.value}</span>
                  </span>
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              </RevealItem>
            ))}
          </Reveal>
        </div>
      </Reveal>
    </Section>
  );
}
