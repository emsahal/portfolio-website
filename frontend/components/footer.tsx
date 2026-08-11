import Link from "next/link";
import { site, nav } from "@/lib/site";
import { GitHubIcon, LinkedInIcon } from "@/components/icons";
import { Separator } from "@/components/ui/separator";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-border">
      <div className="container-page pb-10 pt-16 sm:pt-20">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-5">
            <p className="font-heading text-xl font-bold tracking-tight text-foreground">
              {site.name}
            </p>
            <p className="mt-1 text-sm text-muted">{site.role}</p>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-muted">
              Building fast, reliable web products and intelligent automation —
              from interface to infrastructure.
            </p>
            <div className="mt-6 flex items-center gap-2">
              <a
                href={site.links.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub profile"
                className="grid size-10 place-items-center rounded-lg border border-border text-muted transition-colors hover:border-accent hover:text-accent"
              >
                <GitHubIcon className="size-[18px]" />
              </a>
              <a
                href={site.links.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn profile"
                className="grid size-10 place-items-center rounded-lg border border-border text-muted transition-colors hover:border-accent hover:text-accent"
              >
                <LinkedInIcon className="size-[18px]" />
              </a>
              <a
                href={`mailto:${site.email}`}
                className="ml-1 inline-flex items-center gap-1.5 text-sm font-medium text-accent transition-colors hover:underline"
              >
                {site.email}
              </a>
            </div>
          </div>

          <nav aria-label="Footer" className="lg:col-span-4">
            <p className="eyebrow mb-5">Explore</p>
            <ul className="grid grid-cols-2 gap-x-6 gap-y-3">
              {nav.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-muted transition-colors hover:text-accent"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/blog"
                  className="text-sm text-muted transition-colors hover:text-accent"
                >
                  All articles
                </Link>
              </li>
            </ul>
          </nav>

          <div className="lg:col-span-3">
            <p className="eyebrow mb-5">Get in touch</p>
            <p className="text-sm text-muted">
              Available for freelance and contract work. Let&apos;s discuss what
              you&apos;re building.
            </p>
            <Link
              href="/#contact"
              className="mt-5 inline-flex items-center gap-1.5 rounded-lg bg-foreground px-4 py-2.5 text-sm font-medium text-background transition-colors hover:bg-accent"
            >
              Start a conversation
            </Link>
          </div>
        </div>

        <Separator className="my-10" />

        <div className="flex flex-col justify-between gap-2 text-xs text-muted sm:flex-row sm:items-center">
          <p>
            © {year} {site.name}. All rights reserved.
          </p>
          <p>
            Built with <span className="text-foreground">Next.js</span> and
            powered by an intelligent content pipeline.
          </p>
        </div>
      </div>
    </footer>
  );
}