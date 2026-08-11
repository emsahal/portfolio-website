import { Mail } from "lucide-react";
import { site } from "@/lib/site";
import { ContactForm } from "@/components/contact-form";
import { GitHubIcon, LinkedInIcon } from "@/components/icons";
import { Reveal } from "@/components/reveal";

const contactLinks = [
  { label: "Email", value: site.email, href: `mailto:${site.email}`, icon: Mail },
  { label: "GitHub", value: "@sahalsajeed", href: site.links.github, icon: GitHubIcon },
  {
    label: "LinkedIn",
    value: "in/sahalsajeed",
    href: site.links.linkedin,
    icon: LinkedInIcon,
  },
];

export function Contact() {
  return (
    <section id="contact" className="section">
      <div className="container-page">
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-5">
            <p className="eyebrow">Contact</p>
            <h2 className="mt-4 max-w-sm font-heading text-[clamp(2.25rem,5vw,3.5rem)] font-bold leading-[1.02] tracking-tight text-foreground">
              Have something worth building?
            </h2>
            <p className="mt-5 max-w-sm text-base leading-relaxed text-muted sm:text-lg">
              Whether it&apos;s a full product, an API, or an automation that
              saves your team hours every week — tell me about it.
            </p>
            <ul className="mt-10 space-y-4">
              {contactLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    target={link.href.startsWith("http") ? "_blank" : undefined}
                    rel={
                      link.href.startsWith("http")
                        ? "noopener noreferrer"
                        : undefined
                    }
                    className="group flex items-center justify-between gap-4 border-b border-border py-3 text-sm transition-colors hover:border-accent"
                  >
                    <span className="flex items-center gap-3">
                      <link.icon className="size-[18px] text-muted transition-colors group-hover:text-accent" />
                      <span className="font-medium text-foreground">
                        {link.label}
                      </span>
                    </span>
                    <span className="text-muted transition-colors group-hover:text-accent">
                      {link.value}
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={120} className="lg:col-span-7">
            <div className="card p-6 sm:p-9">
              <h3 className="font-heading text-xl font-bold tracking-tight text-foreground">
                Send a note
              </h3>
              <p className="mt-1.5 text-sm text-muted">
                I usually reply within a day or two.
              </p>
              <div className="mt-7">
                <ContactForm />
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}