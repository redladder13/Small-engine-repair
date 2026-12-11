import { neon } from "@neondatabase/serverless";
import { ensureSchema, dbErrorResponse, isDbConfigured, requireAdminKey } from "../../../lib/db";

export const dynamic = "force-dynamic";
function sql() { return neon(process.env.DATABASE_URL!); }

export async function GET() {
  try {
    if (!isDbConfigured()) return dbErrorResponse(new Error("DATABASE_URL is not set"));
    await ensureSchema();
    const rows = await sql()`SELECT id, name, category, price_text, image_url, available, created_at FROM rentals ORDER BY created_at DESC`;
    return Response.json({ rentals: rows });
  } catch (e) { return dbErrorResponse(e); }
}

export async function POST(req: Request) {
  let b: Record<string, unknown>;
  try { b = await req.json(); } catch { return Response.json({ error: "Invalid JSON." }, { status: 400 }); }
  const denied = requireAdminKey(req, b);
  if (denied) return denied;
  if (!b.name) return Response.json({ error: "Rental name is required." }, { status: 400 });
  try {
    if (!isDbConfigured()) return dbErrorResponse(new Error("DATABASE_URL is not set"));
    await ensureSchema();
    const rows = await sql()`INSERT INTO rentals (name, category, price_text, image_url) VALUES (${b.name}, ${b.category || ""}, ${b.price_text || ""}, ${typeof b.image_url === "string" ? b.image_url : ""}) RETURNING *`;
    return Response.json({ rental: rows[0] }, { status: 201 });
  } catch (e) { return dbErrorResponse(e); }
}
