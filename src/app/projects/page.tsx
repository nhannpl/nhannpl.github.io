import type { Metadata } from "next";
import { ProjectCard } from "@/components/project-card";
import { PROJECTS } from "@/core/constants";

export const metadata: Metadata = {
  title: "Selected Projects",
  description: "Selected full-stack, AI, public-data, and creative engineering projects by Nhan Nguyen.",
};

export default function ProjectsPage() {
  return (
    <main id="main-content" className="inner-page">
      <section className="page-hero section-shell">
        <span className="eyebrow" data-reveal>Project index / 2026</span>
        <h1 data-reveal>Selected systems.<br /><em>Real constraints.</em></h1>
        <div className="page-hero__footer" data-reveal>
          <p>Five projects spanning intelligent video, resilient AI, civic tools, creative machine learning, and enterprise full-stack development.</p>
          <span>05 case studies</span>
        </div>
      </section>
      <section className="section-shell project-index" aria-label="Project case studies">
        {PROJECTS.map((project, index) => <ProjectCard index={index} key={project.slug} project={project} />)}
      </section>
    </main>
  );
}
