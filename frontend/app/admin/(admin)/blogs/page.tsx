"use client";

import * as React from "react";
import { adminApi, ApiClientError } from "@/lib/admin-api";
import { AdminListPage } from "@/components/admin-list";
import { formatDate } from "@/lib/utils";

export default function AdminBlogsPage() {
  const [blogs, setBlogs] = React.useState<Record<string, unknown>[]>([]);
  const [loading, setLoading] = React.useState(true);
  const [error, setError] = React.useState<string | null>(null);

  const load = React.useCallback(() => {
    setLoading(true);
    adminApi
      .blogs()
      .then((res) => setBlogs(res.blogs))
      .catch((err) =>
        setError(err instanceof ApiClientError ? err.message : "Failed to load blogs")
      )
      .finally(() => setLoading(false));
  }, []);

  React.useEffect(load, [load]);

  if (loading) return <Loading />;
  if (error) return <ErrorView message={error} onRetry={load} />;

  return (
    <AdminListPage
      title="Blogs"
      description="Create and manage your articles — write the content, add a cover image and publish."
      emptyLabel="No blogs yet. Create your first article."
      createLabel="New blog"
      createHref="/admin/blogs/new"
      list={blogs}
      setStatus={async (id, status) => adminApi.setBlogStatus(id, status)}
      onDelete={async (row) => adminApi.deleteBlog(String(row["_id"]))}
      editHref={(row) => `/admin/blogs/${row["_id"]}`}
      renderMeta={(row) =>
        [
          String(row["category"] ?? ""),
          row["publishedAt"]
            ? `Published ${formatDate(String(row["publishedAt"]))}`
            : "",
        ]
          .filter(Boolean)
          .join(" · ")
      }
      thumbnail={(row) => String(row["coverImage"] ?? "") || undefined}
    />
  );
}

function Loading() {
  return (
    <div className="space-y-4">
      <div className="h-9 w-48 animate-pulse rounded bg-surface-subtle" />
      <div className="card h-64 animate-pulse bg-surface-subtle" />
    </div>
  );
}

function ErrorView({ message, onRetry }: { message: string; onRetry: () => void }) {
  return (
    <div className="card space-y-4 p-6">
      <p className="text-sm text-destructive">{message}</p>
      <button
        type="button"
        onClick={onRetry}
        className="rounded-lg border border-border px-4 py-2 text-sm font-medium transition-colors hover:bg-surface-subtle"
      >
        Retry
      </button>
    </div>
  );
}