import { BUSINESS } from "../../lib/pricing";

export default function PaymentPlansPage() {
  return (
    <>
      <h1>No-Interest Payment Plans</h1>
      <p>
        <strong>0% interest, always.</strong> No-interest payment plans are
        available on repairs. Terms are agreed in writing first, and there
        is no prepayment penalty.
      </p>
      <div className="card">
        <h2>How it works</h2>
        <ol>
          <li>Get your repair quote — parts quoted before work starts.</li>
          <li>Agree the number of installments and due dates in writing before work begins.</li>
          <li>Pay each installment on time. No interest is ever added.</li>
          <li>Pay it off early any time with no penalty.</li>
        </ol>
        <h2>Worked example</h2>
        <p><strong>$300 repair = 3 × $100. $0 interest. $300 total.</strong></p>
        <p className="muted">Installment counts and due dates are agreed in writing for each plan — there is no fixed term or minimum in advance.</p>
      </div>
      <div className="card">
        <h2>Terms &amp; Conditions</h2>
        <ol>
          <li>All payment plans carry 0% interest at all times.</li>
          <li>The installment count, installment amount, and due dates are agreed in writing before work begins.</li>
          <li>No prepayment penalty: the balance may be paid off early at any time.</li>
          <li>The quoted repair price is agreed before work starts; parts are quoted before they are fitted.</li>
          <li>A plan covers the agreed repair only. Additional work found during repair is quoted separately and is not added to the plan without your agreement in writing.</li>
          <li>Missed installments must be discussed with the shop promptly; the shop will work with you in writing on a revised schedule.</li>
          <li>The plan is between you and Affordable Small Engine Repair Medford only; it is not a loan, credit card, or third-party financing.</li>
          <li>No interest, late fee, or finance charge is added under this plan.</li>
          <li>Completed work remains the property of the shop until paid in full, unless otherwise agreed in writing.</li>
          <li>Questions about a plan: call <a href={BUSINESS.phoneHref}>{BUSINESS.phone}</a> or use the Contact page (topic: Payment plan question).</li>
        </ol>
      </div>
      <a className="btn" href="/booking">Book a Repair</a>
      <a className="btn secondary" href="/contact">Ask About a Payment Plan</a>
    </>
  );
}
