import { BUSINESS, SERVICES, CARE_PLAN } from "../lib/pricing";

export default function Home() {
  return (
    <>
      <section className="hero">
        <h1>Affordable Small Engine Repair Medford</h1>
        <p>
          Mobile, veteran-owned small engine repair. We come to you in{" "}
          {BUSINESS.serviceArea.join(", ")}. Open 24 hours, 7 days a week —
          schedule your appointment at your convenience.
        </p>
        <p>
          <strong>Labor $25/hr.</strong> Diagnostic $20, credited toward
          the repair. Parts are extra and quoted before work starts — no
          surprise charges.
        </p>
        <a className="btn" href="/booking">Book a Repair</a>
        <a className="btn secondary" href="/prices">See Prices &amp; Catalog</a>
        <a className="btn secondary" href={BUSINESS.phoneHref}>
          Call {BUSINESS.phone}
        </a>
      </section>

      <div className="notice">
        <strong>Emergency repair services available.</strong> Extra fees
        apply for emergency service. Call {BUSINESS.phone} and tell us
        what happened — we will give you the price before we start.
      </div>

      <section className="card">
        <h2>Popular services</h2>
        <div className="grid">
          {SERVICES.slice(0, 6).map((s) => (
            <div key={s.id}>
              <strong>{s.name}</strong>
              <div>{s.price}</div>
              <div className="muted">{s.detail}</div>
            </div>
          ))}
        </div>
        <p><a href="/prices">Full price breakdown and brand/model catalog →</a></p>
      </section>

      <section className="card">
        <h2>Preferred Customer Care — $99/year</h2>
        <ul>
          {CARE_PLAN.benefits.map((b) => <li key={b}>{b}</li>)}
        </ul>
        <a className="btn" href="/care-plan">Get the Care Plan</a>
      </section>

      <section className="grid">
        <div className="card">
          <h2>No-interest payment plans</h2>
          <p>0% interest, always. Agreed in writing first, no prepayment penalty. Example: $300 = 3 × $100, $0 interest.</p>
          <a href="/payment-plans">Payment plan terms →</a>
        </div>
        <div className="card">
          <h2>Equipment &amp; tool rental</h2>
          <p>Our online rental list is coming soon. Check back, or call us about what you need.</p>
          <a href="/rentals">Rentals →</a>
        </div>
        <div className="card">
          <h2>Customer portal &amp; loyalty</h2>
          <p>Sign in with your phone number to see bookings, your machines, and loyalty points — 1 point per $1 on completed jobs.</p>
          <a href="/portal">Customer Portal →</a>
        </div>
      </section>

      <section className="card">
        <h2>Pickup &amp; delivery</h2>
        <p>Free pickup and drop-off within Medford. $25 fee for Grants Pass, Central Point, and Eagle Point.</p>
        <p className="muted">{BUSINESS.address} · {BUSINESS.hours}</p>
      </section>
    </>
  );
}
