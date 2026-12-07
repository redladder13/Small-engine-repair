"use client";
import { useEffect, useState } from "react";
import { BUSINESS } from "../../lib/pricing";

export default function PayPage() {
  const [phone, setPhone] = useState("");
  const [amount, setAmount] = useState("");
  const [reference, setReference] = useState("");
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
        body: JSON.stringify({ phone, amount: Number(amount), reference, method, kind: "repair" }),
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
      <h1>Pay Online</h1>
      <p className="muted">Choose Stripe or PayPal. No card or PayPal details are collected on this site — checkout happens on Stripe/PayPal once Jacob saves his payment links in Admin → Payments. Until then, payments are recorded as pending.</p>
      <form onSubmit={submit}>
        <div className="card">
          <label>Phone number<input required value={phone} onChange={(e) => setPhone(e.target.value)} /></label>
          <label>Amount ($)<input required type="number" min="1" step="0.01" value={amount} onChange={(e) => setAmount(e.target.value)} /></label>
          <label>What is this for? (booking #, repair, Care Plan)<input value={reference} onChange={(e) => setReference(e.target.value)} /></label>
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
