export const site = {
  name: "Sahal Sajeed",
  legalName: "Sahal Sajeed",
  role: "Full-Stack Developer",
  headline:
    "Full-Stack Developer building scalable web products and intelligent systems.",
  intro:
    "I design and build web applications end to end — from interface to infrastructure — with a focus on reliability, performance, and automation.",
  description:
    "Portfolio of Sahal Sajeed, a Full-Stack Developer building scalable web products, APIs, and AI-powered automation.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://sahalsajeed.dev",
  email: "hello@sahalsajeed.dev",
  location: "Pakistan",
  availability: "Available for freelance & contract work",
  links: {
    github: process.env.NEXT_PUBLIC_GITHUB_URL ?? "https://github.com/sahalsajeed",
    linkedin:
      process.env.NEXT_PUBLIC_LINKEDIN_URL ?? "https://www.linkedin.com/in/sahalsajeed",
  },
} as const;

export const nav = [
  { label: "About", href: "/#about" },
  { label: "Services", href: "/#services" },
  { label: "Projects", href: "/#projects" },
  { label: "Experience", href: "/#experience" },
  { label: "Blog", href: "/#blog" },
  { label: "Contact", href: "/#contact" },
] as const;