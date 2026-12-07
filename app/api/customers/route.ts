import { neon } from "@neondatabase/serverless";
import { ensureSchema, dbErrorResponse, isDbConfigured, requireAdminKey } from "../../../lib/db";

export const dynamic = "force-dynamic";

function sql() {
  return neon(process.env.DATABASE_URL!);
}

export async function GET(req: Request) {
  const denied = requireAdminKey(req);
  if (denied) return denied;
  try {
    if (!isDbConfigured()) return dbErrorResponse(new Error("DATABASE_URL is not set"));
    await ensureSchema();
    const { searchParams } = new URL(req.url);
    const q = searchParams.get("search") || "";
    const db = sql();
    const rows = q
      ? await db`SELECT id, phone, name, email, address, points, created_at FROM customers WHERE phone ILIKE ${"%" + q + "%"} OR name ILIKE ${"%" + q + "%"} ORDER BY points DESC LIMIT 100`
      : await db`SELECT id, phone, name, email, address, points, created_at FROM customers ORDER BY points DESC LIMIT 100`;
    return Response.json({ customers: rows });
  } catch (e) { return dbErrorResponse(e); }
}

export async function POST(req: Request) {
  try {
    if (!isDbConfigured()) return dbErrorResponse(new Error("DATABASE_URL is not set"));
    await ensureSchema();
    const body = await req.json();
    const { phone, name, email, address, notes, add_equipment } = body;
    if (!phone) return Response.json({ error: "Phone number is required." }, { status: 400 });
    const db = sql();
    const existing = await db`SELECT id FROM customers WHERE phone = ${phone}`;
    let customerId: number;
    if (existing.length) {
      customerId = existing[0].id as number;
      await db`UPDATE customers SET name = COALESCE(NULLIF(${name || ""}, ''), name), email = COALESCE(NULLIF(${email || ""}, ''), email), address = COALESCE(NULLIF(${address || ""}, ''), address), notes = COALESCE(NULLIF(${notes || ""}, ''), notes), updated_at = NOW() WHERE id = ${customerId}`;
    } else {
      const inserted = await db`INSERT INTO customers (phone, name, email, address, notes) VALUES (${phone}, ${name || ""}, ${email || ""}, ${address || ""}, ${notes || ""}) RETURNING id`;
      customerId = inserted[0].id as number;
    }
    if (add_equipment) {
      await db`INSERT INTO equipment (customer_id, machine_type, brand, model) VALUES (${customerId}, ${add_equipment.machine_type || ""}, ${add_equipment.brand || ""}, ${add_equipment.model || ""})`;
    }
    const rows = await db`SELECT id, phone, name, email, address, points FROM customers WHERE id = ${customerId}`;
    return Response.json({ customer: rows[0] }, { status: 201 });
  } catch (e) { return dbErrorResponse(e); }
}
