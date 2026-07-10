import type { Metadata, Viewport } from "next";
import { Figtree, Noto_Sans } from "next/font/google";
import "./globals.css";

// Figtree — friendly, clean, healthcare-grade display face.
const figtree = Figtree({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-figtree",
  display: "swap",
});

// Noto Sans — highly legible body text.
const notoSans = Noto_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-noto",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Omnizon by Omnigen — Yenileyici & Nemlendirici Cilt Kremi",
  description:
    "Omnizon, cilt bariyerini normalize eden ve yenileyen nemlendirici bakım kremi. Dermatolojik olarak test edilmiş, topikal kullanım için 100 ml.",
  keywords: [
    "omnizon",
    "omnigen",
    "nemlendirici krem",
    "cilt bakımı",
    "cilt yenileme",
    "dermatolojik",
    "moisturizing cream",
  ],
  openGraph: {
    title: "Omnizon by Omnigen",
    description: "Cildini normalize et, bariyerini yenile.",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#FFFFFF",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="tr" className={`${figtree.variable} ${notoSans.variable}`}>
      <body className="min-h-screen overflow-x-hidden font-sans">
        {children}
      </body>
    </html>
  );
}
