"use client";
import { useState } from "react";
import { tierFor, LOYALTY_TIERS } from "../../lib/pricing";

type Profile = {
  customer: { id: number; name: string; phone: string; email: string; address: string; points: number } | null;
  equipment: { id: number; machine_type: string; brand: string; model: string }[];
  bookings: { id: number; machine_type: string; brand_model: string; status: string; estimate_total: number; final_total: number | null; created_at: string }[];
  payments: { id: number; kind: string; amount: number; method: string; status: string; created_at: string }[];
  carePlan: { status: string; ends_at: string; tuneup_used: boolean; fluids_used: boolean; diagnostic_used: boolean } | null;
  ledger: { points: number; reason: string; created_at: string }[];
};

export default function PortalPage() {
  const [phone, setPhone] = useState("");
  const [profile, setProfile] = useState<Profile | null>(null);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const [name, setName] = useState("");
  const [machineType, setMachineType] = useState("");
  const [brand, setBrand] = useState("");
  const [model, setModel] = useState("");
  const [saved, setSaved] = useState("");

  async function load(e?: React.FormEvent) {
    e?.preventDefault();
    setError(""); setBusy(true);
    try {
      const res = await fetch(`/api/profile?phone=${encodeURIComponent(phone)}`);
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Could not load the profile.");
      setProfile(data);
      setName(data.customer?.name || "");
    } catch (err) { setError(err instanceof Error ? err.message : String(err)); }
    finally { setBusy(false); }
  }

  async function addMachine(e: React.FormEvent) {
    e.preventDefault();
    setSaved("");
    const res = await fetch("/api/customers", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ phone, name, add_equipment: { machine_type: machineType, brand, model } }),
    });
    const data = await res.json();
    if (!res.ok) { setError(data.error || "Could not save the machine."); return; }
    setSaved("Machine added to your garage.");
    setMachineType(""); setBrand(""); setModel("");
    load();
  }

  const points = profile?.customer?.points || 0;
  const tier = tierFor(points);
  const nextTier = LOYALTY_TIERS.find((t) => t.min > points);
  const progress = nextTier ? Math.min(100, Math.round((points / nextTier.min) * 100)) : 100;

  return (
    <>
      <h1>Customer portal</h1>
      <p className="muted">Your profile, your machines, your bookings, and your loyalty points — all tied to your phone number. No password: the number you book with is your sign-in.</p>
      <form onSubmit={load}>
        <label>Phone number<input required value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="541-326-9409" /></label>
        <button disabled={busy}>{busy ? "Loading…" : "Open my portal"}</button>
      </form>
      {error && <p style={{ color: "red" }}>{error}</p>}

      {profile && (
        <>
          <div className="dark-panel">
            <div style={{ color: "#fdba74", fontWeight: 700, letterSpacing: ".06em", textTransform: "uppercase", fontSize: 13 }}>Loyalty points</div>
            <div style={{ fontFamily: "Oswald, sans-serif", fontSize: 48, fontWeight: 700 }}>{points}</div>
            <p>Tier: <strong style={{ color: "#f07300" }}>{tier.name}</strong> (1 point per $1 on completed jobs)</p>
            <div className="progress"><div style={{ width: `${progress}%` }} /></div>
            <p className="muted" style={{ color: "#a8a499" }}>{nextTier ? `${points} of ${nextTier.min} points to ${nextTier.name} — ${nextTier.min - points} to go.` : `Top tier — ${tier.name}. Thank you!`}</p>
            <p style={{ color: "#e8e4da" }}>Rewards: 100 pts free sharpening · 200 pts free diagnostic · 350 pts $25 off a tune-up · 600 pts free push-mower or generator tune-up (labor). Ask the shop to redeem when you book.</p>
            {profile.carePlan && (
              <p>Care Plan: <strong>{profile.carePlan.status}</strong> to {profile.carePlan.ends_at} · Free tune-up {profile.carePlan.tuneup_used ? "used" : "available"} · Free fluids change {profile.carePlan.fluids_used ? "used" : "available"} · Free diagnostic {profile.carePlan.diagnostic_used ? "used" : "available"}</p>
            )}
          </div>
          <div className="card">
            <h2>{profile.customer?.name || "Customer"} — {phone}</h2>
            {!profile.carePlan && (
              <p><a className="btn" href="/care-plan">Care Plan details &amp; buy / renew — $99/yr</a></p>
            )}
          </div>
          <div className="card">
            <h2>Your garage</h2>
            {profile.equipment.length === 0 ? <p className="muted">No machines saved yet.</p> : (
              <ul>{profile.equipment.map((m) => <li key={m.id}>{m.machine_type} — {m.brand} {m.model}</li>)}</ul>
            )}
            <form onSubmit={addMachine}>
              <label>Machine type<input value={machineType} onChange={(e) => setMachineType(e.target.value)} placeholder="Push mower" /></label>
              <label>Brand<input value={brand} onChange={(e) => setBrand(e.target.value)} placeholder="Honda" /></label>
              <label>Model<input value={model} onChange={(e) => setModel(e.target.value)} placeholder="HRX217" /></label>
              <label>Your name (for the profile)<input value={name} onChange={(e) => setName(e.target.value)} /></label>
              <button>Add Machine</button>
              {saved && <p style={{ color: "green" }}>{saved}</p>}
            </form>
          </div>
          <div className="card">
            <h2>Booking history</h2>
            {profile.bookings.length === 0 ? <p className="muted">No bookings yet.</p> : (
              <table><thead><tr><th>#</th><th>Machine</th><th>Status</th><th>Estimate</th><th>Final</th></tr></thead>
              <tbody>{profile.bookings.map((b) => <tr key={b.id}><td>{b.id}</td><td>{b.machine_type} {b.brand_model}</td><td>{b.status}</td><td>${Number(b.estimate_total).toFixed(2)}</td><td>{b.final_total != null ? `$${Number(b.final_total).toFixed(2)}` : "—"}</td></tr>)}</tbody></table>
            )}
          </div>
          <div className="card">
            <h2>Payments</h2>
            {profile.payments.length === 0 ? <p className="muted">No payments recorded.</p> : (
              <ul>{profile.payments.map((p) => <li key={p.id}>${Number(p.amount).toFixed(2)} — {p.kind} — {p.method} — {p.status}</li>)}</ul>
            )}
          </div>
        </>
      )}
    </>
  );
}
