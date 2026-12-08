import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact",
  description: "Contact Affordable Small Engine Repair Medford \u2014 call or text 541-326-9409. Mobile repair in Medford, Grants Pass, Central Point and Eagle Point, Oregon, open 24/7.",
  alternates: { canonical: "https://www.medfordrepair.com/contact" },
  openGraph: {
    title: "Contact | Affordable Small Engine Repair Medford",
    description: "Contact Affordable Small Engine Repair Medford \u2014 call or text 541-326-9409. Mobile repair in Medford, Grants Pass, Central Point and Eagle Point, Oregon, open 24/7.",
    url: "https://www.medfordrepair.com/contact",
    siteName: "Affordable Small Engine Repair Medford",
    type: "website",
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
