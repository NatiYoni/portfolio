import { SocialLinks } from "@/components/ui/SocialLinks";
import { footer, person } from "@/data/portfolio";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-white/6">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-8 px-6 py-14 sm:px-8">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="type-heading max-w-md text-xl text-text sm:text-2xl">{person.tagline}</p>
          <SocialLinks size="sm" />
        </div>
        <div className="flex flex-col gap-2 text-sm text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {person.name}. {footer.builtWith}
          </p>
          <a
            href={footer.sourceHref}
            target="_blank"
            rel="noopener noreferrer"
            className="w-fit transition-colors duration-300 hover:text-honey"
          >
            {footer.sourceLabel}
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
        </div>
      </div>
    </footer>
  );
}
