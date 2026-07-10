import type { Metadata } from "next";
import { AnnouncementBar } from "@/components/ui/announcement-bar";
import { ScrollProgress } from "@/components/ui/scroll-progress";
import { Navbar } from "@/components/sections/navbar";
import { Hero } from "@/components/sections/hero";
import { TrustBar } from "@/components/sections/trust-bar";
import { Benefits } from "@/components/sections/benefits";
import { BeforeAfter } from "@/components/sections/before-after";
import { Ritual } from "@/components/sections/ritual";
import { Ingredients } from "@/components/sections/ingredients";
import { Experience } from "@/components/sections/experience";
import { TestimonialsFaq } from "@/components/sections/testimonials-faq";
import { CtaFooter } from "@/components/sections/cta-footer";

export const metadata: Metadata = {
  title: "Omnizon by Omnigen — Yenileyici & Nemlendirici Cilt Kremi",
  description:
    "Omnizon, cilt bariyerini normalize eden ve yenileyen nemlendirici bakım kremi. Dermatolojik olarak test edilmiş, topikal kullanım için 100 ml.",
};

export default function OmnizonPage() {
  return (
    <main className="relative">
      <AnnouncementBar />
      <ScrollProgress />
      <Navbar />
      <Hero />
      <TrustBar />
      <Benefits />
      <BeforeAfter />
      <Ritual />
      <Ingredients />
      <Experience />
      <TestimonialsFaq />
      <CtaFooter />
    </main>
  );
}
