"use client";
import { useEffect, useState } from "react";

type Rental = { id: number; name: string; category: string; price_text: string; available: boolean };

export default function RentalsPage() {
  const [rentals, setRentals] = useState<Rental[]>([]);
  const [loadError, setLoadError] = useState("");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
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
        body: JSON.stringify({ name, phone, id_type: idType, id_photo_data: photo }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Could not save the rental request.");
      setDone(`Rental request #${data.request?.id} saved. We will call ${phone} to confirm availability.`);
    } catch (err) { setError(err instanceof Error ? err.message : String(err)); }
    finally { setBusy(false); }
  }

  return (
    <>
      <h1>Equipment &amp; Tool Rental</h1>
      {rentals.length === 0 ? (
        <div className="card">
          <h2>Online rental list coming soon</h2>
          <p>We are putting the full rental list online — items, prices, and photos. Nothing is listed here yet, and we have not invented any items or rates. Call us if you need a specific tool in the meantime.</p>
        </div>
      ) : (
        <div className="grid">
          {rentals.filter((r) => r.available).map((r) => (
            <div className="card" key={r.id}><strong>{r.name}</strong><div>{r.category}</div><div>{r.price_text}</div></div>
          ))}
        </div>
      )}
      {loadError && <p className="muted">Rental list could not be loaded ({loadError}). The request form below still works once the database is configured.</p>}

      <div className="card">
        <h2>Request a rental</h2>
        <p><strong>ID is required for rentals only.</strong> Choose your ID type and capture a photo of the <strong>front</strong> of your driver&apos;s license, state ID, or passport with your device camera. The photo is stored with your rental record for the shop to verify, and is viewable only in Admin. Repair bookings never ask for ID.</p>
        <form onSubmit={submit}>
          <label>Your name<input required value={name} onChange={(e) => setName(e.target.value)} /></label>
          <label>Phone number<input required value={phone} onChange={(e) => setPhone(e.target.value)} /></label>
          <label>ID type
            <select value={idType} onChange={(e) => setIdType(e.target.value)}>
              <option>Driver&apos;s license</option><option>State ID</option><option>Passport</option>
            </select>
          </label>
          <label>Photo of the front of your ID
            <input type="file" accept="image/*" capture="environment" onChange={onPhoto} required />
          </label>
          {photo && <img className="id-photo" src={photo} alt="ID preview — check it is readable, then submit" />}
          <p className="muted">Preview the photo before submitting. If it is blurry, retake it.</p>
          <button disabled={busy}>{busy ? "Saving…" : "Submit Rental Request"}</button>
          {done && <p style={{ color: "green" }}>{done}</p>}
          {error && <p style={{ color: "red" }}>{error}</p>}
        </form>
      </div>
    </>
  );
}
