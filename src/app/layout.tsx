import type { Metadata } from "next";
import { Playfair_Display, Inter } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { MobileStickyBar } from "@/components/MobileStickyBar";
import { LeadPopup } from "@/components/LeadPopup";
import { COMPANY } from "@/lib/site-data";

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-playfair",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: `${COMPANY.name} | Real Estate Developer in Agra, UP`,
    template: `%s | ${COMPANY.name}`,
  },
  description:
    "SDV Edutech Pvt. Limited is a trusted real estate developer in Agra, Uttar Pradesh offering UP-RERA registered apartments, independent villas, residential plots, and commercial spaces.",
  keywords: [
    "SDV Edutech Pvt. Limited",
    "Real Estate Developer in Agra",
    "Flats in Agra",
    "Residential Plots in Agra",
    "Villas in Agra",
    "UP-RERA Projects Agra",
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${playfair.variable} ${inter.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-cream text-ink">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
        <MobileStickyBar />
        <LeadPopup />
      </body>
    </html>
  );
}
