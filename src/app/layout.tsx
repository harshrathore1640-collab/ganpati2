import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import type { CSSProperties, ReactNode } from "react";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { WhatsAppIcon } from "@/components/icons";
import { generalWhatsapp, SITE_URL } from "@/data/site";
import { businessGraph, JsonLd } from "@/lib/seo";
import "./globals.css";

const marcellus = localFont({ src: "../fonts/marcellus-latin-400-normal.woff2", variable: "--font-marcellus", weight: "400", display: "swap", adjustFontFallback: "Times New Roman" });
const mukta = localFont({
  src: [
    { path: "../fonts/mukta-latin-400-normal.woff2", weight: "400" },
    { path: "../fonts/mukta-latin-500-normal.woff2", weight: "500" },
    { path: "../fonts/mukta-latin-600-normal.woff2", weight: "600" },
  ],
  variable: "--font-mukta-latin",
  display: "swap",
});
const muktaHindi = localFont({
  src: [
    { path: "../fonts/mukta-devanagari-400-normal.woff2", weight: "400" },
    { path: "../fonts/mukta-devanagari-500-normal.woff2", weight: "500" },
  ],
  variable: "--font-mukta-hindi",
  display: "swap",
  preload: false,
  adjustFontFallback: false,
  declarations: [{ prop: "unicode-range", value: "U+0900-097F, U+1CD0-1CF9, U+200C-200D, U+20A8, U+20B9, U+25CC, U+A830-A839, U+A8E0-A8FF" }],
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: "Ganpati Sandstone | Sandstone & Granite in Parbatsar", template: "%s | Ganpati Sandstone" },
  description: "Sandstone, granite and custom architectural stonework from Parbatsar, Rajasthan.",
  applicationName: "Ganpati Sandstone",
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 } },
  formatDetection: { telephone: false },
};

export const viewport: Viewport = { themeColor: "#34221a" };

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en-IN" data-scroll-behavior="smooth" className={`${marcellus.variable} ${mukta.variable} ${muktaHindi.variable}`} style={{ "--font-mukta": "var(--font-mukta-latin), var(--font-mukta-hindi)" } as CSSProperties}>
      <body>
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:bg-ivory focus:px-4 focus:py-3 focus:text-umber">Skip to content</a>
        <JsonLd data={businessGraph} />
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <a href={generalWhatsapp} target="_blank" rel="noopener" aria-label="Chat with us on WhatsApp" className="on-dark fixed bottom-4 right-4 z-30 grid h-13 w-13 place-items-center rounded-full bg-[#0b6b52] text-white shadow-[0_8px_24px_-6px_rgb(28_21_18/.55)] transition-colors hover:bg-[#08543f] sm:bottom-6 sm:right-6">
          <WhatsAppIcon width={27} height={27} />
        </a>
      </body>
    </html>
  );
}
