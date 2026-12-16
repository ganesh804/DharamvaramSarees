import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Cormorant_Garamond, Barlow_Condensed } from "next/font/google";
import "./globals.css";
import { Providers } from "@/components/Providers";

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

const cormorant = Cormorant_Garamond({
  variable: "--font-serif",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const barlowCondensed = Barlow_Condensed({
  variable: "--font-condensed",
  subsets: ["latin"],
  weight: ["700", "800"],
});

export const metadata: Metadata = {
  title: "Sri Dharmavaram Silks — Handwoven Andhra Pattu Showcase",
  description:
    "Sri Dharmavaram Silks brings the heritage looms of Dharmavaram, Andhra Pradesh home: pure mulberry pattu in royal colours, bordered in real zari and finished by hand.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${plusJakarta.variable} ${cormorant.variable} ${barlowCondensed.variable} scroll-smooth`}
    >
      <body className="bg-white text-[#1A1412] font-sans antialiased selection:bg-[#7A1228] selection:text-white overflow-x-hidden">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
