"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { Loader2, Save, Trash2 } from "lucide-react";
import { adminApi, ApiClientError } from "@/lib/admin-api";
import { cn } from "@/lib/utils";
import {
  Field,
  TextInput,
  TextArea,
  Select,
  Checkbox,
  StringList,
  BlockList,
  inputClass,
} from "@/components/admin/fields";
import { GalleryUpload } from "@/components/admin/gallery-upload";

const STATUSES = ["DRAFT", "REVIEW", "APPROVED", "PUBLISHED", "REJECTED", "HIDDEN", "ARCHIVED"];

export interface ProjectFormValue {
  title: string;
  slug: string;
  category: string;
  year: string;
  status: string;
  featured: boolean;
  tagline: string;
  summary: string;
  role: string;
  description: string;
  problem: string;
  solution: string;
  outcome: string;
  links: { github?: string; live?: string };
  images: string[];
  features: string[];
  technologies: string[];
  challenges: { title: string; description: string }[];
  architecture: { title: string; description: string }[];
  metrics: { value: string; label: string }[];
  related: string[];
  seoTitle: string;
  seoDescription: string;
}

export function emptyProject(): ProjectFormValue {
  return {
    title: "",
    slug: "",
    category: "Web",
    year: String(new Date().getFullYear()),
    status: "DRAFT",
    featured: false,
    tagline: "",
    summary: "",
    role: "",
    description: "",
    problem: "",
    solution: "",
    outcome: "",
    links: { github: "", live: "" },
    images: [],
    features: [],
    technologies: [],
    challenges: [],
    architecture: [],
    metrics: [],
    related: [],
    seoTitle: "",
    seoDescription: "",
  };
}

export function projectFromRow(row: Record<string, unknown>): ProjectFormValue {
  const links = (row["links"] ?? {}) as Record<string, unknown>;
  const images = Array.isArray(row["images"]) ? (row["images"] as string[]) : [];
  return {
    title: String(row["title"] ?? ""),
    slug: String(row["slug"] ?? ""),
    category: String(row["category"] ?? ""),
    year: String(row["year"] ?? ""),
    status: String(row["status"] ?? "DRAFT"),
    featured: Boolean(row["featured"]),
    tagline: String(row["tagline"] ?? ""),
    summary: String(row["summary"] ?? ""),
    role: String(row["role"] ?? ""),
    description: String(row["description"] ?? ""),
    problem: String(row["problem"] ?? ""),
    solution: String(row["solution"] ?? ""),
    outcome: String(row["outcome"] ?? ""),
    links: {
      github: typeof links.github === "string" ? links.github : "",
      live: typeof links.live === "string" ? links.live : "",
    },
    images,
    features: Array.isArray(row["features"]) ? (row["features"] as string[]) : [],
    technologies: Array.isArray(row["technologies"]) ? (row["technologies"] as string[]) : [],
    challenges: Array.isArray(row["challenges"]) ? (row["challenges"] as { title: string; description: string }[]) : [],
    architecture: Array.isArray(row["architecture"]) ? (row["architecture"] as { title: string; description: string }[]) : [],
    metrics: Array.isArray(row["metrics"]) ? (row["metrics"] as { value: string; label: string }[]) : [],
    related: Array.isArray(row["related"]) ? (row["related"] as string[]) : [],
    seoTitle: String(row["seoTitle"] ?? ""),
    seoDescription: String(row["seoDescription"] ?? ""),
  };
}

