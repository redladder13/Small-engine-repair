import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Loyalty Program",
  description: "Earn 1 loyalty point per $1 on completed small engine repair jobs in Medford, Oregon. Points never expire. Call or text 541-326-9409.",
  alternates: { canonical: "https://www.medfordrepair.com/loyalty" },
  openGraph: {
    title: "Loyalty Program | Affordable Small Engine Repair Medford",
    description: "Earn 1 loyalty point per $1 on completed small engine repair jobs in Medford, Oregon. Points never expire. Call or text 541-326-9409.",
    url: "https://www.medfordrepair.com/loyalty",
    siteName: "Affordable Small Engine Repair Medford",
    type: "website",
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
