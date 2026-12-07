"use client";
import { useEffect, useMemo, useState } from "react";
import { BUSINESS, SERVICES, MACHINE_TYPES, SYMPTOMS, TIME_WINDOWS, estimatePrice, DIAGNOSTIC_FEE } from "../../lib/pricing";

export default function BookingPage() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [machineType, setMachineType] = useState(MACHINE_TYPES[0]);
  const [brand, setBrand] = useState("");
  const [model, setModel] = useState("");
  const [brandModel, setBrandModel] = useState("");
  const [problem, setProblem] = useState(SYMPTOMS[0]);
  const [problemDetail, setProblemDetail] = useState("");
  const [lastRan, setLastRan] = useState("");
  const [workedOn, setWorkedOn] = useState("No");
  const [pickup, setPickup] = useState("Mobile — come to me");
  const [city, setCity] = useState("Medford");
  const [address, setAddress] = useState("");
  const [date, setDate] = useState("");
  const [timeWindow, setTimeWindow] = useState("Any time — at your convenience");
  const [neededBy, setNeededBy] = useState("This week");
  const [serviceId, setServiceId] = useState(SERVICES[0].id);
  const [emergency, setEmergency] = useState(false);
  const [carePlan, setCarePlan] = useState(false);
  const [done, setDone] = useState<{ id: number; total: number } | null>(null);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  // Prefill from Prices "Book" buttons (?type=…&service=…) and
  // What-I-fix cards, like the first site.
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const type = params.get("type");
    const service = params.get("service");
    if (type) {
      const match = MACHINE_TYPES.find((t) => type.toLowerCase().includes(t.split(" ")[0].toLowerCase())) || MACHINE_TYPES[0];
      setMachineType(match);
    }
    if (service) {
      const svc = SERVICES.find((s) => service.toLowerCase().includes(s.name.split(" ")[0].toLowerCase()) || s.name.toLowerCase().includes(service.toLowerCase().split(" ")[0]));
      if (svc) setServiceId(svc.id);
    }
  }, []);

  const est = useMemo(
    () => estimatePrice(serviceId, pickup === "Pickup — outside Medford", carePlan),
    [serviceId, pickup, carePlan],
  );

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setError(""); setBusy(true);
    try {
      const res = await fetch("/api/bookings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name, phone, machine_type: machineType,
          brand_model: brandModel || `${brand} ${model}`.trim(),
          problem: `${problem}${problemDetail ? ` — ${problemDetail}` : ""}`,
          last_ran: lastRan, worked_on_before: workedOn,
          pickup_or_dropoff: `${pickup} — ${city}`,
          needed_by: neededBy, address,
          time_window: `${timeWindow}${date ? ` on ${date}` : ""}`,
          service_id: serviceId, emergency,
          estimate_total: est.total,
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Could not save the booking.");
      setDone({ id: data.booking?.id, total: est.total });
    } catch (err) { setError(err instanceof Error ? err.message : String(err)); }
    finally { setBusy(false); }
  }

  if (done) {
    return (
      <>
        <h1 style={{ color: "#3f7d1e" }}>You&apos;re booked in</h1>
        <div className="card">
          <p>Booking <strong>#{done.id}</strong> — estimated total <strong>${done.total.toFixed(2)}</strong> (diagnostic ${DIAGNOSTIC_FEE} is credited toward the repair).</p>
          <p>The shop confirms every booking personally — watch for a call or text from {BUSINESS.phone}.</p>
          <a className="btn" href="/booking">Book another machine</a>{" "}
          <a className="btn secondary" href="/portal">Customer Portal</a>
        </div>
      </>
    );
  }

  return (
    <>
      <h1>Book a repair</h1>
      <p>
        Answer the same questions I&apos;d ask on the phone. Your estimate
        updates as you go — labor at $25/hr, diagnostic $20 credited toward
        the repair. Questions while you book? Call or text {BUSINESS.phone}.
      </p>
      <div className="notice">
        <strong>Emergency? Don&apos;t wait on the form.</strong> Emergency repair
        service is available 24 hours a day, 7 days a week — extra fees apply.
        Call <a href={BUSINESS.phoneHref}>{BUSINESS.phone}</a> right away.
      </div>
      <form onSubmit={submit}>
        <div className="card">
          <h2>1 · The machine</h2>
          <label>What kind of machine is it?
            <select value={machineType} onChange={(e) => setMachineType(e.target.value)}>
              {MACHINE_TYPES.map((t) => <option key={t}>{t}</option>)}
            </select>
          </label>
          <label>Brand<input value={brand} onChange={(e) => setBrand(e.target.value)} placeholder="Honda" /></label>
          <label>Model<input value={model} onChange={(e) => setModel(e.target.value)} placeholder="HRX217" /></label>
          <label>Brand and model (if you know it another way)
            <input value={brandModel} onChange={(e) => setBrandModel(e.target.value)} placeholder="e.g. Craftsman 190cc, Stihl MS 271, Honda EU2200i" />
          </label>
          <label>Service needed
            <select value={serviceId} onChange={(e) => setServiceId(e.target.value)}>
              {SERVICES.map((s) => <option key={s.id} value={s.id}>{s.name} — {s.price}</option>)}
            </select>
          </label>
        </div>
        <div className="card">
          <h2>2 · What&apos;s it doing?</h2>
          <label>What is it doing — or not doing?
            <select value={problem} onChange={(e) => setProblem(e.target.value)}>
              {SYMPTOMS.map((s) => <option key={s}>{s}</option>)}
            </select>
          </label>
          <label>Tell us a little more
            <textarea value={problemDetail} onChange={(e) => setProblemDetail(e.target.value)} placeholder="What happened, and when?" />
          </label>
          <label>When did it last run right?
            <input value={lastRan} onChange={(e) => setLastRan(e.target.value)} placeholder="Last week, last season, been sitting a year" />
          </label>
          <label>Has anyone worked on it already?
            <select value={workedOn} onChange={(e) => setWorkedOn(e.target.value)}>
              <option>No</option><option>Yes</option><option>Not sure</option>
            </select>
          </label>
        </div>
        <div className="card">
          <h2>3 · Where &amp; when</h2>
          <label>Mobile, pickup, or drop-off?
            <select value={pickup} onChange={(e) => setPickup(e.target.value)}>
              <option>Mobile — come to me</option>
              <option>Pickup — Medford (free)</option>
              <option>Pickup — outside Medford</option>
              <option>Drop-off</option>
            </select>
          </label>
          <label>City
            <select value={city} onChange={(e) => setCity(e.target.value)}>
              {BUSINESS.pickupAreas.map((a) => <option key={a.name}>{a.name}</option>)}
            </select>
          </label>
          <label>Address where the machine is<input value={address} onChange={(e) => setAddress(e.target.value)} placeholder={BUSINESS.address} /></label>
          <label>Preferred date<input type="date" value={date} onChange={(e) => setDate(e.target.value)} /></label>
          <label>Time window
            <select value={timeWindow} onChange={(e) => setTimeWindow(e.target.value)}>
              {TIME_WINDOWS.map((w) => <option key={w}>{w}</option>)}
            </select>
          </label>
          <p className="muted">Open 24 hours, 7 days a week — pick any window, including late night and overnight.</p>
          <label>When do you need it back?
            <select value={neededBy} onChange={(e) => setNeededBy(e.target.value)}>
              <option>This week</option><option>No rush</option><option>Need it Saturday</option><option>As soon as possible (emergency)</option>
            </select>
          </label>
        </div>
        <div className="card">
          <h2>4 · Your details</h2>
          <label>Your name<input required value={name} onChange={(e) => setName(e.target.value)} /></label>
          <label>Phone number — this is your portal sign-in<input required value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="541-326-9409" /></label>
          <label>Email (optional)<input type="email" value={email} onChange={(e) => setEmail(e.target.value)} /></label>
          <label><input type="checkbox" checked={emergency} onChange={(e) => setEmergency(e.target.checked)} /> This is an emergency repair (extra fees apply)</label>
          <label><input type="checkbox" checked={carePlan} onChange={(e) => setCarePlan(e.target.checked)} /> I have the $99/yr Preferred Customer Care Plan (20% off labor)</label>
        </div>
        <div className="card">
          <h2>Your estimate</h2>
          <p>Service / labor: <strong>${est.labor.toFixed(2)}</strong>{carePlan ? " (Care Plan 20% off applied)" : ""}</p>
          <p>Diagnostic: ${DIAGNOSTIC_FEE.toFixed(2)} — credited toward the repair</p>
          <p>Pickup fee: ${est.pickup.toFixed(2)} {est.pickup === 0 ? "(free in Medford)" : ""}</p>
          <p><span className="price-figure">Estimated total: ${est.total.toFixed(2)}</span></p>
          <p className="muted">Parts extra, quoted before work starts. The $20 diagnostic is credited toward the repair.</p>
          {carePlan && <p style={{ color: "#3f7d1e" }}><strong>Care Plan member:</strong> 20% off labor applied — verified by the shop before the final bill.</p>}
          <p><a href="/payment-plans">No-interest payment plans available — 0% interest, agreed in writing first.</a></p>
          <button disabled={busy} style={{ width: "100%" }}>{busy ? "Saving…" : "Book this repair"}</button>
          {error && <p style={{ color: "red" }}>{error}</p>}
        </div>
      </form>
    </>
  );
}
