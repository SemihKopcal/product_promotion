import type { Metadata } from "next";
import { Fraunces, Anton, Manrope, JetBrains_Mono } from "next/font/google";

// Omnivia's four typographic voices.
const fraunces = Fraunces({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "900"],
  style: ["normal", "italic"],
  variable: "--font-fraunces",
  display: "swap",
});
const anton = Anton({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-anton",
  display: "swap",
});
const manrope = Manrope({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-manrope",
  display: "swap",
});
const jbmono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  variable: "--font-jbmono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Omnivia by Omnigen — Günlük Hücresel Vitalite",
  description:
    "Omnivia: NAD+ öncülleri, adaptojenler ve polifenollerle günde tek doz longevity ritüeli. Yaşı bir değişken gibi düzenle.",
  keywords: ["omnivia", "omnigen", "longevity", "NAD+", "vitalite", "takviye", "supplement"],
};

export default function OmniviaLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <div
      className={`omnivia ${fraunces.variable} ${anton.variable} ${manrope.variable} ${jbmono.variable} min-h-screen font-ov-body antialiased`}
    >
      {children}
    </div>
  );
}