export function ProjectEditor({
  projectId,
  initial,
}: {
  projectId?: string;
  initial?: ProjectFormValue;
}) {
  const router = useRouter();
  const [form, setForm] = React.useState<ProjectFormValue>(initial ?? emptyProject());
  const [saving, setSaving] = React.useState(false);
  const [deleting, setDeleting] = React.useState(false);
  const [error, setError] = React.useState<string | null>(null);
  const [notice, setNotice] = React.useState<string | null>(null);

  const set = <K extends keyof ProjectFormValue>(key: K, value: ProjectFormValue[K]) =>
    setForm((f) => ({ ...f, [key]: value }));

  const payload = (): Record<string, unknown> => ({
    title: form.title.trim(),
    slug: form.slug.trim() || undefined,
    category: form.category,
    year: form.year,
    status: form.status,
    featured: form.featured,
    tagline: form.tagline,
    summary: form.summary,
    role: form.role,
    description: form.description,
    problem: form.problem,
    solution: form.solution,
    outcome: form.outcome,
    links: {
      github: form.links.github?.trim() ?? "",
      live: form.links.live?.trim() ?? "",
    },
    images: form.images,
    features: form.features,
    technologies: form.technologies,
    challenges: form.challenges,
    architecture: form.architecture,
    metrics: form.metrics,
    related: form.related,
    seoTitle: form.seoTitle.trim() || form.title.trim(),
    seoDescription: form.seoDescription.trim() || form.summary.trim(),
  });

  const save = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.title.trim()) {
      setError("Title is required");
      return;
    }
    setSaving(true);
    setError(null);
    setNotice(null);
    try {
      if (projectId) {
        await adminApi.updateProject(projectId, payload());
      } else {
        await adminApi.createProject(payload());
      }
      setNotice("Saved.");
      if (!projectId) router.replace("/admin/projects");
    } catch (err) {
      setError(err instanceof ApiClientError ? err.message : "Save failed");
    } finally {
      setSaving(false);
    }
  };

  const remove = async () => {
    if (!projectId) return;
    if (!window.confirm("Delete this project? This cannot be undone.")) return;
    setDeleting(true);
    setError(null);
    try {
      await adminApi.deleteProject(projectId);
      router.replace("/admin/projects");
    } catch (err) {
      setError(err instanceof ApiClientError ? err.message : "Delete failed");
      setDeleting(false);
    }
  };

  return (
    <form onSubmit={save} className="space-y-6">
      {error ? (
        <p className="rounded-lg border border-destructive/30 bg-destructive/10 px-3 py-2 text-sm text-destructive">{error}</p>
      ) : null}
      {notice ? (
        <p className="rounded-lg border border-accent/30 bg-accent/10 px-3 py-2 text-sm text-accent">{notice}</p>
      ) : null}

      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="font-heading text-2xl font-bold tracking-tight text-foreground">
          {projectId ? "Edit project" : "New project"}
        </h1>
        <div className="flex items-center gap-2">
          {projectId ? (
            <button
              type="button"
              disabled={deleting}
              onClick={remove}
              className="inline-flex items-center gap-2 rounded-lg border border-destructive/40 px-4 py-2 text-sm font-medium text-destructive transition-colors hover:bg-destructive/10 disabled:opacity-50"
            >
              {deleting ? <Loader2 className="size-4 animate-spin" /> : <Trash2 className="size-4" />}
              Delete
            </button>
          ) : null}
          <button
            type="submit"
            disabled={saving}
            className="inline-flex items-center gap-2 rounded-lg bg-foreground px-5 py-2 text-sm font-medium text-background transition-colors hover:bg-accent disabled:opacity-60"
          >
            {saving ? <Loader2 className="size-4 animate-spin" /> : <Save className="size-4" />}
            {saving ? "Saving…" : projectId ? "Save changes" : "Create project"}
          </button>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="card space-y-5 p-6 lg:col-span-2">
          <Field label="Title" hint="Required">
            <TextInput value={form.title} onChange={(e) => set("title", e.target.value)} placeholder="Project name" />
          </Field>

          <div className="grid gap-5 sm:grid-cols-2">
            <Field label="Slug" hint="URL — auto-generated from title if blank">
              <TextInput value={form.slug} onChange={(e) => set("slug", e.target.value)} placeholder="my-project" />
            </Field>
            <Field label="Category">
              <Select value={form.category} onChange={(e) => set("category", e.target.value)}>
                {["Web", "AI Application", "Developer Tooling", "Automation", "Platform", "Mobile", "Design", "Other"].map((c) => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </Select>
            </Field>
            <Field label="Year">
              <TextInput value={form.year} onChange={(e) => set("year", e.target.value)} placeholder="2026" />
            </Field>
            <Field label="Status">
              <Select value={form.status} onChange={(e) => set("status", e.target.value)}>
                {STATUSES.map((s) => (
                  <option key={s} value={s}>{s}</option>
                ))}
              </Select>
            </Field>
          </div>

          <Checkbox checked={form.featured} onChange={(v) => set("featured", v)} label="Featured on homepage" />

          <Field label="Tagline" hint="Short one-liner shown under the title.">
            <TextInput value={form.tagline} onChange={(e) => set("tagline", e.target.value)} />
          </Field>
          <Field label="Summary" hint="Card excerpt on lists.">
            <TextArea value={form.summary} onChange={(e) => set("summary", e.target.value)} />
          </Field>
          <Field label="Role">
            <TextInput value={form.role} onChange={(e) => set("role", e.target.value)} placeholder="Creator · Full-Stack Developer" />
          </Field>
          <Field label="Description" hint="Overview paragraph.">
            <TextArea value={form.description} onChange={(e) => set("description", e.target.value)} />
          </Field>

          <div className="grid gap-5 sm:grid-cols-2">
            <Field label="GitHub link">
              <TextInput value={form.links.github ?? ""} onChange={(e) => set("links", { ...form.links, github: e.target.value })} placeholder="https://github.com/…" />
            </Field>
            <Field label="Live link">
              <TextInput value={form.links.live ?? ""} onChange={(e) => set("links", { ...form.links, live: e.target.value })} placeholder="https://…" />
            </Field>
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            <Field label="SEO title">
              <TextInput value={form.seoTitle} onChange={(e) => set("seoTitle", e.target.value)} />
            </Field>
            <Field label="SEO description">
              <TextInput value={form.seoDescription} onChange={(e) => set("seoDescription", e.target.value)} />
            </Field>
          </div>
        </div>

        <div className="card h-fit space-y-5 p-6">
          <GalleryUpload
            label="Project images (3–5 recommended)"
            values={form.images}
            onChange={(v) => set("images", v)}
          />
          <Field label="Related projects" hint="Slugs, comma separated">
            <TextInput
              value={form.related.join(", ")}
              onChange={(e) => set("related", e.target.value.split(",").map((s) => s.trim()).filter(Boolean))}
              placeholder="project-a, project-b"
            />
          </Field>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <div className="card space-y-5 p-6">
          <h2 className="font-heading text-lg font-bold tracking-tight">Story</h2>
          <Field label="Problem">
            <TextArea value={form.problem} onChange={(e) => set("problem", e.target.value)} />
          </Field>
          <Field label="Solution">
            <TextArea value={form.solution} onChange={(e) => set("solution", e.target.value)} />
          </Field>
          <Field label="Outcome">
            <TextArea value={form.outcome} onChange={(e) => set("outcome", e.target.value)} />
          </Field>
        </div>

        <div className="card space-y-5 p-6">
          <h2 className="font-heading text-lg font-bold tracking-tight">Details</h2>
          <Field label="Features">
            <StringList value={form.features} onChange={(v) => set("features", v)} />
          </Field>
          <Field label="Technologies">
            <StringList value={form.technologies} onChange={(v) => set("technologies", v)} />
          </Field>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <div className="card space-y-5 p-6">
          <h2 className="font-heading text-lg font-bold tracking-tight">Challenges</h2>
          <BlockList
            value={form.challenges}
            onChange={(v) => set("challenges", v)}
            titlePlaceholder="Challenge title…"
            descriptionPlaceholder="How it was solved…"
          />
        </div>
        <div className="card space-y-5 p-6">
          <h2 className="font-heading text-lg font-bold tracking-tight">Architecture</h2>
          <BlockList
            value={form.architecture}
            onChange={(v) => set("architecture", v)}
            titlePlaceholder="Layer name…"
            descriptionPlaceholder="What it does…"
          />
        </div>
      </div>

      <div className="card space-y-5 p-6">
        <h2 className="font-heading text-lg font-bold tracking-tight">Metrics</h2>
        <div className="grid gap-4 sm:grid-cols-2">
          {(form.metrics.length ? form.metrics : [{ value: "", label: "" }]).map((m, i) => (
            <div key={i} className="flex items-center gap-2">
              <input
                className={cn(inputClass, "flex-1")}
                value={m.value}
                onChange={(e) =>
                  set(
                    "metrics",
                    form.metrics.map((mm, j) => (j === i ? { ...mm, value: e.target.value } : mm))
                  )
                }
                placeholder="e.g. 99.9% uptime"
              />
              <input
                className={cn(inputClass, "flex-1")}
                value={m.label}
                onChange={(e) =>
                  set(
                    "metrics",
                    form.metrics.map((mm, j) => (j === i ? { ...mm, label: e.target.value } : mm))
                  )
                }
                placeholder="e.g. Uptime"
              />
              <button
                type="button"
                onClick={() => set("metrics", form.metrics.filter((_, j) => j !== i))}
                className="shrink-0 text-sm text-muted transition-colors hover:text-destructive"
                disabled={form.metrics.length === 1}
              >
                Remove
              </button>
            </div>
          ))}
        </div>
        <button
          type="button"
          onClick={() => set("metrics", [...form.metrics, { value: "", label: "" }])}
          className="rounded-lg border border-border px-3 py-1.5 text-xs font-medium text-foreground transition-colors hover:bg-surface-subtle"
        >
          + Add metric
        </button>
      </div>
    </form>
  );
}