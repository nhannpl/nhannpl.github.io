import Link from "next/link";
import { SITE, SOCIAL_LINKS } from "@/core/constants";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="site-footer__inner">
        <div>
          <span className="eyebrow">End of transmission</span>
          <p>Designed and engineered by {SITE.name}.</p>
        </div>
        <div className="site-footer__links">
          {SOCIAL_LINKS.map((link) => (
            <a href={link.href} key={link.label} rel={link.href.startsWith("http") ? "noreferrer" : undefined} target={link.href.startsWith("http") ? "_blank" : undefined}>
              {link.label}
            </a>
          ))}
          <Link href="#top">Back to top ↑</Link>
        </div>
        <span className="site-footer__year">© {new Date().getFullYear()}</span>
      </div>
    </footer>
  );
}
