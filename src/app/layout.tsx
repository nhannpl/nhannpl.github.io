import type { Metadata } from "next";
import { AmbientEffects } from "@/components/ambient-effects";
import { BootSequence } from "@/components/boot-sequence";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { ThemeProvider } from "@/components/theme-provider";
import { SITE } from "@/core/constants";
import "@/styles/globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://nhannpl.github.io"),
  title: {
    default: `${SITE.name} — Software Engineer & Full-stack Developer`,
    template: `%s — ${SITE.name}`,
  },
  description: SITE.bio,
  keywords: [
    "Nhan Nguyen",
    "software engineer Winnipeg",
    "full-stack developer",
    "Next.js developer",
    "ASP.NET developer",
    "Python developer",
    "AI engineer",
  ],
  authors: [{ name: SITE.name, url: SITE.github }],
  creator: SITE.name,
  openGraph: {
    title: `${SITE.name} — Software Engineer & Full-stack Developer`,
    description: SITE.shortBio,
    type: "website",
    locale: "en_CA",
    siteName: `${SITE.name} Portfolio`,
  },
  twitter: {
    card: "summary_large_image",
    title: `${SITE.name} — Software Engineer`,
    description: SITE.shortBio,
  },
};

const themeScript = `
  (() => {
    document.documentElement.classList.add('js');
    const valid = ['cyberpunk', 'cinematic', 'spatial', 'editorial'];
    const saved = localStorage.getItem('portfolio-theme');
    document.documentElement.dataset.theme = valid.includes(saved) ? saved : 'cyberpunk';
  })();
`;

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body id="top">
        <ThemeProvider>
          <a className="skip-link" href="#main-content">Skip to content</a>
          <AmbientEffects />
          <BootSequence />
          <SiteHeader />
          <div className="site-frame">
            {children}
            <SiteFooter />
          </div>
        </ThemeProvider>
      </body>
    </html>
  );
}
