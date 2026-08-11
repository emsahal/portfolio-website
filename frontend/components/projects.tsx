import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { getPublishedProjects } from "@/content/projects";
import { site } from "@/lib/site";
import { ProjectCard } from "@/components/project-card";
import { SectionHeading } from "@/components/section-heading";
import { GitHubIcon } from "@/components/icons";
import { Reveal } from "@/components/reveal";

export async function Projects() {
  const published = await getPublishedProjects();
  const projects =
    published.length > 0
      ? (published.filter((p) => p.featured).slice(0, 3).length > 0
          ? published.filter((p) => p.featured).slice(0, 3)
          : published.slice(0, 3))
      : [];

  return (
    <section id="projects" className="section border-t border-border">
      <div className="container-page">
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <SectionHeading
            eyebrow="Selected projects"
            title="Case studies from the work I ship."
            description="A few of the strongest pieces — selected, not everything. Each one is a small story in problem, approach and outcome."
            className="mb-0 sm:mb-0"
          />
          <div className="flex shrink-0 gap-2 pb-1">
            <Link
              href={site.links.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-10 items-center gap-2 rounded-lg border border-border px-4 text-sm font-medium text-foreground transition-colors hover:bg-surface-subtle"
            >
              <GitHubIcon className="size-4" />
              GitHub
            </Link>
          </div>
        </div>

        <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3 sm:mt-16">
          {projects.map((project, i) => (
            <ProjectCard key={project.slug} project={project} index={i} />
          ))}
        </div>

        <Reveal className="mt-10">
          <Link
            href="/#blog"
            className="group inline-flex items-center gap-2 text-sm font-medium text-accent hover:underline"
          >
            More on process and lessons in the blog
            <ArrowRight className="size-4 transition-transform duration-200 group-hover:translate-x-0.5" />
          </Link>
        </Reveal>
      </div>
    </section>
  );
}