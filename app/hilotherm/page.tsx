import type { Metadata } from "next";
import { AnnouncementBar } from "@/components/ui/announcement-bar";
import { ScrollProgress } from "@/components/ui/scroll-progress";
import { DeviceNavbar } from "@/components/sections/hilotherm/navbar";
import { DeviceHero } from "@/components/sections/hilotherm/hero";
import { ClinicalBar } from "@/components/sections/hilotherm/clinical-bar";
import { HowItWorks } from "@/components/sections/hilotherm/how-it-works";
import { TechSpecs } from "@/components/sections/hilotherm/tech-specs";
import { UseCases } from "@/components/sections/hilotherm/use-cases";
import { Outcomes } from "@/components/sections/hilotherm/outcomes";
import { DeviceFaq } from "@/components/sections/hilotherm/faq";
import { DeviceCtaFooter } from "@/components/sections/hilotherm/cta-footer";

export const metadata: Metadata = {
  title: "Hilotherm Soğutma Terapi Cihazı | Omnigen",
  description:
    "Hilotherm hiloterapi sistemi: 10–30 °C dereceye duyarlı kontrollü soğutma. Ameliyat sonrası ödem, ağrı ve iyileşme yönetimi için CE sertifikalı medikal cihaz.",
  keywords: [
    "hilotherm",
    "hiloterapi",
    "soğutma terapisi",
    "medikal soğutma cihazı",
    "ameliyat sonrası ödem",
    "kriyoterapi",
    "omnigen",
  ],
};

export default function HilothermPage() {
  return (
    <main className="relative">
      <AnnouncementBar />
      <ScrollProgress />
      <DeviceNavbar />
      <DeviceHero />
      <ClinicalBar />
      <HowItWorks />
      <TechSpecs />
      <UseCases />
      <Outcomes />
      <DeviceFaq />
      <DeviceCtaFooter />
    </main>
  );
}
