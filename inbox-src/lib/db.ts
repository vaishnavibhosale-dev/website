import { neon, type NeonQueryFunction } from "@neondatabase/serverless";

/** Neon Postgres over HTTP. DATABASE_URL comes from the Vercel + Neon integration. */
let client: NeonQueryFunction<false, false> | null = null;
export const sql = ((strings: TemplateStringsArray, ...values: unknown[]) => {
  client ??= neon(process.env.DATABASE_URL ?? process.env.POSTGRES_URL ?? "");
  return client(strings, ...values);
}) as NeonQueryFunction<false, false>;

let ready: Promise<unknown> | null = null;

/** Creates the tables on first use, so there is no separate migration step. */
export function ensureSchema() {
  ready ??= (async () => {
    await sql`CREATE TABLE IF NOT EXISTS messages (
      id          SERIAL PRIMARY KEY,
      created_at  TIMESTAMPTZ NOT NULL DEFAULT now(),
      first_name  TEXT NOT NULL,
      last_name   TEXT NOT NULL,
      email       TEXT NOT NULL,
      message     TEXT NOT NULL,
      ip          TEXT,
      user_agent  TEXT
    )`;
    await sql`CREATE INDEX IF NOT EXISTS messages_created_at ON messages (created_at DESC)`;
    await sql`CREATE TABLE IF NOT EXISTS settings (key TEXT PRIMARY KEY, value TEXT NOT NULL)`;
    await sql`CREATE TABLE IF NOT EXISTS login_attempts (ip TEXT NOT NULL, at TIMESTAMPTZ NOT NULL DEFAULT now())`;
  })().catch((e) => {
    ready = null;
    throw e;
  });
  return ready;
}

export type Message = {
  id: number;
  created_at: string;
  first_name: string;
  last_name: string;
  email: string;
  message: string;
};

export type Filters = { q?: string; from?: string; to?: string };

const DATE = /^\d{4}-\d{2}-\d{2}$/;

/** Messages matching a text search and an optional date range (dates are IST days). */
export async function findMessages(f: Filters, limit = 1000): Promise<Message[]> {
  await ensureSchema();
  const q = f.q?.trim() ? `%${f.q.trim()}%` : null;
  const from = f.from && DATE.test(f.from) ? f.from : null;
  const to = f.to && DATE.test(f.to) ? f.to : null;
  const rows = await sql`
    SELECT id, created_at, first_name, last_name, email, message
    FROM messages
    WHERE (${q}::text IS NULL OR first_name ILIKE ${q} OR last_name ILIKE ${q} OR email ILIKE ${q} OR message ILIKE ${q})
      AND (${from}::date IS NULL OR created_at >= (${from}::date)::timestamp AT TIME ZONE 'Asia/Kolkata')
      AND (${to}::date IS NULL OR created_at < (${to}::date + 1)::timestamp AT TIME ZONE 'Asia/Kolkata')
    ORDER BY created_at DESC
    LIMIT ${limit}`;
  return rows as Message[];
}
