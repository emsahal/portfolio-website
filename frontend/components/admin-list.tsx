"use client";

import * as React from "react";
import Link from "next/link";
import { Check, Loader2, Plus, Pencil, Search, Trash2 } from "lucide-react";
import { ApiClientError } from "@/lib/admin-api";
import { cn } from "@/lib/utils";

type Row = Record<string, unknown>;

const STATUSES = ["DRAFT", "REVIEW", "APPROVED", "PUBLISHED", "REJECTED", "HIDDEN", "ARCHIVED"];

const IMAGE_BASE =
  process.env.NEXT_PUBLIC_API_URL?.replace(/\/api$/, "") ?? "http://localhost:4000";

function resolveImageUrl(value: string): string {
  if (!value) return "";
  return value.startsWith("http") ? value : `${IMAGE_BASE}${value.startsWith("/") ? "" : "/"}${value}`;
}
const STATUS_PALETTE: Record<string, string> = {
  PUBLISHED: "bg-accent/15 text-accent",
  REVIEW: "bg-amber-100 text-amber-700 dark:bg-amber-500/15 dark:text-amber-400",
  APPROVED: "bg-emerald-100 text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-400",
  DRAFT: "bg-surface-subtle text-muted",
  REJECTED: "bg-destructive/10 text-destructive",
  HIDDEN: "bg-surface-subtle text-muted",
  ARCHIVED: "bg-surface-subtle text-muted",
};

export function AdminListPage({
  title,
  description,
  emptyLabel,
  list,
  setStatus,
  createHref,
  createLabel = "New item",
  renderMeta,
  onDelete,
  editHref,
  thumbnail,
}: {
  title: string;
  description: string;
  emptyLabel: string;
  list: Row[];
  setStatus: (id: string, status: string) => Promise<unknown>;
  createHref: string;
  createLabel: string;
  renderMeta: (row: Row) => React.ReactNode;
  onDelete: (row: Row) => Promise<unknown>;
  editHref: (row: Row) => string;
  thumbnail?: (row: Row) => string | undefined;
}) {
  const [rows, setRows] = React.useState(list);
  const [query, setQuery] = React.useState("");
  const [busyId, setBusyId] = React.useState<string | null>(null);
  const [error, setError] = React.useState<string | null>(null);
  const [notice, setNotice] = React.useState<string | null>(null);

  React.useEffect(() => setRows(list), [list]);

  const filtered = React.useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return rows;
    return rows.filter((row) =>
      ["title", "slug"].some((key) =>
        String(row[key] ?? "").toLowerCase().includes(q)
      )
    );
  }, [rows, query]);

  const changeStatus = React.useCallback(
    async (row: Row, status: string) => {
      if (String(row["status"]) === status) return;
      const id = String(row["_id"]);
      setBusyId(id);
      setError(null);
      try {
        await setStatus(id, status);
        setRows((prev) =>
          prev.map((r) => (String(r["_id"]) === id ? { ...r, status } : r))
        );
      } catch (err) {
        setError(err instanceof ApiClientError ? err.message : "Update failed");
      } finally {
        setBusyId(null);
      }
    },
    [setStatus]
  );

  const remove = React.useCallback(
    async (row: Row) => {
      if (!window.confirm(`Delete "${String(row["title"] ?? "this item")}"? This cannot be undone.`)) return;
      const id = String(row["_id"]);
      setBusyId(id);
      setError(null);
      try {
        await onDelete(row);
        setRows((prev) => prev.filter((r) => String(r["_id"]) !== id));
        setNotice("Deleted.");
      } catch (err) {
        setError(err instanceof ApiClientError ? err.message : "Delete failed");
      } finally {
        setBusyId(null);
      }
    },
    [onDelete]
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="font-heading text-2xl font-bold tracking-tight text-foreground">
            {title}
          </h1>
          <p className="mt-1 text-sm text-muted">{description}</p>
        </div>
        <Link
          href={createHref}
          className="inline-flex items-center gap-2 rounded-lg bg-foreground px-4 py-2 text-sm font-medium text-background transition-colors hover:bg-accent"
        >
          <Plus className="size-4" />
          {createLabel}
        </Link>
      </div>

      {error ? (
        <p className="rounded-lg border border-destructive/30 bg-destructive/10 px-3 py-2 text-sm text-destructive">
          {error}
        </p>
      ) : null}
      {notice ? (
        <p className="rounded-lg border border-accent/30 bg-accent/10 px-3 py-2 text-sm text-accent">
          {notice}
        </p>
      ) : null}

      <div className="flex flex-wrap items-center gap-3">
        <div className="relative w-full max-w-xs">
          <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search…"
            className="w-full rounded-lg border border-border bg-card py-2 pl-9 pr-3 text-sm text-foreground outline-none transition-colors focus:border-accent"
          />
        </div>
      </div>

      {filtered.length === 0 ? (
        <p className="rounded-lg border border-dashed border-border px-4 py-10 text-center text-sm text-muted">
          {emptyLabel}
        </p>
      ) : (
        <div className="card divide-y divide-border overflow-hidden">
          {filtered.map((row) => {
            const id = String(row["_id"]);
            return (
              <div key={id} className="flex flex-wrap items-center gap-3 px-4 py-3">
                {thumbnail && thumbnail(row) ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={resolveImageUrl(thumbnail(row) as string)}
                    alt=""
                    className="size-12 shrink-0 rounded-lg border border-border object-cover"
                  />
                ) : null}
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-medium text-foreground">
                    {String(row["title"] ?? "Untitled")}
                  </p>
                  <p className="mt-0.5 truncate text-xs text-muted">
                    {renderMeta(row)}
                  </p>
                </div>
                <span
                  className={cn(
                    "rounded-full px-2.5 py-0.5 text-[11px] font-semibold",
                    STATUS_PALETTE[String(row["status"])] ?? "bg-surface-subtle text-muted"
                  )}
                >
                  {String(row["status"])}
                </span>
                <div className="flex items-center gap-1.5">
                  {STATUSES.filter((s) => s !== String(row["status"])).map((s) => (
                    <button
                      key={s}
                      type="button"
                      disabled={busyId === id}
                      onClick={() => changeStatus(row, s)}
                      className="rounded-md border border-border px-2 py-1 text-[11px] font-medium text-muted transition-colors hover:bg-surface-subtle hover:text-foreground disabled:opacity-50"
                    >
                      {s === "PUBLISHED" ? <Check className="size-3" /> : s.charAt(0)}
                    </button>
                  ))}
                  <Link
                    href={editHref(row)}
                    className="grid size-7 place-items-center rounded-md border border-border text-muted transition-colors hover:bg-surface-subtle hover:text-foreground"
                    aria-label="Edit"
                  >
                    <Pencil className="size-3.5" />
                  </Link>
                  <button
                    type="button"
                    disabled={busyId === id}
                    onClick={() => remove(row)}
                    className="grid size-7 place-items-center rounded-md border border-border text-muted transition-colors hover:bg-surface-subtle hover:text-destructive disabled:opacity-50"
                    aria-label="Delete"
                  >
                    {busyId === id ? (
                      <Loader2 className="size-3.5 animate-spin" />
                    ) : (
                      <Trash2 className="size-3.5" />
                    )}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}