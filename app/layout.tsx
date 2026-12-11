import type { Metadata, Viewport } from "next";
import "./globals.css";
import { COMPANY_NAME } from "../lib/site";
import Effects from "../components/Effects";

const title = "Dôvera Technologies: websites for restaurants and trades";
const description =
  "We build websites for restaurants and trades in Ontario. See a free mockup of your site before you decide.";

export const metadata: Metadata = {
  title,
  description,
  applicationName: COMPANY_NAME,
  openGraph: {
    title,
    description,
    siteName: COMPANY_NAME,
    locale: "en_CA",
    type: "website",
  },
  twitter: {
    card: "summary",
    title,
    description,
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  themeColor: "#1f1a15",
  width: "device-width",
  initialScale: 1,
};

const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: COMPANY_NAME,
  description,
  areaServed: { "@type": "AdministrativeArea", name: "Ontario, Canada" },
  makesOffer: [
    { "@type": "Offer", name: "Starter website package" },
    { "@type": "Offer", name: "Growth website package" },
    { "@type": "Offer", name: "Pro website package" },
    { "@type": "Offer", name: "Premium website package" },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-CA">
      <head>
        {/* If scripts fail, show all content instead of leaving scroll reveals hidden. */}
        <noscript>
          <style>{".reveal-fallback{opacity:1!important;transform:none!important}"}</style>
        </noscript>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
        />
      </head>
      <body>
        <Effects />
        {children}
      </body>
    </html>
  );
}
