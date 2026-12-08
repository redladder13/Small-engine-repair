import type { Metadata } from "next";
import { BUSINESS, SERVICES, CARE_PLAN } from "../lib/pricing";

export const metadata: Metadata = {
  title: "Affordable Small Engine Repair Medford",
  description:
    "Affordable mobile small engine repair in Medford, Grants Pass, Central Point and Eagle Point, Oregon. Open 24 hours, 7 days a week. Labor $25/hr, diagnostic $20. Call or text 541-326-9409.",
  alternates: { canonical: "https://www.medfordrepair.com/" },
  openGraph: {
    title: "Affordable Small Engine Repair Medford",
    description:
      "Affordable mobile small engine repair in Medford, Grants Pass, Central Point and Eagle Point, Oregon. Open 24 hours, 7 days a week. Labor $25/hr, diagnostic $20. Call or text 541-326-9409.",
    url: "https://www.medfordrepair.com/",
    siteName: "Affordable Small Engine Repair Medford",
    type: "website",
  },
};

const WHAT_I_FIX = [
  { name: "Push & Walk-Behind Mowers", blurb: "Tune-ups, carb work, and sharpening.", from: "$75", href: "/prices" },
  { name: "Riding Mowers & Zero-Turns", blurb: "Belts, battery, and deck included.", from: "$125", href: "/prices" },
  { name: "Chainsaws", blurb: "Chain sharpening and full service.", from: "$12", href: "/prices" },
  { name: "Generators", blurb: "Serviced and tested under load.", from: "$75", href: "/prices" },
  { name: "Leaf Blowers & String Trimmers", blurb: "Tune-ups that get them running right.", from: "$50", href: "/prices" },
  { name: "Pressure Washers", blurb: "Engine tune-ups and carb work.", from: "$20", href: "/prices" },
  { name: "Other Small Engines", blurb: "If it has a small engine, ask.", from: "$20", href: "/prices" },
];

