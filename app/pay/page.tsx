"use client";
import { useEffect, useState } from "react";
import { BUSINESS } from "../../lib/pricing";

export default function PayPage() {
  const [phone, setPhone] = useState("");
  const [amount, setAmount] = useState("");
  const [reference, setReference] = useState("");
  const [details, setDetails] = useState("");
  const [method, setMethod] = useState("Stripe");
  const [settings, setSettings] = useState<{ stripe_link: string; paypal_link: string } | null>(null);
  const [done, setDone] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    fetch("/api/payment-settings").then((r) => r.json()).then((d) => setSettings(d.settings || { stripe_link: "", paypal_link: "" })).catch(() => {});
  }, []);

  const link = method === "Stripe" ? settings?.stripe_link : settings?.paypal_link;

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setError(""); setDone(""); setBusy(true);
    try {
      const res = await fetch("/api/payments", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ phone, amount: Number(amount), reference: details ? `${reference} — ${details}` : reference, method, kind: "repair" }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Could not save the payment.");
      if (link) {
        setDone(`Payment #${data.payment?.id} recorded. Opening ${method} checkout…`);
        window.open(link, "_blank");
      } else {
        setDone(`Payment #${data.payment?.id} recorded as pending. The shop has not saved a live ${method} checkout link yet — Jacob will complete it with you directly. No money has moved online.`);
      }
    } catch (err) { setError(err instanceof Error ? err.message : String(err)); }
    finally { setBusy(false); }
  }

  return (
    <>
      <h1>Pay online</h1>
      <p>Pay for a booking, repair bill, or rental online through the site with Stripe (card / debit) or PayPal. Use the final total or the shop-confirmed amount. Every payment is tracked to your booking or rental in the shop system.</p>
      <div className="grid">
        <div className="card"><h3>Stripe — card / debit</h3><p>Pay with a card or debit card. Checkout happens on Stripe.</p></div>
        <div className="card"><h3>PayPal</h3><p>Pay with PayPal. Checkout happens on PayPal.</p></div>
      </div>
      <form onSubmit={submit}>
        <div className="card">
          <label>Phone number<input required value={phone} onChange={(e) => setPhone(e.target.value)} /></label>
          <label>Amount ($)<input required type="number" min="1" step="0.01" value={amount} onChange={(e) => setAmount(e.target.value)} /></label>
          <label>What is this for? (booking #, repair, Care Plan)
            <select value={reference} onChange={(e) => setReference(e.target.value)}>
              <option value="">Select…</option>
              <option>Booking</option>
              <option>Repair bill</option>
              <option>Equipment / tool rental</option>
              <option>Rental deposit</option>
              <option>Other</option>
            </select>
          </label>
          <label>What is this payment for? (details)<input value={details} onChange={(e) => setDetails(e.target.value)} placeholder="Booking #, repair, or rental" /></label>
          <p className="muted">No card or PayPal password is ever entered on this site — checkout happens on the provider. If no Stripe/PayPal link is saved in Admin, the payment is recorded as pending. Check the Portal for your amount, or call {BUSINESS.phone}.</p>
          <label>Payment method
            <select value={method} onChange={(e) => setMethod(e.target.value)}>
              <option>Stripe</option><option>PayPal</option>
            </select>
          </label>
          <button disabled={busy}>{busy ? "Saving…" : "Record Payment"}</button>
          {done && <p style={{ color: "green" }}>{done}</p>}
          {error && <p style={{ color: "red" }}>{error}</p>}
          <p className="muted">Questions? Call <a href={BUSINESS.phoneHref}>{BUSINESS.phone}</a>.</p>
        </div>
      </form>
    </>
  );
}
