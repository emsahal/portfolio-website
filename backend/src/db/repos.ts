import crypto from "node:crypto";
import { query, one, run, type Row } from "../config/db.js";

export function newId(): string {
  return crypto.randomUUID();
}

export type IdRow = Row & { _id: string };

/** Rename PG `id` column to the API-facing `_id` (matches old mongoose shape). */
function apiRow<T extends Row>(row: T): T & { _id: string };
function apiRow<T extends Row>(row: T | null): (T & { _id: string }) | null;
function apiRow<T extends Row>(row: T | null): (T & { _id: string }) | null {
  if (!row) return null;
  const { id, ...rest } = row;
  return { ...rest, _id: String(id) } as T & { _id: string };
}

function apiRows<T extends Row>(rows: T[]): (T & { _id: string })[] {
  return rows.map((r) => apiRow(r) as T & { _id: string });
}

function nowIso(): string {
  return new Date().toISOString();
}

// ---------------------------------------------------------------------------
// users
// ---------------------------------------------------------------------------
const USER_COLS = ["email", "passwordHash", "role", "name", "lastLoginAt"];

export const users = {
  async byEmail(email: string): Promise<(Row & { _id: string }) | null> {
    return apiRow(
      await one<Row & { _id: string }>(
        `SELECT * FROM users WHERE "email" = $1 LIMIT 1`,
        [email.toLowerCase()]
      )
    );
  },

  async byId(id: string) {
    const row = await one<Row>(
      `SELECT "id", "email", "role", "name", "lastLoginAt", "createdAt" FROM users WHERE "id" = $1 LIMIT 1`,
      [id]
    );
    return apiRow(row);
  },

  async create(data: { email: string; passwordHash: string; role: string; name: string }) {
    const id = newId();
    const row = await one<Row>(
      `INSERT INTO users ("id", "email", "passwordHash", "role", "name")
       VALUES ($1, $2, $3, $4, $5) RETURNING *`,
      [id, data.email.toLowerCase(), data.passwordHash, data.role, data.name]
    );
    return apiRow(row);
  },

  async setLastLogin(id: string, date: Date): Promise<void> {
    await run(`UPDATE users SET "lastLoginAt" = $2, "updatedAt" = now() WHERE "id" = $1`, [
      id,
      date,
    ]);
  },

  count(): Promise<number> {
    return countAll("users");
  },
};

// ---------------------------------------------------------------------------
// profiles (single row)
// ---------------------------------------------------------------------------
const PROFILE_COLS = [
  "name", "headline", "intro", "about", "focus", "interests", "location",
  "email", "availability", "links", "syncVersion", "proposedChanges",
];

export const profiles = {
  async get(): Promise<(Row & { _id: string }) | null> {
    return apiRow(
      await one<Row & { _id: string }>(
        `SELECT * FROM profiles ORDER BY "createdAt" ASC LIMIT 1`
      )
    );
  },

  async create(data: Record<string, unknown>): Promise<Row & { _id: string }> {
    const id = newId();
    const allowed: Record<string, unknown> = { id };
    for (const col of PROFILE_COLS) {
      if (data[col] !== undefined) allowed[col] = data[col];
    }
    const row = await insertRow("profiles", allowed);
    return apiRow(row);
  },

  async update(id: string, patch: Record<string, unknown>): Promise<Row | null> {
    const { text, params } = buildUpdate("profiles", PROFILE_COLS, patch, id);
    if (!text) return this.byId(id);
    const row = await one<Row>(text, params);
    return apiRow(row);
  },

  async byId(id: string): Promise<Row | null> {
    return apiRow(await one<Row>(`SELECT * FROM profiles WHERE "id" = $1 LIMIT 1`, [id]));
  },

  async setProposedChanges(id: string, proposedChanges: unknown[]): Promise<void> {
    await run(
      `UPDATE profiles SET "proposedChanges" = $2, "updatedAt" = now() WHERE "id" = $1`,
      [id, JSON.stringify(proposedChanges)]
    );
  },

  async pendingChangesCount(): Promise<number> {
    const row = await one<{ count: number }>(
      `SELECT COUNT(*)::int AS count
       FROM profiles, jsonb_array_elements("proposedChanges") AS pc
       WHERE pc ->> 'status' = 'PENDING'`
    );
    return row ? row.count : 0;
  },
};

// ---------------------------------------------------------------------------
// projects
// ---------------------------------------------------------------------------
const PROJECT_COLS = [
  "slug", "title", "tagline", "summary", "category", "status", "featured",
  "role", "year", "links", "images", "description", "problem", "solution",
  "features", "technologies", "architecture", "challenges", "outcome",
  "metrics", "source", "sourceRepo", "sourceVersion", "related", "seoTitle",
  "seoDescription", "draftNotes",
];

