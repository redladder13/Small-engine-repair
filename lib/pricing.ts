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
  { brand: "Stihl", models: ["MS 271 chainsaw", "MS 291 chainsaw", "FS 56 trimmer", "BG 56 blower", "BR 600 blower"] },
  { brand: "Toro", models: ["Recycler 22 in.", "TimeMaster 30 in.", "TimeCutter zero-turn", "Power Max snow blower"] },
  { brand: "John Deere", models: ["S100 riding mower", "X350 lawn tractor", "Z315E zero-turn", "D110"] },
  { brand: "Generac", models: ["GP3000i generator", "GP6500 generator", "XT8000E generator"] },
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

// Loyalty: 1 point per $1 on completed jobs. Four tiers.
export const LOYALTY_TIERS = [
  { name: "Bronze", min: 0, note: "Every customer starts here." },
  { name: "Silver", min: 100, note: "100+ points." },
  { name: "Gold", min: 250, note: "250+ points." },
  { name: "Platinum", min: 500, note: "500+ points." },
];
export function tierFor(points: number) {
  let tier = LOYALTY_TIERS[0];
  for (const t of LOYALTY_TIERS) if (points >= t.min) tier = t;
  return tier;
}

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
