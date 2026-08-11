"use client";

import * as React from "react";
import { FolderKanban, Newspaper, RefreshCw } from "lucide-react";
import { adminApi, ApiClientError } from "@/lib/admin-api";

type OverviewData = Awaited<ReturnType<typeof adminApi.overview>>;

const statItems = (counts: Record<string, number>) => [
  {
    label: "Published projects",
    value: counts["publishedProjects"] ?? 0,
    icon: FolderKanban,
  },
  {
    label: "Published blogs",
    value: counts["publishedBlogs"] ?? 0,
    icon: Newspaper,
  },
  {
    label: "Draft projects",
    value: counts["draftProjects"] ?? 0,
    icon: FolderKanban,
  },
  {
    label: "Pending reviews",
    value: (counts["pendingProjectReviews"] ?? 0) + (counts["pendingBlogReviews"] ?? 0),
    icon: RefreshCw,
  },
];

export default function AdminOverviewPage() {
  const [data, setData] = React.useState<OverviewData | null>(null);
  const [error, setError] = React.useState<string | null>(null);
  const [loading, setLoading] = React.useState(true);

  const load = React.useCallback(() => {
    setLoading(true);
    adminApi
      .overview()
      .then(setData)
      .catch((err) =>
        setError(err instanceof ApiClientError ? err.message : "Failed to load overview")
      )
      .finally(() => setLoading(false));
  }, []);

  React.useEffect(load, [load]);

  if (loading) return <LoadingState />;
  if (error) return <ErrorState message={error} onRetry={load} />;
  if (!data) return null;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-heading text-2xl font-bold tracking-tight text-foreground">
          Overview
        </h1>
        <p className="mt-1 text-sm text-muted">
          Manage everything from the menu — add or edit projects and blogs,
          upload images and publish when ready.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {statItems(data.counts).map((item) => {
          const Icon = item.icon;
          return (
            <div key={item.label} className="card p-5">
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted">{item.label}</span>
                <Icon className="size-4 text-accent" />
              </div>
              <p className="mt-3 font-heading text-3xl font-bold tracking-tight text-foreground">
                {item.value}
              </p>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function LoadingState() {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {Array.from({ length: 8 }).map((_, i) => (
        <div key={i} className="card h-28 animate-pulse bg-surface-subtle" />
      ))}
    </div>
  );
}

function ErrorState({ message, onRetry }: { message: string; onRetry: () => void }) {
  return (
    <div className="card space-y-4 p-6">
      <p className="text-sm text-destructive">{message}</p>
      <button
        type="button"
        onClick={onRetry}
        className="inline-flex items-center rounded-lg border border-border px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-surface-subtle"
      >
        Retry
      </button>
    </div>
  );
}