export const projects = {
  async list(filter: {
    status?: string;
    featured?: boolean;
    source?: string;
    q?: string;
  } = {}): Promise<Row[]> {
    const clauses: string[] = [];
    const params: unknown[] = [];
    let i = 1;
    const add = (sql: string, value: unknown) => {
      clauses.push(sql.replace("$n", `$${i}`));
      params.push(value);
      i += 1;
    };
    if (filter.status) add(`"status" = $n`, filter.status);
    if (filter.featured === true) add(`"featured" = $n`, true);
    if (filter.source) add(`"source" = $n`, filter.source);
    if (filter.q) add(`"title" ILIKE $n`, `%${filter.q}%`);
    const where = clauses.length ? `WHERE ${clauses.join(" AND ")}` : "";
    const rows = await query<Row>(
      `SELECT * FROM projects ${where} ORDER BY "createdAt" DESC`,
      params
    );
    return apiRows(rows);
  },

  async allSlugs(): Promise<string[]> {
    const rows = await query<{ slug: string }>(`SELECT "slug" FROM projects`);
    return rows.map((r) => String(r.slug));
  },

  async byId(id: string): Promise<(Row & { _id: string }) | null> {
    return apiRow(
      await one<Row & { _id: string }>(`SELECT * FROM projects WHERE "id" = $1 LIMIT 1`, [id])
    );
  },

  async bySlug(slug: string): Promise<Row | null> {
    return apiRow(await one<Row>(`SELECT * FROM projects WHERE "slug" = $1 LIMIT 1`, [slug]));
  },

  async bySourceRepo(sourceRepo: string): Promise<Row | null> {
    return apiRow(
      await one<Row>(`SELECT * FROM projects WHERE "sourceRepo" = $1 LIMIT 1`, [sourceRepo])
    );
  },

  async listPublished(): Promise<Row[]> {
    const rows = await query<Row>(
      `SELECT * FROM projects WHERE "status" = 'PUBLISHED' ORDER BY "featured" DESC, "createdAt" DESC`
    );
    return apiRows(rows);
  },

  async create(data: Record<string, unknown>): Promise<Row> {
    const id = newId();
    const allowed: Record<string, unknown> = { id, createdAt: nowIso(), updatedAt: nowIso() };
    for (const col of PROJECT_COLS) {
      if (data[col] !== undefined) allowed[col] = data[col];
    }
    const row = await insertRow("projects", allowed);
    return apiRow(row);
  },

  async update(id: string, patch: Record<string, unknown>): Promise<Row | null> {
    const { text, params } = buildUpdate("projects", PROJECT_COLS, patch, id);
    if (!text) return this.byId(id);
    const row = await one<Row>(text, params);
    return apiRow(row);
  },

  async remove(id: string): Promise<Row | null> {
    const row = await one<Row>(`DELETE FROM projects WHERE "id" = $1 RETURNING *`, [id]);
    return apiRow(row);
  },

  count(filter: { status?: string; statusNotIn?: string[] } = {}): Promise<number> {
    return countWhere("projects", filter);
  },
};

// ---------------------------------------------------------------------------
// blogs
// ---------------------------------------------------------------------------
const BLOG_COLS = [
  "slug", "title", "description", "category", "readingMinutes", "publishedAt",
  "coverImage", "content", "takeaways", "status", "source", "sourceUrl",
  "sourcePostId", "draftNotes", "seoTitle", "seoDescription",
];

