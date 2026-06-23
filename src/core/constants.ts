export const SITE = {
  name: "Nhan Nguyen",
  initials: "NN",
  roles: ["Software Engineer", "Full-stack Developer"],
  eyebrow: "Winnipeg-based engineer · Available for ambitious teams",
  bio: "Software engineer and full-stack developer based in Winnipeg, building intelligent, reliable products across web, AI, data, and cloud—from real-time computer vision systems to public-data tools and interactive experiences.",
  shortBio:
    "I turn complex systems into fast, thoughtful products people can actually use.",
  email: "nhannpl.github.io@gmail.com",
  location: "Winnipeg, Manitoba",
  timezone: "America/Winnipeg (Central Time)",
  github: "https://github.com/nhannpl",
  linkedin: "https://www.linkedin.com/in/nhannpl",
  repository: "https://github.com/nhannpl/nhannpl.github.io",
} as const;

export const NAVIGATION = [
  { label: "Home", href: "/" },
  { label: "Projects", href: "/projects" },
  { label: "Contact", href: "/contact" },
] as const;

export const THEMES = [
  {
    id: "cyberpunk",
    label: "Cyberpunk",
    shortLabel: "CYBR",
    description: "Electric grids, signal noise, and high-contrast neon.",
    accent: "#56f2d6",
  },
  {
    id: "cinematic",
    label: "Cinematic",
    shortLabel: "CINE",
    description: "Monochrome drama, soft light, and filmic motion.",
    accent: "#f1ad63",
  },
  {
    id: "spatial",
    label: "3D Spatial",
    shortLabel: "3D",
    description: "Depth, glass, atmospheric particles, and perspective.",
    accent: "#9d8cff",
  },
  {
    id: "editorial",
    label: "Editorial",
    shortLabel: "EDIT",
    description: "Warm paper, sharp typography, and restrained luxury.",
    accent: "#9a4d2e",
  },
] as const;

export type ThemeId = (typeof THEMES)[number]["id"];

export const SKILLS = [
  { name: "TypeScript", detail: "Type-safe product engineering", index: "01" },
  { name: "React & Next.js", detail: "Modern web applications", index: "02" },
  { name: "C# & ASP.NET Core", detail: "Enterprise backends and APIs", index: "03" },
  { name: "Python & FastAPI", detail: "AI and data services", index: "04" },
  { name: "Angular", detail: "Structured frontend systems", index: "05" },
  { name: "REST & Microservices", detail: "Scalable service design", index: "06" },
  { name: "SQL & Entity Framework", detail: "Reliable data foundations", index: "07" },
  { name: "Docker & Kubernetes", detail: "Portable cloud delivery", index: "08" },
  { name: "AI & Computer Vision", detail: "Intelligent product features", index: "09" },
  { name: "Testing & CI/CD", detail: "Confident, repeatable releases", index: "10" },
] as const;

export type Project = {
  slug: string;
  title: string;
  kicker: string;
  summary: string;
  description: string;
  challenge: string;
  solution: string;
  outcome: string;
  year: string;
  category: string;
  status: string;
  githubUrl: string;
  liveUrl?: string;
  technologies: readonly string[];
  features: readonly string[];
  visual: "vision" | "abyss" | "city" | "emotion" | "insurance";
  accent: string;
};

