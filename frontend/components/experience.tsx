import { experience } from "@/content/profile";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";
import { Badge } from "@/components/ui/badge";

function formatPeriod(start: string, end: string) {
  const startDate = new Date(start);
  const startLabel = startDate.toLocaleDateString("en-US", {
    month: "short",
    year: "numeric",
  });
  const endLabel =
    end.toLowerCase() === "present"
      ? "Present"
      : new Date(end).toLocaleDateString("en-US", { month: "short", year: "numeric" });
  return `${startLabel} — ${endLabel}`;
}

export function Experience() {
  return (
    <section id="experience" className="section">
      <div className="container-page">
        <SectionHeading
          eyebrow="Experience"
          title="Where I've been and what I build."
          description="Selected roles and engagements from my professional profile."
        />
        <div className="space-y-0">
          {experience.map((item, i) => (
            <Reveal
              key={item.id}
              delay={i * 60}
              className="relative grid gap-3 pb-12 pl-6 last:pb-0 sm:grid-cols-[240px_1fr] sm:gap-8 sm:pl-8"
            >
              <span
                aria-hidden="true"
                className="absolute left-0 top-1.5 h-full w-px bg-border"
              />
              <span
                aria-hidden="true"
                className="absolute left-[-4px] top-1.5 size-2.5 rounded-full bg-accent ring-4 ring-background"
              />
              <div className="pt-0.5">
                <p className="meta">{formatPeriod(item.start, item.end)}</p>
                <p className="mt-2 text-sm font-semibold text-foreground">
                  {item.company}
                </p>
              </div>
              <div>
                <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
                  <h3 className="font-heading text-xl font-bold tracking-tight text-foreground">
                    {item.title}
                  </h3>
                  <Badge variant="neutral">{item.employmentType}</Badge>
                </div>
                <p className="mt-3 max-w-prose text-sm leading-relaxed text-muted">
                  {item.description}
                </p>
                {item.achievements.length > 0 ? (
                  <ul className="mt-4 space-y-1.5">
                    {item.achievements.map((achievement) => (
                      <li
                        key={achievement}
                        className="flex items-start gap-2.5 text-sm text-foreground"
                      >
                        <span className="mt-[9px] size-1 shrink-0 rounded-full bg-accent" />
                        {achievement}
                      </li>
                    ))}
                  </ul>
                ) : null}
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {item.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full border border-border px-2.5 py-0.5 text-[11px] font-medium text-muted"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}