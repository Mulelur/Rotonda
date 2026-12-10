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
    link: "https://zap-omega-rosy.vercel.app",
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
Rocket is a Postman-style API client for the web that syncs your requests to the cloud when you sign in.

- Build, send and inspect HTTP requests with status, timing, size, headers and syntax-highlighted responses
- Organise requests into nested folders stored in Convex, tied to your Clerk account
- Basic and Bearer auth helpers
- Monaco-powered request and response editors, plus rich-text folder notes with Tiptap
- Works signed out with local state (Zustand), then syncs once you sign in, with a live sync-status badge
- Resizable split-pane layout that adapts to mobile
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
    link: "https://quicksolution-olive.vercel.app",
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
    title: "DraftCode",
    tagline: "Coding practice platform with an AI coach",
    period: {
      start: "2024",
    },
    link: "https://draft-code-one.vercel.app",
    skills: [
      "React",
      "TypeScript",
      "Vite",
      "Monaco Editor",
      "Firebase",
      "Google Gemini",
      "Vercel Functions",
      "AWS API Gateway",
      "IndexedDB",
    ],
    description: `
DraftCode is a coding practice platform for working through algorithm problems in the browser.

- Problem library with a Monaco-powered editor (the editor behind VS Code) supporting JavaScript, Python, C++ and Java
- Run and submit code against test cases through a sandboxed code-execution API on AWS
- AI coach powered by Google Gemini that reads your code and test results: a three-step hint ladder, explanations of why a test case failed, and Big-O code reviews
- Gemini answers stream from a Vercel Function that only serves signed-in users (Firebase ID tokens verified with WebCrypto)
- On-demand AI solutions with intuition, approach, complexity and a walkthrough
- Firebase authentication and submission history, with code autosaved per problem and language in IndexedDB
- Keyboard shortcuts for running and submitting code
    `,
  },
  {
    id: "grapes",
    title: "Grapes",
    tagline: "Desktop social blogging client (UI prototype)",
    period: {
      start: "2024",
    },
    link: "https://grapes-sooty.vercel.app",
    skills: [
      "Tauri v2",
      "Rust",
      "React",
      "TypeScript",
      "React Router",
      "Tailwind CSS",
      "GitHub Actions",
    ],
    description: `
Grapes is a cross-platform desktop client for social blogging, built with Tauri and React. It is currently a UI prototype running on sample data.

- Home feed, post threads with replies, user profiles and a trending panel
- Tauri v2 shell for a small, fast native app on macOS, Windows and Linux
- GitHub Actions release pipeline that builds installers for every platform on each version tag
- Same frontend runs in the browser as a [live web demo](https://grapes-sooty.vercel.app); source on [GitHub](https://github.com/mulelur/grapes)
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
