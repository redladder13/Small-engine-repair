"use client";
import { useState } from "react";
import { BUSINESS, CATALOG, LABOR_RATE, DIAGNOSTIC_FEE, TYPE_SERVICES } from "../../lib/pricing";

export default function PricesPage() {
  const [q, setQ] = useState("");
  const query = q.trim().toLowerCase();
  const filtered = CATALOG.filter(
    (c) => !query || c.brand.toLowerCase().includes(query) || c.models.some((m) => m.toLowerCase().includes(query)),
  );
  return (
    <>
      <h1>Prices — <span style={{ color: "#e85d04" }}>no shop markup</span></h1>
      <p>
        Flat rates below are labor, with parts extra and always quoted before
        work starts. General repair labor is ${LABOR_RATE}/hour (1-hour minimum
        on-site) and the diagnostic is ${DIAGNOSTIC_FEE}, credited toward your
        repair if you go ahead.
      </p>

      <section className="card banner-green">
        <h2>Preferred Customer Care — $99/year</h2>
        <p>One free tune-up, one free fluids change, one free diagnostic, and 20% off all labor on every order while your membership is active.</p>
        <a className="btn" href="/care-plan">Get the Care Plan — $99/yr</a>
      </section>

      <section className="card banner-orange">
        <h2>No-interest payment plans</h2>
        <p>Split an approved repair bill into installments at 0% interest — the total you pay is exactly your repair bill.</p>
        <a className="btn" href="/payment-plans">See plan terms</a>
      </section>

      <div className="card">
        <h2>Find your brand or model</h2>
        <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Try “Stihl MS 271”, “Honda”, “zero-turn”…" />
      </div>

      {TYPE_SERVICES.map((t) => (
        <div className="card" key={t.type}>
          <h3>{t.type}</h3>
          <p className="muted">{t.blurb}</p>
          <table>
            <tbody>
              {t.services.map((s) => (
                <tr key={s.name}>
                  <td><strong>{s.name}</strong><br /><span className="muted">{s.detail}</span></td>
                  <td style={{ whiteSpace: "nowrap" }}><span className="price-big">{s.price}</span></td>
                  <td><a className="btn" href={`/booking?type=${encodeURIComponent(t.type)}&service=${encodeURIComponent(s.name)}`}>Book</a></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ))}

      <div className="card">
        <h2>Brands &amp; models serviced</h2>
        {filtered.length === 0 && <p>No matches. Try a brand name, or book and tell us your model.</p>}
        {filtered.map((c) => (
          <p key={c.brand}><strong>{c.brand}:</strong> {c.models.join(" · ")}</p>
        ))}
        <p className="muted">If yours is not listed, we probably still service it — ask on the booking form.</p>
      </div>

      <p className="muted">
        Engine rebuilds are quoted case by case ($200–$500+). Prices are current
        flat rates — if a job grows, the shop calls with the price before doing
        more work. Payment plans are available on qualifying bills.
      </p>
      <p>
        Free pickup/drop-off in Medford; $25 in {BUSINESS.serviceArea.filter((a) => a !== "Medford").join(", ")} and the rest of the service area.
      </p>
      <a className="btn" href="/booking">Book a Repair</a>
    </>
  );
}
