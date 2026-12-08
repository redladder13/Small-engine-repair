import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Equipment & Tool Rentals",
  description: "Equipment and tool rentals from Affordable Small Engine Repair Medford, Oregon. Call or text 541-326-9409 for availability.",
  alternates: { canonical: "https://www.medfordrepair.com/rentals" },
  openGraph: {
    title: "Equipment & Tool Rentals | Affordable Small Engine Repair Medford",
    description: "Equipment and tool rentals from Affordable Small Engine Repair Medford, Oregon. Call or text 541-326-9409 for availability.",
    url: "https://www.medfordrepair.com/rentals",
    siteName: "Affordable Small Engine Repair Medford",
    type: "website",
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
