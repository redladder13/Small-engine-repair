"use client";
import { useState } from "react";
import { BUSINESS, SERVICES, CATALOG, LABOR_RATE, DIAGNOSTIC_FEE, PICKUP_FEE_OUTSIDE_MEDFORD } from "../../lib/pricing";

export default function PricesPage() {
  const [q, setQ] = useState("");
  const query = q.trim().toLowerCase();
  const filtered = CATALOG.filter(
    (c) => !query || c.brand.toLowerCase().includes(query) || c.models.some((m) => m.toLowerCase().includes(query)),
  );
  return (
    <>
      <h1>Prices &amp; Catalog</h1>
      <p>
        Labor <strong>${LABOR_RATE}/hr</strong>. Diagnostic{" "}
        <strong>${DIAGNOSTIC_FEE}</strong>, credited toward the repair if you
        go ahead with it. Parts are extra, quoted before work starts.
        Free pickup/drop-off in Medford; ${PICKUP_FEE_OUTSIDE_MEDFORD} in{" "}
        {BUSINESS.serviceArea.filter((a) => a !== "Medford").join(", ")}.
      </p>
      <div className="card">
        <h2>Price breakdown by equipment / service</h2>
        <table>
          <thead><tr><th>Service</th><th>Price</th><th>What is included</th></tr></thead>
          <tbody>
            {SERVICES.map((s) => (
              <tr key={s.id}><td><strong>{s.name}</strong></td><td>{s.price}</td><td>{s.detail}</td></tr>
            ))}
            <tr><td><strong>Engine rebuilds / major overhauls</strong></td><td>Quoted case by case</td><td>Depends on the machine.</td></tr>
          </tbody>
        </table>
        <p className="muted">
          Care Plan members get 20% off all labor while their membership is
          active — $20/hr instead of $25/hr, and 20% off flat-rate labor.
        </p>
      </div>
      <div className="card">
        <h2>Brand &amp; model catalog</h2>
        <p className="muted">Search for your brand or model. If yours is not listed, we probably still service it — ask on the booking form.</p>
        <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search brands or models — e.g. Stihl, Honda EU2200i" />
        {filtered.length === 0 && <p>No matches. Try a brand name, or book and tell us your model.</p>}
        {filtered.map((c) => (
          <div key={c.brand} style={{ marginTop: 12 }}>
            <strong>{c.brand}</strong>
            <ul>{c.models.map((m) => <li key={m}>{m}</li>)}</ul>
          </div>
        ))}
      </div>
      <a className="btn" href="/booking">Book a Repair</a>
    </>
  );
}
