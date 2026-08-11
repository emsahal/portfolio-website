import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { getProject, getPublishedProjects } from "@/content/projects";
import { cn } from "@/lib/utils";
import { GitHubIcon } from "@/components/icons";
import { Reveal } from "@/components/reveal";
import { ProjectCard } from "@/components/project-card";
import { ImageCarousel } from "@/components/image-carousel";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = await getProject(slug);
  if (!project) return {};

  return {
    title: project.seo.title,
    description: project.seo.description,
    alternates: { canonical: `/projects/${project.slug}` },
    openGraph: {
      title: project.seo.title,
      description: project.seo.description,
      url: `/projects/${project.slug}`,
      type: "article",
    },
  };
}

export async function generateStaticParams() {
  return (await getPublishedProjects()).map((p) => ({ slug: p.slug }));
}

function Label({ children }: { children: React.ReactNode }) {
  return <p className="eyebrow mb-4">{children}</p>;
}

export default async function ProjectPage({ params }: PageProps) {
  const { slug } = await params;
  const project = await getProject(slug);
  if (!project) notFound();

  const related = (await getPublishedProjects()).filter((p) =>
    project.related.includes(p.slug)
  );

  const gallery = (
  project.images && project.images.length > 0
    ? project.images
    : project.image
      ? [project.image]
      : []
).filter(Boolean) as string[];

  const facts = [
    { label: "Role", value: project.role },
    { label: "Year", value: project.year },
    { label: "Category", value: project.category },
    { label: "Status", value: project.status === "PUBLISHED" ? "Live" : "In build" },
  ];

  return (
    <article>
      <section className="border-b border-border">
        <div className="container-page pt-32 pb-14 sm:pt-40 sm:pb-16">
          <Link
            href="/#projects"
            className="inline-flex items-center gap-2 text-sm font-medium text-muted transition-colors hover:text-accent"
          >
            <ArrowLeft className="size-4" />
            All projects
          </Link>
          <div className="meta mt-8 flex flex-wrap items-center gap-3">
            <span className="text-accent">{project.category}</span>
            <span className="size-1 rounded-full bg-border-strong" />
            <span>{project.year}</span>
          </div>
          <h1 className="mt-4 max-w-3xl font-heading text-[clamp(2.5rem,6vw,4.5rem)] font-bold leading-[1.02] tracking-[-0.03em] text-foreground">
            {project.title}
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted sm:text-xl">
            {project.tagline}
          </p>
          <div className="mt-9 flex flex-wrap items-center gap-3">
            <Button asChild size="lg">
              <Link href={project.links.github ?? "#"} target="_blank">
                <GitHubIcon className="size-4" />
                View code
              </Link>
            </Button>
            {project.links.live ? (
              <Button asChild variant="outline" size="lg">
                <Link href={project.links.live} target="_blank">
                  Live demo
                  <ArrowUpRight className="size-4" />
                </Link>
              </Button>
            ) : null}
          </div>
        </div>
      </section>

      {gallery.length > 0 ? (
        <section className="border-b border-border">
          <div className="container-page py-10 sm:py-12">
            <div className="relative aspect-[16/8] overflow-hidden rounded-xl border border-border bg-surface-subtle">
              <ImageCarousel
                images={gallery}
                alt={project.title}
                aspect="aspect-[16/8]"
                sizes="(max-width: 768px) 100vw, 1200px"
              />
            </div>
          </div>
        </section>
      ) : null}

      <div className="container-page py-14 sm:py-20">
        <div className="grid gap-14 lg:grid-cols-12">
          <div className="space-y-16 lg:col-span-8">
            <Reveal>
              <Label>Overview</Label>
              <p className="text-lg leading-relaxed text-foreground">
                {project.description}
              </p>
            </Reveal>

            <Reveal>
              <Label>Problem</Label>
              <p className="text-base leading-relaxed text-muted">
                {project.problem}
              </p>
            </Reveal>

            <Reveal>
              <Label>Solution</Label>
              <p className="text-base leading-relaxed text-muted">
                {project.solution}
              </p>
            </Reveal>

            <Reveal>
              <Label>Key features</Label>
              <ul className="grid gap-x-8 gap-y-3 sm:grid-cols-2">
                {project.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-2.5 text-sm text-foreground">
                    <span className="mt-[7px] size-1.5 shrink-0 rounded-full bg-accent" />
                    {feature}
                  </li>
                ))}
              </ul>
            </Reveal>

            {project.architecture ? (
              <Reveal>
                <Label>Architecture</Label>
                <div className="divide-y divide-border border-y border-border">
                  {project.architecture.map((layer) => (
                    <div key={layer.title} className="grid gap-1 py-4 sm:grid-cols-[180px_1fr] sm:gap-6">
                      <p className="text-sm font-semibold text-foreground">
                        {layer.title}
                      </p>
                      <p className="text-sm leading-relaxed text-muted">
                        {layer.description}
                      </p>
                    </div>
                  ))}
                </div>
              </Reveal>
            ) : null}

            <Reveal>
              <Label>Challenges</Label>
              <div className="grid gap-4">
                {project.challenges.map((challenge) => (
                  <div
                    key={challenge.title}
                    className="card p-5 sm:p-6"
                  >
                    <h3 className="font-heading text-base font-bold tracking-tight text-foreground">
                      {challenge.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted">
                      {challenge.description}
                    </p>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>

          <aside className="lg:col-span-4">
            <div className="card sticky top-24 p-6 sm:p-7">
              <p className="eyebrow mb-6">Project facts</p>
              <dl className="space-y-5">
                {facts.map((fact) => (
                  <div key={fact.label} className="border-b border-border pb-4 last:border-0 last:pb-0">
                    <dt className="meta">{fact.label}</dt>
                    <dd className="mt-1 text-sm font-semibold text-foreground">
                      {fact.value}
                    </dd>
                  </div>
                ))}
              </dl>
              <div className="mt-7">
                <p className="meta mb-3">Technology</p>
                <div className="flex flex-wrap gap-1.5">
                  {project.technologies.map((tech) => (
                    <Badge key={tech} variant="outline">
                      {tech}
                    </Badge>
                  ))}
                </div>
              </div>
            </div>
          </aside>
        </div>

        {project.metrics && project.metrics.length > 0 ? (
          <Reveal className="mt-16 grid gap-4 border-t border-border pt-12 sm:grid-cols-3">
            {project.metrics.map((metric) => (
              <div key={metric.label} className="border-l-2 border-accent pl-5">
                <p className="font-heading text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
                  {metric.value}
                </p>
                <p className="mt-1 text-sm text-muted">{metric.label}</p>
              </div>
            ))}
          </Reveal>
        ) : null}

        <Reveal className="mt-16">
          <Label>Outcome</Label>
          <p className="max-w-2xl text-base leading-relaxed text-muted">
            {project.outcome}
          </p>
        </Reveal>
      </div>

      {related.length > 0 ? (
        <section className="border-t border-border">
          <div className="container-page section">
            <Reveal>
              <h2 className="font-heading text-2xl font-bold tracking-tight sm:text-3xl">
                Related projects
              </h2>
            </Reveal>
            <div className={cn("mt-10 grid gap-5 md:grid-cols-2")}>
              {related.map((relatedProject, i) => (
                <ProjectCard
                  key={relatedProject.slug}
                  project={relatedProject}
                  index={i}
                />
              ))}
            </div>
            <Reveal className="mt-10">
              <Link
                href="/#contact"
                className="card card-hover flex flex-col items-start justify-between gap-4 p-7 sm:flex-row sm:items-center sm:p-8"
              >
                <div>
                  <h3 className="font-heading text-xl font-bold tracking-tight text-foreground">
                    Like what I build?
                  </h3>
                  <p className="mt-1 text-sm text-muted">
                    Let&apos;s talk about your project.
                  </p>
                </div>
                <span className="inline-flex items-center gap-2 text-sm font-medium text-accent">
                  Get in touch
                  <ArrowUpRight className="size-4" />
                </span>
              </Link>
            </Reveal>
          </div>
        </section>
      ) : null}
    </article>
  );
}