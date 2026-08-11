"use client";

import * as React from "react";
import { Loader2 } from "lucide-react";
import { useParams } from "next/navigation";
import { adminApi, ApiClientError } from "@/lib/admin-api";
import { BlogEditor, blogFromRow } from "@/components/admin/blog-editor";

export default function EditBlogPage() {
  const params = useParams<{ id: string }>();
  const id = params?.id ?? "";
  const [initial, setInitial] = React.useState<ReturnType<typeof blogFromRow> | null>(null);
  const [loaded, setLoaded] = React.useState(false);
  const [error, setError] = React.useState<string | null>(null);

  React.useEffect(() => {
    let mounted = true;
    adminApi
      .blog(id)
      .then((res) => {
        if (mounted) {
          setInitial(blogFromRow(res.blog));
          setLoaded(true);
        }
      })
      .catch((err) => {
        if (mounted) {
          setError(err instanceof ApiClientError ? err.message : "Failed to load blog");
          setLoaded(true);
        }
      });
    return () => {
      mounted = false;
    };
  }, [id]);

  if (!loaded)
    return (
      <div className="flex h-40 items-center justify-center">
        <Loader2 className="size-6 animate-spin text-muted" />
      </div>
    );

  if (error)
    return (
      <p className="rounded-lg border border-destructive/30 bg-destructive/10 px-3 py-2 text-sm text-destructive">
        {error}
      </p>
    );

  return initial ? <BlogEditor blogId={id} initial={initial} /> : <BlogEditor />;
}