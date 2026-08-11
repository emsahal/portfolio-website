"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { ChevronDown, ChevronUp, Loader2, Plus, Save, Trash2, X } from "lucide-react";
import { adminApi, ApiClientError } from "@/lib/admin-api";
import { cn } from "@/lib/utils";
import {
  Field,
  TextInput,
  TextArea,
  Select,
  StringList,
  inputClass,
} from "@/components/admin/fields";
import { ImageUpload } from "@/components/admin/image-upload";

const STATUSES = ["DRAFT", "REVIEW", "APPROVED", "PUBLISHED", "REJECTED", "HIDDEN", "ARCHIVED"];
const BLOCK_TYPES = ["paragraph", "heading", "list", "code", "quote"] as const;

export type ContentBlock = {
  type: string;
  text?: string;
  level?: number;
  ordered?: boolean;
  items?: string[];
  code?: string;
  language?: string;
};

export interface BlogFormValue {
  title: string;
  slug: string;
  description: string;
  category: string;
  readingMinutes: number;
  status: string;
  publishedAt: string;
  coverImage: string;
  content: ContentBlock[];
  takeaways: string[];
  seoTitle: string;
  seoDescription: string;
}

export function emptyBlog(): BlogFormValue {
  return {
    title: "",
    slug: "",
    description: "",
    category: "Development",
    readingMinutes: 5,
    status: "DRAFT",
    publishedAt: "",
    coverImage: "",
    content: [{ type: "paragraph", text: "" }],
    takeaways: [],
    seoTitle: "",
    seoDescription: "",
  };
}

export function blogFromRow(row: Record<string, unknown>): BlogFormValue {
  const publishedAt = row["publishedAt"] ? String(row["publishedAt"]).slice(0, 10) : "";
  return {
    title: String(row["title"] ?? ""),
    slug: String(row["slug"] ?? ""),
    description: String(row["description"] ?? ""),
    category: String(row["category"] ?? ""),
    readingMinutes: Number(row["readingMinutes"] ?? 5),
    status: String(row["status"] ?? "DRAFT"),
    publishedAt,
    coverImage: String(row["coverImage"] ?? ""),
    content: Array.isArray(row["content"]) ? (row["content"] as ContentBlock[]) : [],
    takeaways: Array.isArray(row["takeaways"]) ? (row["takeaways"] as string[]) : [],
    seoTitle: String(row["seoTitle"] ?? ""),
    seoDescription: String(row["seoDescription"] ?? ""),
  };
}

function isBlockType(t: string): t is (typeof BLOCK_TYPES)[number] {
  return (BLOCK_TYPES as readonly string[]).includes(t);
}

function BlockEditor({
  blocks,
  onChange,
}: {
  blocks: ContentBlock[];
  onChange: (blocks: ContentBlock[]) => void;
}) {
  const set = (i: number, patch: Partial<ContentBlock>) =>
    onChange(blocks.map((b, j) => (j === i ? { ...b, ...patch } : b)));

  const move = (i: number, dir: -1 | 1) => {
    const j = i + dir;
    if (j < 0 || j >= blocks.length) return;
    const next = [...blocks];
    [next[i], next[j]] = [next[j], next[i]];
    onChange(next);
  };

  return (
    <div className="space-y-3">
      {blocks.map((block, i) => (
        <div key={i} className="rounded-lg border border-border bg-surface-subtle/40 p-3">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-1.5">
              <Select
                className="h-9 w-fit py-1.5 pr-7 text-xs"
                value={isBlockType(block.type) ? block.type : "paragraph"}
                onChange={(e) => {
                  const type = e.target.value;
                  const base: ContentBlock =
                    type === "code"
                      ? { type, code: block.code ?? "", language: block.language ?? "" }
                      : type === "list"
                        ? { type, items: block.items ?? [], ordered: block.ordered ?? false }
                        : type === "heading"
                          ? { type, text: block.text ?? "", level: block.level ?? 2 }
                          : { type, text: block.text ?? "" };
                  onChange(blocks.map((b, j) => (j === i ? base : b)));
                }}
              >
                {BLOCK_TYPES.map((t) => (
                  <option key={t} value={t}>{t}</option>
                ))}
              </Select>
              {block.type === "heading" ? (
                <Select
                  className="h-9 w-fit py-1.5 pr-7 text-xs"
                  value={String(block.level ?? 2)}
                  onChange={(e) => set(i, { level: Number(e.target.value) })}
                >
                  <option value="2">H2</option>
                  <option value="3">H3</option>
                </Select>
              ) : null}
              {block.type === "list" ? (
                <button
                  type="button"
                  onClick={() => set(i, { ordered: !block.ordered })}
                  className="rounded-md border border-border px-2 py-1 text-[11px] font-medium text-muted hover:bg-surface-subtle"
                >
                  {block.ordered ? "Numbered" : "Bulleted"}
                </button>
              ) : null}
            </div>
            <div className="flex items-center gap-1">
              <button type="button" onClick={() => move(i, -1)} disabled={i === 0} className="grid size-7 place-items-center rounded-md text-muted hover:bg-surface-subtle disabled:opacity-30" aria-label="Move up">
                <ChevronUp className="size-4" />
              </button>
              <button type="button" onClick={() => move(i, 1)} disabled={i === blocks.length - 1} className="grid size-7 place-items-center rounded-md text-muted hover:bg-surface-subtle disabled:opacity-30" aria-label="Move down">
                <ChevronDown className="size-4" />
              </button>
              <button type="button" onClick={() => onChange(blocks.filter((_, j) => j !== i))} className="grid size-7 place-items-center rounded-md text-muted hover:bg-surface-subtle hover:text-destructive" aria-label="Remove block">
                <X className="size-4" />
              </button>
            </div>
          </div>

          <div className="mt-2">
            {block.type === "paragraph" || block.type === "quote" ? (
              <TextArea
                className="min-h-20"
                value={block.text ?? ""}
                onChange={(e) => set(i, { text: e.target.value })}
                placeholder={block.type === "quote" ? "Quote text…" : "Paragraph text…"}
              />
            ) : null}

            {block.type === "heading" ? (
              <TextInput value={block.text ?? ""} onChange={(e) => set(i, { text: e.target.value })} placeholder="Heading text…" />
            ) : null}

            {block.type === "code" ? (
              <div className="space-y-2">
                <TextInput value={block.language ?? ""} onChange={(e) => set(i, { language: e.target.value })} placeholder="Language (e.g. ts, bash)" />
                <TextArea
                  className="min-h-28 font-mono text-xs"
                  value={block.code ?? ""}
                  onChange={(e) => set(i, { code: e.target.value })}
                  placeholder="Code…"
                />
              </div>
            ) : null}

            {block.type === "list" ? (
              <StringList
                value={block.items ?? []}
                onChange={(items) => set(i, { items })}
                placeholder="List item…"
              />
            ) : null}
          </div>
        </div>
      ))}

      <button
        type="button"
        onClick={() => onChange([...blocks, { type: "paragraph", text: "" }])}
        className="inline-flex items-center gap-1.5 rounded-lg border border-dashed border-border px-3 py-2 text-xs font-medium text-muted transition-colors hover:border-accent hover:text-accent"
      >
        <Plus className="size-3.5" />
        Add block
      </button>
    </div>
  );
}

