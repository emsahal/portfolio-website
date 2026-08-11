import { services } from "@/content/profile";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";
import { Globe, Bot, Server, Workflow, Boxes, ArrowRight } from "lucide-react";
import type { LucideIcon } from "lucide-react";

const serviceIcons: LucideIcon[] = [Globe, Bot, Server, Workflow, Boxes];

export function Services() {
  return (
    <section id="services" className="section">
      <div className="container-page">
        <SectionHeading
          eyebrow="What I offer"
          title="Design, build and automate web products."
          description="Capabilities I bring to a project — from the first technical discussion to long-term maintenance."
        />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service, i) => {
            const Icon = serviceIcons[i] ?? Globe;
            return (
              <Reveal
                key={service.title}
                delay={i * 60}
                as="article"
                className="card card-hover group relative flex flex-col overflow-hidden p-6 sm:p-7"
              >
                <span
                  aria-hidden="true"
                  className="absolute -right-6 -top-6 -z-10 size-36 rounded-full bg-gradient-to-br from-accent-soft to-transparent transition-transform duration-500 ease-out group-hover:scale-[1.6]"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute bottom-3 right-2 size-24 translate-y-6 text-accent/[0.16] opacity-0 transition-all duration-500 ease-out group-hover:translate-y-0 group-hover:opacity-100"
                >
                  <Icon className="size-full" strokeWidth={1} />
                </span>
                <div className="relative flex items-center justify-between">
                  <span className="grid size-11 place-items-center rounded-xl bg-gradient-to-br from-accent-soft to-surface-subtle text-accent transition-transform duration-300 ease-out group-hover:-translate-y-0.5">
                    <Icon className="size-5" />
                  </span>
                  <span className="font-heading text-sm font-bold tracking-wide text-border-strong transition-colors duration-200 group-hover:text-accent">
                    0{i + 1}
                  </span>
                </div>
                <h3 className="relative mt-7 font-heading text-xl font-bold tracking-tight text-foreground">
                  {service.title}
                </h3>
                <p className="relative mt-2.5 text-sm leading-relaxed text-muted">
                  {service.description}
                </p>
                <ul className="relative mt-6 space-y-1.5 border-t border-border pt-5">
                  {service.points.map((point) => (
                    <li key={point} className="flex items-center gap-2 text-[13px] text-muted">
                      <span className="size-1 rounded-full bg-accent/70" />
                      {point}
                    </li>
                  ))}
                </ul>
              </Reveal>
            );
          })}
          <Reveal
            delay={services.length * 60}
            as="article"
            className="group flex flex-col justify-between overflow-hidden rounded-xl border border-dashed border-border-strong bg-gradient-to-br from-card to-surface-subtle p-6 sm:p-7"
          >
            <div className="relative">
              <span className="grid size-11 place-items-center rounded-xl bg-gradient-to-br from-foreground to-foreground/70 text-background transition-transform duration-300 ease-out group-hover:-translate-y-0.5">
                <ArrowRight className="size-5" />
              </span>
              <h3 className="mt-7 font-heading text-xl font-bold tracking-tight text-foreground">
                Something custom?
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-muted">
                If your requirement doesn&apos;t fit a standard category, let&apos;s
                talk about a tailored solution.
              </p>
            </div>
            <a
              href="#contact"
              className="mt-6 inline-flex items-center gap-1.5 text-sm font-medium text-accent transition-colors hover:underline"
            >
              Start a project
              <ArrowRight className="size-3.5" />
            </a>
          </Reveal>
        </div>
      </div>
    </section>
  );
}