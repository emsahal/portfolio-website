import type {
  AchievementItem,
  ExperienceItem,
  GitHubHighlight,
  Profile,
  ServiceItem,
  SkillGroup,
  Testimonial,
  WorkflowStep,
} from "@/lib/types";

export const profile: Profile = {
  name: "Sahal Sajeed",
  headline: "Full-Stack Developer building scalable web products and intelligent systems.",
  intro:
    "I take products from an idea to production — designing interfaces, building APIs, and automating the operations that grow businesses.",
  about: [
    "I'm a full-stack developer focused on building fast, reliable web products and the automation that keeps them running. My work sits at the intersection of engineering and efficiency — clean interfaces on the front, well-architected systems behind it.",
    "Lately I've been building AI-powered workflows and agents, connecting them to real business processes through APIs and webhooks. I care about systems that stay simple to operate long after they ship.",
  ],
  focus: [
    "Modern full-stack web applications",
    "REST APIs and integration-heavy backends",
    "AI automation, agents & business workflows",
    "Systems that stay fast and easy to maintain",
  ],
  interests: [
    "AI workflows & automation",
    "Performance engineering",
    "API design",
    "Developer experience",
  ],
  location: "Pakistan",
};

export const services: ServiceItem[] = [
  {
    title: "Web Development",
    description:
      "Modern full-stack web applications and responsive digital products built with React, Next.js and Node.js.",
    points: ["Next.js & React", "Tailwind & component systems", "SEO-friendly output"],
  },
  {
    title: "AI Automation",
    description:
      "AI-powered workflows, agents and business process automation that reduce manual work.",
    points: ["LLM-powered agents", "Knowledge pipelines", "Content generation flows"],
  },
  {
    title: "API & Backend Development",
    description:
      "REST APIs, third-party integrations, webhooks and the backend systems that power products.",
    points: ["Node.js & Express", "MongoDB & data modeling", "Webhooks & integrations"],
  },
  {
    title: "n8n & Workflow Automation",
    description:
      "Business workflows that connect tools, APIs and services with little to no manual intervention.",
    points: ["Tool & API integration", "WhatsApp automation", "AI workflow orchestration"],
  },
  {
    title: "Custom Software Solutions",
    description:
      "End-to-end software tailored to specific business requirements, from specification to deployment.",
    points: ["Requirements analysis", "End-to-end delivery", "Long-term maintenance"],
  },
];

export const experience: ExperienceItem[] = [
  {
    id: "exp-03",
    title: "BSCS — Computer Science",
    company: "Air University",
    employmentType: "Education",
    start: "2022-09",
    end: "2026-06",
    description:
      "Pursuing a Bachelor of Science in Computer Science, building a strong academic foundation in software engineering, data structures and databases alongside hands-on development work.",
    technologies: ["Computer Science", "Data Structures", "Databases", "Software Engineering"],
    achievements: [
      "Studying core computer science: algorithms, systems, and web technologies",
    ],
  },
  {
    id: "exp-01",
    title: "Freelance Full-Stack Developer",
    company: "Self-employed — Remote",
    employmentType: "Freelance",
    start: "2022-01",
    end: "Present",
    description:
      "Designing and building web applications, APIs and automation workflows for clients. Owning delivery from requirements through deployment.",
    technologies: ["React", "Next.js", "Node.js", "MongoDB", "n8n"],
    achievements: [
      "Delivered end-to-end web products for multiple clients",
      "Built automation workflows connecting business tools via APIs",
    ],
  },
  {
    id: "exp-02",
    title: "Web Developer",
    company: "Digital Agency",
    employmentType: "Contract",
    start: "2020-06",
    end: "2021-12",
    description:
      "Developed and maintained client websites and marketing pages. Worked closely with designers to ship polished, responsive interfaces.",
    technologies: ["JavaScript", "React", "Express", "MySQL"],
    achievements: [
      "Shipped responsive interfaces for client marketing sites",
      "Improved page performance and Core Web Vitals scores",
    ],
  },
];

export const skillGroups: SkillGroup[] = [
  {
    title: "Frontend",
    skills: ["React", "Next.js", "TypeScript", "Tailwind CSS"],
  },
  {
    title: "Backend",
    skills: ["Node.js", "Express", "REST APIs"],
  },
  {
    title: "Database",
    skills: ["MongoDB", "Redis", "SQL"],
  },
  {
    title: "Automation",
    skills: ["n8n", "AI Agents", "APIs", "Webhooks"],
  },
  {
    title: "Tools",
    skills: ["Git", "GitHub", "Docker"],
  },
];

export const workflow: WorkflowStep[] = [
  {
    number: "01",
    title: "Understand",
    description: "Understand the problem, the users and the requirements before writing any code.",
  },
  {
    number: "02",
    title: "Plan",
    description: "Define the architecture, data model and technical approach for the problem.",
  },
  {
    number: "03",
    title: "Build",
    description: "Develop, test and iterate in short feedback loops until it feels right.",
  },
  {
    number: "04",
    title: "Launch",
    description: "Deploy, monitor and improve — treating the launch as the start, not the finish.",
  },
];

export const testimonials: Testimonial[] = [];

export const achievements: AchievementItem[] = [
  {
    title: "Full-Stack Development Certification",
    detail: "Certification covering modern web development with React, Node.js and databases.",
    year: "2022",
    source: "Certification",
  },
  {
    title: "Automation & AI Workflows",
    detail: "Hands-on training building AI-powered workflows and business automations.",
    year: "2024",
    source: "Certification",
  },
];

export const githubHighlights: GitHubHighlight[] = [
  {
    repo: "azad",
    description:
      "An open platform for connecting developers and projects — matching opportunities with the right skills.",
    language: "TypeScript",
    stars: 48,
    url: "https://github.com/sahalsajeed/azad",
  },
  {
    repo: "devprep-ai",
    description:
      "AI-assisted interview preparation that generates practice questions from your resume and target roles.",
    language: "TypeScript",
    stars: 132,
    url: "https://github.com/sahalsajeed/devprep-ai",
  },
  {
    repo: "api-monitor",
    description:
      "A self-hosted API uptime and health monitor with alerting, status pages and historical uptime.",
    language: "TypeScript",
    stars: 87,
    url: "https://github.com/sahalsajeed/api-monitor",
  },
];

/** Toggle sections that require genuine, verifiable content to remain hidden when empty. */
export const sectionFlags = {
  showTestimonials: testimonials.length > 0,
  showAchievements: true,
  showGithub: true,
} as const;