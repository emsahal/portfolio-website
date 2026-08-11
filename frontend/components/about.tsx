import { Check } from "lucide-react";
import { profile } from "@/content/profile";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";

export function About() {
  return (
    <section id="about" className="section border-t border-border">
      <div className="container-page">
        <SectionHeading
          eyebrow="About"
          title={
            <>
              Engineering products from{" "}
              <span className="text-accent">interface to infrastructure</span>.
            </>
          }
        />
        <div className="grid gap-12 lg:grid-cols-12">
          <Reveal className="lg:col-span-7">
            <div className="space-y-5 text-base leading-relaxed text-muted sm:text-lg">
              {profile.about.map((paragraph) => (
                <p key={paragraph.slice(0, 24)}>{paragraph}</p>
              ))}
            </div>
          </Reveal>
          <Reveal delay={120} className="lg:col-span-5">
            <div className="card p-6 sm:p-8">
              <p className="eyebrow mb-6">What I focus on</p>
              <ul className="space-y-4">
                {profile.focus.map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <span className="mt-1 grid size-5 shrink-0 place-items-center rounded-md bg-accent-soft text-accent">
                      <Check className="size-3.5" strokeWidth={3} />
                    </span>
                    <span className="text-sm font-medium text-foreground sm:text-[15px]">
                      {item}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}