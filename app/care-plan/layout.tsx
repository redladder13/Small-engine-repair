import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Preferred Customer Care Plan \u2014 $99/yr",
  description: "$99/year Care Plan: one free tune-up, one free change of all fluids, one free diagnostic, and 20% off labor. Affordable Small Engine Repair Medford \u2014 541-326-9409.",
  alternates: { canonical: "https://www.medfordrepair.com/care-plan" },
  openGraph: {
    title: "Preferred Customer Care Plan \u2014 $99/yr | Affordable Small Engine Repair Medford",
    description: "$99/year Care Plan: one free tune-up, one free change of all fluids, one free diagnostic, and 20% off labor. Affordable Small Engine Repair Medford \u2014 541-326-9409.",
    url: "https://www.medfordrepair.com/care-plan",
    siteName: "Affordable Small Engine Repair Medford",
    type: "website",
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
