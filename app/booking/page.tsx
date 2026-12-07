"use client";
import { useMemo, useState } from "react";
import { BUSINESS, SERVICES, MACHINE_TYPES, estimatePrice, DIAGNOSTIC_FEE } from "../../lib/pricing";

export default function BookingPage() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [machineType, setMachineType] = useState(MACHINE_TYPES[0]);
  const [brandModel, setBrandModel] = useState("");
  const [problem, setProblem] = useState("");
  const [lastRan, setLastRan] = useState("");
  const [workedOn, setWorkedOn] = useState("No");
  const [pickup, setPickup] = useState("Drop-off");
  const [neededBy, setNeededBy] = useState("This week");
  const [address, setAddress] = useState("");
  const [timeWindow, setTimeWindow] = useState("");
  const [serviceId, setServiceId] = useState(SERVICES[0].id);
  const [emergency, setEmergency] = useState(false);
  const [carePlan, setCarePlan] = useState(false);
  const [done, setDone] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  const est = useMemo(
    () => estimatePrice(serviceId, pickup === "Pickup — outside Medford", carePlan),
    [serviceId, pickup, carePlan],
  );

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setError(""); setDone(""); setBusy(true);
    try {
      const res = await fetch("/api/bookings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name, phone, machine_type: machineType, brand_model: brandModel,
          problem, last_ran: lastRan, worked_on_before: workedOn,
          pickup_or_dropoff: pickup, needed_by: neededBy, address,
          time_window: timeWindow, service_id: serviceId, emergency,
          estimate_total: est.total,
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Could not save the booking.");
      setDone(`Booking saved! Reference #${data.booking?.id}. We will call ${phone} to confirm. Estimated total: $${est.total.toFixed(2)} (diagnostic $${DIAGNOSTIC_FEE} is credited toward the repair).`);
    } catch (err) { setError(err instanceof Error ? err.message : String(err)); }
    finally { setBusy(false); }
  }

  return (
    <>
      <h1>Book a Repair</h1>
      <p className="muted">Open 24 hours, 7 days a week — schedule at your convenience. Answer the 8 intake questions and you will see a live estimate before you submit.</p>
      {emergency && <div className="notice"><strong>Emergency repair:</strong> extra fees apply for emergency service. We will confirm the price with you before we start.</div>}
      <form onSubmit={submit}>
        <div className="card">
          <h2>1–2. Your machine</h2>
          <label>What kind of machine is it?
            <select value={machineType} onChange={(e) => setMachineType(e.target.value)}>
              {MACHINE_TYPES.map((t) => <option key={t}>{t}</option>)}
            </select>
          </label>
          <label>Brand and model <span className="muted">(e.g. Craftsman 190cc, Stihl MS 271, Honda EU2200i)</span>
            <input required value={brandModel} onChange={(e) => setBrandModel(e.target.value)} placeholder="Brand and model" />
          </label>
          <label>Service needed
            <select value={serviceId} onChange={(e) => setServiceId(e.target.value)}>
              {SERVICES.map((s) => <option key={s.id} value={s.id}>{s.name} — {s.price}</option>)}
            </select>
          </label>
        </div>
        <div className="card">
          <h2>3–5. What is wrong</h2>
          <label>What is it doing — or not doing?
            <textarea required value={problem} onChange={(e) => setProblem(e.target.value)} placeholder="Won't start, starts then dies, runs rough, leaking, chain won't cut…" />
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
          <h2>6–8. Pickup, contact &amp; timing</h2>
          <label>Drop-off or pickup?
            <select value={pickup} onChange={(e) => setPickup(e.target.value)}>
              <option>Drop-off</option>
              <option>Pickup — Medford (free)</option>
              <option>Pickup — outside Medford</option>
            </select>
          </label>
          <label>Your name<input required value={name} onChange={(e) => setName(e.target.value)} /></label>
          <label>Phone number<input required value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="541-326-9409" /></label>
          <label>Address (for pickup / mobile repair)<input value={address} onChange={(e) => setAddress(e.target.value)} placeholder={BUSINESS.address} /></label>
          <label>When do you need it back?
            <select value={neededBy} onChange={(e) => setNeededBy(e.target.value)}>
              <option>This week</option><option>No rush</option><option>Need it Saturday</option><option>As soon as possible (emergency)</option>
            </select>
          </label>
          <label>Preferred time window<input value={timeWindow} onChange={(e) => setTimeWindow(e.target.value)} placeholder="e.g. weekday mornings" /></label>
          <label><input type="checkbox" checked={emergency} onChange={(e) => setEmergency(e.target.checked)} /> This is an emergency repair (extra fees apply)</label>
          <label><input type="checkbox" checked={carePlan} onChange={(e) => setCarePlan(e.target.checked)} /> I have the $99/yr Preferred Customer Care Plan (20% off labor)</label>
        </div>
        <div className="card">
          <h2>Live estimate</h2>
          <p>Service / labor: <strong>${est.labor.toFixed(2)}</strong>{carePlan ? " (Care Plan 20% off applied)" : ""}</p>
          <p>Diagnostic: ${DIAGNOSTIC_FEE.toFixed(2)} — credited toward the repair</p>
          <p>Pickup fee: ${est.pickup.toFixed(2)}</p>
          <p><strong>Estimated total: ${est.total.toFixed(2)}</strong> + parts (quoted before work)</p>
          <button disabled={busy}>{busy ? "Saving…" : "Submit Booking"}</button>
          {done && <p style={{ color: "green" }}>{done}</p>}
          {error && <p style={{ color: "red" }}>{error}</p>}
        </div>
      </form>
    </>
  );
}
