import type { Metadata } from "next";
import { CopyEmail } from "@/components/copy-email";
import { SITE, SOCIAL_LINKS } from "@/core/constants";

export const metadata: Metadata = {
  title: "Contact",
  description: `Connect with ${SITE.name}, a software engineer and full-stack developer in Winnipeg.`,
};

export default function ContactPage() {
  return (
    <main id="main-content" className="inner-page contact-page">
      <section className="contact-hero section-shell">
        <span className="eyebrow" data-reveal>Contact / Open channel</span>
        <h1 data-reveal>Let’s make the next<br /><em>thing matter.</em></h1>
        <p data-reveal>
          Have an ambitious product, a difficult engineering problem, or a role where thoughtful execution matters? Send a signal.
        </p>
      </section>

      <section className="contact-grid section-shell section-pad">
        <article className="contact-primary" data-reveal>
          <span className="eyebrow">Direct line</span>
          <a href={`mailto:${SITE.email}`}>{SITE.email}<span>↗</span></a>
          <CopyEmail email={SITE.email} />
          <div className="contact-primary__pulse" aria-hidden="true"><i /><i /><i /></div>
        </article>
        <div className="contact-details">
          <article data-reveal><span>Base</span><strong>{SITE.location}</strong><p>{SITE.timezone}</p></article>
          <article data-reveal><span>Status</span><strong>Open to opportunities</strong><p>Full-stack, platform, and intelligent product teams.</p></article>
          <article data-reveal className="contact-socials">
            <span>Elsewhere</span>
            {SOCIAL_LINKS.slice(0, 2).map((link) => <a href={link.href} key={link.label} rel="noreferrer" target="_blank"><strong>{link.label}</strong><p>{link.handle}</p><i>↗</i></a>)}
          </article>
        </div>
      </section>
    </main>
  );
}
