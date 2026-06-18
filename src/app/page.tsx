import { PORTFOLIO_DATA } from "@/core/constants";

export default function Home() {
  return (
    <main className="main-content">
      <div className="container" style={{ marginTop: '10vh', textAlign: 'center' }}>
        <h1 style={{ fontSize: '3rem', marginBottom: '1rem', color: 'var(--accent-color)' }}>
          {PORTFOLIO_DATA.personalInfo.name}
        </h1>
        <h2 style={{ fontSize: '1.5rem', color: 'var(--text-secondary)' }}>
          {PORTFOLIO_DATA.personalInfo.role}
        </h2>
        <p style={{ marginTop: '2rem', maxWidth: '600px', margin: '2rem auto' }}>
          {PORTFOLIO_DATA.personalInfo.bio}
        </p>
      </div>
    </main>
  );
}
