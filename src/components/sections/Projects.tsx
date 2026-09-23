import { LuArrowUpRight } from "react-icons/lu";
import { Icon } from "@/components/icons";
import { Section } from "@/components/layout/Section";
import { GlassCard } from "@/components/ui/GlassCard";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { Reveal, RevealItem } from "@/components/ui/Reveal";
import { links, projects, projectsSection, type Project } from "@/data/portfolio";
import { cn } from "@/lib/cn";

const linkClass =
  "inline-flex items-center gap-2 text-sm font-medium text-text transition-colors duration-300 hover:text-honey";

function ProjectCard({ project }: { project: Project }) {
  return (
    <GlassCard as="article" className="flex h-full flex-col p-6 sm:p-7">
      <h3 className={cn("type-heading text-text", project.featured ? "text-2xl sm:text-[1.75rem]" : "text-xl")}>
        {project.name}
      </h3>
      <p className={cn("mt-3 leading-relaxed text-muted", project.featured ? "max-w-[60ch] text-base" : "text-[0.95rem]")}>
        {project.description}
      </p>
      <ul className="mt-5 flex flex-wrap gap-2" aria-label="Built with">
        {project.tech.map((tech) => (
          <li key={tech} className="rounded-full bg-white/6 px-2.5 py-1 text-xs font-medium text-text/80">
            {tech}
          </li>
        ))}
      </ul>
      <div className="mt-auto flex flex-wrap items-center gap-5 pt-7">
        <a href={project.repo} target="_blank" rel="noopener noreferrer" className={linkClass}>
          <Icon name="github" className="size-4" />
          Source
          <span className="sr-only">
            {" "}
            for {project.name} (opens in a new tab)
          </span>
        </a>
        {project.live && (
          <a href={project.live} target="_blank" rel="noopener noreferrer" className={linkClass}>
            <LuArrowUpRight className="size-4" aria-hidden="true" />
            Live site
            <span className="sr-only">
              {" "}
              for {project.name} (opens in a new tab)
            </span>
          </a>
        )}
      </div>
    </GlassCard>
  );
}

export function Projects() {
  return (
    <Section id="projects" title={projectsSection.title} lede={projectsSection.lede}>
      <Reveal as="ul" className="grid gap-5 md:grid-cols-2 lg:grid-cols-3" staggerChildren={0.08}>
        {projects.map((project) => (
          <RevealItem key={project.repo} as="li" className={cn("min-w-0", project.featured && "md:col-span-2")}>
            <ProjectCard project={project} />
          </RevealItem>
        ))}
      </Reveal>
      <Reveal className="mt-12 flex justify-center" delay={0.1}>
        <MagneticButton href={links.github} variant="secondary" external>
          <Icon name="github" className="size-[18px]" />
          {projectsSection.githubLabel}
        </MagneticButton>
      </Reveal>
    </Section>
  );
}
