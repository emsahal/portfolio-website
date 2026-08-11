import Link from "next/link";
import Image from "next/image";
import { ArrowDown } from "lucide-react";
import { site } from "@/lib/site";
import { profile } from "@/content/profile";
import { Button } from "@/components/ui/button";
import { GitHubIcon, LinkedInIcon } from "@/components/icons";
import { Reveal } from "@/components/reveal";
import profileImage from "@/app/profile.jpeg";

export function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div className="container-page flex min-h-[88svh] flex-col justify-end pt-32 pb-12 sm:pt-40 sm:pb-16">
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-8">
            <Reveal>
              <h1 className="font-heading text-[clamp(3rem,9vw,6rem)] font-bold leading-[0.95] tracking-[-0.04em] text-foreground">
                {profile.name}
              </h1>
            </Reveal>

            <Reveal delay={80}>
              <p className="mt-6 max-w-xl font-heading text-xl font-medium leading-snug tracking-tight text-foreground sm:text-2xl lg:text-[1.65rem]">
                {profile.headline}
              </p>
            </Reveal>

            <Reveal delay={160}>
              <p className="mt-4 max-w-lg text-base text-muted sm:text-lg">
                {profile.intro}
              </p>
            </Reveal>

            <Reveal delay={240}>
              <div className="mt-10 flex flex-wrap items-center gap-3">
                <Button asChild size="lg">
                  <Link href="/#projects">
                    View Projects
                    <ArrowDown className="size-4" />
                  </Link>
                </Button>
                <Button asChild variant="outline" size="lg">
                  <Link href="/#contact">Contact Me</Link>
                </Button>
                <div className="flex items-center gap-1 pl-1">
                  <a
                    href={site.links.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="GitHub profile"
                    className="grid size-11 place-items-center rounded-lg text-muted transition-colors hover:bg-surface-subtle hover:text-accent"
                  >
                    <GitHubIcon className="size-[19px]" />
                  </a>
                  <a
                    href={site.links.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="LinkedIn profile"
                    className="grid size-11 place-items-center rounded-lg text-muted transition-colors hover:bg-surface-subtle hover:text-accent"
                  >
                    <LinkedInIcon className="size-[19px]" />
                  </a>
                </div>
              </div>
            </Reveal>
          </div>

          <Reveal delay={200} className="lg:col-span-4">
            <div className="relative mx-auto max-w-[16rem] sm:max-w-[18rem] lg:mx-0 lg:mt-4 lg:max-w-none">
              <div
                aria-hidden="true"
                className="absolute -right-4 -top-4 -z-10 hidden h-full w-full rounded-2xl bg-accent-soft sm:block"
              />
              <Image
                src={profileImage}
                alt="Portrait of Sahal Sajeed"
                priority
                sizes="(min-width: 1024px) 30vw, 60vw"
                className="aspect-[4/5] w-full rounded-2xl border border-border object-cover shadow-lift"
              />
              <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-1 text-xs text-muted">
                <span className="inline-flex items-center gap-1.5">
                  <span className="size-1.5 rounded-full bg-accent" />
                  {profile.location}
                </span>
                <span>Open to work</span>
              </div>
            </div>
          </Reveal>
        </div>

        </div>
      <div className="pointer-events-none absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-background to-transparent" />
    </section>
  );
}