import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Customer Portal",
  description: "Customer portal for Affordable Small Engine Repair Medford \u2014 sign in by phone to see bookings, saved machines, loyalty points and Care Plan benefits.",
  alternates: { canonical: "https://www.medfordrepair.com/portal" },
  openGraph: {
    title: "Customer Portal | Affordable Small Engine Repair Medford",
    description: "Customer portal for Affordable Small Engine Repair Medford \u2014 sign in by phone to see bookings, saved machines, loyalty points and Care Plan benefits.",
    url: "https://www.medfordrepair.com/portal",
    siteName: "Affordable Small Engine Repair Medford",
    type: "website",
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
