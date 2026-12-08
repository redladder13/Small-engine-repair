import type { Metadata } from "next";
import "./globals.css";
import { BUSINESS } from "../lib/pricing";

export const metadata: Metadata = {
  title: "Affordable Small Engine Repair Medford",
  description:
    "Mobile small engine repair in Medford, Grants Pass, Central Point and Eagle Point. Open 24 hours, 7 days a week. Labor $25/hr.",
};

// Nav order copied from the first site. Admin Dashboard is intentionally
// NOT in the main top nav — a discreet footer link to /admin is provided
// for Jacob, but it is not a public-facing page.
const NAV: [string, string][] = [
  ["Home", "/"],
  ["Prices & Catalog", "/prices"],
  ["Rentals", "/rentals"],
  ["Payment Plans", "/payment-plans"],
  ["Care Plan — $99/yr", "/care-plan"],
  ["Book a Repair", "/booking"],
  ["Pay Online", "/pay"],
  ["Customer Portal", "/portal"],
  ["Loyalty", "/loyalty"],
  ["Contact", "/contact"],
];

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Oswald:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <header className="site">
          <div className="header-top">
            <a className="brand" href="/">
              Affordable <span className="orange">Small Engine Repair</span> Medford
            </a>
            <div className="header-rates">Labor $25/hr · Diagnostic $20 · Open 24/7</div>
          </div>
          <div className="header-contact">
            Call or text: <a href={BUSINESS.phoneHref}>{BUSINESS.phone}</a> · {BUSINESS.address}
          </div>
          <nav className="main">
            {NAV.map(([label, href]) => (
              <a key={href} href={href}>{label}</a>
            ))}
          </nav>
        </header>
        <main>{children}</main>
        <footer className="site">
          <div className="footer-inner">
            <div>
              <strong>Small Engine Repair Medford</strong>
              <br />
              {BUSINESS.address} · <a href={BUSINESS.phoneHref}>{BUSINESS.phone}</a>
            </div>
            <div>
              Veteran-owned mobile repair · Medford · Grants Pass · Central Point · Eagle Point
              <br />
              Open 24 hours, 7 days a week · <a href="/admin" style={{ opacity: 0.65, fontSize: "0.85em" }}>Admin</a>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
