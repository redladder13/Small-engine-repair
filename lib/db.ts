// Database layer — Neon Postgres (serverless).
// Saving works ONLY through this layer. Nothing is stored in
// localStorage or in server memory: every create/update goes to
// Postgres via DATABASE_URL, so it persists across visits and
// across Vercel deployments. If DATABASE_URL is not set, API
// routes return 503 with setup instructions instead of silently
// pretending to save.

import { neon } from "@neondatabase/serverless";

export function isDbConfigured() {
  return Boolean(process.env.DATABASE_URL);
}

function getSql() {
  const url = process.env.DATABASE_URL;
  if (!url) throw new Error("DATABASE_URL is not set. See README.md — Database setup.");
  return neon(url);
}

// Idempotent schema creation. Called by API routes before writes/reads
// so the first deploy works after DATABASE_URL is set, without a
// separate manual migration step. db/schema.sql is the same DDL
// for review / manual runs.
export async function ensureSchema() {
  const sql = getSql();
  await sql`
    CREATE TABLE IF NOT EXISTS customers (
      id SERIAL PRIMARY KEY,
      phone TEXT UNIQUE NOT NULL,
      name TEXT NOT NULL DEFAULT '',
      email TEXT NOT NULL DEFAULT '',
      address TEXT NOT NULL DEFAULT '',
      notes TEXT NOT NULL DEFAULT '',
      points INTEGER NOT NULL DEFAULT 0,
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
      updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    )`;
  await sql`
    CREATE TABLE IF NOT EXISTS equipment (
      id SERIAL PRIMARY KEY,
      customer_id INTEGER NOT NULL REFERENCES customers(id) ON DELETE CASCADE,
      machine_type TEXT NOT NULL DEFAULT '',
      brand TEXT NOT NULL DEFAULT '',
      model TEXT NOT NULL DEFAULT '',
      notes TEXT NOT NULL DEFAULT '',
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    )`;
  await sql`
    CREATE TABLE IF NOT EXISTS bookings (
      id SERIAL PRIMARY KEY,
      customer_id INTEGER REFERENCES customers(id) ON DELETE SET NULL,
      name TEXT NOT NULL DEFAULT '',
      phone TEXT NOT NULL DEFAULT '',
      machine_type TEXT NOT NULL DEFAULT '',
      brand_model TEXT NOT NULL DEFAULT '',
      problem TEXT NOT NULL DEFAULT '',
      last_ran TEXT NOT NULL DEFAULT '',
      worked_on_before TEXT NOT NULL DEFAULT '',
      pickup_or_dropoff TEXT NOT NULL DEFAULT '',
      needed_by TEXT NOT NULL DEFAULT '',
      address TEXT NOT NULL DEFAULT '',
      time_window TEXT NOT NULL DEFAULT '',
      service_id TEXT NOT NULL DEFAULT '',
      emergency BOOLEAN NOT NULL DEFAULT FALSE,
      estimate_total NUMERIC(10,2) NOT NULL DEFAULT 0,
      final_total NUMERIC(10,2),
      status TEXT NOT NULL DEFAULT 'new',
      points_awarded BOOLEAN NOT NULL DEFAULT FALSE,
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
      updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    )`;
  await sql`
    CREATE TABLE IF NOT EXISTS messages (
      id SERIAL PRIMARY KEY,
      name TEXT NOT NULL DEFAULT '',
      phone TEXT NOT NULL DEFAULT '',
      email TEXT NOT NULL DEFAULT '',
      topic TEXT NOT NULL DEFAULT '',
      message TEXT NOT NULL DEFAULT '',
      handled BOOLEAN NOT NULL DEFAULT FALSE,
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    )`;
  await sql`
    CREATE TABLE IF NOT EXISTS rentals (
      id SERIAL PRIMARY KEY,
      name TEXT NOT NULL,
      category TEXT NOT NULL DEFAULT '',
      price_text TEXT NOT NULL DEFAULT '',
      image_url TEXT NOT NULL DEFAULT '',
      available BOOLEAN NOT NULL DEFAULT TRUE,
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    )`;
  await sql`ALTER TABLE rentals ADD COLUMN IF NOT EXISTS image_url TEXT NOT NULL DEFAULT ''`;
  await sql`
    CREATE TABLE IF NOT EXISTS rental_requests (
      id SERIAL PRIMARY KEY,
      rental_id INTEGER REFERENCES rentals(id) ON DELETE SET NULL,
      name TEXT NOT NULL DEFAULT '',
      phone TEXT NOT NULL DEFAULT '',
      email TEXT NOT NULL DEFAULT '',
      equipment_needed TEXT NOT NULL DEFAULT '',
      dates_needed TEXT NOT NULL DEFAULT '',
      job_details TEXT NOT NULL DEFAULT '',
      pickup_or_delivery TEXT NOT NULL DEFAULT '',
      id_type TEXT NOT NULL DEFAULT '',
      id_photo_data TEXT NOT NULL DEFAULT '',
      status TEXT NOT NULL DEFAULT 'new',
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    )`;
  // Backfill columns on databases created before these fields existed.
  await sql`ALTER TABLE rental_requests ADD COLUMN IF NOT EXISTS email TEXT NOT NULL DEFAULT ''`;
  await sql`ALTER TABLE rental_requests ADD COLUMN IF NOT EXISTS equipment_needed TEXT NOT NULL DEFAULT ''`;
  await sql`ALTER TABLE rental_requests ADD COLUMN IF NOT EXISTS dates_needed TEXT NOT NULL DEFAULT ''`;
  await sql`ALTER TABLE rental_requests ADD COLUMN IF NOT EXISTS job_details TEXT NOT NULL DEFAULT ''`;
  await sql`ALTER TABLE rental_requests ADD COLUMN IF NOT EXISTS pickup_or_delivery TEXT NOT NULL DEFAULT ''`;
  await sql`
    CREATE TABLE IF NOT EXISTS payments (
      id SERIAL PRIMARY KEY,
      customer_id INTEGER REFERENCES customers(id) ON DELETE SET NULL,
      phone TEXT NOT NULL DEFAULT '',
      kind TEXT NOT NULL DEFAULT 'repair',
      reference TEXT NOT NULL DEFAULT '',
      amount NUMERIC(10,2) NOT NULL DEFAULT 0,
      method TEXT NOT NULL DEFAULT '',
      status TEXT NOT NULL DEFAULT 'pending',
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
      updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    )`;
  await sql`
    CREATE TABLE IF NOT EXISTS payment_settings (
      id INTEGER PRIMARY KEY DEFAULT 1,
      stripe_link TEXT NOT NULL DEFAULT '',
      paypal_link TEXT NOT NULL DEFAULT '',
      updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    )`;
  await sql`
    CREATE TABLE IF NOT EXISTS care_plans (
      id SERIAL PRIMARY KEY,
      customer_id INTEGER REFERENCES customers(id) ON DELETE SET NULL,
      phone TEXT NOT NULL DEFAULT '',
      name TEXT NOT NULL DEFAULT '',
      status TEXT NOT NULL DEFAULT 'active',
      starts_at DATE NOT NULL DEFAULT CURRENT_DATE,
      ends_at DATE NOT NULL DEFAULT (CURRENT_DATE + INTERVAL '12 months'),
      tuneup_used BOOLEAN NOT NULL DEFAULT FALSE,
      fluids_used BOOLEAN NOT NULL DEFAULT FALSE,
      diagnostic_used BOOLEAN NOT NULL DEFAULT FALSE,
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    )`;
  await sql`
    CREATE TABLE IF NOT EXISTS loyalty_ledger (
      id SERIAL PRIMARY KEY,
      customer_id INTEGER NOT NULL REFERENCES customers(id) ON DELETE CASCADE,
      points INTEGER NOT NULL,
      reason TEXT NOT NULL DEFAULT '',
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    )`;
}

