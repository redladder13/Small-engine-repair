import { neon } from "@neondatabase/serverless";
import { ensureSchema, dbErrorResponse, isDbConfigured, requireAdminKey } from "../../../lib/db";

export const dynamic = "force-dynamic";
function sql() { return neon(process.env.DATABASE_URL!); }

export async function GET() {
  try {
    if (!isDbConfigured()) return dbErrorResponse(new Error("DATABASE_URL is not set"));
    await ensureSchema();
    const rows = await sql()`SELECT stripe_link, paypal_link FROM payment_settings WHERE id = 1`;
    return Response.json({ settings: rows[0] || { stripe_link: "", paypal_link: "" } });
  } catch (e) { return dbErrorResponse(e); }
}

export async function POST(req: Request) {
  let b: Record<string, unknown>;
  try { b = await req.json(); } catch { return Response.json({ error: "Invalid JSON." }, { status: 400 }); }
  const denied = requireAdminKey(req, b);
  if (denied) return denied;
  try {
    if (!isDbConfigured()) return dbErrorResponse(new Error("DATABASE_URL is not set"));
    await ensureSchema();
    const rows = await sql()`INSERT INTO payment_settings (id, stripe_link, paypal_link) VALUES (1, ${b.stripe_link || ""}, ${b.paypal_link || ""}) ON CONFLICT (id) DO UPDATE SET stripe_link = EXCLUDED.stripe_link, paypal_link = EXCLUDED.paypal_link, updated_at = NOW() RETURNING stripe_link, paypal_link`;
    return Response.json({ settings: rows[0] });
  } catch (e) { return dbErrorResponse(e); }
}
