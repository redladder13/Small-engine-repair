"use client";
import { useEffect, useState } from "react";
import { BUSINESS, RENTAL_CATEGORIES, RENTAL_TERMS } from "../../lib/pricing";

type Rental = { id: number; name: string; category: string; price_text: string; image_url?: string; available: boolean };

export default function RentalsPage() {
  const [rentals, setRentals] = useState<Rental[]>([]);
  const [loadError, setLoadError] = useState("");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [equipment, setEquipment] = useState("");
  const [dates, setDates] = useState("");
  const [job, setJob] = useState("");
  const [pickupOrDelivery, setPickupOrDelivery] = useState("Pickup");
  const [idType, setIdType] = useState("Driver's license");
  const [photo, setPhoto] = useState("");
  const [done, setDone] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    fetch("/api/rentals").then((r) => r.json()).then((d) => setRentals(d.rentals || [])).catch((e) => setLoadError(String(e)));
  }, []);

  function onPhoto(e: React.ChangeEvent<HTMLInputElement>) {
    const f = e.target.files?.[0];
    if (!f) return;
    const reader = new FileReader();
    reader.onload = () => setPhoto(String(reader.result || ""));
    reader.readAsDataURL(f);
  }

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setError(""); setDone("");
    if (!photo) { setError("An ID photo is required for rentals. Please capture a photo of the front of your ID."); return; }
    setBusy(true);
    try {
      const res = await fetch("/api/rental-requests", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, phone, email, equipment_needed: equipment, dates_needed: dates, job_details: job, pickup_or_delivery: pickupOrDelivery, id_type: idType, id_photo_data: photo }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Could not save the rental request.");
      setDone(`Rental request #${data.request?.id} saved. We will call ${phone} to confirm availability.`);
    } catch (err) { setError(err instanceof Error ? err.message : String(err)); }
    finally { setBusy(false); }
  }

  return (
    <>
      <h1>Equipment &amp; <span style={{ color: "#e85d04" }}>tool rentals</span></h1>
      <p>
        Rent without buying. Call <a href={BUSINESS.phoneHref}>{BUSINESS.phone}</a> any
        time — open 24 hours, 7 days a week — or submit the rental request form
        below. Rentals require a camera photo of the front of your ID — see the
        form below. That ID step is for equipment rental only, never for repair bookings.
      </p>
      <a className="btn" href={BUSINESS.phoneHref}>Call {BUSINESS.phone} to rent</a>{" "}
      <a className="btn secondary" href="/contact">Contact form</a>

      <h2>Available rentals</h2>
      {rentals.length === 0 ? (
        <div className="card" style={{ border: "2px dashed #d8d2c2", textAlign: "center" }}>
          <h3>Online rental list coming soon</h3>
          <p>The detailed rental list — every item with its rate and photo — is being added. Nothing is listed online yet, so no rates are shown here until that list is posted.</p>
        </div>
      ) : (
        <div className="grid">
          {rentals.filter((r) => r.available).map((r) => (
            <div className="card" key={r.id}>{r.image_url ? <img src={r.image_url} alt={r.name} style={{ width: "100%", borderRadius: 8, marginBottom: 12 }} /> : null}<strong>{r.name}</strong><div>{r.category}</div><div>{r.price_text}</div></div>
          ))}
        </div>
      )}
      {loadError && <p className="muted">Rental list could not be loaded ({loadError}). The request form below still works once the database is configured.</p>}

      <h2>Categories</h2>
      <div className="grid">
        {RENTAL_CATEGORIES.map((c) => (
          <div className="card" key={c}><strong>{c}</strong><p><a href="/contact">Ask about this category →</a></p></div>
        ))}
      </div>

      <div className="card">
        <h2>How rentals work</h2>
        <ol>
          <li><strong>Ask or reserve</strong> — call or submit the request form below.</li>
          <li><strong>Confirm the details</strong> — we call you to confirm availability, the rate, and the dates.</li>
          <li><strong>Pick up or arrange delivery</strong> — pickup at {BUSINESS.address}.</li>
          <li><strong>Return on time</strong> — return it on time and in the same condition.</li>
        </ol>
      </div>

      <div className="card banner-orange">
        <h2>Rent equipment — request &amp; ID capture</h2>
        <p><strong>ID is required for rentals only.</strong> Choose your ID type and capture a photo of the <strong>front</strong> of your driver&apos;s license, state ID, or passport with your device camera. The photo is stored with your rental record for the shop to verify, and is viewable only in Admin. Repair bookings never ask for ID.</p>
        <form onSubmit={submit}>
          <label>Full name (as on your ID)<input required value={name} onChange={(e) => setName(e.target.value)} /></label>
          <label>Phone number<input required value={phone} onChange={(e) => setPhone(e.target.value)} /></label>
          <label>Email (optional)<input type="email" value={email} onChange={(e) => setEmail(e.target.value)} /></label>
          <label>Equipment / tool you need<input required value={equipment} onChange={(e) => setEquipment(e.target.value)} placeholder="e.g. Chainsaw, generator" /></label>
          <label>Dates needed<input value={dates} onChange={(e) => setDates(e.target.value)} placeholder="e.g. This Saturday–Sunday" /></label>
          <label>What job is it for?
            <textarea value={job} onChange={(e) => setJob(e.target.value)} placeholder="Weekend cleanup, a job you only do once…" />
          </label>
          <label>Pickup or delivery?
            <select value={pickupOrDelivery} onChange={(e) => setPickupOrDelivery(e.target.value)}>
              <option>Pickup</option><option>Delivery</option>
            </select>
          </label>
          <label>ID type
            <select value={idType} onChange={(e) => setIdType(e.target.value)}>
              <option>Driver&apos;s license</option><option>State ID</option><option>Passport</option>
            </select>
          </label>
          <label>Photo of the front of your ID
            <input type="file" accept="image/*" capture="environment" onChange={onPhoto} required />
          </label>
          {photo ? <img className="id-photo" src={photo} alt="ID preview — check it is readable, then submit" /> : <p className="muted">No ID photo captured yet — your rental request cannot be submitted without it.</p>}
          <p className="muted">Preview the photo before submitting. If it is blurry, retake it.</p>
          <button disabled={busy}>{busy ? "Saving…" : "Submit rental request with ID"}</button>
          {done && <p style={{ color: "green" }}>{done}</p>}
          {error && <p style={{ color: "red" }}>{error}</p>}
        </form>
      </div>

      <div className="card">
        <h2>Rental terms</h2>
        <ol>
          {RENTAL_TERMS.map((t, i) => <li key={i}>{t}</li>)}
        </ol>
        <p className="muted">Pickup: {BUSINESS.address} · Phone: {BUSINESS.phone} · Open 24 hours, 7 days a week.</p>
      </div>
    </>
  );
}