export function BlogEditor({
  blogId,
  initial,
}: {
  blogId?: string;
  initial?: BlogFormValue;
}) {
  const router = useRouter();
  const [form, setForm] = React.useState<BlogFormValue>(initial ?? emptyBlog());
  const [saving, setSaving] = React.useState(false);
  const [deleting, setDeleting] = React.useState(false);
  const [error, setError] = React.useState<string | null>(null);
  const [notice, setNotice] = React.useState<string | null>(null);

  const set = <K extends keyof BlogFormValue>(key: K, value: BlogFormValue[K]) =>
    setForm((f) => ({ ...f, [key]: value }));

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
      const body: Record<string, unknown> = {
        title: form.title.trim(),
        slug: form.slug.trim() || undefined,
        description: form.description,
        category: form.category,
        readingMinutes: Number(form.readingMinutes) || 5,
        status: form.status,
        publishedAt: form.publishedAt ? new Date(form.publishedAt).toISOString() : null,
        coverImage: form.coverImage || "",
        content: form.content.filter((b) => b.text?.trim() || (b.items?.length ?? 0) > 0 || b.code?.trim()),
        takeaways: form.takeaways,
        seoTitle: form.seoTitle.trim() || form.title.trim(),
        seoDescription: form.seoDescription.trim() || form.description.trim(),
      };
      if (blogId) {
        await adminApi.updateBlog(blogId, body);
      } else {
        await adminApi.createBlog(body);
      }
      setNotice("Saved.");
      if (!blogId) router.replace("/admin/blogs");
    } catch (err) {
      setError(err instanceof ApiClientError ? err.message : "Save failed");
    } finally {
      setSaving(false);
    }
  };

  const remove = async () => {
    if (!blogId) return;
    if (!window.confirm("Delete this blog post? This cannot be undone.")) return;
    setDeleting(true);
    setError(null);
    try {
      await adminApi.deleteBlog(blogId);
      router.replace("/admin/blogs");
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
          {blogId ? "Edit blog" : "New blog"}
        </h1>
        <div className="flex items-center gap-2">
          {blogId ? (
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
            {saving ? "Saving…" : blogId ? "Save changes" : "Create blog"}
          </button>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="card space-y-5 p-6 lg:col-span-2">
          <Field label="Title" hint="Required">
            <TextInput value={form.title} onChange={(e) => set("title", e.target.value)} placeholder="Article title" />
          </Field>

          <div className="grid gap-5 sm:grid-cols-2">
            <Field label="Slug" hint="URL — auto-generated from title if blank">
              <TextInput value={form.slug} onChange={(e) => set("slug", e.target.value)} placeholder="my-post" />
            </Field>
            <Field label="Category">
              <TextInput value={form.category} onChange={(e) => set("category", e.target.value)} placeholder="Backend" />
            </Field>
            <Field label="Reading minutes">
              <TextInput
                type="number"
                min={1}
                value={String(form.readingMinutes)}
                onChange={(e) => set("readingMinutes", Number(e.target.value))}
              />
            </Field>
            <Field label="Published date" hint="Set when publishing">
              <TextInput type="date" value={form.publishedAt} onChange={(e) => set("publishedAt", e.target.value)} />
            </Field>
          </div>

          <Field label="Status">
            <Select value={form.status} onChange={(e) => set("status", e.target.value)}>
              {STATUSES.map((s) => (
                <option key={s} value={s}>{s}</option>
              ))}
            </Select>
          </Field>

          <Field label="Description" hint="Shown on cards and search results.">
            <TextArea value={form.description} onChange={(e) => set("description", e.target.value)} />
          </Field>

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
          <ImageUpload
            label="Cover image"
            value={form.coverImage}
            onChange={(url) => set("coverImage", url)}
            onClear={() => set("coverImage", "")}
          />
          <Field label="Takeaways">
            <StringList value={form.takeaways} onChange={(v) => set("takeaways", v)} />
          </Field>
        </div>
      </div>

      <div className="card space-y-4 p-6">
        <h2 className="font-heading text-lg font-bold tracking-tight">Content</h2>
        <BlockEditor blocks={form.content} onChange={(content) => set("content", content)} />
      </div>
    </form>
  );
}