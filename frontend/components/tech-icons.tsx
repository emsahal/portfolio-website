import {
  Bot,
  Braces,
  Container,
  Database,
  GitBranch,
  Webhook,
} from "lucide-react";
import { GitHubIcon } from "@/components/icons";

type IconProps = { className?: string };

function ReactIcon({ className }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="1.6" fill="currentColor" stroke="none" />
      <ellipse cx="12" cy="12" rx="9.5" ry="3.8" />
      <ellipse cx="12" cy="12" rx="9.5" ry="3.8" transform="rotate(60 12 12)" />
      <ellipse cx="12" cy="12" rx="9.5" ry="3.8" transform="rotate(120 12 12)" />
    </svg>
  );
}

function NextIcon({ className }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="8.6" />
      <path d="M8.4 15.6V8.4l7.2 7.2V8.4" />
    </svg>
  );
}

function TypeScriptIcon({ className }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      className={className}
      aria-hidden="true"
    >
      <rect x="3" y="3" width="18" height="18" rx="4.5" />
      <text
        x="12"
        y="15.6"
        textAnchor="middle"
        fontSize="8"
        fontWeight="700"
        fill="currentColor"
        stroke="none"
        fontFamily="inherit"
      >
        TS
      </text>
    </svg>
  );
}

function TailwindIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <path
        fill="currentColor"
        d="M12.001 4.8c-3.2 0-5.2 1.6-6 4.8 1.2-1.6 2.6-2.2 4.2-1.8.913.228 1.565.89 2.288 1.624C13.666 10.618 15.027 12 18.001 12c3.2 0 5.2-1.6 6-4.8-1.2 1.6-2.6 2.2-4.2 1.8-.913-.228-1.565-.89-2.288-1.624C16.337 6.182 14.976 4.8 12.001 4.8zm-6 7.2c-3.2 0-5.2 1.6-6 4.8 1.2-1.6 2.6-2.2 4.2-1.8.913.228 1.565.89 2.288 1.624C13.666 10.618 15.027 12 18.001 12c3.2 0 5.2-1.6 6-4.8-1.2 1.6-2.6 2.2-4.2 1.8-.913-.228-1.565-.89-2.288-1.624C16.337 6.182 14.976 4.8 12.001 4.8zm-6 7.2c-3.2 0-5.2 1.6-6 4.8 1.2-1.6 2.6-2.2 4.2-1.8.913.228 1.565.89 2.288 1.624 1.177 1.194 2.538 2.576 5.512 2.576 3.2 0 5.2-1.6 6-4.8-1.2 1.6-2.6 2.2-4.2 1.8-.913-.228-1.565-.89-2.288-1.624C10.337 13.182 8.976 11.8 6.001 11.8z"
      />
    </svg>
  );
}

function NodeIcon({ className }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M12 2.5l8 4.6v9.8L12 21.5l-8-4.6V7.1z" />
      <text
        x="12"
        y="15.2"
        textAnchor="middle"
        fontSize="7"
        fontWeight="700"
        fill="currentColor"
        stroke="none"
        fontFamily="inherit"
      >
        JS
      </text>
    </svg>
  );
}

function ExpressIcon({ className }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      className={className}
      aria-hidden="true"
    >
      <rect x="3" y="3" width="18" height="18" rx="4.5" />
      <text
        x="12"
        y="15.6"
        textAnchor="middle"
        fontSize="8"
        fontWeight="700"
        fill="currentColor"
        stroke="none"
        fontFamily="inherit"
      >
        ex
      </text>
    </svg>
  );
}

function MongoDBIcon({ className }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M12 3c2.6 2.6 4 6 3.6 9.7-.3 2.6-1.6 4.9-3.6 6.3-2-1.4-3.3-3.7-3.6-6.3C7.2 9 8.6 5.6 12 3z" />
      <path d="M12 3v16.2" strokeWidth="1.2" />
    </svg>
  );
}

function RedisIcon({ className }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <rect x="6.5" y="3.6" width="11" height="3.2" rx="1.4" />
      <rect x="6.5" y="10.4" width="11" height="3.2" rx="1.4" />
      <rect x="6.5" y="17.2" width="11" height="3.2" rx="1.4" />
    </svg>
  );
}

function N8nIcon({ className }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M12 2.5l8 4.6v9.8L12 21.5l-8-4.6V7.1z" />
      <text
        x="12"
        y="15.4"
        textAnchor="middle"
        fontSize="6"
        fontWeight="700"
        fill="currentColor"
        stroke="none"
        fontFamily="inherit"
      >
        n8n
      </text>
    </svg>
  );
}

export function TechIcon({ name, className }: { name: string; className?: string }) {
  switch (name.toLowerCase()) {
    case "react":
      return <ReactIcon className={className} />;
    case "next.js":
      return <NextIcon className={className} />;
    case "typescript":
      return <TypeScriptIcon className={className} />;
    case "tailwind css":
      return <TailwindIcon className={className} />;
    case "node.js":
      return <NodeIcon className={className} />;
    case "express":
      return <ExpressIcon className={className} />;
    case "mongodb":
      return <MongoDBIcon className={className} />;
    case "redis":
      return <RedisIcon className={className} />;
    case "sql":
      return <Database className={className} />;
    case "n8n":
      return <N8nIcon className={className} />;
    case "ai agents":
      return <Bot className={className} />;
    case "rest apis":
    case "apis":
      return <Braces className={className} />;
    case "webhooks":
      return <Webhook className={className} />;
    case "git":
      return <GitBranch className={className} />;
    case "github":
      return <GitHubIcon className={className} />;
    case "docker":
      return <Container className={className} />;
    default:
      return <Bot className={className} />;
  }
}