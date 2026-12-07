"use client";
import { useState } from "react";
import { BUSINESS } from "../../lib/pricing";

const TOPICS = ["General question", "Payment plan question", "Care Plan question", "Rental question", "Booking question", "Other"];

export default function ContactPage() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [topic, setTopic] = useState(TOPICS[0]);
  const [message, setMessage] = useState("");
  const [done, setDone] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setError(""); setDone(""); setBusy(true);
    try {
      const res = await fetch("/api/messages", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, phone, email, topic, message }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Could not save the message.");
      setDone(`Message saved (inbox #${data.message?.id}). We will get back to you at ${phone || email}.`);
      setMessage("");
    } catch (err) { setError(err instanceof Error ? err.message : String(err)); }
    finally { setBusy(false); }
  }

  return (
    <>
      <h1>Contact Us</h1>
      <p>Phone: <a href={BUSINESS.phoneHref}>{BUSINESS.phone}</a> · {BUSINESS.address} · {BUSINESS.hours}</p>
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
          <label>Message<textarea required value={message} onChange={(e) => setMessage(e.target.value)} rows={5} /></label>
          <button disabled={busy}>{busy ? "Saving…" : "Send Message"}</button>
          {done && <p style={{ color: "green" }}>{done}</p>}
          {error && <p style={{ color: "red" }}>{error}</p>}
        </div>
      </form>
    </>
  );
}
