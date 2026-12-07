"use client";
import { useState } from "react";
import { CARE_PLAN, BUSINESS } from "../../lib/pricing";

export default function CarePlanPage() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [method, setMethod] = useState("Stripe");
  const [done, setDone] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  async function purchase(e: React.FormEvent) {
    e.preventDefault();
    setError(""); setDone(""); setBusy(true);
    try {
      const res = await fetch("/api/care-plans", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, phone, method }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Could not save the Care Plan.");
      setDone(
        `Care Plan saved — active for 12 months (to ${data.plan?.ends_at || ""}). ` +
        `A $${CARE_PLAN.price} ${method} payment is recorded as pending. ` +
        `Pay on the Pay Online page once Jacob's ${method} link is saved, or call ${BUSINESS.phone}.`,
      );
    } catch (err) { setError(err instanceof Error ? err.message : String(err)); }
    finally { setBusy(false); }
  }

  return (
    <>
      <h1>Preferred Customer Care — ${CARE_PLAN.price}/year</h1>
      <div className="card">
        <ul>{CARE_PLAN.benefits.map((b) => <li key={b}>{b}</li>)}</ul>
        <p>{CARE_PLAN.laborNote}</p>
        <p className="muted">12-month membership. Benefit use is tracked — one free tune-up, one free fluids change, and one free diagnostic per year. Your portal shows what is left.</p>
      </div>
      <div className="card">
        <h2>Join the Care Plan</h2>
        <form onSubmit={purchase}>
          <label>Your name<input required value={name} onChange={(e) => setName(e.target.value)} /></label>
          <label>Phone number<input required value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="541-326-9409" /></label>
          <label>Payment method
            <select value={method} onChange={(e) => setMethod(e.target.value)}>
              <option>Stripe</option><option>PayPal</option>
            </select>
          </label>
          <p className="muted">No card or PayPal details are collected here. Your ${CARE_PLAN.price} payment is recorded as pending and completed through Stripe/PayPal checkout.</p>
          <button disabled={busy}>{busy ? "Saving…" : `Join — $${CARE_PLAN.price}/year`}</button>
        </form>
        {done && <p style={{ color: "green" }}>{done}</p>}
        {error && <p style={{ color: "red" }}>{error}</p>}
      </div>
    </>
  );
}
