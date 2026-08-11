import { getPublishedBlogs } from "@/content/blogs";
import { BlogCard } from "@/components/blog-card";
import { SectionHeading } from "@/components/section-heading";

export async function BlogSection() {
  const blogs = (await getPublishedBlogs()).slice(0, 3);
  if (blogs.length === 0) return null;

  return (
    <section id="blog" className="section border-t border-border">
      <div className="container-page">
        <SectionHeading
          eyebrow="Blog & writing"
          title="Notes on building and automation."
          description="Long-form writing about the systems behind the work — architecture, performance and lessons from shipping."
        />
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {blogs.map((blog, i) => (
            <BlogCard
              key={blog.slug}
              blog={blog}
              index={i}
              featured={i === 0}
            />
          ))}
        </div>
      </div>
    </section>
  );
}