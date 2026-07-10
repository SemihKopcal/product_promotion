import type { Metadata, Viewport } from "next";
import { Figtree, Noto_Sans } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";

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
  title: "Omnigen — Sağlık ve Bakım Çözümleri",
  description:
    "Omnigen ürün ailesi: Omnizon yenileyici cilt kremi ve Hilotherm soğutma terapi cihazı. İncelemek istediğiniz ürünü seçin.",
  keywords: [
    "omnigen",
    "omnizon",
    "hilotherm",
    "cilt bakımı",
    "soğutma terapisi",
    "medikal cihaz",
  ],
  openGraph: {
    title: "Omnigen — Sağlık ve Bakım Çözümleri",
    description: "Omnizon cilt kremi ve Hilotherm soğutma terapi cihazı.",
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
    <html
      lang="tr"
      className={`${figtree.variable} ${notoSans.variable}`}
      suppressHydrationWarning
    >
      <body className="min-h-screen overflow-x-hidden font-sans">
        <ThemeProvider
          attribute="class"
          defaultTheme="light"
          enableSystem={false}
          disableTransitionOnChange
        >
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
