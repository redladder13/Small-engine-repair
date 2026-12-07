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
    const { searchParams } = new URL(req.url);
    const id = searchParams.get("id");
    const db = sql();
    if (id) {
      const rows = await db`SELECT * FROM rental_requests WHERE id = ${Number(id)}`;
      return Response.json({ request: rows[0] || null });
    }
    // List view omits the ID photo bytes; fetch a single request to view its photo.
    const rows = await db`SELECT id, rental_id, name, phone, email, equipment_needed, dates_needed, job_details, pickup_or_delivery, id_type, (id_photo_data <> '') AS has_id_photo, status, created_at FROM rental_requests ORDER BY created_at DESC LIMIT 200`;
    return Response.json({ requests: rows });
  } catch (e) { return dbErrorResponse(e); }
}

export async function POST(req: Request) {
  try {
    if (!isDbConfigured()) return dbErrorResponse(new Error("DATABASE_URL is not set"));
    await ensureSchema();
    const b = await req.json();
    if (!b.name || !b.phone) return Response.json({ error: "Name and phone are required." }, { status: 400 });
    if (!b.id_type || !b.id_photo_data) {
      return Response.json({ error: "Rental requests require an ID type and a photo of the front of your ID." }, { status: 400 });
    }
    if (String(b.id_photo_data).length > 5_000_000) {
      return Response.json({ error: "ID photo is too large. Please retake a smaller photo." }, { status: 400 });
    }
    const rows = await sql()`INSERT INTO rental_requests (name, phone, email, equipment_needed, dates_needed, job_details, pickup_or_delivery, id_type, id_photo_data) VALUES (${b.name}, ${b.phone}, ${b.email || ""}, ${b.equipment_needed || ""}, ${b.dates_needed || ""}, ${b.job_details || ""}, ${b.pickup_or_delivery || ""}, ${b.id_type}, ${b.id_photo_data}) RETURNING id, name, phone, id_type, status, created_at`;
    return Response.json({ request: rows[0] }, { status: 201 });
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
    const rows = await sql()`UPDATE rental_requests SET status = ${String(b.status || "new")} WHERE id = ${Number(b.id)} RETURNING id, name, phone, id_type, status, created_at`;
    return Response.json({ request: rows[0] });
  } catch (e) { return dbErrorResponse(e); }
}
