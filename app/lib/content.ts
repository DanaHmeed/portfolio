export interface Project {
  readonly slug: string;
  readonly title: string;
  readonly year: string;
  readonly category: string;
  readonly summary: string;
  readonly detail: string;
  readonly technologies: readonly string[];
  readonly sourceUrl?: string;
  readonly liveUrl?: string;
  readonly image: { readonly src: string; readonly alt: string; readonly width: number; readonly height: number };
}

export const profile = {
  name: "Dana Hmeed",
  role: "Software Engineer",
  email: "danahmeed44@gmail.com",
  github: "https://github.com/DanaHmeed",
  linkedin: "https://www.linkedin.com/in/dana-hmeed",
  resume:
    "https://drive.google.com/file/d/1TvTgiM38Z5o_vg_fheh7WNf9KViYe6fB/view?usp=sharing",
  introduction:
    "I design and engineer dependable web products—from typed interfaces to data-rich systems and AI-assisted workflows.",
  about:
    "I’m a software engineer based in Palestine. Over the past two years, I’ve worked across front-end and full-stack development, following features from the first screen to the database.",
} as const;

export const projects: readonly Project[] = [
  {
    slug: "evenza",
    title: "Evenza",
    year: "2026",
    category: "Full-stack event operations",
    summary:
      "One platform for organizers, attendees, and administrators to run the complete event lifecycle.",
    detail:
      "Role-based dashboards connect event discovery, payment, access control, and check-in without splitting operations across disconnected tools.",
    technologies: [
      "Next.js",
      "TypeScript",
      "PostgreSQL",
      "Prisma",
      "Clerk",
      "Stripe",
      "Cloudinary",
      "Groq",
    ],
    sourceUrl:
      "https://github.com/DanaHmeed/Evenza-Enterprise-Event-Management-Operations-for-Organizations",
    liveUrl: "https://evenza-platform.vercel.app/",
    image: { src: "/projects/evenza.webp", alt: "Evenza event management platform interface", width: 1917, height: 872 },
  },
  {
    slug: "quotacore",
    title: "QuotaCore",
    year: "2026",
    category: "Usage metering & quota service",
    summary:
      "A backend service that meters usage and enforces shared account quotas alongside individual user limits.",
    detail:
      "PostgreSQL transactions and row locks keep quota checks atomic under concurrent requests. Idempotent retries prevent double counting, while account isolation, custom plans, and load tests protect correctness.",
    technologies: ["TypeScript", "Node.js", "Express", "PostgreSQL", "Docker", "Vitest", "Supertest"],
    sourceUrl: "https://github.com/DanaHmeed/QuotaCore",
    image: { src: "/projects/QuotaCore.png", alt: "QuotaCore usage metering: shared account quota and individual user limits", width: 1600, height: 1200 },
  },
  {
    slug: "critiq",
    title: "Critiq",
    year: "2026",
    category: "Collaborative code review",
    summary:
      "A focused environment for developers to review code together.",
    detail:
      "Line-specific review comments and collaborative feedback are organized inside a quiet editorial interface built to keep technical discussion fast and legible.",
    technologies: ["Next.js", "TypeScript", "Tailwind CSS", "Express"],
    sourceUrl: "https://github.com/DanaHmeed/Critiq-Peer-Code-Review-Platform",
    liveUrl: "https://critiq-rho.vercel.app/",
    image: { src: "/projects/critiq.webp", alt: "Critiq collaborative code review interface", width: 1446, height: 1087 },
  },
  {
    slug: "ai-coding-agent",
    title: "AI Coding Agent",
    year: "2026",
    category: "AI & developer tooling",
    summary:
      "A Python command-line coding agent that uses an LLM to inspect files, reason about a codebase, and execute predefined development tools.",
    detail:
      "Built through Boot.dev's AI Agent project, with function calling, file-system operations, an iterative agent execution loop, and safety boundaries for tool access. Prompt engineering and environment-based API configuration support automated code analysis.",
    technologies: ["Python", "LLM integration", "AI agents", "Tool calling", "Prompt engineering", "CLI development"],
    sourceUrl: "https://github.com/DanaHmeed/agentic-code-assistant",
    image: { src: "/projects/ai-coding-agent.svg", alt: "AI Coding Agent placeholder: file inspection, LLM reasoning, and predefined tools", width: 1440, height: 1080 },
  },
  {
    slug: "gator",
    title: "Gator",
    year: "2026",
    category: "RSS blog aggregator CLI",
    summary:
      "A TypeScript command-line RSS aggregator backed by PostgreSQL, with user registration, login, and feed subscription management.",
    detail:
      "Built through Boot.dev's Gator project. Drizzle ORM and migrations manage users, feeds, and many-to-many subscriptions through feed_follows. Async commands add, follow, and unfollow feeds, fetch and parse RSS content, and save posts for terminal browsing.",
    technologies: ["TypeScript", "Node.js", "PostgreSQL", "Drizzle ORM", "RSS / XML parsing", "CLI development", "Relational databases", "Database migrations", "Async programming"],
    sourceUrl: "https://github.com/DanaHmeed/blog_gator",
    image: { src: "/projects/gator.svg", alt: "Gator placeholder: RSS feeds, feed subscriptions, and PostgreSQL storage", width: 1440, height: 1080 },
  },
  {
    slug: "medidesk",
    title: "MediDesk",
    year: "2025",
    category: "Clinical operations desktop app",
    summary:
      "A Java application that consolidates the daily operations of a medical clinic.",
    detail:
      "Patient registration, appointments, doctor management, and medical records share one consistent desktop workflow for clearer day-to-day administration.",
    technologies: ["Java", "SQLite", "Swing"],
    sourceUrl: "https://github.com/DanaHmeed/Medical-Clinic",
    image: { src: "/projects/medidesk.webp", alt: "MediDesk medical clinic management application", width: 1448, height: 1086 },
  },
  {
    slug: "turnover-analytics",
    title: "Employee Turnover Analytics",
    year: "2025",
    category: "Machine learning",
    summary:
      "An analytical pipeline for identifying attrition patterns and classifying employee risk.",
    detail:
      "Exploratory analysis, clustering, class balancing, and multiple supervised models are combined into a reproducible workflow; Random Forest produced the strongest result in the project comparison.",
    technologies: [
      "Python",
      "Pandas",
      "Scikit-learn",
      "K-Means",
      "SMOTE",
      "Random Forest",
    ],
    sourceUrl: "https://github.com/DanaHmeed/Predicting-Employee-Turnover",
    image: { src: "/projects/turnover-analytics.webp", alt: "Employee turnover analytics visualizations", width: 1536, height: 1024 },
  },
] as const;

export const capabilityGroups = [
  {
    title: "Interfaces",
    description: "I build reusable components and design the states around them. If a form fails, I keep the draft, explain what went wrong and move focus to the first field that needs attention.",
    tools: ["TypeScript", "React", "Next.js", "Angular", "Tailwind CSS", "Java Swing"],
  },
  {
    title: "Backend & APIs",
    description: "I define what a request can change, who can make it and how retries should behave. A repeated request with the same ID can return the original decision without charging twice.",
    tools: ["Node.js", "Express", "NestJS", "Clerk", "Stripe", "Vitest"],
  },
  {
    title: "Databases",
    description: "I model relationships and decide which updates need to happen together. When two requests compete for the same balance, a transaction and a row lock keep the counters consistent.",
    tools: ["PostgreSQL", "MySQL", "SQLite", "SQL", "Prisma", "Drizzle ORM"],
  },
  {
    title: "Data & AI",
    description: "I use Python to explore data and compare models. When one outcome is rare, I look at precision and recall together to see which cases a model misses and how often it raises a false alarm.",
    tools: ["Python", "Pandas", "Scikit-learn", "OpenAI SDK", "Groq", "LLaMA"],
  },
] as const;