export const PROJECTS: readonly Project[] = [
  {
    slug: "deepbleep",
    title: "DeepBleep",
    kicker: "Real-time AI moderation",
    summary:
      "A computer-vision engine that anonymizes faces, detects sensitive content, and processes live video through a scalable Python pipeline.",
    description:
      "DeepBleep explores what high-speed, privacy-aware visual moderation looks like when detection, processing, streaming, and operator feedback work as one system.",
    challenge:
      "Real-time video moderation has to balance inference accuracy, frame throughput, privacy, and a clear operator experience without turning the pipeline into a monolith.",
    solution:
      "A modular FastAPI and OpenCV architecture separates capture, inference, processing, and streaming. Multiple processing modes support privacy workflows and security-focused visual enhancement.",
    outcome:
      "The result is an extensible foundation for face anonymization, NSFW moderation, threat profiles, offline processing, and live MJPEG monitoring.",
    year: "2026",
    category: "AI / Computer Vision",
    status: "Active",
    githubUrl: "https://github.com/nhannpl/DeepBleep",
    technologies: ["Python", "FastAPI", "OpenCV", "MediaPipe", "NudeNet", "Pytest"],
    features: [
      "Real-time face and sensitive-content anonymization",
      "Privacy and security processing modes",
      "FastAPI MJPEG streaming endpoint",
      "Configurable, testable inference pipeline",
    ],
    visual: "vision",
    accent: "#57f2c9",
  },
  {
    slug: "darkgravity",
    title: "DarkGravity",
    kicker: "Multi-provider AI ecosystem",
    summary:
      "An end-to-end horror discovery platform that ingests stories, analyzes them across multiple LLM providers, and presents them through an immersive reader.",
    description:
      "DarkGravity combines data ingestion, multi-model analysis, scoring, search, and a premium reading interface into a cleanly separated full-stack system.",
    challenge:
      "Content arrives from different sources and needs dependable AI analysis even when individual providers are unavailable, rate-limited, or inconsistent.",
    solution:
      "Independent crawler, analyzer, API, domain, and web projects use clean architecture. A failover engine coordinates Gemini, OpenAI, DeepSeek, and Mistral while SQL Server persists analysis results.",
    outcome:
      "A dockerized platform that demonstrates resilient AI integration, background processing, full-stack architecture, and experience-led frontend design.",
    year: "2026",
    category: "Full-stack / AI",
    status: "Active",
    githubUrl: "https://github.com/nhannpl/DarkGravity",
    technologies: ["C#", ".NET", "Angular", "SQL Server", "Semantic Kernel", "Docker"],
    features: [
      "Reddit and YouTube content ingestion",
      "Multi-LLM failover analysis engine",
      "AI-generated scoring and qualitative analysis",
      "Immersive responsive reader experience",
    ],
    visual: "abyss",
    accent: "#be77ff",
  },
  {
    slug: "winnipeg-city-mcp",
    title: "Winnipeg City MCP",
    kicker: "Civic intelligence for AI",
    summary:
      "An MCP server connecting AI assistants to live Winnipeg Transit arrivals, trip planning, nearby stops, and city 311 service data.",
    description:
      "Winnipeg City MCP turns fragmented public data into focused tools an AI assistant can call naturally, helping people understand and navigate their city.",
    challenge:
      "Transit schedules, location search, multi-stop planning, and civic reports expose different data shapes and timing constraints that are difficult for assistants to consume directly.",
    solution:
      "A Python MCP server normalizes Winnipeg Transit and city open-data APIs into seven purpose-built tools with time-aware routing and location context.",
    outcome:
      "A locally useful AI integration that demonstrates protocol design, external API orchestration, structured tool contracts, and public-data product thinking.",
    year: "2026",
    category: "MCP / Public Data",
    status: "Active",
    githubUrl: "https://github.com/nhannpl/wpg-city-mcp",
    technologies: ["Python", "MCP", "Transit APIs", "Open Data", "Claude Desktop"],
    features: [
      "Live bus arrival and commute status tools",
      "Single and multi-stop trip planning",
      "Nearby stop discovery",
      "Neighborhood and 311 issue exploration",
    ],
    visual: "city",
    accent: "#48b7ff",
  },
  {
    slug: "happy-flappy",
    title: "Happy Flappy",
    kicker: "Emotion-controlled browser game",
    summary:
      "A webcam-powered Flappy Bird experiment where smiles increase jump power and sadness makes gravity stronger—all processed locally in the browser.",
    description:
      "Happy Flappy makes machine learning tangible by turning facial-expression inference into a playful game mechanic with immediate visual feedback.",
    challenge:
      "Webcam inference, game physics, animation, and user feedback all need to remain responsive while keeping the experience understandable and privacy-conscious.",
    solution:
      "React coordinates the interface while TensorFlow.js and face-api.js process facial expressions locally. Canvas handles the game loop, collisions, scoring, and responsive rendering.",
    outcome:
      "A memorable live demo that connects browser APIs, client-side ML, creative interaction design, and accessible privacy messaging.",
    year: "2026",
    category: "Creative Development",
    status: "Live",
    githubUrl: "https://github.com/nhannpl/Happy-Flappy",
    liveUrl: "https://nhannpl.github.io/Happy-Flappy/",
    technologies: ["React", "JavaScript", "TensorFlow.js", "face-api.js", "Canvas", "Webcam API"],
    features: [
      "Expression-driven jump and gravity mechanics",
      "Local real-time webcam processing",
      "Live emotion and power feedback",
      "Adjustable difficulty and score tracking",
    ],
    visual: "emotion",
    accent: "#ffd84a",
  },
  {
    slug: "speedone",
    title: "SpeedOne",
    kicker: "Full-stack insurance platform",
    summary:
      "A Manitoba-focused insurance quote application implementing Driver Safety Rating logic with a modern Angular and ASP.NET Core stack.",
    description:
      "SpeedOne translates complex insurance rules into a clear quote journey backed by a maintainable enterprise-style architecture.",
    challenge:
      "Insurance pricing combines driver, vehicle, experience, and discount factors that need deterministic calculation and a low-friction user flow.",
    solution:
      "An Angular frontend captures quote inputs while an ASP.NET Core API applies MPI-inspired DSR logic. Entity Framework and SQLite provide a clean persistence layer.",
    outcome:
      "A practical full-stack system showing business-rule modeling, API boundaries, database integration, and responsive form design.",
    year: "2026",
    category: "Enterprise Full-stack",
    status: "Active",
    githubUrl: "https://github.com/nhannpl/SpeedOne",
    technologies: ["Angular", "TypeScript", "C#", "ASP.NET Core", "Entity Framework", "SQLite"],
    features: [
      "MPI-inspired Driver Safety Rating logic",
      "Real-time quote generation",
      "Clean backend service architecture",
      "Persistent quote data with Entity Framework",
    ],
    visual: "insurance",
    accent: "#ff7657",
  },
] as const;

export const SOCIAL_LINKS = [
  { label: "GitHub", href: SITE.github, handle: "@nhannpl" },
  { label: "LinkedIn", href: SITE.linkedin, handle: "/in/nhannpl" },
  { label: "Email", href: `mailto:${SITE.email}`, handle: SITE.email },
] as const;

export const PORTFOLIO_DATA = {
  personalInfo: {
    name: SITE.name,
    role: SITE.roles.join(" · "),
    bio: SITE.bio,
  },
  socialLinks: SOCIAL_LINKS,
  projects: PROJECTS,
  skills: SKILLS,
} as const;
