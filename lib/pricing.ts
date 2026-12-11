// Business facts — copied from Jacob's private Muse site (Dec 6, 2026)
// and his launch-kit price list. The launch kit originally listed
// $65-75/hr labor and a $40 diagnostic; Jacob set the live website
// prices to $25/hr and $20 diagnostic on Dec 6, 2026. Those live
// prices are what this file uses.

export const BUSINESS = {
  name: "Affordable Small Engine Repair Medford",
  shortName: "Small Engine Repair Medford",
  phone: "541-326-9409",
  phoneHref: "tel:+15413269409",
  address: "9292 Highway 234, Gold Hill, OR 97525",
  serviceArea: ["Medford", "Grants Pass", "Central Point", "Eagle Point"],
  // First site's service-area pills: Medford is free pickup; every
  // other town below is $25 pickup.
  pickupAreas: [
    { name: "Medford", fee: 0 },
    { name: "Central Point", fee: 25 },
    { name: "Eagle Point", fee: 25 },
    { name: "Grants Pass", fee: 25 },
    { name: "Jacksonville", fee: 25 },
    { name: "White City", fee: 25 },
    { name: "Phoenix", fee: 25 },
    { name: "Talent", fee: 25 },
    { name: "Ashland", fee: 25 },
  ],
  hours: "Open 24 hours, 7 days a week",
  veteranOwned: true,
  mobile: true,
};

export const LABOR_RATE = 25; // $/hr
export const DIAGNOSTIC_FEE = 20; // credited toward repair
export const PICKUP_FEE_OUTSIDE_MEDFORD = 25;
export const CARE_PLAN_PRICE = 99; // $/year

export type Service = { id: string; name: string; price: string; low: number; high: number; detail: string };

export const SERVICES: Service[] = [
  { id: "push-mower-tuneup", name: "Push-mower tune-up", price: "$75", low: 75, high: 75, detail: "Oil change, spark plug, air filter, blade sharpen, carb check, full test run." },
  { id: "riding-tuneup", name: "Riding-mower / zero-turn tune-up", price: "$125", low: 125, high: 125, detail: "Everything in a push-mower tune-up, plus belts, battery, and deck check." },
  { id: "carb-clean", name: "Carburetor clean", price: "$100", low: 100, high: 100, detail: "Most no-starts and rough-running problems live here." },
  { id: "carb-rebuild", name: "Carburetor rebuild", price: "$150", low: 150, high: 150, detail: "Full rebuild when a clean is not enough." },
  { id: "chain-sharpen", name: "Chainsaw chain sharpening", price: "$12–$15 per chain", low: 12, high: 15, detail: "Hand-filed, same-day when possible." },
  { id: "blade-sharpen", name: "Mower blade sharpening", price: "$10–$15 per blade", low: 10, high: 15, detail: "Sharpened and balanced." },
  { id: "generator-service", name: "Generator service", price: "$75", low: 75, high: 75, detail: "Oil, plug, filter, test under load." },
  { id: "blower-trimmer-tuneup", name: "Leaf blower / trimmer tune-up", price: "$50", low: 50, high: 50, detail: "Fuel system, plug, filter, test run." },
];

// Searchable brand/model catalog. Models are common examples for each
// brand — the catalog is a lookup aid, not a promise that every model
// listed is in stock or that unlisted models are not serviced.
export const CATALOG: { brand: string; models: string[] }[] = [
  { brand: "Honda", models: ["HRX217", "HRR216", "EU2200i generator", "GCV160 / GCV190 engines", "HRC216"] },
  { brand: "Stihl", models: ["MS 170 chainsaw", "MS 180 chainsaw", "MS 250 chainsaw", "MS 271 Farm Boss chainsaw", "MS 291 chainsaw", "MS 362 chainsaw", "FS 56 trimmer", "BG 56 blower", "BR 600 blower"] },
  { brand: "Toro", models: ["Recycler 22 in.", "TimeMaster 30 in.", "TimeCutter zero-turn", "Power Max snow blower"] },
  { brand: "John Deere", models: ["E100 riding mower", "E120 lawn tractor", "E130 lawn tractor", "S100 riding mower", "X350 lawn tractor", "Z315E zero-turn", "D110"] },
  { brand: "Generac", models: ["GP3000i generator", "GP6500 generator", "XT8000E generator", "iQ2000 generator"] },
  { brand: "Craftsman", models: ["M105 push mower", "M230 push mower", "T110 riding mower", "190cc engines"] },
  { brand: "Husqvarna", models: ["455 Rancher chainsaw", "128LD trimmer", "YTH24V48 riding mower", "525L trimmer"] },
  { brand: "Echo", models: ["PB-2520 blower", "SRM-225 trimmer", "CS-400 chainsaw"] },
  { brand: "Briggs & Stratton", models: ["500E / 550EX engines", "725EXi engines", "P2200 generator"] },
  { brand: "Kohler", models: ["Courage / 7000 Series engines", "Command PRO engines"] },
  { brand: "Ryobi", models: ["RY401140 push mower", "RY253SS trimmer", "RY803001 pressure washer"] },
];

