import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, Clock } from "lucide-react";
import type { Blog } from "@/lib/types";
import { cn, formatDate } from "@/lib/utils";
import { Reveal } from "@/components/reveal";

const imagesBaseUrl = (url: string): string => {
  if (/^https?:\/\//.test(url)) return url;
  const base = process.env.NEXT_PUBLIC_API_URL?.replace(/\/api$/, "") ?? "http://localhost:4000";
  return `${base}${url}`;
};

export function BlogCard({
  blog,
  index,
  featured = false,
}: {
  blog: Blog;
  index: number;
  featured?: boolean;
}) {
  return (
    <Reveal
      delay={index * 80}
      as="article"
      className={cn(
        "card card-hover group flex h-full flex-col overflow-hidden",
        featured && "lg:col-span-2"
      )}
    >
      <Link href={`/blog/${blog.slug}`} className="flex h-full flex-col p-6 sm:p-7">
        {blog.image ? (
          <div className={cn("relative -mx-6 -mt-6 mb-5 aspect-[16/9] overflow-hidden rounded-t-xl border-b border-border bg-surface-subtle sm:-mx-7 sm:-mt-7")}>
            <Image
              src={imagesBaseUrl(blog.image)}
              alt={blog.title}
              fill
              sizes="(max-width: 768px) 100vw, 640px"
              className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
              unoptimized
            />
          </div>
        ) : null}
        <div className="meta flex items-center justify-between gap-4">
          <span className="text-accent">{blog.category}</span>
          <span className="inline-flex items-center gap-1.5">
            <Clock className="size-3.5" />
            {blog.readingMinutes} min read
          </span>
        </div>
        <h3
          className={cn(
            "mt-4 font-heading font-bold tracking-tight text-foreground group-hover:text-accent transition-colors duration-200",
            featured ? "text-2xl sm:text-3xl" : "text-xl"
          )}
        >
          {blog.title}
        </h3>
        <p className="mt-3 flex-1 text-sm leading-relaxed text-muted">
          {blog.description}
        </p>
        <div className="mt-6 flex items-center justify-between border-t border-border pt-5">
          <span className="meta">{formatDate(blog.publishedAt)}</span>
          <span className="inline-flex items-center gap-1 text-sm font-medium text-accent">
            Read article
            <ArrowUpRight className="size-4" strokeWidth={2.25} />
          </span>
        </div>
      </Link>
    </Reveal>
  );
}