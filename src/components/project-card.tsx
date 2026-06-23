import Link from "next/link";
import type { Project } from "@/core/constants";

export function ProjectCard({ project, index }: { project: Project; index: number }) {
  return (
    <article
      className="project-card"
      data-reveal
      data-visual={project.visual}
      style={{ "--project-accent": project.accent, "--reveal-delay": `${(index % 3) * 80}ms` } as React.CSSProperties}
    >
      <Link className="project-card__link" href={`/projects/${project.slug}`} aria-label={`View ${project.title} case study`}>
        <div className="project-card__visual" aria-hidden="true">
          <div className="project-card__orb" />
          <div className="project-card__lines" />
          <span className="project-card__number">0{index + 1}</span>
          <span className="project-card__signal">{project.category}</span>
        </div>
        <div className="project-card__body">
          <div className="project-card__meta">
            <span>{project.kicker}</span>
            <span>{project.year}</span>
          </div>
          <h2>{project.title}</h2>
          <p>{project.summary}</p>
          <div className="project-card__footer">
            <ul aria-label="Technologies">
              {project.technologies.slice(0, 3).map((technology) => <li key={technology}>{technology}</li>)}
            </ul>
            <span className="arrow-link" aria-hidden="true">↗</span>
          </div>
        </div>
      </Link>
    </article>
  );
}
