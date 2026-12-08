# Design port notes — first Muse site → public Vercel site

Source: artifact `small-engine-repair-medford` (private fullstack, Dec 6, 2026),
inspected Dec 7, 2026 (inspection d7361f14-dc5b-4e7e-8db7-1fd44830c190,
from App.tsx / catalog.ts / theme.css + Dec 6 render capture).
Target: `~/workspace/small-engine-repair-public/`, live at
https://small-engine-repair-medford.vercel.app

## What was copied

- **Theme (exact):** warm paper `#f4f1ea`, surface `#fffdf8`, dark panels
  `#17181a`, safety-orange accent `#e85d04` (dark `#f07300`), green
  `#3f7d1e`, radius 10px. Oswald (Google Fonts, Arial Narrow fallback)
  for headings/prices/buttons/nav, system-ui body. The first Vercel
  build used dark green `#14532d` — that was wrong and is now replaced.
- **Header/footer (exact):** dark `#17181a` bar, 4px orange bottom border;
  brand "Affordable SMALL ENGINE REPAIR Medford" (orange on "Small Engine
  Repair"), right-aligned "LABOR $25/HR · DIAGNOSTIC $20 · OPEN 24/7";
  "Call or text: 541-326-9409 · 9292 Highway 234, Gold Hill, OR 97525".
  Footer: same dark bar, name + address · phone left, veteran-owned /
  service towns / 24-7 right. No email published anywhere.
- **Nav order (first site's, minus Admin):** Home, Prices & Catalog,
  Rentals, Payment Plans, Care Plan — $99/yr, Book a Repair, Pay Online,
  Customer Portal, Loyalty, Contact. Pill buttons, active = orange.
  Admin Dashboard is NOT in the public nav (per Jacob's original "hide
  the admin parts") — it still exists at /admin for Jacob.
- **Home order + copy (verbatim where the inspection quoted it):**
  hero (eyebrow, H1 with orange "Medford", subcopy "Real repair prices
  without the shop markup…", 6 rate chips, 3 buttons, address line) →
  emergency banner (dark, orange border, verbatim copy) → 3 price cards
  ($25/hr, $20, Free pickup) → payment-plans banner → Care Plan banner
  (dark, green border, verbatim checklist) → rentals + pay teasers →
  What I fix (7 cards, From $75/$125/$12/$75/$50/$20/$20) → How it works
  (3 steps) → Service area & hours (9 pickup-area pills) → Popular services.
- **Prices:** H2 "Prices — no shop markup", intro, Care Plan + payment-plan
  banners, brand/model search, 7 equipment-type sections with the full
  per-type service lists from catalog.ts (incl. engine rebuilds
  $200–$500+), orange Oswald prices, Book button per row that prefills
  the booking form, Brands & models lines, engine-rebuild footnote.
- **Booking:** 4 fieldsets (machine / what's it doing / where & when /
  your details), 11-symptom dropdown, exact time windows (Morning 8–11 AM,
  Midday 11 AM–2 PM, Afternoon 2–6 PM, Evening 6–10 PM, Late night
  10 PM–2 AM, Overnight/early 2–8 AM, Any time), city/address/date/
  needed-by, emergency box, live estimate box with orange total, Care Plan
  + payment-plan notes, full-width orange "Book this repair", green
  "You're booked in" success state.
- **Loyalty (new page — the Vercel build had none):** "Loyalty that
  actually saves you money", Earn/Climb/Redeem, tiers Regular 0 /
  Silver 250+ / Gold 500+ / Shop Family 1000+ (the Vercel build's
  Bronze/Silver/Gold/Platinum tiers were wrong and are replaced),
  rewards 100 pts free sharpening / 200 pts free diagnostic / 350 pts
  $25 off a tune-up / 600 pts free push-mower or generator tune-up,
  "Points never expire while the shop's running."
- **Portal:** dark loyalty card (orange "Loyalty points", huge total,
  orange tier, green progress bar to next tier), Care Plan card with
  remaining free services, "Open my portal" button, intro copy verbatim.
- **Care Plan:** dark "How the 20% discount works" box, 4 green benefit
  cards, covered-equipment grid, 4 steps, purchase box, 9 terms.
- **Payment Plans:** 3 highlight cards, 4 steps, $300 = 3 × $100 example
  box, 10 terms (kept from the Vercel build, reworded to the first
  site's 10 term topics).
- **Rentals:** 6 category cards, 4 how-it-works steps, expanded request
  form (full name as on ID, phone, email, equipment needed, dates,
  job, pickup/delivery, ID type + front-photo capture), 8 rental terms,
  pickup line. Form fields are saved — new columns added to
  `rental_requests` (email, equipment_needed, dates_needed, job_details,
  pickup_or_delivery) in lib/db.ts + db/schema.sql + the API route.
- **Contact:** 8 topics (first site's), two-column layout, aside cards
  Reach the shop / Shop hours / The rates / Faster answer?, green
  "Message sent" success state.
- **Pay Online:** Stripe / PayPal cards, payment-for options
  (Booking / Repair bill / Rental / Rental deposit / Other), "No card or
  PayPal password is ever entered on this site" note.
- **Admin:** Overview tab added (5 stat cards: customers, open bookings,
  unhandled messages, completed revenue, active Care Plans + top-5
  needs-attention bookings/messages). Other tabs unchanged.
- **Prices/specs (unchanged, exact):** labor $25/hr (1-hr minimum),
  diagnostic $20 credited, tune-ups from $50, push $75, riding $125,
  chain $12–$15, blade $10–$15, generator $75, blower/trimmer $50,
  engine rebuilds $200–$500+, pickup free Medford / $25 elsewhere,
  Care Plan $99/yr, payment plans 0% ($300 = 3 × $100), 24/7 wording
  everywhere, emergency "Extra fees apply", rentals "coming soon"
  (no invented items/rates/photos), no Stripe/PayPal links saved
  (payments record as pending).

## What differs / could not be copied exactly

- **Hero photo + 2 photo figures:** the first site uses local images
  (hero.jpg — mechanic servicing a push-mower; chainsaw chain in a vise;
  riding mower on a lawn). Those image files are inside the private
  artifact and are not accessible to this rebuild, so the hero is a
  dark gradient panel with the same copy/chips/buttons, and the two
  photo figures are replaced by their caption lines as text. No stock
  photo was substituted, so nothing is misrepresented.
- **Single-page tabs vs real routes:** the first site is one SPA with
  in-memory tab state; the public site uses real Next.js routes. Nav
  order/labels and the Prices → Book prefill (?type=&service=) preserve
  the deep-link behaviour.
- **Care Plan / payment-plan / rental terms:** the inspection quoted
  term topics, not full term text, so those sections are written from
  the topics plus the rules already on the site (prices, 0%, 20% off,
  ID rule). No new prices, fees, or obligations were invented.
- **Fonts:** Oswald is loaded from Google Fonts with Arial Narrow /
  system-ui fallback, as in the first site. If Google Fonts is blocked,
  headings fall back cleanly (same as the first site).

## Admin lockdown (Dec 7)

`/admin` is now locked behind the admin word (ADMIN_KEY env var in
Vercel — set it there, never in the repo). The page shows a password
prompt first and remembers the word in localStorage on that device
until Sign out is tapped. A discreet Admin link is in the footer
(not the main nav). Admin API
reads (bookings, customers, messages, rental-requests, payments,
care-plans) and admin writes (booking/message/payment/care-plan/
rental-request status changes, adding rental items, saving payment
links) all return 403 without the matching key — the old code only
rejected a *supplied-but-wrong* key, so omitting it passed. When
ADMIN_KEY is not set, the old open behaviour is kept so local dev
still works. Public flows never require the key: booking/contact/
care-plan/rental-request/payment POSTs, the rentals list, the
payment-settings read the Pay page needs, and the portal's
phone-scoped profile lookup all stay open.

## Saving functionality — kept, not broken

Next.js API routes + Neon Postgres (DATABASE_URL) unchanged in
behaviour: booking (8 intake questions + live estimate), portal by
phone, loyalty 1 pt per $1 on completed jobs, Care Plan benefit
tracking, rentals + ID capture (rentals only, admin-only photos),
payments pending via Stripe/PayPal links, Admin Overview/Bookings/
Customers/Messages/Rentals/Payments/Care Plans.
