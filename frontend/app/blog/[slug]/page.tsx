import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, Clock } from "lucide-react";
import { getBlog, getPublishedBlogs } from "@/content/blogs";
import { formatDate } from "@/lib/utils";
import { BlogContent } from "@/components/blog-content";
import { Reveal } from "@/components/reveal";
import { Button } from "@/components/ui/button";

const imagesBaseUrl = (url: string): string => {
  if (/^https?:\/\//.test(url)) return url;
  const base = process.env.NEXT_PUBLIC_API_URL?.replace(/\/api$/, "") ?? "http://localhost:4000";
  return `${base}${url}`;
};

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const blog = await getBlog(slug);
  if (!blog) return {};

  return {
    title: blog.seo.title,
    description: blog.seo.description,
    alternates: { canonical: `/blog/${blog.slug}` },
    openGraph: {
      title: blog.seo.title,
      description: blog.seo.description,
      url: `/blog/${blog.slug}`,
      type: "article",
      publishedTime: blog.publishedAt,
    },
  };
}

export async function generateStaticParams() {
  return (await getPublishedBlogs()).map((b) => ({ slug: b.slug }));
}

export default async function BlogPage({ params }: PageProps) {
  const { slug } = await params;
  const blog = await getBlog(slug);
  if (!blog) notFound();

  const related = (await getPublishedBlogs()).filter((b) =>
    blog.related.includes(b.slug)
  );

  return (
    <article>
      <header className="border-b border-border">
        <div className="container-page max-w-[46rem] pt-32 pb-12 sm:pt-40 sm:pb-16">
          <Link
            href="/#blog"
            className="inline-flex items-center gap-2 text-sm font-medium text-muted transition-colors hover:text-accent"
          >
            <ArrowLeft className="size-4" />
            All articles
          </Link>
          <div className="meta mt-10 flex flex-wrap items-center gap-3">
            <span className="text-accent">{blog.category}</span>
            <span className="size-1 rounded-full bg-border-strong" />
            <span>{formatDate(blog.publishedAt)}</span>
            <span className="size-1 rounded-full bg-border-strong" />
            <span className="inline-flex items-center gap-1.5">
              <Clock className="size-3.5" />
              {blog.readingMinutes} min read
            </span>
          </div>
          <h1 className="mt-5 font-heading text-[clamp(2rem,5vw,3.25rem)] font-bold leading-[1.08] tracking-[-0.02em] text-foreground">
            {blog.title}
          </h1>
          <p className="mt-5 text-lg leading-relaxed text-muted">
            {blog.description}
          </p>
        </div>
      </header>

      {blog.image ? (
        <div className="container-page max-w-[46rem] pt-10">
          <div className="relative aspect-[16/9] overflow-hidden rounded-xl border border-border bg-surface-subtle">
            <Image
              src={imagesBaseUrl(blog.image)}
              alt={blog.title}
              fill
              sizes="(max-width: 768px) 100vw, 1100px"
              className="object-cover"
              unoptimized
            />
          </div>
        </div>
      ) : null}

      <div className="container-page max-w-[46rem] py-12 sm:py-16">
        <BlogContent blocks={blog.content} />

        <Reveal className="mt-14 border-t border-border pt-8">
          <p className="eyebrow mb-4">Key takeaways</p>
          <ul className="grid gap-3">
            {blog.takeaways.map((takeaway) => (
              <li
                key={takeaway}
                className="flex items-start gap-3 rounded-lg border border-border bg-card p-4 text-sm text-foreground"
              >
                <span className="mt-[7px] size-1.5 shrink-0 rounded-full bg-accent" />
                {takeaway}
              </li>
            ))}
          </ul>
        </Reveal>

        {blog.linkedinUrl ? (
          <Reveal className="mt-8">
            <p className="text-sm text-muted">
              This article started as a post on{" "}
              <a
                href={blog.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-accent hover:underline"
              >
                LinkedIn
              </a>
              .
            </p>
          </Reveal>
        ) : null}

        {related.length > 0 ? (
          <Reveal className="mt-16">
            <p className="eyebrow mb-5">Keep reading</p>
            <div className="grid gap-4">
              {related.map((article) => (
                <Link
                  key={article.slug}
                  href={`/blog/${article.slug}`}
                  className="card card-hover group flex flex-col items-start justify-between gap-3 p-6 sm:flex-row sm:items-center"
                >
                  <div>
                    <h3 className="font-heading text-lg font-bold tracking-tight text-foreground">
                      {article.title}
                    </h3>
                    <p className="mt-1 text-sm text-muted">
                      {article.category} · {formatDate(article.publishedAt)}
                    </p>
                  </div>
                  <ArrowUpRight className="size-5 shrink-0 text-accent transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </Link>
              ))}
            </div>
          </Reveal>
        ) : null}

        <Reveal className="mt-16">
          <Button asChild size="lg" variant="outline">
            <Link href="/#contact">
              Have a topic in mind? Start a conversation.
              <ArrowUpRight className="size-4" />
            </Link>
          </Button>
        </Reveal>
      </div>
    </article>
  );
}