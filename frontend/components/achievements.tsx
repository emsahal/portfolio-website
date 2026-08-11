import { BadgeCheck } from "lucide-react";
import { achievements } from "@/content/profile";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";
import { Badge } from "@/components/ui/badge";

export function Achievements() {
  if (achievements.length === 0) return null;

  return (
    <section id="achievements" className="section pt-0">
      <div className="container-page">
        <SectionHeading
          eyebrow="Achievements & certifications"
          title="Milestones and credentials."
        />
        <div className="grid gap-4 sm:grid-cols-2">
          {achievements.map((item, i) => (
            <Reveal
              key={item.title}
              delay={i * 60}
              className="card card-hover group flex items-start gap-5 p-6 sm:p-7"
            >
              <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-accent-soft to-surface-subtle text-accent transition-transform duration-300 ease-out group-hover:-translate-y-0.5">
                <BadgeCheck className="size-5" />
              </span>
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2.5">
                  <h3 className="font-heading text-lg font-bold tracking-tight text-foreground">
                    {item.title}
                  </h3>
                  <Badge variant="outline">{item.source}</Badge>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  {item.detail}
                </p>
                <p className="mt-3 text-xs font-medium tracking-wide text-border-strong">
                  {item.year}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}