"use client";
import { useState } from "react";
import { CARE_PLAN, CARE_PLAN_TERMS, BUSINESS, TYPE_SERVICES } from "../../lib/pricing";

export default function CarePlanPage() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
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
      <h1>Preferred Customer Care Plan — <span style={{ color: "#e85d04" }}>$99/year</span></h1>
      <p>
        A yearly membership: three free services plus 20% off labor on every
        order, for any listed equipment, while your membership is active.
      </p>

      <section className="dark-panel">
        <h2>How the 20% labor discount works — every order, any listed equipment, while active</h2>
        <p>
          The shop checks that your membership is active and that your equipment
          is listed in the catalog. Labor at $25/hr becomes $20/hr, and flat-rate
          labor is discounted 20% too. Parts, pickup/delivery, rentals, and
          emergency fees are never discounted.
        </p>
      </section>

      <div className="grid">
        <div className="card"><h3 style={{ color: "#3f7d1e" }}>1 FREE Tune-Up</h3><p>One free tune-up per year.</p></div>
        <div className="card"><h3 style={{ color: "#3f7d1e" }}>1 FREE Change of All Fluids</h3><p>One free change of all fluids per year.</p></div>
        <div className="card"><h3 style={{ color: "#3f7d1e" }}>1 FREE Diagnostic</h3><p>One free diagnostic per year (reg. $20).</p></div>
        <div className="card"><h3 style={{ color: "#3f7d1e" }}>20% OFF Labor</h3><p>Every order, any listed equipment, all year.</p></div>
      </div>

      <div className="card">
        <h2>Covered equipment — from our catalog</h2>
        <div className="grid">
          {TYPE_SERVICES.map((t) => (
            <div key={t.type}><strong>{t.type}</strong><p className="muted">{t.blurb}</p></div>
          ))}
        </div>
        <p><a href="/prices">See the full brand &amp; model catalog →</a></p>
      </div>

      <div className="card">
        <h2>How it works</h2>
        <ol>
          <li><strong>Buy for $99</strong> — join below with your name and phone number.</li>
          <li><strong>Book as usual</strong> — book a repair the same way, any time.</li>
          <li><strong>Shop verifies membership</strong> — we check your plan is active before the work starts.</li>
          <li><strong>Track it in your portal</strong> — your portal shows which free services are left.</li>
        </ol>
      </div>

      <div className="card banner-green">
        <h2>Buy the Preferred Customer Care Plan</h2>
        <form onSubmit={purchase}>
          <label>Full name<input required value={name} onChange={(e) => setName(e.target.value)} /></label>
          <label>Phone number — your membership is listed under this number<input required value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="541-326-9409" /></label>
          <label>Email (optional)<input type="email" value={email} onChange={(e) => setEmail(e.target.value)} /></label>
          <label>Pay with
            <select value={method} onChange={(e) => setMethod(e.target.value)}>
              <option>Stripe</option><option>PayPal</option>
            </select>
          </label>
          <p className="muted">No card or PayPal details are collected here. Your ${CARE_PLAN.price} payment is recorded as pending and completed through Stripe/PayPal checkout. Renewing early adds a year after your current year ends.</p>
          <button disabled={busy} style={{ width: "100%" }}>{busy ? "Saving…" : `Buy Preferred Customer Care — $${CARE_PLAN.price}/year`}</button>
        </form>
        {done && <p style={{ color: "green" }}>{done}</p>}
        {error && <p style={{ color: "red" }}>{error}</p>}
      </div>

      <div className="card">
        <h2>Care Plan terms &amp; conditions</h2>
        <ol>
          {CARE_PLAN_TERMS.map((t, i) => <li key={i}>{t}</li>)}
        </ol>
      </div>

      <a className="btn" href="/booking">Book a repair</a>{" "}
      <a className="btn secondary" href="/portal">Check my membership in the Portal</a>{" "}
      <a className="btn secondary" href="/contact">Ask about the Care Plan</a>
    </>
  );
}
