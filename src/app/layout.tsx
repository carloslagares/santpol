import type { Metadata, Viewport } from "next";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { PreferencesProvider } from "@/components/providers/PreferencesProvider";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://santpol.example"),
  title: { default: "SANTPOL — Private Real Estate", template: "%s · SANTPOL" },
  description:
    "Exceptional properties. Extraordinary living. A curated collection of remarkable residences across the Dominican Republic, Barcelona and Madrid.",
  openGraph: { siteName: "SANTPOL", type: "website" },
};

export const viewport: Viewport = { themeColor: "#192D27" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        {/* eslint-disable-next-line @next/next/no-page-custom-font */}
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;0,600;1,300;1,400&family=Manrope:wght@300;400;500;600&display=swap"
        />
      </head>
      <body className="antialiased">
        <PreferencesProvider>
          <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[70] focus:bg-ivory focus:p-3">
            Skip to content
          </a>
          <Header />
          <main id="main">{children}</main>
          <Footer />
        </PreferencesProvider>
      </body>
    </html>
  );
}
