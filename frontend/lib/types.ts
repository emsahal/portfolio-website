export type ContentStatus =
  | "DISCOVERED"
  | "PROCESSING"
  | "DRAFT"
  | "REVIEW"
  | "APPROVED"
  | "PUBLISHED"
  | "REJECTED"
  | "HIDDEN"
  | "ARCHIVED";

export type ContentBlock =
  | { type: "paragraph"; text: string }
  | { type: "heading"; text: string; level?: 2 | 3 }
  | { type: "list"; ordered?: boolean; items: string[] }
  | { type: "code"; code: string; language?: string }
  | { type: "quote"; text: string };

export interface Seo {
  title: string;
  description: string;
}

export interface Project {
  slug: string;
  title: string;
  tagline: string;
  summary: string;
  category: string;
  featured: boolean;
  status: ContentStatus;
  role: string;
  year: string;
  links: { github?: string; live?: string };
  images?: string[];
  image?: string;
  description: string;
  problem: string;
  solution: string;
  features: string[];
  technologies: string[];
  architecture?: { title: string; description: string }[];
  challenges: { title: string; description: string }[];
  outcome: string;
  metrics?: { value: string; label: string }[];
  related: string[];
  seo: Seo;
}

export interface Blog {
  slug: string;
  title: string;
  description: string;
  category: string;
  readingMinutes: number;
  publishedAt: string;
  image?: string;
  content: ContentBlock[];
  takeaways: string[];
  linkedinUrl?: string;
  related: string[];
  seo: Seo;
}

export interface ExperienceItem {
  id: string;
  title: string;
  company: string;
  employmentType: string;
  start: string;
  end: string;
  description: string;
  technologies: string[];
  achievements: string[];
}

export interface EducationItem {
  id: string;
  institution: string;
  degree: string;
  field: string;
  period: string;
  detail?: string;
}

export interface SkillGroup {
  title: string;
  skills: string[];
}

export interface ServiceItem {
  title: string;
  description: string;
  points: string[];
}

export interface WorkflowStep {
  number: string;
  title: string;
  description: string;
}

export interface Testimonial {
  name: string;
  role: string;
  quote: string;
  source: string;
}

export interface GitHubHighlight {
  repo: string;
  description: string;
  language: string;
  stars: number;
  url: string;
}

export interface AchievementItem {
  title: string;
  detail: string;
  year: string;
  source: "Certification" | "Award" | "Milestone";
}

export type Profile = {
  name: string;
  headline: string;
  intro: string;
  about: string[];
  focus: string[];
  interests: string[];
  location: string;
};