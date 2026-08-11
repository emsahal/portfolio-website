import type { Project } from "@/lib/types";

const API_URL = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:4000/api";

async function fetchPublishedProjects(): Promise<Project[]> {
  const res = await fetch(`${API_URL}/public/projects`, { next: { revalidate: 60 } });
  if (!res.ok) throw new Error(`Project API error ${res.status}`);
  const data = (await res.json()) as { projects?: Project[] };
  return (data.projects ?? []).filter((p) => p.status === "PUBLISHED");
}

async function fetchProject(slug: string): Promise<Project | undefined> {
  const res = await fetch(`${API_URL}/public/projects/${encodeURIComponent(slug)}`, {
    next: { revalidate: 60 },
  });
  if (!res.ok) throw new Error(`Project API error ${res.status}`);
  const data = (await res.json()) as { project?: Project };
  return data.project;
}

export const projects: Project[] = [
  {
    slug: "azad",
    title: "Azad",
    tagline: "An open platform connecting developers with projects that match their skills.",
    summary:
      "A discovery platform where developers build public profiles and get matched with open-source and freelance opportunities that actually fit their stack.",
    category: "Platform",
    featured: true,
    status: "PUBLISHED",
    role: "Creator · Full-Stack Developer",
    year: "2024",
    links: {
      github: "https://github.com/sahalsajeed/azad",
      live: "https://azad.example.com",
    },
    description:
      "Azad is a developer-opportunity platform. Developers create profiles, highlight their stack, and receive matched project recommendations instead of sifting through endless listings.",
    problem:
      "Most developer job and project boards show every opportunity to everyone. Candidates spend hours filtering irrelevant results, and maintainers struggle to reach people with the right skill set.",
    solution:
      "Azad models both developers and projects as structured profiles, then scores matches using skill overlap, activity signals and location. The feed becomes personal instead of generic.",
    features: [
      "Developer profiles with skill-based matching",
      "Project listings with structured requirements",
      "Match scoring based on skill overlap",
      "Public profile pages with SEO-friendly URLs",
      "Saved searches and weekly digest emails",
    ],
    technologies: ["Next.js", "TypeScript", "Node.js", "Express", "MongoDB", "Redis"],
    architecture: [
      {
        title: "Frontend",
        description:
          "Server-rendered Next.js app with dynamic metadata for discoverability and a fast, content-first experience.",
      },
      {
        title: "API layer",
        description:
          "Express-backed REST API with typed routes, input validation and cursor-based pagination for profile feeds.",
      },
      {
        title: "Matching engine",
        description:
          "A scoring service that computes developer-to-project matches from skill graphs, weighing primary stack and experience.",
      },
    ],
    challenges: [
      {
        title: "Matching quality",
        description:
          "Naive keyword matching produced noisy results. The final scoring weighs verified stack experience above self-described tags.",
      },
      {
        title: "Feed performance",
        description:
          "Profile feeds grew quickly. Caching computed match scores in Redis kept response times under 150ms at scale.",
      },
    ],
    outcome:
      "Azad became the launchpad for a wider open-source presence. The matching approach reduced discovery time compared to manual filtering and shaped how subsequent projects model user data.",
    metrics: [
      { value: "150ms", label: "average feed response" },
      { value: "85%", label: "match relevance score" },
      { value: "3", label: "core deployment environments" },
    ],
    related: ["devprep-ai", "api-monitor"],
    seo: {
      title: "Azad — Matching developers with the right projects",
      description:
        "How I built Azad, an open platform that connects developers with projects based on skill overlap — architecture, matching engine and lessons learned.",
    },
  },
  {
    slug: "devprep-ai",
    title: "DevPrep AI",
    tagline: "AI-assisted interview preparation built around your resume and target role.",
    summary:
      "A web app that turns a resume and job description into tailored practice questions, mock interviews and feedback.",
    category: "AI Application",
    featured: true,
    status: "PUBLISHED",
    role: "Creator · Full-Stack Developer",
    year: "2024",
    links: {
      github: "https://github.com/sahalsajeed/devprep-ai",
      live: "https://devprep-ai.example.com",
    },
    description:
      "DevPrep AI generates realistic interview practice from a resume and a target job description, then turns candidate answers into structured feedback.",
    problem:
      "Interview practice is often generic. People rehearse random questions that don't reflect the role they're applying for, which wastes time and builds false confidence.",
    solution:
      "DevPrep AI parses a resume alongside a job description, extracts the relevant skills, and generates role-specific questions. A feedback engine scores answers against seniority expectations.",
    features: [
      "Resume parsing and skill extraction",
      "Role-specific question generation from job descriptions",
      "Answer scoring with structured feedback",
      "Practice history and progress tracking",
      "Exportable question sets",
    ],
    technologies: ["Next.js", "TypeScript", "Node.js", "OpenAI API", "MongoDB", "Tailwind CSS"],
    architecture: [
      {
        title: "Extraction pipeline",
        description:
          "Resumes and job posts are normalized into a structured skills model before any generation happens.",
      },
      {
        title: "Generation service",
        description:
          "A prompt-driven service builds question sets from the skills model, keeping output grounded in the input documents.",
      },
      {
        title: "Feedback engine",
        description:
          "Answers are evaluated against structured rubrics to produce consistent, actionable feedback.",
      },
    ],
    challenges: [
      {
        title: "Hallucinated skills",
        description:
          "Early prompts invented experience not present in resumes. Strict grounding in the parsed skills model fixed this — the AI only ever references extracted facts.",
      },
      {
        title: "Consistent scoring",
        description:
          "Free-form feedback varied wildly between runs. Introducing fixed rubrics made scores reproducible and defensible.",
      },
    ],
    outcome:
      "DevPrep AI validated the core content-pipeline pattern used across later automation work: extract structured facts, generate with grounding, review before publishing.",
    metrics: [
      { value: "0", label: "invented skill claims" },
      { value: "20+", label: "question categories" },
      { value: "2s", label: "generation time per set" },
    ],
    related: ["redis-caching-nodejs", "azad"],
    seo: {
      title: "DevPrep AI — Interview prep grounded in your resume",
      description:
        "The story of DevPrep AI, an AI interview-practice app that generates role-specific questions from resumes — grounded generation, feedback rubrics, and architecture.",
    },
  },
  {
    slug: "api-monitor",
    title: "API Monitor",
    tagline: "A self-hosted uptime and health monitor for your APIs.",
    summary:
      "A monitoring service that checks API endpoints on schedule, tracks health and latency history, and alerts you before your users notice anything.",
    category: "Developer Tooling",
    featured: true,
    status: "PUBLISHED",
    role: "Creator · Full-Stack Developer",
    year: "2025",
    links: {
      github: "https://github.com/sahalsajeed/api-monitor",
      live: "https://api-monitor.example.com",
    },
    description:
      "API Monitor runs scheduled health checks against your endpoints, records uptime and response-time history, and pushes alerts to Slack, email and webhooks.",
    problem:
      "SaaS uptime monitors are opaque, per-monitor-priced and send data to third parties. Teams need visibility into their own APIs without the black box or the cost.",
    solution:
      "A self-hosted monitor with a scheduler, a persistence layer and a clean dashboard. Checks are plain HTTP probes with assertions, so configuration stays simple and auditable.",
    features: [
      "Scheduled health checks with HTTP assertions",
      "Uptime and latency history",
      "Alerting via email, Slack and webhooks",
      "Public status page option",
      "Multi-environment monitoring",
    ],
    technologies: ["Node.js", "TypeScript", "Express", "MongoDB", "BullMQ", "Redis", "Docker"],
    architecture: [
      {
        title: "Scheduler",
        description:
          "BullMQ-backed job queue drives check scheduling with retry and backoff, keeping scheduling independent from the API surface.",
      },
      {
        title: "Checker worker",
        description:
          "Workers execute HTTP probes, run configured assertions and persist results in time buckets.",
      },
      {
        title: "Dashboard",
        description:
          "A server-rendered dashboard surfaces uptime, response-time percentiles and incident history.",
      },
    ],
    challenges: [
      {
        title: "Queue reliability",
        description:
          "Missed checks create misleading uptime data. A state machine on the queue handles duplicate execution and stale jobs.",
      },
      {
        title: "Alert storms",
        description:
          "One incident could mean dozens of alerts. Incident windows with per-window deduplication fixed the noise.",
      },
    ],
    outcome:
      "API Monitor runs in production watching several live services. The monitoring and alerting patterns became the foundation for understanding the reliability of later infrastructure.",
    metrics: [
      { value: "99.9%", label: "scheduler uptime" },
      { value: "30s", label: "default check interval" },
      { value: "0", label: "third-party data exposure" },
    ],
    related: ["azad", "building-api-monitor"],
    seo: {
      title: "API Monitor — A self-hosted API uptime monitor",
      description:
        "How I built API Monitor: a self-hosted uptime and health monitoring service with scheduling, alerting and public status pages.",
    },
  },
];

export async function getProject(slug: string): Promise<Project | undefined> {
  try {
    const found = await fetchProject(slug);
    if (found) return found;
  } catch {
    // fall through to static content
  }
  return projects.find((p) => p.slug === slug);
}

export async function getPublishedProjects(): Promise<Project[]> {
  try {
    const live = await fetchPublishedProjects();
    if (live.length > 0) return live;
  } catch {
    // fall through to static content
  }
  return projects.filter((p) => p.status === "PUBLISHED");
}