"use client";

import { LogoLoop } from "@/components/logo-loop";
import { technologyLogos } from "@/components/tech-logos";
import { SectionHeading } from "@/components/section-heading";
import { Reveal } from "@/components/reveal";

const groups: {
  name: string;
  direction: "left" | "right";
  logos: typeof technologyLogos;
}[] = [
  {
    name: "build",
    direction: "left",
    logos: technologyLogos.slice(0, 8),
  },
  {
    name: "automate",
    direction: "right",
    logos: technologyLogos.slice(8),
  },
];

export function Tools() {
  return (
    <section id="tools" className="border-t border-border">
      <div className="container-page section">
        <SectionHeading
          eyebrow="Tools & Technologies"
          title="The toolbox behind the build."
          description="Two loops, endless momentum — the tools I ship with every day."
        />
        <Reveal>
          <div className="space-y-10 py-4">
            {groups.map((group, i) => (
              <LogoLoop
                key={group.name}
                logos={group.logos.map(({ name, href, color, Icon }) => ({
                  node: <Icon size="1em" color={color} aria-hidden="true" />,
                  title: name,
                  href,
                }))}
                speed={60 + i * 10}
                direction={group.direction}
                logoHeight={48}
                gap={72}
                pauseOnHover
                scaleOnHover
                fadeOut
                fadeOutColor="var(--background)"
                ariaLabel={`${group.name} tools and technologies`}
                className="tools-loop"
                style={{ color: "var(--foreground)" }}
              />
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}