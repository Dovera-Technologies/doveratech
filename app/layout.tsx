import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Dôvera Technologies: websites for restaurants and trades",
  description:
    "We build websites for restaurants and trades. See a free mockup of your site before you decide.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-CA">
      <body>{children}</body>
    </html>
  );
}
