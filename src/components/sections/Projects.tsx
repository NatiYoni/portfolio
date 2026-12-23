import { LuArrowUpRight } from "react-icons/lu";
import Image from "next/image";
import { projects, type Project } from "@/data/portfolio";

function ProjectLinks({ project }: { project: Project }) {
  return (
    <div className="project-links">
      {project.live && <a href={project.live} aria-label={`Open ${project.name} demo`}>Open demo <LuArrowUpRight className="arrow" aria-hidden="true" /></a>}
      <a href={project.repo} aria-label={`Read source for ${project.name}`}>Source <LuArrowUpRight className="arrow" aria-hidden="true" /></a>
    </div>
  );
}

export function Projects() {
  return (
    <section id="projects" className="page-width work-section" aria-labelledby="work-title">
      <h2 className="section-title" id="work-title">Selected work</h2>
      {projects.map((project) => project.featured && project.screenshot ? (
        <article className="lead-project" key={project.repo}>
          <div className="lead-text">
            <p className="micro">Inventory &amp; accounting</p>
            <h3>{project.name}</h3>
            <p>{project.description}</p>
            <ProjectLinks project={project} />
          </div>
          <a className="project-screen" href={project.live ?? project.repo} aria-label={`Explore ${project.name}`}>
            <Image src={project.screenshot.src} alt={project.screenshot.alt} width={1440} height={868} sizes="(min-width: 1000px) 650px, 92vw" />
          </a>
        </article>
      ) : (
        <details className="project-entry" key={project.repo}>
          <summary>
            <h3>{project.name}</h3>
            <span className="stack">{project.tech.slice(0, 3).join(" / ")}</span>
            <span className="expand" aria-hidden="true" />
          </summary>
          <div className="entry-body"><p>{project.description}</p><ProjectLinks project={project} /></div>
        </details>
      ))}
    </section>
  );
}
