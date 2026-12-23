import Image from "next/image";
import { LuArrowUpRight } from "react-icons/lu";
import { Icon } from "@/components/icons";
import { Section } from "@/components/layout/Section";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { links, projects, projectsSection, type Project } from "@/data/portfolio";
import { cn } from "@/lib/cn";

const linkClass =
  "inline-flex min-h-11 items-center gap-2 text-sm font-medium text-text transition-colors duration-300 hover:text-honey";

function ProjectCard({ project }: { project: Project }) {
  return (
    <article className={cn("grid h-full overflow-hidden rounded-card border border-white/12 bg-ink-2", project.screenshot && "lg:grid-cols-[0.85fr_1.15fr]")}>
      <div className="flex min-w-0 flex-col p-6 sm:p-8">
        <h3 className={cn("type-heading text-text", project.featured ? "text-3xl sm:text-4xl" : "text-xl")}>
          {project.name}
        </h3>
        <p className={cn("mt-3 leading-relaxed text-muted", project.featured ? "max-w-[60ch] text-base" : "text-[0.95rem]")}>
          {project.description}
        </p>
        <ul className="mt-5 flex flex-wrap gap-2" aria-label="Built with">
          {project.tech.map((tech) => (
            <li key={tech} className="rounded border border-white/12 px-2 py-1 font-mono text-xs text-muted">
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
      </div>
      {project.screenshot && (
        <div className="relative aspect-video self-center bg-ink-3 lg:aspect-auto lg:h-full lg:min-h-64">
          <Image src={project.screenshot.src} alt={project.screenshot.alt} fill unoptimized sizes="(min-width: 768px) 50vw, 90vw" className="object-contain p-3 sm:p-5" />
        </div>
      )}
    </article>
  );
}

export function Projects() {
  return (
    <Section id="projects" title={projectsSection.title} lede={projectsSection.lede}>
      <ul className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {projects.map((project) => (
          <li key={project.repo} className={cn("min-w-0", project.featured && "md:col-span-full")}>
            <ProjectCard project={project} />
          </li>
        ))}
      </ul>
      <div className="mt-12 flex justify-center">
        <MagneticButton href={links.github} variant="secondary" external>
          <Icon name="github" className="size-[18px]" />
          {projectsSection.githubLabel}
        </MagneticButton>
      </div>
    </Section>
  );
}