export const MACHINE_TYPES = [
  "Push mower",
  "Riding mower / zero-turn",
  "Chainsaw",
  "Generator",
  "Leaf blower",
  "Trimmer",
  "Pressure washer",
  "Other small engine",
];

// Per-type service lists, copied from the first site's catalog.ts.
export type TypeService = { name: string; price: string; detail: string };
export const TYPE_SERVICES: { type: string; blurb: string; services: TypeService[] }[] = [
  { type: "Push & Walk-Behind Mowers", blurb: "Everyday mowers — tune-ups, carb work, and sharpening.", services: [
    { name: "Full tune-up", price: "$75", detail: "Oil change, spark plug, air filter, blade sharpen, carb check, full test run." },
    { name: "Carb clean", price: "$100", detail: "Most no-starts and rough-running problems live here." },
    { name: "Carb rebuild", price: "$150", detail: "Full rebuild when a clean is not enough." },
    { name: "Blade sharpening", price: "$10–$15", detail: "Sharpened and balanced." },
    { name: "Diagnostic", price: "$20", detail: "Credited toward the repair if you go ahead." },
    { name: "General repair labor", price: "$25/hr", detail: "1-hour minimum on-site." },
  ]},
  { type: "Riding Mowers & Zero-Turns", blurb: "Bigger mowers — belts, battery, and deck included.", services: [
    { name: "Full tune-up", price: "$125", detail: "Everything in a push-mower tune-up, plus belts, battery, and deck check." },
    { name: "Carb clean", price: "$100", detail: "Most no-starts and rough-running problems live here." },
    { name: "Carb rebuild", price: "$150", detail: "Full rebuild when a clean is not enough." },
    { name: "Blade sharpening", price: "$10–$15", detail: "Sharpened and balanced." },
    { name: "Diagnostic", price: "$20", detail: "Credited toward the repair if you go ahead." },
    { name: "General repair labor", price: "$25/hr", detail: "1-hour minimum on-site." },
    { name: "Engine rebuild / overhaul", price: "$200–$500+", detail: "Quoted case by case." },
  ]},
  { type: "Chainsaws", blurb: "Saws that start, cut, and stay sharp.", services: [
    { name: "Chain sharpening", price: "$12–$15", detail: "Hand-filed, same-day when possible." },
    { name: "Full service", price: "$50", detail: "Fuel system, plug, filter, test run." },
    { name: "Carb clean", price: "$100", detail: "Most no-starts and rough-running problems live here." },
    { name: "Diagnostic", price: "$20", detail: "Credited toward the repair if you go ahead." },
    { name: "General repair labor", price: "$25/hr", detail: "1-hour minimum on-site." },
  ]},
  { type: "Generators", blurb: "Power when you need it — serviced and tested under load.", services: [
    { name: "Full service", price: "$75", detail: "Oil, plug, filter, test under load." },
    { name: "Carb clean", price: "$100", detail: "Most no-starts and rough-running problems live here." },
    { name: "Carb rebuild", price: "$150", detail: "Full rebuild when a clean is not enough." },
    { name: "Diagnostic", price: "$20", detail: "Credited toward the repair if you go ahead." },
    { name: "General repair labor", price: "$25/hr", detail: "1-hour minimum on-site." },
  ]},
  { type: "Blowers & Trimmers", blurb: "Lightweight yard tools, running right again.", services: [
    { name: "Tune-up", price: "$50", detail: "Fuel system, plug, filter, test run." },
    { name: "Carb clean", price: "$100", detail: "Most no-starts and rough-running problems live here." },
    { name: "Diagnostic", price: "$20", detail: "Credited toward the repair if you go ahead." },
    { name: "General repair labor", price: "$25/hr", detail: "1-hour minimum on-site." },
  ]},
  { type: "Pressure Washers", blurb: "Washers that build pressure and hold it.", services: [
    { name: "Diagnostic", price: "$20", detail: "Credited toward the repair if you go ahead." },
    { name: "Engine tune-up", price: "$75", detail: "Oil, plug, filter, test run." },
    { name: "Carb clean", price: "$100", detail: "Most no-starts and rough-running problems live here." },
    { name: "General repair labor", price: "$25/hr", detail: "1-hour minimum on-site." },
  ]},
  { type: "Other Small Engines", blurb: "If it has a small engine, ask — we probably service it.", services: [
    { name: "Diagnostic", price: "$20", detail: "Credited toward the repair if you go ahead." },
    { name: "Tune-up", price: "$75", detail: "Oil, plug, filter, test run." },
    { name: "General repair labor", price: "$25/hr", detail: "1-hour minimum on-site." },
    { name: "Engine rebuild", price: "$200–$500+", detail: "Quoted case by case." },
  ]},
];

// Booking symptom options from the first site.
export const SYMPTOMS = [
  "Won't start",
  "Starts, then dies",
  "Runs rough / surging",
  "No power under load",
  "Leaking fuel or oil",
  "Smoking",
  "Pull cord stuck / broken",
  "Chain won't cut",
  "Blade / deck problem",
  "Just needs a tune-up",
  "Something else",
];

