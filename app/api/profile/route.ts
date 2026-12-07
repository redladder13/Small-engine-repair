import { neon } from "@neondatabase/serverless";
import { ensureSchema, dbErrorResponse, isDbConfigured } from "../../../lib/db";

export const dynamic = "force-dynamic";

export async function GET(req: Request) {
  try {
    if (!isDbConfigured()) return dbErrorResponse(new Error("DATABASE_URL is not set"));
    await ensureSchema();
    const { searchParams } = new URL(req.url);
    const phone = searchParams.get("phone") || "";
    if (!phone) return Response.json({ error: "Phone number is required." }, { status: 400 });
    const db = neon(process.env.DATABASE_URL!);
    const customers = await db`SELECT id, phone, name, email, address, points FROM customers WHERE phone = ${phone}`;
    const customer = (customers[0] as Record<string, unknown>) || null;
    if (!customer) {
      return Response.json({ customer: null, equipment: [], bookings: [], payments: [], carePlan: null, ledger: [] });
    }
    const id = Number(customer.id);
    const equipment = await db`SELECT * FROM equipment WHERE customer_id = ${id} ORDER BY created_at DESC`;
    const bookings = await db`SELECT * FROM bookings WHERE customer_id = ${id} OR phone = ${phone} ORDER BY created_at DESC LIMIT 50`;
    const payments = await db`SELECT * FROM payments WHERE customer_id = ${id} OR phone = ${phone} ORDER BY created_at DESC LIMIT 50`;
    const plans = await db`SELECT * FROM care_plans WHERE customer_id = ${id} OR phone = ${phone} ORDER BY created_at DESC LIMIT 1`;
    const ledger = await db`SELECT * FROM loyalty_ledger WHERE customer_id = ${id} ORDER BY created_at DESC LIMIT 50`;
    return Response.json({ customer, equipment, bookings, payments, carePlan: (plans[0] as Record<string, unknown>) || null, ledger });
  } catch (e) { return dbErrorResponse(e); }
}
