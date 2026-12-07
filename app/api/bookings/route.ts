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
    const rows = await db`SELECT * FROM bookings ORDER BY created_at DESC LIMIT 200`;
    return Response.json({ bookings: rows });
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
    if (existing.length) {
      customerId = existing[0].id as number;
      await db`UPDATE customers SET name = ${b.name} WHERE id = ${customerId}`;
    } else {
      const ins = await db`INSERT INTO customers (phone, name, address) VALUES (${b.phone}, ${b.name}, ${b.address || ""}) RETURNING id`;
      customerId = ins[0].id as number;
    }
    if (b.brand_model) {
      await db`INSERT INTO equipment (customer_id, machine_type, brand, model) VALUES (${customerId}, ${b.machine_type || ""}, ${b.brand_model || ""}, '')`;
    }
    const rows = await db`
      INSERT INTO bookings (customer_id, name, phone, machine_type, brand_model, problem, last_ran, worked_on_before, pickup_or_dropoff, needed_by, address, time_window, service_id, emergency, estimate_total)
      VALUES (${customerId}, ${b.name}, ${b.phone}, ${b.machine_type || ""}, ${b.brand_model || ""}, ${b.problem || ""}, ${b.last_ran || ""}, ${b.worked_on_before || ""}, ${b.pickup_or_dropoff || ""}, ${b.needed_by || ""}, ${b.address || ""}, ${b.time_window || ""}, ${b.service_id || ""}, ${Boolean(b.emergency)}, ${Number(b.estimate_total) || 0})
      RETURNING *`;
    return Response.json({ booking: rows[0] }, { status: 201 });
  } catch (e) { return dbErrorResponse(e); }
}

export async function PATCH(req: Request) {
  let b: Record<string, unknown>;
  try { b = await req.json(); } catch { return Response.json({ error: "Invalid JSON." }, { status: 400 }); }
  if (!b.id) return Response.json({ error: "Booking id is required." }, { status: 400 });
  const denied = requireAdminKey(req, b);
  if (denied) return denied;
  try {
    if (!isDbConfigured()) return dbErrorResponse(new Error("DATABASE_URL is not set"));
    await ensureSchema();
    const db = sql();
    const current = await db`SELECT * FROM bookings WHERE id = ${Number(b.id)}`;
    if (!current.length) return Response.json({ error: "Booking not found." }, { status: 404 });
    const cur = current[0] as Record<string, unknown>;
    const status = b.status || cur.status;
    const finalTotal = b.final_total != null ? Number(b.final_total) : (cur.final_total as number | null);
    await db`UPDATE bookings SET status = ${String(status)}, final_total = ${finalTotal}, updated_at = NOW() WHERE id = ${Number(b.id)}`;
    // Completing a job awards loyalty points automatically: 1 per $1 of final total, once.
    let pointsAwarded = 0;
    if (status === "completed" && !cur.points_awarded && cur.customer_id && finalTotal) {
      pointsAwarded = Math.floor(Number(finalTotal));
      await db`UPDATE customers SET points = points + ${pointsAwarded} WHERE id = ${Number(cur.customer_id)}`;
      await db`INSERT INTO loyalty_ledger (customer_id, points, reason) VALUES (${Number(cur.customer_id)}, ${pointsAwarded}, ${"Completed booking #" + b.id})`;
      await db`UPDATE bookings SET points_awarded = TRUE WHERE id = ${Number(b.id)}`;
    }
    const rows = await db`SELECT * FROM bookings WHERE id = ${Number(b.id)}`;
    return Response.json({ booking: rows[0], pointsAwarded });
  } catch (e) { return dbErrorResponse(e); }
}

export async function DELETE(req: Request) {
  let b: Record<string, unknown>;
  try { b = await req.json(); } catch { return Response.json({ error: "Invalid JSON." }, { status: 400 }); }
  if (!b.id) return Response.json({ error: "Booking id is required." }, { status: 400 });
  const denied = requireAdminKey(req, b);
  if (denied) return denied;
  try {
    if (!isDbConfigured()) return dbErrorResponse(new Error("DATABASE_URL is not set"));
    await ensureSchema();
    const db = sql();
    const current = await db`SELECT id FROM bookings WHERE id = ${Number(b.id)}`;
    if (!current.length) return Response.json({ error: "Booking not found." }, { status: 404 });
    await db`DELETE FROM bookings WHERE id = ${Number(b.id)}`;
    return Response.json({ deleted: Number(b.id) });
  } catch (e) { return dbErrorResponse(e); }
}
