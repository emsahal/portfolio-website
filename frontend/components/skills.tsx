import { Layout, Server, Database, BrainCircuit } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { skillGroups } from "@/content/profile";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";
import { TechIcon } from "@/components/tech-icons";

const groupIcons: Record<string, LucideIcon> = {
  Frontend: Layout,
  Backend: Server,
  Database: Database,
  Automation: BrainCircuit,
};

const groupDescriptions: Record<string, string> = {
  Frontend: "Beautiful, responsive interfaces and modern component systems.",
  Backend: "Robust APIs, integrations and the logic that powers products.",
  Database: "Data modeling, storage and querying at any scale.",
  Automation: "Agents and workflows that reduce manual work.",
};

export function Skills() {
  return (
    <section id="skills" className="border-t border-border">
      <div className="container-page section">
        <SectionHeading
          eyebrow="Skills"
          title="Capabilities I bring to every project."
          description="Four core areas, each with the tools I use in practice."
        />
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {skillGroups
            .filter((group) => group.title !== "Tools")
            .map((group, i) => {
              const Icon = groupIcons[group.title] ?? Layout;
              return (
                <Reveal
                  key={group.title}
                  delay={i * 60}
                  className="card flex flex-col p-6 sm:p-7"
                >
                  <span className="grid size-11 place-items-center rounded-xl bg-gradient-to-br from-accent-soft to-surface-subtle text-accent">
                    <Icon className="size-5" />
                  </span>
                  <div className="mt-6 flex items-center justify-between">
                    <h3 className="font-heading text-xl font-bold tracking-tight text-foreground">
                      {group.title}
                    </h3>
                    <span className="meta">{group.skills.length} tech</span>
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-muted">
                    {groupDescriptions[group.title]}
                  </p>
                  <ul className="mt-5 space-y-1 border-t border-border pt-5">
                    {group.skills.map((skill) => (
                      <li
                        key={skill}
                        className="flex items-center gap-2.5 rounded-lg px-1.5 py-1.5 text-sm font-medium text-foreground transition-colors duration-200 hover:bg-surface-subtle"
                      >
                        <TechIcon name={skill} className="size-4.5 shrink-0 text-accent" />
                        {skill}
                      </li>
                    ))}
                  </ul>
                </Reveal>
              );
            })}
        </div>
      </div>
    </section>
  );
}