import Link from "next/link";
import { ProjectCard } from "@/components/project-card";
import { PROJECTS, SITE, SKILLS, THEMES } from "@/core/constants";

export default function Home() {
  return (
    <main id="main-content">
      <section className="hero section-shell" aria-labelledby="hero-title">
        <div className="hero__copy">
          <p className="eyebrow hero__eyebrow" data-reveal>{SITE.eyebrow}</p>
          <h1 id="hero-title" data-reveal style={{ "--reveal-delay": "70ms" } as React.CSSProperties}>
            <span>I engineer</span>
            <span className="hero__focus" data-text="digital systems">digital systems</span>
            <span>with a pulse.</span>
          </h1>
          <p className="hero__lede" data-reveal style={{ "--reveal-delay": "140ms" } as React.CSSProperties}>
            {SITE.bio}
          </p>
          <div className="hero__actions" data-reveal style={{ "--reveal-delay": "210ms" } as React.CSSProperties}>
            <Link className="button button--primary magnetic" href="/projects">
              Explore selected work <span aria-hidden="true">↗</span>
            </Link>
            <Link className="button button--ghost magnetic" href="/contact">
              Start a conversation
            </Link>
          </div>
        </div>

        <div className="hero-system" data-reveal style={{ "--reveal-delay": "180ms" } as React.CSSProperties} aria-label="Portfolio system status">
          <div className="hero-system__topline">
            <span>NHAN.OS</span><span>ONLINE</span>
          </div>
          <div className="hero-system__core" aria-hidden="true">
            <div className="hero-system__orbit hero-system__orbit--one" />
            <div className="hero-system__orbit hero-system__orbit--two" />
            <div className="hero-system__sphere"><span>NN</span></div>
            <span className="hero-system__label hero-system__label--one">BUILD</span>
            <span className="hero-system__label hero-system__label--two">THINK</span>
            <span className="hero-system__label hero-system__label--three">SHIP</span>
          </div>
          <div className="hero-system__metrics">
            <div><strong>05</strong><span>Selected systems</span></div>
            <div><strong>04</strong><span>Interface modes</span></div>
            <div><strong>100%</strong><span>Curiosity driven</span></div>
          </div>
        </div>

        <div className="scroll-cue" aria-hidden="true"><span>Scroll to inspect</span><i /></div>
      </section>

      <div className="signal-strip" aria-hidden="true">
        <div>
          {["FULL-STACK SYSTEMS", "AI INTEGRATION", "CREATIVE ENGINEERING", "PUBLIC DATA", "HUMAN-CENTERED UI", "FULL-STACK SYSTEMS", "AI INTEGRATION"].map((item, index) => (
            <span key={`${item}-${index}`}>{item}<i>✦</i></span>
          ))}
        </div>
      </div>

      <section className="manifesto section-shell section-pad" aria-labelledby="manifesto-title">
        <div className="section-index" data-reveal><span>01</span><span>Operating principle</span></div>
        <div className="manifesto__content">
          <h2 id="manifesto-title" data-reveal>
            Complex underneath.<br />Clear where it counts.
          </h2>
          <div className="manifesto__copy" data-reveal>
            <p>{SITE.shortBio}</p>
            <p>
              My work sits where product thinking meets engineering depth: dependable APIs,
              expressive interfaces, intelligent automation, and systems designed to evolve.
            </p>
          </div>
        </div>
      </section>

      <section className="selected-work section-shell section-pad" aria-labelledby="work-title">
        <div className="section-heading" data-reveal>
          <div>
            <span className="eyebrow">02 / Selected work</span>
            <h2 id="work-title">Systems with range.</h2>
          </div>
          <Link className="text-link" href="/projects">View project index <span>↗</span></Link>
        </div>
        <div className="project-grid">
          {PROJECTS.map((project, index) => <ProjectCard index={index} key={project.slug} project={project} />)}
        </div>
      </section>

      <section className="capabilities section-shell section-pad" aria-labelledby="skills-title">
        <div className="section-index" data-reveal><span>03</span><span>Capabilities</span></div>
        <div className="capabilities__header">
          <h2 id="skills-title" data-reveal>Built across the stack.</h2>
          <p data-reveal>Ten practical capabilities for shipping modern products from concept to production.</p>
        </div>
        <ol className="skill-list">
          {SKILLS.map((skill) => (
            <li data-reveal key={skill.name}>
              <span>{skill.index}</span><strong>{skill.name}</strong><p>{skill.detail}</p><i aria-hidden="true">↗</i>
            </li>
          ))}
        </ol>
      </section>

      <section className="theme-lab section-shell section-pad" aria-labelledby="themes-title">
        <div className="section-heading" data-reveal>
          <div>
            <span className="eyebrow">04 / Interface laboratory</span>
            <h2 id="themes-title">One portfolio.<br />Four realities.</h2>
          </div>
          <p>Use the interface control in the navigation. Every mode changes the atmosphere, typography, motion, and spatial language—not the content.</p>
        </div>
        <div className="theme-lab__grid">
          {THEMES.map((theme, index) => (
            <article data-reveal key={theme.id} style={{ "--theme-card-accent": theme.accent, "--reveal-delay": `${index * 70}ms` } as React.CSSProperties}>
              <span>0{index + 1}</span>
              <div className="theme-lab__swatch"><i /><i /><i /></div>
              <h3>{theme.label}</h3>
              <p>{theme.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="home-cta section-shell section-pad" aria-labelledby="cta-title">
        <div className="home-cta__panel" data-reveal>
          <span className="eyebrow">Open channel</span>
          <h2 id="cta-title">Have a hard problem<br />worth solving?</h2>
          <p>I’m interested in thoughtful products, ambitious engineering, and teams that care about the details.</p>
          <Link className="button button--primary magnetic" href="/contact">Let’s build something <span>↗</span></Link>
          <div className="home-cta__signal" aria-hidden="true"><i /><i /><i /></div>
        </div>
      </section>
    </main>
  );
}
