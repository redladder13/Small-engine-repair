"use client";
import { useState } from "react";
import { BUSINESS } from "../../lib/pricing";

const TOPICS = [
  "Question about a price",
  "Preferred Customer Care Plan question",
  "Payment plan question",
  "Rental question / reserve a rental",
  "My machine isn't listed",
  "Booking help",
  "A job already done",
  "Something else",
];

export default function ContactPage() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [topic, setTopic] = useState(TOPICS[0]);
  const [message, setMessage] = useState("");
  const [done, setDone] = useState(false);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setError(""); setBusy(true);
    try {
      const res = await fetch("/api/messages", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, phone, email, topic, message }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Could not save the message.");
      setDone(true);
      setMessage("");
    } catch (err) { setError(err instanceof Error ? err.message : String(err)); }
    finally { setBusy(false); }
  }

  return (
    <>
      <h1>Contact the shop</h1>
      <p>
        Questions about a price, an unlisted machine, or a job already done —
        it lands in the shop inbox. Prefer to talk? Call or text{" "}
        <a href={BUSINESS.phoneHref}>{BUSINESS.phone}</a> any time — the shop
        is open 24 hours a day, 7 days a week.
      </p>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 320px", gap: 16, alignItems: "start" }}>
        <div>
          {done ? (
            <div className="card">
              <h2 style={{ color: "#3f7d1e" }}>Message sent</h2>
              <p>Thanks — we&apos;ll get back to you at {phone || email}.</p>
              <button onClick={() => setDone(false)}>Send another</button>
            </div>
          ) : (
            <form onSubmit={submit}>
              <div className="card">
                <label>Your name<input required value={name} onChange={(e) => setName(e.target.value)} /></label>
                <label>Phone<input required value={phone} onChange={(e) => setPhone(e.target.value)} /></label>
                <label>Email (optional)<input type="email" value={email} onChange={(e) => setEmail(e.target.value)} /></label>
                <label>Topic
                  <select value={topic} onChange={(e) => setTopic(e.target.value)}>
                    {TOPICS.map((t) => <option key={t}>{t}</option>)}
                  </select>
                </label>
                <label>Message<textarea required value={message} onChange={(e) => setMessage(e.target.value)} rows={5} placeholder="Machine, brand & model if you know it, and what's going on…" /></label>
                <button disabled={busy}>{busy ? "Saving…" : "Send message"}</button>
                {error && <p style={{ color: "red" }}>{error}</p>}
              </div>
            </form>
          )}
        </div>
        <aside>
          <div className="card banner-orange">
            <h3>Reach the shop</h3>
            <p><a href={BUSINESS.phoneHref} style={{ fontFamily: "Oswald, sans-serif", fontSize: 24, fontWeight: 700 }}>{BUSINESS.phone}</a></p>
            <p>{BUSINESS.address}</p>
            <p className="muted">Call or text any time, day or night — mobile service, so most work happens at your place, not at the shop.</p>
          </div>
          <div className="card">
            <h3>Shop hours</h3>
            <p>Open 24 hours a day, 7 days a week. Schedule your appointment at your convenience. Mobile service — I come to you. No storefront to drive to.</p>
          </div>
          <div className="card">
            <h3>The rates</h3>
            <p>Labor $25/hr · Diagnostic $20 (credited) · Free pickup in Medford, $25 pickup/delivery for Grants Pass, Central Point, and Eagle Point. No-interest payment plans available.</p>
          </div>
          <div className="card">
            <h3>Faster answer?</h3>
            <p>Call <a href={BUSINESS.phoneHref}>{BUSINESS.phone}</a> or <a href="/booking">book online</a>.</p>
          </div>
        </aside>
      </div>
    </>
  );
}
