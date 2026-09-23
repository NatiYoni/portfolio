import type { ReactNode } from "react";
import { cn } from "@/lib/cn";
import { Reveal } from "@/components/ui/Reveal";

type SectionProps = {
  id: string;
  title: string;
  lede: string;
  children: ReactNode;
  className?: string;
};

/** A page section with a left-aligned heading and one-sentence lede. */
export function Section({ id, title, lede, children, className }: SectionProps) {
  const headingId = `${id}-heading`;
  return (
    <section id={id} aria-labelledby={headingId} className={cn("py-24 sm:py-32", className)}>
      <div className="mx-auto w-full max-w-6xl px-6 sm:px-8">
        <Reveal className="mb-12 max-w-2xl sm:mb-16">
          <h2 id={headingId} className="type-heading text-[clamp(2rem,4.5vw,2.75rem)] text-text">
            {title}
          </h2>
          <p className="mt-3 text-lg text-muted">{lede}</p>
        </Reveal>
        {children}
      </div>
    </section>
  );
}
