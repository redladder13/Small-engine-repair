# Affordable Small Engine Repair Medford — public, data-saving website

Next.js App Router app, ready for GitHub + Vercel. This is the public
rebuild of the private Muse site: same business, prices, pages and
features, but built as real code with a real database so anyone on the
public link can book, message, join the loyalty program and the Care
Plan — and Jacob can see it all in Admin.

**Do not publish yet until Jacob confirms.** The site is not deployed
until the steps below are done.

## What it includes

- Home, Prices & Catalog, Booking, Customer Portal, Rentals,
  Payment Plans, Preferred Customer Care ($99/yr), Pay Online, Contact
- Booking with the 8 intake questions and a live estimate
- Portal sign-in by phone number: profile, saved-machines garage,
  booking history, loyalty points (1 point per $1 on completed jobs,
  four tiers), Care Plan status
- Contact form saved to the shop inbox (Admin → Messages)
- Admin Dashboard: Customers, Bookings, Messages, Rentals, Payments,
  Care Plans. Completing a booking awards loyalty points automatically.
- Rentals: honest empty state — "online rental list coming soon".
  No items, rates or photos are invented. Jacob adds the real list
  later in Admin → Rentals.
- Rental requests ONLY require ID: choose driver's license / state ID /
  passport and capture a photo of the front with the device camera.
  The photo is stored with the rental record and viewable in Admin.
  Repair bookings never ask for ID.
- Pay Online: customer chooses Stripe or PayPal. **No card or PayPal
  credentials are ever collected on this site.** A payment is recorded
  as `pending` until Jacob saves his real Stripe Payment Link /
  PayPal link in Admin → Payments; then Pay buttons open the real
  provider checkout.

## Prices (live website prices, set Dec 6, 2026)

Labor $25/hr, diagnostic $20 credited toward repair. Push-mower
tune-up $75, riding/zero-turn $125, carb clean $100 / rebuild $150,
chainsaw chain $12–15, blade $10–15, generator $75, blower/trimmer
$50. Free pickup/drop-off in Medford; $25 in Grants Pass, Central
Point, Eagle Point. Parts extra, quoted before work. Emergency
repair available — extra fees apply (no dollar amount set).
Care Plan $99/year: one free tune-up, one free change of all fluids,
one free diagnostic, 20% off all labor on every order while active
($25/hr → $20/hr). Hours: open 24 hours, 7 days a week.
Phone 541-326-9409. Address 9292 Highway 234, Gold Hill, OR 97525.

## Database — why Neon, and what it costs

**Choice: Neon Postgres (free tier).** Vercel's own Postgres is also
Neon-backed, but creating it from the Vercel dashboard is an extra
marketplace step; a plain Neon project is the simplest free-tier
option that actually persists across visits on Vercel:

- Free tier (as of Dec 2026): one project, shared compute, storage
  included — $0/month for this site's volume. No credit card is
  required for the free tier. If usage ever outgrows it, Neon will
  ask before charging — nothing here creates a paid resource.
- The app connects with a single `DATABASE_URL` connection string
  (pooled). No localStorage, no in-memory store: every booking,
  message, customer, payment and care plan is a Postgres row.
- Tables are created automatically by `lib/db.ts` (`ensureSchema()`)
  on the first API call, or manually with `db/schema.sql`.

Alternatives considered: Vercel Postgres (same engine, also fine —
use its connection string as `DATABASE_URL` and it works unchanged),
Supabase (also fine, heavier setup). Neon was picked for the
shortest setup.

## Database setup (5 minutes, free)

1. Go to https://neon.tech and create a free account + project
   (region US West / Oregon is closest; any region works).
2. Copy the pooled connection string from the Neon dashboard
   (it starts `postgresql://…?sslmode=require`).
3. In Vercel: Project → Settings → Environment Variables, add
   `DATABASE_URL` = that string (all environments).
4. Set `ADMIN_KEY` = a secret only Jacob knows. /admin shows a password
   prompt and every admin API read/write requires that key when set.
   If it is not set, /admin is open — set it before sharing the link.
5. Redeploy. The first booking/message will create the tables.

Local dev: copy `.env.example` to `.env.local`, fill in
`DATABASE_URL`, run `npm install && npm run dev`.

## Deploy to Vercel (one step, once Vercel is reconnected)

1. Push this repo to GitHub (already done — see repo URL in the
   handoff / repo settings).
2. In Vercel: Add New → Project → Import the GitHub repo
   `small-engine-repair-medford-public`.
3. Framework preset: Next.js (auto-detected). No build command
   changes needed (`npm run build`).
4. Add the `DATABASE_URL` (and `ADMIN_KEY`) environment variables
   above, then Deploy.
5. Vercel gives a `*.vercel.app` URL. That is the public link.
   A custom domain can be added later in Vercel → Settings → Domains.

`vercel.json` in this repo only pins the framework; no secrets
are stored in the repo. Never commit `.env.local`.

## How saving works

Browser → `fetch('/api/...')` → Next.js API route → `lib/db.ts`
(`@neondatabase/serverless`, `neon(DATABASE_URL)`) → Neon Postgres.
Reads and writes are server-side only; the browser never sees
`DATABASE_URL`. If `DATABASE_URL` is missing, APIs return HTTP 503
with setup instructions instead of silently dropping the save.

## ID photos — privacy note

Rental ID photos are stored as a data URL in `rental_requests.id_photo_data`
so the feature works with only a database. That is fine for low
volume, but it is not ideal at scale and ID photos are sensitive:
keep them for rental verification only, view them only in Admin,
and do not share them. If rental volume grows, move photos to
Vercel Blob / S3 and store only the URL in the database.

## Local commands

```
npm install
npm run dev     # http://localhost:3000
npm run build   # must pass before pushing
npm start
```
