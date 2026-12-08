import type { Metadata } from "next";
import "./globals.css";
import { BUSINESS } from "../lib/pricing";

const SITE_DESCRIPTION =
  "Affordable mobile small engine repair in Medford, Grants Pass, Central Point and Eagle Point, Oregon. Open 24 hours, 7 days a week. Labor $25/hr, diagnostic $20. Call or text 541-326-9409.";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.medfordrepair.com"),
  title: {
    default: "Affordable Small Engine Repair Medford",
    template: "%s | Affordable Small Engine Repair Medford",
  },
  description: SITE_DESCRIPTION,
  keywords: [
    "small engine repair Medford Oregon",
    "lawn mower repair Medford",
    "chainsaw repair Medford",
    "generator repair Medford",
    "mobile small engine repair",
    "Grants Pass",
    "Central Point",
    "Eagle Point",
  ],
  openGraph: {
    title: "Affordable Small Engine Repair Medford",
    description: SITE_DESCRIPTION,
    url: "https://www.medfordrepair.com",
    siteName: "Affordable Small Engine Repair Medford",
    type: "website",
    locale: "en_US",
  },
  robots: {
    index: true,
    follow: true,
  },
};

const LOCAL_BUSINESS_JSON_LD = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: "Affordable Small Engine Repair Medford",
  url: "https://www.medfordrepair.com",
  telephone: "+1-541-326-9409",
  description: SITE_DESCRIPTION,
  priceRange: "$",
  address: {
    "@type": "PostalAddress",
    streetAddress: "9292 Highway 234",
    addressLocality: "Gold Hill",
    addressRegion: "OR",
    postalCode: "97525",
    addressCountry: "US",
  },
  areaServed: [
    { "@type": "City", name: "Medford", address: { "@type": "PostalAddress", addressRegion: "OR", addressCountry: "US" } },
    { "@type": "City", name: "Grants Pass", address: { "@type": "PostalAddress", addressRegion: "OR", addressCountry: "US" } },
    { "@type": "City", name: "Central Point", address: { "@type": "PostalAddress", addressRegion: "OR", addressCountry: "US" } },
    { "@type": "City", name: "Eagle Point", address: { "@type": "PostalAddress", addressRegion: "OR", addressCountry: "US" } },
  ],
  openingHoursSpecification: {
    "@type": "OpeningHoursSpecification",
    dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
    opens: "00:00",
    closes: "23:59",
  },
  openingHours: "Mo-Su 00:00-24:00",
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
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(LOCAL_BUSINESS_JSON_LD) }}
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
