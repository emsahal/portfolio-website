import { Quote } from "lucide-react";
import { sectionFlags, testimonials } from "@/content/profile";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";

export function Testimonials() {
  if (!sectionFlags.showTestimonials || testimonials.length === 0) {
    return null;
  }

  return (
    <section id="testimonials" className="section border-t border-border">
      <div className="container-page">
        <SectionHeading
          eyebrow="Testimonials"
          title="What people say about working with me."
        />
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((t, i) => (
            <Reveal
              key={t.name}
              delay={i * 70}
              as="figure"
              className="card relative flex h-full flex-col p-6 sm:p-7"
            >
              <Quote className="size-6 text-accent/40" />
              <blockquote className="mt-4 flex-1 text-[15px] leading-relaxed text-foreground">
                “{t.quote}”
              </blockquote>
              <figcaption className="mt-6 border-t border-border pt-4">
                <p className="text-sm font-semibold text-foreground">{t.name}</p>
                <p className="mt-0.5 text-xs text-muted">{t.role}</p>
              </figcaption>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}