import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PROJECTS } from "@/core/constants";

export const dynamicParams = false;

export function generateStaticParams() {
  return PROJECTS.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const project = PROJECTS.find((item) => item.slug === slug);
  if (!project) return {};
  return {
    title: project.title,
    description: project.summary,
    openGraph: { title: `${project.title} — Nhan Nguyen`, description: project.summary },
  };
}

export default async function ProjectDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = PROJECTS.find((item) => item.slug === slug);
  if (!project) notFound();
  const currentIndex = PROJECTS.findIndex((item) => item.slug === slug);
  const nextProject = PROJECTS[(currentIndex + 1) % PROJECTS.length];

  return (
    <main id="main-content" className="inner-page project-detail" style={{ "--project-accent": project.accent } as React.CSSProperties}>
      <section className="project-hero section-shell">
        <Link className="back-link" href="/projects" data-reveal>← Project index</Link>
        <div className="project-hero__meta" data-reveal>
          <span>{project.category}</span><span>{project.year}</span><span>{project.status}</span>
        </div>
        <h1 data-reveal>{project.title}</h1>
        <p className="project-hero__summary" data-reveal>{project.summary}</p>
        <div className="project-hero__actions" data-reveal>
          <a className="button button--primary" href={project.githubUrl} rel="noreferrer" target="_blank">View source <span>↗</span></a>
          {project.liveUrl && <a className="button button--ghost" href={project.liveUrl} rel="noreferrer" target="_blank">Launch live demo <span>↗</span></a>}
        </div>
        <div className="project-stage" data-reveal data-visual={project.visual} aria-hidden="true">
          <div className="project-stage__grid" />
          <div className="project-stage__orb"><span>{project.title.slice(0, 2).toUpperCase()}</span></div>
          <div className="project-stage__ring project-stage__ring--one" />
          <div className="project-stage__ring project-stage__ring--two" />
          <span className="project-stage__label project-stage__label--one">SYSTEM / ACTIVE</span>
          <span className="project-stage__label project-stage__label--two">{project.kicker}</span>
        </div>
      </section>

      <section className="case-study section-shell section-pad">
        <div className="case-study__intro" data-reveal>
          <span className="section-number">01</span>
          <p>{project.description}</p>
        </div>
        <div className="case-study__grid">
          <article data-reveal><span>The challenge</span><h2>Untangle the complexity.</h2><p>{project.challenge}</p></article>
          <article data-reveal><span>The approach</span><h2>Design the system.</h2><p>{project.solution}</p></article>
          <article data-reveal><span>The outcome</span><h2>Make it useful.</h2><p>{project.outcome}</p></article>
        </div>
      </section>

      <section className="project-specs section-shell section-pad">
        <div className="project-specs__column" data-reveal>
          <span className="eyebrow">Core capabilities</span>
          <ul>{project.features.map((feature, index) => <li key={feature}><span>0{index + 1}</span>{feature}</li>)}</ul>
        </div>
        <div className="project-specs__column" data-reveal>
          <span className="eyebrow">Technology system</span>
          <ul>{project.technologies.map((technology, index) => <li key={technology}><span>0{index + 1}</span>{technology}</li>)}</ul>
        </div>
      </section>

      <section className="next-project section-shell section-pad" data-reveal>
        <span className="eyebrow">Next transmission</span>
        <Link href={`/projects/${nextProject.slug}`}>
          <span>{nextProject.kicker}</span>
          <strong>{nextProject.title}</strong>
          <i aria-hidden="true">↗</i>
        </Link>
      </section>
    </main>
  );
}
