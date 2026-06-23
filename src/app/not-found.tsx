import Link from "next/link";

export default function NotFound() {
  return (
    <main id="main-content" className="not-found section-shell">
      <span className="eyebrow">Signal lost / 404</span>
      <strong aria-hidden="true">404</strong>
      <h1>This route left the system.</h1>
      <p>The page may have moved, changed shape, or never existed in this reality.</p>
      <Link className="button button--primary" href="/">Return home <span>↗</span></Link>
    </main>
  );
}
