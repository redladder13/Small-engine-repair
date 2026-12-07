"use client";
import { useCallback, useEffect, useState } from "react";

type Row = Record<string, unknown>;
const TABS = ["Bookings", "Customers", "Messages", "Rentals", "Payments", "Care Plans"] as const;

export default function AdminPage() {
  const [tab, setTab] = useState<(typeof TABS)[number]>("Bookings");
  const [rows, setRows] = useState<Row[]>([]);
  const [q, setQ] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const [adminKey, setAdminKey] = useState("");
  const [stripeLink, setStripeLink] = useState("");
  const [paypalLink, setPaypalLink] = useState("");
  const [savedMsg, setSavedMsg] = useState("");

  const endpoint: Record<string, string> = {
    Bookings: "/api/bookings", Customers: "/api/customers", Messages: "/api/messages",
    Rentals: "/api/rental-requests", Payments: "/api/payments", "Care Plans": "/api/care-plans",
  };
  const key: Record<string, string> = {
    Bookings: "bookings", Customers: "customers", Messages: "messages",
    Rentals: "requests", Payments: "payments", "Care Plans": "plans",
  };

  const load = useCallback(async () => {
    setError(""); setBusy(true);
    try {
      const res = await fetch(endpoint[tab]);
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Could not load.");
      setRows((data[key[tab]] || []) as Row[]);
      if (data.settings) { setStripeLink(data.settings.stripe_link || ""); setPaypalLink(data.settings.paypal_link || ""); }
    } catch (err) { setError(err instanceof Error ? err.message : String(err)); }
    finally { setBusy(false); }
  }, [tab]);

  useEffect(() => { load(); }, [load]);

  const filtered = rows.filter((r) => !q || JSON.stringify(r).toLowerCase().includes(q.toLowerCase()));

  async function patchBooking(id: number, status: string, finalTotal?: string) {
    const res = await fetch("/api/bookings", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id, status, final_total: finalTotal ? Number(finalTotal) : undefined, admin_key: adminKey || undefined }),
    });
    const data = await res.json();
    if (!res.ok) { setError(data.error || "Update failed."); return; }
    load();
  }

  async function patchMessage(id: number, handled: boolean) {
    await fetch("/api/messages", { method: "PATCH", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ id, handled }) });
    load();
  }

  async function savePaymentSettings() {
    const res = await fetch("/api/payment-settings", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ stripe_link: stripeLink, paypal_link: paypalLink }),
    });
    const data = await res.json();
    setSavedMsg(res.ok ? "Payment links saved. Pay buttons now open the real Stripe/PayPal checkout." : data.error || "Save failed.");
  }

  async function addRental(e: React.FormEvent) {
    e.preventDefault();
    const form = e.target as HTMLFormElement;
    const fd = new FormData(form);
    const res = await fetch("/api/rentals", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name: fd.get("name"), category: fd.get("category"), price_text: fd.get("price_text") }),
    });
    if (res.ok) { form.reset(); load(); }
  }

  return (
    <>
      <h1>Admin Dashboard</h1>
      <p className="muted">
        Shop Desk — customers, bookings, messages, rentals, payments, care plans.
        Completing a booking awards loyalty points automatically (1 per $1 of the final total).
        If an Admin Key is set on the server, enter it here for admin writes.
      </p>
      <label>Admin key (only if set)<input type="password" value={adminKey} onChange={(e) => setAdminKey(e.target.value)} placeholder="Leave blank if none set" /></label>
      <div className="tabs">
        {TABS.map((t) => <button key={t} className={tab === t ? "active" : ""} onClick={() => setTab(t)}>{t}</button>)}
      </div>
      <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search…" />
      {busy && <p>Loading…</p>}
      {error && <p style={{ color: "red" }}>{error}</p>}

      {tab === "Payments" && (
        <div className="card">
          <h2>Payment settings — Stripe / PayPal checkout links</h2>
          <p className="muted">Paste your real Stripe Payment Link and PayPal link here. Until saved, Pay Online records payments as pending and no money moves online. No card or PayPal credentials are collected on this site.</p>
          <label>Stripe Payment Link<input value={stripeLink} onChange={(e) => setStripeLink(e.target.value)} placeholder="https://buy.stripe.com/…" /></label>
          <label>PayPal link<input value={paypalLink} onChange={(e) => setPaypalLink(e.target.value)} placeholder="https://www.paypal.com/…" /></label>
          <button onClick={savePaymentSettings}>Save Payment Links</button>
          {savedMsg && <p style={{ color: "green" }}>{savedMsg}</p>}
        </div>
      )}

      {tab === "Rentals" && (
        <div className="card">
          <h2>Add a rental item</h2>
          <p className="muted">Add real items only, once Jacob sends the list with prices and pictures. The public Rentals page is empty until then.</p>
          <form onSubmit={addRental}>
            <label>Item name<input name="name" required /></label>
            <label>Category<input name="category" placeholder="e.g. Chainsaw" /></label>
            <label>Price<input name="price_text" placeholder="e.g. $25/day" /></label>
            <button>Add Rental Item</button>
          </form>
        </div>
      )}

      <div className="card">
        <h2>{tab} ({filtered.length})</h2>
        {filtered.length === 0 ? <p className="muted">Nothing here yet.</p> : (
          <div style={{ overflowX: "auto" }}>
          <table>
            <thead><tr>
              {Object.keys(filtered[0]).filter((k) => k !== "id_photo_data").map((k) => <th key={k}>{k}</th>)}
              {tab === "Bookings" && <th>Actions</th>}
              {tab === "Messages" && <th>Actions</th>}
            </tr></thead>
            <tbody>
              {filtered.map((r) => (
                <tr key={String(r.id)}>
                  {Object.entries(r).filter(([k]) => k !== "id_photo_data").map(([k, v]) => (
                    <td key={k}>{k === "id_photo_data" ? "" : String(v ?? "")}</td>
                  ))}
                  {tab === "Bookings" && (
                    <td>
                      <button onClick={() => patchBooking(Number(r.id), "completed", String(r.final_total ?? r.estimate_total))}>Complete</button>{" "}
                      <button onClick={() => patchBooking(Number(r.id), "cancelled")}>Cancel</button>
                    </td>
                  )}
                  {tab === "Messages" && (
                    <td><button onClick={() => patchMessage(Number(r.id), !r.handled)}>{r.handled ? "Reopen" : "Mark handled"}</button></td>
                  )}
                </tr>
              ))}
            </tbody>
          </table>
          </div>
        )}
        {tab === "Rentals" && filtered.some((r) => r.id_photo_data) && (
          <p className="muted">ID photos are stored with rental requests. Open a request row in the API (<code>/api/rental-requests</code>) to view a photo — do not share ID photos.</p>
        )}
      </div>
    </>
  );
}
