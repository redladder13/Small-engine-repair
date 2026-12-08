import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Small Engine Repair Prices & Catalog",
  description: "Flat-rate small engine repair prices in Medford, Oregon \u2014 labor $25/hr, diagnostic $20 credited toward repair. Tune-ups, carb work, chainsaw and mower service. Call or text 541-326-9409.",
  alternates: { canonical: "https://www.medfordrepair.com/prices" },
  openGraph: {
    title: "Small Engine Repair Prices & Catalog | Affordable Small Engine Repair Medford",
    description: "Flat-rate small engine repair prices in Medford, Oregon \u2014 labor $25/hr, diagnostic $20 credited toward repair. Tune-ups, carb work, chainsaw and mower service. Call or text 541-326-9409.",
    url: "https://www.medfordrepair.com/prices",
    siteName: "Affordable Small Engine Repair Medford",
    type: "website",
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
