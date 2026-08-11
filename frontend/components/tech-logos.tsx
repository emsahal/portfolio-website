import {
  SiDocker,
  SiExpress,
  SiGit,
  SiGithub,
  SiLangchain,
  SiMongodb,
  SiMysql,
  SiN8N,
  SiNextdotjs,
  SiNodedotjs,
  SiPostman,
  SiReact,
  SiRedis,
  SiTailwindcss,
  SiTypescript,
} from "react-icons/si";
import type { IconType } from "react-icons";
import { Webhook } from "lucide-react";
import type { LogoItem } from "@/components/logo-loop";

export const technologyLogos: {
  name: string;
  href: string;
  color: string;
  Icon: IconType | typeof Webhook;
}[] = [
  { name: "React", href: "https://react.dev", color: "#61DAFB", Icon: SiReact },
  { name: "Next.js", href: "https://nextjs.org", color: "#000000", Icon: SiNextdotjs },
  { name: "TypeScript", href: "https://www.typescriptlang.org", color: "#3178C6", Icon: SiTypescript },
  { name: "Tailwind CSS", href: "https://tailwindcss.com", color: "#06B6D4", Icon: SiTailwindcss },
  { name: "Node.js", href: "https://nodejs.org", color: "#5FA04E", Icon: SiNodedotjs },
  { name: "Express", href: "https://expressjs.com", color: "#000000", Icon: SiExpress },
  { name: "MongoDB", href: "https://www.mongodb.com", color: "#47A248", Icon: SiMongodb },
  { name: "Redis", href: "https://redis.io", color: "#FF4438", Icon: SiRedis },
  { name: "SQL", href: "https://www.mysql.com", color: "#4479A1", Icon: SiMysql },
  { name: "n8n", href: "https://n8n.io", color: "#EA4B71", Icon: SiN8N },
  { name: "AI Agents", href: "https://www.langchain.com", color: "#1C3C3C", Icon: SiLangchain },
  { name: "REST APIs", href: "https://www.postman.com", color: "#FF6C37", Icon: SiPostman },
  { name: "Webhooks", href: "https://webhook.site", color: "currentColor", Icon: Webhook },
  { name: "Git", href: "https://git-scm.com", color: "#F05032", Icon: SiGit },
  { name: "GitHub", href: "https://github.com", color: "#181717", Icon: SiGithub },
  { name: "Docker", href: "https://www.docker.com", color: "#2496ED", Icon: SiDocker },
];

export function buildTechnologyLoopItems(): LogoItem[] {
  return technologyLogos.map(({ name, href, Icon }) => ({
    node: <Icon aria-hidden="true" />,
    title: name,
    href,
  }));
}