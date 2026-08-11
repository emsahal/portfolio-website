"use client";

import * as React from "react";
import Link from "next/link";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { nav, site } from "@/lib/site";
import { Logo } from "@/components/logo";
import { GitHubIcon, LinkedInIcon } from "@/components/icons";
import { ThemeToggle } from "@/components/theme-toggle";

export function Navbar() {
  const [open, setOpen] = React.useState(false);
  const [scrolled, setScrolled] = React.useState(false);

  React.useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const closeMenu = React.useCallback(() => setOpen(false), []);

  React.useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-300",
        scrolled || open
          ? "border-b border-border bg-background/90 backdrop-blur-md"
          : "border-b border-transparent bg-background"
      )}
    >
      <div className="container-page flex h-16 items-center justify-between gap-4">
        <Logo />

        <nav aria-label="Primary" className="hidden items-center gap-1 lg:flex">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="rounded-md px-3 py-2 text-sm font-medium text-muted transition-colors duration-150 hover:bg-surface-subtle hover:text-foreground"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-1.5 lg:flex">
          <a
            href={site.links.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub profile"
            className="grid size-9 place-items-center rounded-md text-muted transition-colors duration-150 hover:bg-surface-subtle hover:text-accent"
          >
            <GitHubIcon className="size-[18px]" />
          </a>
          <a
            href={site.links.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn profile"
            className="grid size-9 place-items-center rounded-md text-muted transition-colors duration-150 hover:bg-surface-subtle hover:text-accent"
          >
            <LinkedInIcon className="size-[18px]" />
          </a>
          <ThemeToggle />
          <Link
            href="/#contact"
            className="ml-2 inline-flex h-9 items-center gap-1.5 rounded-lg bg-foreground px-4 text-sm font-medium text-background transition-colors duration-150 hover:bg-accent"
          >
            Let&apos;s talk
            <ArrowUpRight className="size-4" />
          </Link>
        </div>

        <button
          type="button"
          className="grid size-9 place-items-center rounded-lg text-foreground hover:bg-surface-subtle lg:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
      </div>

      <div
        id="mobile-menu"
        className={cn(
          "fixed inset-0 top-16 z-40 bg-background transition-opacity duration-200 lg:hidden",
          open ? "opacity-100" : "pointer-events-none opacity-0"
        )}
      >
        <nav
          aria-label="Mobile"
          className="container-page flex h-full flex-col overflow-y-auto py-8"
        >
          <ul className="flex flex-col divide-y divide-border">
            {nav.map((item, i) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  onClick={closeMenu}
                  className="flex items-center justify-between py-4 font-heading text-2xl font-bold tracking-tight text-foreground transition-colors hover:text-accent"
                >
                  <span>{item.label}</span>
                  <span className="font-body text-sm font-medium text-muted">
                    0{i + 1}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
          <div className="mt-8 flex items-center gap-3">
            <a
              href={site.links.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub profile"
              className="grid size-11 place-items-center rounded-lg border border-border text-muted"
            >
              <GitHubIcon className="size-5" />
            </a>
            <a
              href={site.links.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn profile"
              className="grid size-11 place-items-center rounded-lg border border-border text-muted"
            >
              <LinkedInIcon className="size-5" />
            </a>
            <ThemeToggle />
            <a
              href={`mailto:${site.email}`}
              className="ml-auto inline-flex h-11 items-center justify-center rounded-lg bg-foreground px-5 text-sm font-medium text-background"
            >
              Let&apos;s talk
            </a>
          </div>
        </nav>
      </div>
    </header>
  );
}