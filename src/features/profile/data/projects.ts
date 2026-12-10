import type { Project } from "../types/projects";

export const PROJECTS: Project[] = [
  {
    id: "storeup",
    title: "StoreUp",
    tagline: "E-commerce platform for South African small businesses",
    period: {
      start: "2025",
    },
    link: "https://storeup.co.za",
    logo: "/images/projects/storeup.svg",
    skills: [
      "React",
      "TypeScript",
      "Redux Toolkit",
      "Node.js",
      "Express",
      "PostgreSQL",
      "Firebase Auth",
      "Docker",
      "Caddy",
      "Cloudflare",
      "Hetzner",
      "Yoco",
      "The Courier Guy",
    ],
    description: `
StoreUp lets South African businesses open an online store in minutes: pick a template, add products and start taking card payments the same day.

- Multi-tenant architecture: every store is served on its own subdomain (e.g. \`your-store.storeup.co.za\`) from a single storefront server
- Merchant dashboard for products, orders, analytics and store customisation
- Card payments through **Yoco** and courier booking with live tracking through **The Courier Guy**, plus automatic PDF invoices
- Merchant payment and courier credentials encrypted at rest
- Self-hosted production stack on Hetzner: PostgreSQL, Node.js API, storefront server and Caddy, all orchestrated with Docker Compose
- Cloudflare in front for DNS, Full (strict) TLS, caching and an origin-only firewall
- Automated nightly backups, uptime monitoring and per-store sitemaps for SEO
    `,
    isExpanded: true,
  },
  {
    id: "rocket",
    title: "Rocket",
    tagline: "Postman-style API client for the web",
    period: {
      start: "2026",
    },
    link: "https://github.com/mulelur/rocket",
    skills: [
      "Next.js",
      "TypeScript",
      "Convex",
      "Clerk",
      "Zustand",
      "Monaco Editor",
      "Tiptap",
      "shadcn/ui",
    ],
    description: `
Rocket is a Postman-style API client built for the web, with real-time sync across devices.

- Build, send and inspect HTTP requests with status, timing, headers and response-size breakdowns
- Organise requests into nested folders and collections stored in Convex, synced in real time
- Auth helpers for Basic, Bearer and OAuth 2.0 flows
- Monaco-powered body editor and rich-text request documentation with Tiptap
- Offline-first local state with Zustand, resizable split-pane layout and a command palette
    `,
  },
  {
    id: "quicksolution",
    title: "QuickSolution",
    tagline: "AI-assisted finance data aggregation dashboard",
    period: {
      start: "2025",
      end: "2025",
    },
    link: "https://github.com/mulelur/QuickSolution",
    skills: [
      "Python",
      "FastAPI",
      "SQLAlchemy",
      "Next.js",
      "TypeScript",
      "Redux",
      "Tailwind CSS",
      "Google Gemini",
    ],
    description: `
A dashboard for accountants that aggregates payments and invoices from multiple agent-based data sources and turns them into insights.

- FastAPI backend with modular Payments, Invoices, Summary and AI Assistant routers
- Paginated, filterable data tables and monthly-totals charts on a Next.js frontend
- AI assistant chat panel powered by Google Gemini, with a mocked fallback
- Built-in observability: every agent action and error is logged and surfaced in the UI
    `,
  },
  {
    id: "weblinnk",
    title: "Weblinnk",
    tagline: "No-code website and store builder (now powering StoreUp)",
    period: {
      start: "2023",
    },
    link: "",
    skills: [
      "React",
      "TypeScript",
      "Firebase",
      "AWS Lambda",
      "Node.js",
      "Serverless",
      "SaaS",
    ],
    description: `
Weblinnk is a lightweight SaaS that lets anyone create and manage simple websites and online stores through a CRM-style interface.

- Designed and built the frontend in React with a focus on usability and responsiveness
- Implemented backend services using Firebase, Node.js and AWS Lambda
- Integrated authentication, data storage and serverless APIs
- Iterated through three major versions; the v3 platform became the foundation of [StoreUp](https://storeup.co.za)
    `,
  },
  {
    id: "draftcode",
    title: "DraftCode.io",
    tagline: "AI-powered coding practice platform",
    period: {
      start: "2024",
    },
    link: "https://draft-code-one.vercel.app",
    skills: [
      "React",
      "TypeScript",
      "Monaco Editor",
      "AI Integration",
      "REST APIs",
      "Developer Tools",
    ],
    description: `
DraftCode.io is an AI-powered coding practice and learning platform that helps developers solve programming challenges efficiently.

- Browser-based code editor built on Monaco (the editor behind VS Code)
- AI-powered contextual code suggestions and step-by-step explanations
- Workflows to validate logic, accelerate experimentation and improve learning outcomes
- Focused on developer experience, performance and scalability
    `,
  },
  {
    id: "grapes",
    title: "Grapes",
    tagline: "Cross-platform desktop blogging app",
    period: {
      start: "2024",
    },
    link: "https://github.com/mulelur/grapes",
    skills: ["Tauri", "Rust", "React", "TypeScript", "shadcn/ui", "Desktop"],
    description: `
Grapes is a multi-platform desktop blogging application built with modern, high-performance technologies.

- Cross-platform desktop app using Tauri and Rust for performance and security
- User interface built with React and shadcn/ui
- Low memory footprint, fast startup time and native OS integration
- Modular architecture designed for future plugins and extensions
    `,
  },
  {
    id: "pazzplay",
    title: "PazzPlay",
    tagline: "Sliding-tile puzzle game with polished animations",
    period: {
      start: "2023",
    },
    link: "",
    skills: ["Unity", "C#", "DOTween", "TextMeshPro", "Game Architecture"],
    description: `
PazzPlay is an interactive sliding-tile puzzle game featuring polished animations and dynamic gameplay logic.

- Dynamic 2×2, 3×3 and 4×4 puzzle grids with procedural layout logic
- Modular architecture separating GameManager, UI and Node logic
- DOTween-driven animations for tile spawning, shuffling and UI transitions
- Designed for future power-ups and leaderboards
    `,
  },
];
