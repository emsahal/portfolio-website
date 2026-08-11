"use client";

import * as React from "react";
import Image from "next/image";
import { ImagePlus, Loader2, X } from "lucide-react";
import { adminApi, ApiClientError } from "@/lib/admin-api";

const API_BASE = typeof window !== "undefined"
  ? process.env.NEXT_PUBLIC_API_URL?.replace(/\/api$/, "") ?? "http://localhost:4000"
  : "http://localhost:4000";

function absoluteUrl(url: string): string {
  if (/^https?:\/\//.test(url)) return url;
  return `${API_BASE}${url}`;
}

export function ImageUpload({
  label,
  value,
  onChange,
  onClear,
  aspect = "aspect-video",
}: {
  label: string;
  value: string;
  onChange: (url: string) => void;
  onClear: () => void;
  aspect?: string;
}) {
  const [uploading, setUploading] = React.useState(false);
  const [error, setError] = React.useState<string | null>(null);
  const fileRef = React.useRef<HTMLInputElement>(null);

  const pick = async (file: File | undefined) => {
    if (!file) return;
    if (!file.type.startsWith("image/")) {
      setError("Please choose an image file");
      return;
    }
    setUploading(true);
    setError(null);
    try {
      const res = await adminApi.upload(file);
      onChange(res.url);
    } catch (err) {
      setError(err instanceof ApiClientError ? err.message : "Upload failed");
    } finally {
      setUploading(false);
      if (fileRef.current) fileRef.current.value = "";
    }
  };

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between gap-3">
        <span className="text-sm font-medium text-foreground">{label}</span>
        <input
          ref={fileRef}
          type="file"
          accept="image/*"
          className="hidden"
          onChange={(e) => pick(e.target.files?.[0])}
          id={`image-${label.replace(/\W+/g, "-")}`}
        />
        <label
          htmlFor={`image-${label.replace(/\W+/g, "-")}`}
          className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-border px-3 py-1.5 text-xs font-medium text-foreground transition-colors hover:bg-surface-subtle"
        >
          {uploading ? <Loader2 className="size-3.5 animate-spin" /> : <ImagePlus className="size-3.5" />}
          {uploading ? "Uploading…" : "Upload image"}
        </label>
      </div>

      {value ? (
        <div className="relative overflow-hidden rounded-lg border border-border">
          {aspect === "aspect-video" ? (
            <div className="relative aspect-video w-full">
              <Image src={absoluteUrl(value)} alt="" fill sizes="640px" className="object-cover" unoptimized />
            </div>
          ) : (
            <Image
              src={absoluteUrl(value)}
              alt=""
              width={480}
              height={360}
              className="h-auto w-full object-contain"
              unoptimized
            />
          )}
          <button
            type="button"
            onClick={() => {
              onClear();
              if (fileRef.current) fileRef.current.value = "";
            }}
            className="absolute right-2 top-2 grid size-8 place-items-center rounded-full bg-background/80 text-muted shadow-sm transition-colors hover:text-destructive"
            aria-label="Remove image"
          >
            <X className="size-4" />
          </button>
        </div>
      ) : (
        <div className={`relative ${aspect} flex items-center justify-center rounded-lg border border-dashed border-border bg-surface-subtle/40 text-sm text-muted`}>
          No image yet
        </div>
      )}

      {error ? <p className="text-xs text-destructive">{error}</p> : null}
    </div>
  );
}