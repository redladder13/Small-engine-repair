import { neon } from "@neondatabase/serverless";
import { ensureSchema, dbErrorResponse, isDbConfigured, requireAdminKey } from "../../../lib/db";

export const dynamic = "force-dynamic";
function sql() { return neon(process.env.DATABASE_URL!); }

export async function GET(req: Request) {
  const denied = requireAdminKey(req);
  if (denied) return denied;
  try {
    if (!isDbConfigured()) return dbErrorResponse(new Error("DATABASE_URL is not set"));
    await ensureSchema();
    const db = sql();
    const rows = await db`SELECT * FROM payments ORDER BY created_at DESC LIMIT 200`;
    const settings = await db`SELECT stripe_link, paypal_link FROM payment_settings WHERE id = 1`;
    return Response.json({ payments: rows, settings: settings[0] || { stripe_link: "", paypal_link: "" } });
  } catch (e) { return dbErrorResponse(e); }
}

export async function POST(req: Request) {
  try {
    if (!isDbConfigured()) return dbErrorResponse(new Error("DATABASE_URL is not set"));
    await ensureSchema();
    const b = await req.json();
    if (!b.amount || !b.phone) return Response.json({ error: "Phone and amount are required." }, { status: 400 });
    const db = sql();
    const existing = await db`SELECT id FROM customers WHERE phone = ${b.phone}`;
    const customerId = existing.length ? (existing[0].id as number) : null;
    // Recorded as pending. It becomes paid only after Jacob verifies it
    // in Stripe/PayPal and updates it in Admin, or the provider link is used.
    const rows = await db`INSERT INTO payments (customer_id, phone, kind, reference, amount, method, status) VALUES (${customerId}, ${b.phone}, ${b.kind || "repair"}, ${b.reference || ""}, ${Number(b.amount)}, ${b.method || ""}, 'pending') RETURNING *`;
    return Response.json({ payment: rows[0] }, { status: 201 });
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
    const rows = await sql()`UPDATE payments SET status = ${String(b.status || "pending")}, updated_at = NOW() WHERE id = ${Number(b.id)} RETURNING *`;
    return Response.json({ payment: rows[0] });
  } catch (e) { return dbErrorResponse(e); }
}
