import { Search, PencilRuler, Hammer, Rocket } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { workflow } from "@/content/profile";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";

const stepIcons: LucideIcon[] = [Search, PencilRuler, Hammer, Rocket];

export function Workflow() {
  return (
    <section id="workflow" className="bg-surface-subtle">
      <div className="container-page section">
        <SectionHeading
          eyebrow="How I work"
          title="A process built for delivery."
          description="Short feedback loops, clear decisions, and no surprises at the end."
        />
        <div className="relative">
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-12 top-[3.25rem] hidden border-t border-dashed border-border-strong lg:block"
          />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {workflow.map((step, i) => {
              const Icon = stepIcons[i] ?? Search;
              return (
                <Reveal
                  key={step.number}
                  delay={i * 70}
                  as="article"
                  className="card card-hover group relative flex flex-col overflow-hidden p-6 sm:p-7"
                >
                  <span
                    aria-hidden="true"
                    className="absolute -right-6 -top-6 -z-10 size-36 rounded-full bg-gradient-to-br from-accent-soft to-transparent transition-transform duration-500 ease-out group-hover:scale-[1.6]"
                  />
                  <div className="relative flex items-center justify-between">
                    <span className="grid size-11 place-items-center rounded-xl bg-gradient-to-br from-accent-soft to-surface-subtle text-accent transition-transform duration-300 ease-out group-hover:-translate-y-0.5">
                      <Icon className="size-5" />
                    </span>
                    <span className="font-heading text-sm font-bold tracking-wide text-border-strong transition-colors duration-200 group-hover:text-accent">
                      {step.number}
                    </span>
                  </div>
                  <h3 className="relative mt-7 font-heading text-xl font-bold tracking-tight text-foreground">
                    {step.title}
                  </h3>
                  <p className="relative mt-2.5 text-sm leading-relaxed text-muted">
                    {step.description}
                  </p>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}