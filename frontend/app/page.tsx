import { Hero } from "@/components/hero";
import { About } from "@/components/about";
import { Services } from "@/components/services";
import { Projects } from "@/components/projects";
import { Experience } from "@/components/experience";
import { Skills } from "@/components/skills";
import { Tools } from "@/components/tools";
import { Workflow } from "@/components/workflow";
import { BlogSection } from "@/components/blog-section";
import { Testimonials } from "@/components/testimonials";
import { Achievements } from "@/components/achievements";
import { GitHubSection } from "@/components/github-section";
import { Contact } from "@/components/contact";

export default function HomePage() {
  return (
    <>
      <Hero />
      <About />
      <Services />
      <Projects />
      <Experience />
      <Skills />
      <Tools />
      <Workflow />
      <BlogSection />
      <Testimonials />
      <Achievements />
      <GitHubSection />
      <Contact />
    </>
  );
}