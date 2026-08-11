"use client";

import { ImageUpload } from "@/components/admin/image-upload";

export function GalleryUpload({
  label,
  values,
  onChange,
  max = 5,
}: {
  label: string;
  values: string[];
  onChange: (next: string[]) => void;
  max?: number;
}) {
  const replace = (i: number, url: string) =>
    onChange(values.map((v, j) => (j === i ? url : v)));

  const removeAt = (i: number) => onChange(values.filter((_, j) => j !== i));

  const add = (url: string) => {
    if (values.length >= max) return;
    onChange([...values, url]);
  };

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between gap-3">
        <span className="text-sm font-medium text-foreground">{label}</span>
        <span className="text-xs text-muted">
          {values.length}/{max} images
        </span>
      </div>
      <div className="grid gap-3 sm:grid-cols-2">
        {values.map((value, i) => (
          <ImageUpload
            key={`${i}-${value}`}
            label={i === 0 ? "Cover image" : `Image ${i + 1}`}
            value={value}
            onChange={(url) => replace(i, url)}
            onClear={() => removeAt(i)}
          />
        ))}
        {values.length < max ? (
          <div className="rounded-lg border border-dashed border-border p-1">
            <ImageUpload
              label={values.length === 0 ? "Cover image" : "Add image"}
              value=""
              onChange={add}
              onClear={() => undefined}
            />
          </div>
        ) : null}
      </div>
    </div>
  );
}