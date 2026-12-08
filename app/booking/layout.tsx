import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Book a Repair",
  description: "Book mobile small engine repair in Medford, Grants Pass, Central Point or Eagle Point, Oregon. Open 24/7. Call or text 541-326-9409.",
  alternates: { canonical: "https://www.medfordrepair.com/booking" },
  openGraph: {
    title: "Book a Repair | Affordable Small Engine Repair Medford",
    description: "Book mobile small engine repair in Medford, Grants Pass, Central Point or Eagle Point, Oregon. Open 24/7. Call or text 541-326-9409.",
    url: "https://www.medfordrepair.com/booking",
    siteName: "Affordable Small Engine Repair Medford",
    type: "website",
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
