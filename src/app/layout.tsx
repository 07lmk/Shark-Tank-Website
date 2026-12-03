import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Instrument_Serif, Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
});

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  display: "swap",
  variable: "--font-instrument",
});
import { CartProvider } from "@/components/cart-provider";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";

export const metadata: Metadata = {
  title: {
    default: "AutoLaundry Pro™ — Wash. Iron. Fold. All in one.",
    template: "%s · AutoLaundry",
  },
  description:
    "AutoLaundry Pro™ is the all-in-one appliance that washes, steam-irons and folds your clothes. Explore the three models and build yours: size, finish, wood panels and features.",
  keywords: [
    "AutoLaundry Pro",
    "wash iron fold machine",
    "laundry appliance",
    "configurator",
    "smart laundry",
  ],
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${instrumentSerif.variable}`}>
      <body className="bg-bone text-ink antialiased">
        <CartProvider>
          <SiteHeader />
          <main id="top">{children}</main>
          <SiteFooter />
        </CartProvider>
      </body>
    </html>
  );
}
