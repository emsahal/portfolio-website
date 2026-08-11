"use client";

import * as React from "react";
import { Loader2 } from "lucide-react";
import { useParams } from "next/navigation";
import { adminApi, ApiClientError } from "@/lib/admin-api";
import { ProjectEditor, projectFromRow } from "@/components/admin/project-editor";

export default function EditProjectPage() {
  const params = useParams<{ id: string }>();
  const id = params?.id ?? "";
  const [ready, setReady] = React.useState(false);
  const [error, setError] = React.useState<string | null>(null);

  React.useEffect(() => {
    let mounted = true;
    adminApi
      .project(id)
      .then(() => {
        if (mounted) setReady(true);
      })
      .catch((err) => {
        if (mounted)
          setError(err instanceof ApiClientError ? err.message : "Failed to load project");
      });
    return () => {
      mounted = false;
    };
  }, [id]);

  if (error)
    return (
      <p className="rounded-lg border border-destructive/30 bg-destructive/10 px-3 py-2 text-sm text-destructive">
        {error}
      </p>
    );

  if (!ready)
    return (
      <div className="flex h-40 items-center justify-center">
        <Loader2 className="size-6 animate-spin text-muted" />
      </div>
    );

  return <ProjectLoader id={id} />;
}

function ProjectLoader({ id }: { id: string }) {
  const [initial, setInitial] = React.useState<ReturnType<typeof projectFromRow> | null>(null);

  React.useEffect(() => {
    let mounted = true;
    adminApi
      .project(id)
      .then((res) => {
        if (mounted) setInitial(projectFromRow(res.project));
      })
      .catch(() => {
        if (mounted) setInitial(projectFromRow({}));
      });
    return () => {
      mounted = false;
    };
  }, [id]);

  if (!initial) return null;
  return <ProjectEditor projectId={id} initial={initial} />;
}