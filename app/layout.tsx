import type { Metadata } from "next";
import "./globals.css";
import { BUSINESS } from "../lib/pricing";

export const metadata: Metadata = {
  title: "Affordable Small Engine Repair Medford",
  description:
    "Mobile small engine repair in Medford, Grants Pass, Central Point and Eagle Point. Open 24 hours, 7 days a week. Labor $25/hr.",
};

const NAV: [string, string][] = [
  ["Home", "/"],
  ["Prices & Catalog", "/prices"],
  ["Book a Repair", "/booking"],
  ["Rentals", "/rentals"],
  ["Care Plan — $99/yr", "/care-plan"],
  ["Payment Plans", "/payment-plans"],
  ["Pay Online", "/pay"],
  ["Customer Portal", "/portal"],
  ["Contact", "/contact"],
  ["Admin", "/admin"],
];

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <header className="site">
          <a className="brand" href="/">{BUSINESS.name}</a>
          <div className="tag">
            Mobile · Veteran-owned · {BUSINESS.hours} ·{" "}
            <a href={BUSINESS.phoneHref}>{BUSINESS.phone}</a>
          </div>
          <nav className="main">
            {NAV.map(([label, href]) => (
              <a key={href} href={href}>{label}</a>
            ))}
          </nav>
        </header>
        <main>{children}</main>
        <footer className="site">
          {BUSINESS.name} · {BUSINESS.address} ·{" "}
          <a href={BUSINESS.phoneHref}>{BUSINESS.phone}</a> · {BUSINESS.hours}
          <br />
          Serving {BUSINESS.serviceArea.join(", ")}.
        </footer>
      </body>
    </html>
  );
}
