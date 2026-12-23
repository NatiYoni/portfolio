import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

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
    <section id={id} aria-labelledby={headingId} className={cn("border-t border-white/10 py-14 sm:py-20", className)}>
      <div className="mx-auto w-full max-w-6xl px-6 sm:px-8">
        <header className="mb-8 grid gap-3 sm:mb-10 md:grid-cols-2 md:items-end md:gap-10">
          <h2 id={headingId} className="type-heading text-[clamp(2rem,4.5vw,2.75rem)] text-text">
            {title}
          </h2>
          <p className="max-w-[50ch] text-base leading-relaxed text-muted">{lede}</p>
        </header>
        {children}
      </div>
    </section>
  );
}
