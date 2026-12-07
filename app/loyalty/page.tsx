import { LOYALTY_TIERS, LOYALTY_REWARDS } from "../../lib/pricing";

export default function LoyaltyPage() {
  return (
    <>
      <h1>Loyalty that <span style={{ color: "#e85d04" }}>actually saves you money</span></h1>
      <p>
        Every completed job earns 1 point per $1 on the final bill, tracked
        automatically in your customer profile. No card to carry, no sign-up
        form — booking your first repair starts it.
      </p>

      <section className="grid">
        <div className="card">
          <h3>Earn</h3>
          <p>1 point per $1 on every completed job, added automatically when the shop completes your booking.</p>
        </div>
        <div className="card">
          <h3>Climb</h3>
          <p>Move up the tiers as your points grow — priority booking, free pickup, and labor discounts.</p>
        </div>
        <div className="card">
          <h3>Redeem</h3>
          <p>Spend points on free sharpening, free diagnostics, and tune-up discounts. Ask the shop when you book.</p>
        </div>
      </section>

      <div className="card">
        <h2>Tiers</h2>
        <table>
          <thead><tr><th>Tier</th><th>Points</th><th>Perks</th></tr></thead>
          <tbody>
            {LOYALTY_TIERS.map((t) => (
              <tr key={t.name}><td><strong>{t.name}</strong></td><td>{t.min}+ pts</td><td>{t.note}</td></tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="card">
        <h2>Rewards</h2>
        <div className="grid">
          {LOYALTY_REWARDS.map((r) => (
            <div key={r.points}>
              <div className="price-big">{r.points} pts</div>
              <p>{r.reward}</p>
            </div>
          ))}
        </div>
        <p className="muted">Points never expire while the shop&apos;s running.</p>
      </div>

      <section className="card banner-green">
        <h2>Preferred Customer Care — $99/year</h2>
        <p>One free tune-up, one free fluids change, one free diagnostic, and 20% off all labor on every order while your membership is active — on top of your loyalty points.</p>
        <a className="btn" href="/care-plan">Get the Care Plan — $99/yr</a>
      </section>

      <a className="btn" href="/booking">Book a repair &amp; start earning</a>{" "}
      <a className="btn secondary" href="/portal">Check my points</a>
    </>
  );
}
