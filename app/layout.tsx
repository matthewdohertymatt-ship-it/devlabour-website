import type { Metadata } from "next";
import { Manrope } from "next/font/google";
import "./globals.css";

// next/font loads the font at build time and serves it itself (privacy-friendly)
const manrope = Manrope({
  variable: "--font-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "DevLabour – Labour hire across Sydney and FIFO sites",
  description:
    "General labourers, skilled trades, plant operators and FIFO crews for construction, civil and mining projects across Sydney and regional NSW.",
  // TODO: remove before launch. Keeps the draft out of search engines while placeholders are in.
  robots: { index: false, follow: false },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-AU" className={manrope.variable}>
      <body>{children}</body>
    </html>
  );
}
