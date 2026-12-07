import { neon } from "@neondatabase/serverless";
import { ensureSchema, dbErrorResponse, isDbConfigured, requireAdminKey } from "../../../lib/db";
import { CARE_PLAN_PRICE } from "../../../lib/pricing";

export const dynamic = "force-dynamic";
function sql() { return neon(process.env.DATABASE_URL!); }

export async function GET(req: Request) {
  const denied = requireAdminKey(req);
  if (denied) return denied;
  try {
    if (!isDbConfigured()) return dbErrorResponse(new Error("DATABASE_URL is not set"));
    await ensureSchema();
    const { searchParams } = new URL(req.url);
    const phone = searchParams.get("phone") || "";
    const db = sql();
    const rows = phone
      ? await db`SELECT * FROM care_plans WHERE phone = ${phone} ORDER BY created_at DESC`
      : await db`SELECT * FROM care_plans ORDER BY created_at DESC LIMIT 200`;
    return Response.json({ plans: rows });
  } catch (e) { return dbErrorResponse(e); }
}

export async function POST(req: Request) {
  try {
    if (!isDbConfigured()) return dbErrorResponse(new Error("DATABASE_URL is not set"));
    await ensureSchema();
    const b = await req.json();
    if (!b.phone || !b.name) return Response.json({ error: "Name and phone are required." }, { status: 400 });
    const db = sql();
    const existing = await db`SELECT id FROM customers WHERE phone = ${b.phone}`;
    let customerId: number | null = null;
    if (existing.length) customerId = existing[0].id as number;
    else {
      const ins = await db`INSERT INTO customers (phone, name) VALUES (${b.phone}, ${b.name}) RETURNING id`;
      customerId = ins[0].id as number;
    }
    const rows = await db`INSERT INTO care_plans (customer_id, phone, name) VALUES (${customerId}, ${b.phone}, ${b.name}) RETURNING *`;
    await db`INSERT INTO payments (customer_id, phone, kind, reference, amount, method, status) VALUES (${customerId}, ${b.phone}, 'care_plan', 'Preferred Customer Care $99/year', ${CARE_PLAN_PRICE}, ${b.method || "Stripe"}, 'pending')`;
    return Response.json({ plan: rows[0] }, { status: 201 });
  } catch (e) { return dbErrorResponse(e); }
}

export async function PATCH(req: Request) {
  let b: Record<string, unknown>;
  try { b = await req.json(); } catch { return Response.json({ error: "Invalid JSON." }, { status: 400 }); }
  const denied = requireAdminKey(req, b);
  if (denied) return denied;
  try {
    if (!isDbConfigured()) return dbErrorResponse(new Error("DATABASE_URL is not set"));
    await ensureSchema();
    const db = sql();
    if (b.benefit) {
      const col = b.benefit === "tuneup" ? "tuneup_used" : b.benefit === "fluids" ? "fluids_used" : "diagnostic_used";
      // Neon template literals cannot parameterise a column name; use a whitelisted branch instead.
      let updated;
      if (col === "tuneup_used") updated = await db`UPDATE care_plans SET tuneup_used = ${Boolean(b.used)} WHERE id = ${Number(b.id)} RETURNING *`;
      else if (col === "fluids_used") updated = await db`UPDATE care_plans SET fluids_used = ${Boolean(b.used)} WHERE id = ${Number(b.id)} RETURNING *`;
      else updated = await db`UPDATE care_plans SET diagnostic_used = ${Boolean(b.used)} WHERE id = ${Number(b.id)} RETURNING *`;
      return Response.json({ plan: updated[0] });
    }
    const rows = await db`UPDATE care_plans SET status = ${String(b.status || "active")} WHERE id = ${Number(b.id)} RETURNING *`;
    return Response.json({ plan: rows[0] });
  } catch (e) { return dbErrorResponse(e); }
}