// Booking time windows from the first site.
export const TIME_WINDOWS = [
  "Morning 8–11 AM",
  "Midday 11 AM–2 PM",
  "Afternoon 2–6 PM",
  "Evening 6–10 PM",
  "Late night 10 PM–2 AM",
  "Overnight / early 2–8 AM",
  "Any time — at your convenience",
];

// Live estimate for the booking form. Flat-rate service price + diagnostic
// (credited toward repair, shown separately) + pickup fee if applicable.
// Labor at $25/hr is used only when no flat rate applies.
export function estimatePrice(serviceId: string, pickupOutsideMedford: boolean, carePlanActive: boolean) {
  const svc = SERVICES.find((s) => s.id === serviceId);
  let labor = svc ? svc.low : LABOR_RATE;
  if (carePlanActive && svc) labor = Math.round(svc.low * 0.8 * 100) / 100;
  if (carePlanActive && !svc) labor = LABOR_RATE * 0.8;
  const pickup = pickupOutsideMedford ? PICKUP_FEE_OUTSIDE_MEDFORD : 0;
  return { labor, diagnostic: DIAGNOSTIC_FEE, pickup, total: labor + pickup };
}

// Loyalty: 1 point per $1 on completed jobs. Tiers and rewards copied
// verbatim from the first site. Points never expire while the shop's running.
export const LOYALTY_TIERS = [
  { name: "Regular", min: 0, note: "Points on every completed job, service reminders." },
  { name: "Silver", min: 250, note: "Priority booking windows + Regular perks." },
  { name: "Gold", min: 500, note: "Free pickup & delivery anywhere in the service area + Silver perks." },
  { name: "Shop Family", min: 1000, note: "10% off labor for the season + Gold perks." },
];
export function tierFor(points: number) {
  let tier = LOYALTY_TIERS[0];
  for (const t of LOYALTY_TIERS) if (points >= t.min) tier = t;
  return tier;
}
export const LOYALTY_REWARDS = [
  { points: 100, reward: "Free blade or chain sharpening" },
  { points: 200, reward: "Free diagnostic on your next repair" },
  { points: 350, reward: "$25 off any tune-up" },
  { points: 600, reward: "Free push-mower or generator tune-up (labor)" },
];

export const RENTAL_CATEGORIES = [
  "Trailers & hauling",
  "Lawn & garden equipment",
  "Chainsaws & outdoor power tools",
  "Generators & power",
  "Pressure washers & cleaning",
  "Hand & power tools",
  "Other equipment & tools",
];
export const RENTAL_TERMS = [
  "Rates, period & deposit: rental rates and any deposit are confirmed by the shop before the rental is reserved. Nothing is charged online here.",
  "Who can rent: a valid driver's license, state ID, or passport is required for every rental. A photo of the front of your ID is captured with your request and kept with the rental record for verification only.",
  "Pickup, delivery & return: pickup is at 9292 Highway 234, Gold Hill, OR 97525, or delivery can be arranged. Return the item on time.",
  "Late returns: late returns may be charged an extra day. Call us if you need more time.",
  "Care, fuel & cleaning: return the item in the same condition, fueled and cleaned as agreed.",
  "Damage, loss & misuse: the renter is responsible for the item while it is out, including damage or loss.",
  "Safety: use the equipment safely and as instructed. Ask the shop if you are unsure how to run it.",
  "Cancellations & changes: call the shop to cancel or change a rental — do not just not show up.",
];

export const CARE_PLAN_TERMS = [
  "Price & term: $99 per year, for 12 months from the day you join. Renewing early adds a year after your current year ends.",
  "What equipment is covered: any small engine equipment listed in the shop's catalog, while your membership is active.",
  "The three free services: one free tune-up, one free change of all fluids, and one free diagnostic per year — one of each, per membership year.",
  "20% off labor: 20% off all labor fees on every order, for any listed equipment, while your membership is active. Labor at $25/hr becomes $20/hr; flat-rate labor is 20% off too. Parts, pickup/delivery, rentals, and emergency fees are never discounted.",
  "Who the plan belongs to: the plan is listed under your phone number — the same number you book with.",
  "Booking a free service or using the discount: book as usual and the shop verifies your membership before the work starts. Your portal shows which free services are left.",
  "Stacking with loyalty & payment plans: the Care Plan discount applies to labor on a job, and you still earn loyalty points on completed jobs. Payment plans are agreed separately, in writing.",
  "Expiry, cancellation & refunds: the plan ends after 12 months unless renewed. Unused free services do not carry over. Ask the shop about cancellation — refunds, if any, are decided by the shop.",
  "Changes to these terms: the shop may update these terms, and will tell members when it does.",
];

export const CARE_PLAN = {
  price: CARE_PLAN_PRICE,
  benefits: [
    "One free tune-up per year",
    "One free change of all fluids per year",
    "One free diagnostic per year",
    "20% off all labor fees — on every order, for any equipment listed, while your membership is active",
  ],
  laborNote:
    "With the plan, labor is $20/hr instead of $25/hr, and flat-rate labor is 20% off. Parts, pickup/delivery, rentals, and emergency fees are not discounted.",
};
