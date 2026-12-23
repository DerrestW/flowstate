import type { Metadata } from "next";
import Script from "next/script";
import "./globals.css";

export const metadata: Metadata = {
  title: "City Activations — Events, Waterfront Programs and Consulting for Cities",
  description: "We help cities turn public space into public life: signature events, waterfront programs, feasibility studies and DMO marketing for city governments, parks departments and tourism partners. Houston, TX.",
  metadataBase: new URL("https://cityactivations.com"),
  openGraph: {
    title: "City Activations",
    description: "Signature events, waterfront programs and consulting for cities, parks departments and DMOs.",
    url: "https://cityactivations.com",
    siteName: "City Activations",
    images: [{ url: "/img-urban-slide.png", width: 1200, height: 630 }],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "City Activations",
    description: "Events, waterfront programs and consulting for cities.",
    images: ["/img-urban-slide.png"],
  },
  icons: {
    icon: [
      { url: "/favicon.svg", type: "image/svg+xml" },
      { url: "/favicon.ico", sizes: "32x32" },
    ],
    apple: "/favicon.svg",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      {/* Google Analytics — G-STYJLE2G1C */}
      <Script
        src="https://www.googletagmanager.com/gtag/js?id=G-STYJLE2G1C"
        strategy="afterInteractive"
      />
      <Script id="ga4-init" strategy="afterInteractive">{`
        window.dataLayer = window.dataLayer || [];
        function gtag(){dataLayer.push(arguments);}
        gtag('js', new Date());
        gtag('config', 'G-STYJLE2G1C');
      `}</Script>
      <body>{children}</body>
    </html>
  );
}
