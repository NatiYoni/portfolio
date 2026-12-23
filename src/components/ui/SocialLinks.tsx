import { Icon } from "@/components/icons";
import { socialLinks } from "@/data/portfolio";
import { cn } from "@/lib/cn";

type SocialLinksProps = {
  className?: string;
  size?: "sm" | "md";
};

/** Icon links to every public profile. Each link is labelled for screen readers. */
export function SocialLinks({ className, size = "md" }: SocialLinksProps) {
  return (
    <ul className={cn("flex flex-wrap items-center gap-2", className)}>
      {socialLinks.map((link) => (
        <li key={link.label}>
          <a
            href={link.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${link.label} (opens in a new tab)`}
            title={link.label}
            className={cn(
              "glass inline-flex items-center justify-center rounded-full text-muted transition-[color,border-color,background-color,transform] duration-300 hover:-translate-y-0.5 hover:border-white/20 hover:bg-white/[0.07] hover:text-text",
              size === "md" ? "size-11" : "size-10",
            )}
          >
            <Icon name={link.icon} className={size === "md" ? "size-[18px]" : "size-4"} />
          </a>
        </li>
      ))}
    </ul>
  );
}