// Admin auth — the /admin dashboard and the admin-only API reads/writes
// are protected by ADMIN_KEY (set in Vercel env vars; never in the repo).
// The key is supplied by the admin page as the `x-admin-key` header
// (and, for PATCH/POST, also as `admin_key` in the JSON body).
// If ADMIN_KEY is not set, the check passes so local dev still works.
// Public flows (booking POST, contact POST, portal profile lookup,
// rentals list, payment-settings read) never call this helper.
export function requireAdminKey(req: Request, body?: unknown): Response | null {
  const expected = process.env.ADMIN_KEY;
  if (!expected) return null;
  const fromHeader = req.headers.get("x-admin-key") || "";
  const fromBody =
    body && typeof body === "object" && "admin_key" in body
      ? String((body as Record<string, unknown>).admin_key || "")
      : "";
  if (fromHeader !== expected && fromBody !== expected) {
    return Response.json({ error: "Admin key required." }, { status: 403 });
  }
  return null;
}

export function dbErrorResponse(error: unknown) {
  const message = error instanceof Error ? error.message : "Database error";
  const notConfigured = message.includes("DATABASE_URL is not set");
  return Response.json(
    {
      error: notConfigured
        ? "Database not configured yet. Set DATABASE_URL in Vercel (Neon Postgres connection string) — see README.md, Database setup."
        : message,
      dbConfigured: isDbConfigured(),
    },
    { status: notConfigured ? 503 : 500 },
  );
}

// Tiny helper so routes can run one query without importing neon.
export async function query<T = Record<string, unknown>>(
  strings: TemplateStringsArray,
  ...values: unknown[]
): Promise<T[]> {
  const sql = getSql();
  const rows = await (sql as unknown as (s: TemplateStringsArray, ...v: unknown[]) => Promise<T[]>)(strings, ...values);
  return rows;
}
