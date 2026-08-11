"use client";

import * as React from "react";
import { adminApi, ApiClientError } from "@/lib/admin-api";
import { AdminListPage } from "@/components/admin-list";

export default function AdminProjectsPage() {
  const [projects, setProjects] = React.useState<Record<string, unknown>[]>([]);
  const [loading, setLoading] = React.useState(true);
  const [error, setError] = React.useState<string | null>(null);

  const load = React.useCallback(() => {
    setLoading(true);
    adminApi
      .projects()
      .then((res) => setProjects(res.projects))
      .catch((err) =>
        setError(err instanceof ApiClientError ? err.message : "Failed to load projects")
      )
      .finally(() => setLoading(false));
  }, []);

  React.useEffect(load, [load]);

  if (loading) return <Loading />;
  if (error) return <ErrorView message={error} onRetry={load} />;

  return (
    <AdminListPage
      title="Projects"
      description="Create and manage your project case studies. Fill in details, add an image, then publish when ready."
      emptyLabel="No projects yet. Create your first project."
      createLabel="New project"
      createHref="/admin/projects/new"
      list={projects}
      setStatus={async (id, status) => adminApi.setProjectStatus(id, status)}
      onDelete={async (row) => adminApi.deleteProject(String(row["_id"]))}
      editHref={(row) => `/admin/projects/${row["_id"]}`}
      renderMeta={(row) =>
        [
          String(row["category"] ?? ""),
          String(row["year"] ?? ""),
          row["featured"] ? "★ Featured" : "",
        ]
          .filter(Boolean)
          .join(" · ")
      }
      thumbnail={(row) => {
        const images = row["images"];
        if (Array.isArray(images) && images.length) return String(images[0]);
        return undefined;
      }}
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