export const blogs = {
  async list(filter: { status?: string; q?: string } = {}): Promise<Row[]> {
    const clauses: string[] = [];
    const params: unknown[] = [];
    let i = 1;
    const add = (sql: string, value: unknown) => {
      clauses.push(sql.replace("$n", `$${i}`));
      params.push(value);
      i += 1;
    };
    if (filter.status) add(`"status" = $n`, filter.status);
    if (filter.q) add(`"title" ILIKE $n`, `%${filter.q}%`);
    const where = clauses.length ? `WHERE ${clauses.join(" AND ")}` : "";
    const rows = await query<Row>(
      `SELECT * FROM blogs ${where} ORDER BY "publishedAt" DESC NULLS LAST, "createdAt" DESC`,
      params
    );
    return apiRows(rows);
  },

  async allSlugs(): Promise<string[]> {
    const rows = await query<{ slug: string }>(`SELECT "slug" FROM blogs`);
    return rows.map((r) => String(r.slug));
  },

  async byId(id: string): Promise<(Row & { _id: string }) | null> {
    return apiRow(
      await one<Row & { _id: string }>(`SELECT * FROM blogs WHERE "id" = $1 LIMIT 1`, [id])
    );
  },

  async bySlug(slug: string): Promise<Row | null> {
    return apiRow(await one<Row>(`SELECT * FROM blogs WHERE "slug" = $1 LIMIT 1`, [slug]));
  },

  async listPublished(): Promise<Row[]> {
    const rows = await query<Row>(
      `SELECT * FROM blogs WHERE "status" = 'PUBLISHED' ORDER BY "publishedAt" DESC NULLS LAST, "createdAt" DESC`
    );
    return apiRows(rows);
  },

  async create(data: Record<string, unknown>): Promise<Row> {
    const id = newId();
    const allowed: Record<string, unknown> = { id, createdAt: nowIso(), updatedAt: nowIso() };
    for (const col of BLOG_COLS) {
      if (data[col] !== undefined) allowed[col] = data[col];
    }
    const row = await insertRow("blogs", allowed);
    return apiRow(row);
  },

  async update(id: string, patch: Record<string, unknown>): Promise<Row | null> {
    const { text, params } = buildUpdate("blogs", BLOG_COLS, patch, id);
    if (!text) return this.byId(id);
    const row = await one<Row>(text, params);
    return apiRow(row);
  },

  async remove(id: string): Promise<Row | null> {
    const row = await one<Row>(`DELETE FROM blogs WHERE "id" = $1 RETURNING *`, [id]);
    return apiRow(row);
  },

  count(filter: { status?: string } = {}): Promise<number> {
    return countWhere("blogs", filter);
  },
};

// ---------------------------------------------------------------------------
// contact_messages
// ---------------------------------------------------------------------------
export const contactMessages = {
  async create(data: { name: string; email: string; message: string; source: string }) {
    const id = newId();
    const row = await one<Row>(
      `INSERT INTO contact_messages ("id", "name", "email", "message", "source")
       VALUES ($1, $2, $3, $4, $5) RETURNING *`,
      [id, data.name, data.email, data.message, data.source]
    );
    return apiRow(row);
  },
};

// ---------------------------------------------------------------------------
// helpers
// ---------------------------------------------------------------------------
async function countAll(table: string): Promise<number> {
  const row = await one<{ count: number }>(
    `SELECT COUNT(*)::int AS count FROM ${table}`
  );
  return row ? row.count : 0;
}

async function countWhere(
  table: string,
  filter: Record<string, unknown>
): Promise<number> {
  const clauses: Record<string, (v: unknown) => string> = {
    status: (v) => `"status" = ${esc(String(v))}`,
    statusNotIn: (v) =>
      `"status" NOT IN (${(v as string[]).map((s) => esc(s)).join(", ")})`,
    lastSyncedAtGte: (v) => `"lastSyncedAt" >= ${dateLit(v as Date)}`,
    createdAtGte: (v) => `"createdAt" >= ${dateLit(v as Date)}`,
    read: (v) => `"read" = ${v === true ? "true" : "false"}`,
  };
  const parts = Object.entries(filter)
    .filter(([key]) => clauses[key])
    .map(([key, val]) => clauses[key]!(val));
  const where = parts.length ? `WHERE ${parts.join(" AND ")}` : "";
  const row = await one<{ count: number }>(
    `SELECT COUNT(*)::int AS count FROM ${table} ${where}`
  );
  return row ? row.count : 0;
}

function esc(value: string): string {
  return `'${value.replace(/'/g, "''")}'`;
}

function dateLit(d: Date): string {
  return `'${d.toISOString()}'::timestamptz`;
}

function insertRow(table: string, allowed: Record<string, unknown>): Promise<Row> {
  const keys = Object.keys(allowed);
  const values = Object.values(allowed);
  const placeholders = values.map((_, i) => `$${i + 1}`);
  return one<Row>(
    `INSERT INTO ${table} (${keys.map((k) => `"${k}"`).join(", ")})
     VALUES (${placeholders.join(", ")}) RETURNING *`,
    values
  ).then((row) => row as Row);
}

function buildUpdate(
  table: string,
  allowedCols: string[],
  patch: Record<string, unknown>,
  id: string
): { text: string; params: unknown[] } {
  const entries = Object.entries(patch).filter(
    ([key, value]) => allowedCols.includes(key) && value !== undefined
  );
  if (entries.length === 0) return { text: "", params: [] };
  const sets = entries.map(([key], i) => `"${key}" = $${i + 2}`);
  const params: unknown[] = [id, ...entries.map(([, value]) => value)];
  return {
    text: `UPDATE ${table} SET ${sets.join(", ")}, "updatedAt" = now() WHERE "id" = $1 RETURNING *`,
    params,
  };
}