import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Pay Online",
  description: "Pay online for small engine repair with Stripe or PayPal. Affordable Small Engine Repair Medford \u2014 call or text 541-326-9409.",
  alternates: { canonical: "https://www.medfordrepair.com/pay" },
  openGraph: {
    title: "Pay Online | Affordable Small Engine Repair Medford",
    description: "Pay online for small engine repair with Stripe or PayPal. Affordable Small Engine Repair Medford \u2014 call or text 541-326-9409.",
    url: "https://www.medfordrepair.com/pay",
    siteName: "Affordable Small Engine Repair Medford",
    type: "website",
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
