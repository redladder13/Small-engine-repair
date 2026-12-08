import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "No-Interest Payment Plans",
  description: "0% interest payment plans for small engine repair in Medford, Oregon. Agreed in writing first, no prepayment penalty. Call or text 541-326-9409.",
  alternates: { canonical: "https://www.medfordrepair.com/payment-plans" },
  openGraph: {
    title: "No-Interest Payment Plans | Affordable Small Engine Repair Medford",
    description: "0% interest payment plans for small engine repair in Medford, Oregon. Agreed in writing first, no prepayment penalty. Call or text 541-326-9409.",
    url: "https://www.medfordrepair.com/payment-plans",
    siteName: "Affordable Small Engine Repair Medford",
    type: "website",
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
