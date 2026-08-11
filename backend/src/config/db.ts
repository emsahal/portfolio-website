import pg from "pg";
import { env } from "./env.js";
import { SCHEMA_SQL } from "../db/schema.js";

const isLocal = env.databaseUrl.includes("localhost") || env.databaseUrl.includes("127.0.0.1");

export const pool = new pg.Pool({
  connectionString: env.databaseUrl,
  ssl: isLocal
    ? undefined
    : {
        rejectUnauthorized: false,
      },
  max: 10,
  idleTimeoutMillis: 30000,
});

export async function connectDb(): Promise<void> {
  await pool.query("SELECT 1");
  await pool.query(SCHEMA_SQL);
  console.log(`[db] connected to ${env.databaseHost}`);
}

export async function disconnectDb(): Promise<void> {
  await pool.end();
  console.log("[db] disconnected");
}

export type Row = Record<string, unknown>;

/** node-postgres stringifies objects to JSON but arrays to PG array literals,
 *  which JSONB columns reject. Normalize both into JSON strings here. */
function pgParam(value: unknown): unknown {
  if (value === null || value === undefined) return value;
  if (typeof value === "object") {
    const ctor = (value as { constructor?: { name?: string } }).constructor?.name;
    const skip = ctor === "Date" || ctor === "Buffer";
    if (!skip) return JSON.stringify(value);
  }
  return value;
}

export async function query<T extends Row = Row>(
  text: string,
  params: unknown[] = []
): Promise<T[]> {
  const result = await pool.query<T>(text, params.map(pgParam));
  return result.rows;
}

export async function one<T extends Row = Row>(
  text: string,
  params: unknown[] = []
): Promise<T | null> {
  const rows = await query<T>(text, params);
  return rows[0] ?? null;
}

export async function run(text: string, params: unknown[] = []): Promise<void> {
  await pool.query(text, params.map(pgParam));
}