export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="eyebrow">Veteran-owned · Mobile · Medford, Oregon</div>
        <h1>Affordable Small Engine Repair <span className="orange">Medford</span></h1>
        <p>
          Real repair prices without the shop markup. I come to you — mowers,
          chainsaws, generators, blowers, and trimmers across the Rogue Valley.
        </p>
        <div className="chips">
          <span className="chip">Labor $25/hr</span>
          <span className="chip">Diagnostic $20 — credited toward your repair</span>
          <span className="chip">Tune-ups from $50</span>
          <span className="chip orange">No-interest payment plans available</span>
          <span className="chip">Open 24 hours · 7 days a week</span>
          <span className="chip green">Care Plan $99/yr — free tune-up + 20% off labor</span>
        </div>
        <a className="btn" href="/booking">Book a repair</a>
        <a className="btn ghost" href="/prices">See prices</a>
        <a className="btn ghost" href={BUSINESS.phoneHref}>Call {BUSINESS.phone}</a>
        <p style={{ marginTop: 16 }}>
          Based at {BUSINESS.address} — mobile service, I come to you.
        </p>
      </section>

      <section className="dark-panel">
        <h2>Emergency repair service available</h2>
        <p>
          Generator quit in a storm, mower died mid-job, saw won&apos;t start
          when you need it most? Emergency repairs are available around the
          clock — the shop is open 24 hours a day, 7 days a week. Call now
          and we&apos;ll get you on the schedule right away. Extra fees apply
          for emergency service.
        </p>
        <a className="btn" href={BUSINESS.phoneHref}>Call {BUSINESS.phone}</a>
      </section>

      <section className="grid">
        <div className="card">
          <div className="price-figure">$25/hr</div>
          <h3>Labor, flat.</h3>
          <p>Shops around here charge $85–$120 an hour — this is a one-man mobile operation with no storefront overhead, and the savings go to you.</p>
        </div>
        <div className="card">
          <div className="price-figure">$20</div>
          <h3>Diagnostic fee</h3>
          <p>And it comes off your bill if you go ahead with the repair. Parts are quoted before any work starts — no surprise charges, ever.</p>
        </div>
        <div className="card">
          <div className="price-figure">Free</div>
          <h3>Pickup &amp; drop-off</h3>
          <p>Free pickup and drop-off inside Medford city limits. $25 for Grants Pass, Central Point, Eagle Point, and the rest of the service area.</p>
        </div>
      </section>

      <section className="card banner-orange">
        <h2>No-interest <span className="orange">payment plans</span> available</h2>
        <p>
          Need the repair now but want to spread the cost? Split your approved
          repair bill into installments at 0% interest — the total you pay is
          exactly your repair bill, with no interest and no finance charge
          added. Installments and due dates are agreed in writing before the
          plan starts, and you can pay it off early any time with no penalty.
        </p>
        <a className="btn" href="/payment-plans">See plan terms &amp; conditions</a>
      </section>

      <section className="dark-panel green-border">
        <div className="eyebrow">Preferred Customer Care Plan — $99/year</div>
        <h2>One free tune-up. One free fluids change. One free diagnostic. 20% off labor on every order, all year.</h2>
        <p>
          20% off labor means $25/hr becomes $20/hr — for any catalog-listed
          equipment, while your membership is active.
        </p>
        <ul>
          <li><span className="check">✓</span> 1 FREE tune-up per year</li>
          <li><span className="check">✓</span> 1 FREE change of all fluids per year</li>
          <li><span className="check">✓</span> 1 FREE diagnostic per year (reg. $20)</li>
          <li><span className="check">✓</span> 20% OFF labor on every order — any listed equipment, while active</li>
        </ul>
        <a className="btn" href="/care-plan">Get the Care Plan — $99/yr</a>{" "}
        <a className="btn ghost" href="/prices">See covered equipment</a>
      </section>

      <section className="grid">
        <div className="card">
          <h2>Equipment &amp; tool rentals</h2>
          <p>Need a machine or tool for a weekend project, cleanup, or job you only do once? Rentals are available — call {BUSINESS.phone} or send a rental inquiry to check what&apos;s available and reserve your dates. The detailed rental list with rates and photos is being added to the Rentals page.</p>
          <a className="btn" href="/rentals">See rentals</a>{" "}
          <a className="btn secondary" href={BUSINESS.phoneHref}>Call to rent</a>
        </div>
        <div className="card">
          <h2>Pay online — Stripe &amp; PayPal</h2>
          <p>Pay for a booking, repair bill, or rental online through the site with Stripe (card / debit) or PayPal. Every payment is tracked to your booking or rental in the shop system.</p>
          <a className="btn" href="/pay">Pay online</a>
        </div>
      </section>

      <section>
        <h2>What I fix</h2>
        <div className="grid">
          {WHAT_I_FIX.map((w) => (
            <div className="card" key={w.name}>
              <h3>{w.name}</h3>
              <p className="muted">{w.blurb}</p>
              <p><a href={w.href}>From {w.from} →</a></p>
            </div>
          ))}
        </div>
        <p className="muted">Chain sharpening $12–$15 per chain, hand-filed — same-day when possible. Riding mower &amp; zero-turn tune-ups $125 — belts, battery, and deck included.</p>
      </section>

      <section className="card">
        <h2>How it works</h2>
        <div className="grid">
          <div>
            <h3>1. Book it</h3>
            <p>Pick your machine and service online. You get a price range up front — the $20 diagnostic is credited toward the repair.</p>
          </div>
          <div>
            <h3>2. I come to you</h3>
            <p>Mobile service at your place, or pickup &amp; delivery. If I find anything else wrong, you hear the price before I fix it.</p>
          </div>
          <div>
            <h3>3. Earn points</h3>
            <p>Every completed job earns loyalty points — 1 per $1 — toward free sharpening, free diagnostics, and tune-up discounts.</p>
          </div>
        </div>
        <a className="btn" href="/loyalty">See the loyalty program</a>
      </section>

      <section className="card">
        <h2>Service area &amp; hours</h2>
        <p>
          Open 24 hours a day, 7 days a week — schedule your appointment at
          your convenience. Mobile service across the Rogue Valley — call or
          text {BUSINESS.phone}. Shop address: {BUSINESS.address}.
        </p>
        <div>
          {BUSINESS.pickupAreas.map((a) => (
            <span className="pill" key={a.name}>
              {a.name}{a.fee === 0 ? " — free pickup" : ` — $25 pickup`}
            </span>
          ))}
        </div>
      </section>

      <section className="card">
        <h2>Popular services</h2>
        <div className="grid">
          {SERVICES.slice(0, 6).map((s) => (
            <div key={s.id}>
              <strong>{s.name}</strong>
              <div className="price-big">{s.price}</div>
              <div className="muted">{s.detail}</div>
            </div>
          ))}
        </div>
        <p><a href="/prices">Full price breakdown and brand/model catalog →</a></p>
      </section>
    </>
  );
}
