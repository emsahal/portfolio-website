import { Star } from "lucide-react";
import { githubHighlights, sectionFlags } from "@/content/profile";
import { site } from "@/lib/site";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";
import { GitHubIcon } from "@/components/icons";

export function GitHubSection() {
  if (!sectionFlags.showGithub) return null;

  return (
    <section id="opensource" className="bg-accent-soft">
      <div className="container-page section">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-4">
            <SectionHeading
              eyebrow="Open source"
              title="Selected work on GitHub."
              className="mb-6 sm:mb-6"
            />
            <p className="max-w-sm text-base text-muted">
              Public repositories, contributions and side projects. A summary of
              what I&apos;m working on and pushing to the open.
            </p>
            <a
              href={site.links.github}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 inline-flex h-11 items-center gap-2 rounded-lg bg-foreground px-5 text-sm font-medium text-background transition-colors hover:bg-accent"
            >
              <GitHubIcon className="size-4" />
              View GitHub profile
            </a>
          </Reveal>

          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-8">
            {githubHighlights.map((repo, i) => (
              <Reveal
                key={repo.repo}
                delay={i * 70}
                className={i === 0 ? "sm:col-span-2" : ""}
              >
                <a
                  href={repo.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="card card-hover flex h-full flex-col justify-between p-6"
                >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="font-heading text-lg font-bold tracking-tight text-foreground">
                      {repo.repo}
                    </span>
                    <GitHubIcon className="size-4 text-muted" />
                  </div>
                  <p className="mt-2.5 text-sm leading-relaxed text-muted">
                    {repo.description}
                  </p>
                </div>
                <div className="mt-6 flex items-center gap-4 text-xs text-muted">
                  <span className="inline-flex items-center gap-1.5">
                    <span className="size-2.5 rounded-full bg-accent" />
                    {repo.language}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <Star className="size-3.5 fill-current" />
                    {repo.stars}
                  </span>
                </div>
                </a>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}