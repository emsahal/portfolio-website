"use client";

import * as React from "react";
import { Plus, X } from "lucide-react";
import { cn } from "@/lib/utils";

export function Field({
  label,
  hint,
  children,
  className,
}: {
  label: string;
  hint?: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("space-y-1.5", className)}>
      <label className="block text-sm font-medium text-foreground">
        {label}
        {hint ? <span className="ml-2 text-xs font-normal text-muted">{hint}</span> : null}
      </label>
      {children}
    </div>
  );
}

export const inputClass =
  "w-full rounded-lg border border-border bg-card px-3 py-2 text-sm text-foreground outline-none transition-colors placeholder:text-muted focus:border-accent";

export function TextInput(
  props: React.InputHTMLAttributes<HTMLInputElement>
) {
  return <input {...props} className={cn(inputClass, props.className)} />;
}

export function TextArea(
  props: React.TextareaHTMLAttributes<HTMLTextAreaElement>
) {
  return <textarea {...props} className={cn(inputClass, "min-h-24 resize-y", props.className)} />;
}

export function Select(
  props: React.SelectHTMLAttributes<HTMLSelectElement>
) {
  const { className, children, ...rest } = props;
  return (
    <select {...rest} className={cn(inputClass, "cursor-pointer", className)}>
      {children}
    </select>
  );
}

export function Checkbox({
  label,
  checked,
  onChange,
}: {
  label: string;
  checked: boolean;
  onChange: (value: boolean) => void;
}) {
  return (
    <label className="flex cursor-pointer items-center gap-2 text-sm text-foreground">
      <input
        type="checkbox"
        checked={checked}
        onChange={(e) => onChange(e.target.checked)}
        className="size-4 rounded border-border accent-(--color-accent)"
      />
      {label}
    </label>
  );
}

export function StringList({
  label,
  value,
  onChange,
  placeholder = "Add an item…",
}: {
  label?: string;
  value: string[];
  onChange: (value: string[]) => void;
  placeholder?: string;
}) {
  const [draft, setDraft] = React.useState("");

  const add = () => {
    const item = draft.trim();
    if (!item) return;
    onChange([...value, item]);
    setDraft("");
  };

  return (
    <div className="space-y-2">
      <div className="flex items-center gap-2">
        <TextInput
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              e.preventDefault();
              add();
            }
          }}
          placeholder={placeholder}
        />
        <button
          type="button"
          onClick={add}
          disabled={!draft.trim()}
          className="grid size-9 shrink-0 place-items-center rounded-lg border border-border text-muted transition-colors hover:bg-surface-subtle hover:text-foreground disabled:opacity-40"
          aria-label="Add item"
        >
          <Plus className="size-4" />
        </button>
      </div>
      {value.length > 0 ? (
        <div className="flex flex-wrap gap-1.5">
          {value.map((item, i) => (
            <span
              key={`${item}-${i}`}
              className="inline-flex items-center gap-1.5 rounded-full border border-border bg-surface-subtle px-2.5 py-1 text-xs font-medium text-foreground"
            >
              {item}
              <button
                type="button"
                onClick={() => onChange(value.filter((_, j) => j !== i))}
                className="text-muted transition-colors hover:text-destructive"
                aria-label={`Remove ${item}`}
              >
                <X className="size-3" />
              </button>
            </span>
          ))}
        </div>
      ) : null}
    </div>
  );
}

export interface BlockRow {
  title: string;
  description: string;
}

export function BlockList({
  label,
  value,
  onChange,
  titlePlaceholder = "Title…",
  descriptionPlaceholder = "Description…",
}: {
  label?: string;
  value: BlockRow[];
  onChange: (value: BlockRow[]) => void;
  titlePlaceholder?: string;
  descriptionPlaceholder?: string;
}) {
  const [draft, setDraft] = React.useState({ title: "", description: "" });

  const add = () => {
    if (!draft.title.trim()) return;
    onChange([...value, { title: draft.title.trim(), description: draft.description.trim() }]);
    setDraft({ title: "", description: "" });
  };

  return (
    <div className="space-y-2">
      <div className="space-y-2 rounded-lg border border-border bg-surface-subtle/50 p-3">
        <TextInput
          value={draft.title}
          onChange={(e) => setDraft((d) => ({ ...d, title: e.target.value }))}
          placeholder={titlePlaceholder}
        />
        <TextArea
          value={draft.description}
          onChange={(e) => setDraft((d) => ({ ...d, description: e.target.value }))}
          placeholder={descriptionPlaceholder}
          className="min-h-16"
        />
        <button
          type="button"
          onClick={add}
          disabled={!draft.title.trim()}
          className="inline-flex items-center gap-1.5 rounded-lg bg-accent px-3 py-1.5 text-xs font-medium text-background disabled:opacity-40"
        >
          <Plus className="size-3.5" />
          Add
        </button>
      </div>
      {value.length > 0 ? (
        <div className="space-y-2">
          {value.map((row, i) => (
            <div key={`${row.title}-${i}`} className="rounded-lg border border-border p-3">
              <div className="flex items-start justify-between gap-2">
                <div className="min-w-0">
                  <p className="truncate text-sm font-semibold text-foreground">{row.title}</p>
                  <p className="mt-0.5 line-clamp-2 text-xs text-muted">{row.description}</p>
                </div>
                <button
                  type="button"
                  onClick={() => onChange(value.filter((_, j) => j !== i))}
                  className="grid size-7 shrink-0 place-items-center rounded-md border border-border text-muted transition-colors hover:bg-surface-subtle hover:text-destructive"
                  aria-label="Remove"
                >
                  <X className="size-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      ) : null}
    </div>
  );
}