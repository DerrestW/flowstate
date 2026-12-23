import type { Metadata } from "next";
import Script from "next/script";
import { homeCopy, siteMetadata, SITE } from "@/lib/siteMetadata";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(SITE),
  ...siteMetadata(homeCopy),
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
