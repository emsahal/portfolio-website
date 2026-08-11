"use client";

import * as React from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Project } from "@/lib/types";
import { cn } from "@/lib/utils";
import { GitHubIcon } from "@/components/icons";
import { ProjectVisual } from "@/components/project-visual";
import { Reveal } from "@/components/reveal";

export function ProjectCard({
  project,
  index,
  className,
}: {
  project: Project;
  index: number;
  className?: string;
}) {
  const swiped = React.useRef(false);

  return (
    <Reveal
      delay={index * 90}
      as="article"
      className={cn("card card-hover group overflow-hidden", className)}
    >
      <Link
        href={`/projects/${project.slug}`}
        className="block"
        onClickCapture={(e) => {
          if (swiped.current) {
            e.preventDefault();
            e.stopPropagation();
            swiped.current = false;
          }
        }}
      >
        <ProjectVisual
          title={project.title}
          index={String(index + 1).padStart(2, "0")}
          image={project.image}
          images={project.images}
          onSwiped={() => {
            swiped.current = true;
          }}
        />
        <div className="p-6 sm:p-7">
          <div className="meta flex items-center justify-between">
            <span>{project.category}</span>
            <span>{project.year}</span>
          </div>
          <h3 className="mt-3 font-heading text-2xl font-bold tracking-tight text-foreground group-hover:text-accent transition-colors duration-200">
            {project.title}
          </h3>
          <p className="mt-2.5 text-sm leading-relaxed text-muted">
            {project.summary}
          </p>
          <div className="mt-5 flex flex-wrap gap-1.5">
            {project.technologies.slice(0, 4).map((tech) => (
              <span
                key={tech}
                className="rounded-full border border-border bg-surface-subtle px-2.5 py-0.5 text-[11px] font-medium text-muted"
              >
                {tech}
              </span>
            ))}
          </div>
          <div className="mt-6 flex items-center justify-between border-t border-border pt-5">
            <span className="inline-flex items-center gap-1.5 text-sm font-medium text-accent">
              View case study
              <ArrowUpRight className="size-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </span>
            <span className="flex items-center gap-2 text-muted">
              {project.links.github ? (
                <GitHubIcon className="size-4" />
              ) : null}
              {project.links.live ? (
                <span className="size-1.5 rounded-full bg-accent" />
              ) : null}
            </span>
          </div>
        </div>
      </Link>
    </Reveal>
  );
}