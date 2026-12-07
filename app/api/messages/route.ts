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
    const rows = await sql()`SELECT * FROM messages ORDER BY created_at DESC LIMIT 200`;
    return Response.json({ messages: rows });
  } catch (e) { return dbErrorResponse(e); }
}

export async function POST(req: Request) {
  try {
    if (!isDbConfigured()) return dbErrorResponse(new Error("DATABASE_URL is not set"));
    await ensureSchema();
    const b = await req.json();
    if (!b.message || !b.name) return Response.json({ error: "Name and message are required." }, { status: 400 });
    const rows = await sql()`INSERT INTO messages (name, phone, email, topic, message) VALUES (${b.name}, ${b.phone || ""}, ${b.email || ""}, ${b.topic || ""}, ${b.message}) RETURNING *`;
    return Response.json({ message: rows[0] }, { status: 201 });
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
    const rows = await sql()`UPDATE messages SET handled = ${Boolean(b.handled)} WHERE id = ${Number(b.id)} RETURNING *`;
    return Response.json({ message: rows[0] });
  } catch (e) { return dbErrorResponse(e); }
}
