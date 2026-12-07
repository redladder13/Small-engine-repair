import { BUSINESS } from "../../lib/pricing";

export default function PaymentPlansPage() {
  return (
    <>
      <h1>No-interest <span style={{ color: "#e85d04" }}>payment plans</span></h1>
      <p>
        Get the repair done now and split the approved bill into installments
        at 0% interest — the total you pay is exactly your repair bill, with
        no interest and no finance charge added.
      </p>

      <section className="grid">
        <div className="card"><h3>0% interest — always</h3><p>No interest, ever. The bill is the bill.</p></div>
        <div className="card"><h3>Agreed in writing first</h3><p>Installments and due dates are agreed in writing before the plan starts.</p></div>
        <div className="card"><h3>Pay it off early, free</h3><p>Pay the balance off early any time with no penalty.</p></div>
      </section>

      <div className="card">
        <h2>How it works</h2>
        <ol>
          <li><strong>Book &amp; approve</strong> — get your repair quote; parts are quoted before work starts.</li>
          <li><strong>Ask for a plan</strong> — tell the shop you want to split the bill.</li>
          <li><strong>Agree it in writing</strong> — installment count, amounts, and due dates are agreed in writing before work begins.</li>
          <li><strong>Pay installments</strong> — pay each installment on time. No interest is ever added.</li>
        </ol>
      </div>

      <div className="card" style={{ background: "#ece7db" }}>
        <h2>What it looks like — example only</h2>
        <p>Approved repair total: <strong>$300</strong></p>
        <p>Split into: <strong>3 × $100</strong></p>
        <p>Interest added: <strong>$0</strong></p>
        <p><span className="price-figure">Total you pay: $300</span></p>
        <p className="muted">Same total either way — paying in full or on a plan, the bill is the bill. Installment counts and due dates are agreed in writing for each plan — there is no fixed term or minimum in advance.</p>
      </div>

      <div className="card">
        <h2>Payment plan terms &amp; conditions</h2>
        <ol>
          <li>All payment plans carry 0% interest at all times. What &quot;no interest&quot; means: the total you pay is exactly the approved repair bill — no interest, late fee, or finance charge is added under this plan.</li>
          <li>Who can use a plan: any customer with an approved repair bill. Ask the shop when you book.</li>
          <li>How the amount is set: the quoted repair price is agreed before work starts; parts are quoted before they are fitted.</li>
          <li>Installments and due dates: the installment count, installment amount, and due dates are agreed in writing before work begins.</li>
          <li>Your written plan summary: you get a written summary of the plan before work begins, and that summary controls.</li>
          <li>Paying early: no prepayment penalty — the balance may be paid off early at any time.</li>
          <li>Missed or late payments: missed installments must be discussed with the shop promptly; the shop will work with you in writing on a revised schedule.</li>
          <li>Loyalty points: you still earn loyalty points on completed jobs paid on a plan.</li>
          <li>Cancellations and the diagnostic fee: a plan covers the agreed repair only. Additional work found during repair is quoted separately and is not added to the plan without your agreement in writing.</li>
          <li>Changes to these terms: the shop may update these terms, and will tell customers when it does. Questions about a plan: call <a href={BUSINESS.phoneHref}>{BUSINESS.phone}</a> or use the Contact page (topic: Payment plan question).</li>
        </ol>
      </div>
      <a className="btn" href="/booking">Book a repair</a>{" "}
      <a className="btn secondary" href="/prices">See prices first</a>{" "}
      <a className="btn secondary" href="/contact">Ask about a plan</a>
    </>
  );
}
