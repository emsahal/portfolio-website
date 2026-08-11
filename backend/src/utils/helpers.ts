import crypto from "node:crypto";

export function slugify(input: string): string {
  return input
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 80);
}

export function stripMarkdown(markdown: string): string {
  return markdown
    .replace(/```[\s\S]*?```/g, " ")
    .replace(/[#>*_`~\[\]()!-]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

export function objectHash(value: unknown): string {
  return crypto.createHash("sha256").update(JSON.stringify(value)).digest("hex");
}

export function shortHash(value: unknown, length = 8): string {
  return objectHash(value).slice(0, length);
}

export function uniqueSlug(base: string, existing: Set<string>): string {
  const candidate = slugify(base);
  if (!existing.has(candidate)) return candidate;
  let i = 2;
  while (existing.has(`${candidate}-${i}`)) i += 1;
  return `${candidate}-${i}`;
}

/** The AI sometimes echoes its enum options as a single string; take the first one. */
export function pickCategory(value: string | undefined, fallback: string): string {
  if (!value) return fallback;
  if (value.includes("|")) return value.split("|")[0]?.trim() || fallback;
  return value.trim() || fallback;
}