import { ScrollProgress } from "@/components/ui/scroll-progress";
import { Navbar } from "@/components/sections/navbar";
import { Hero } from "@/components/sections/hero";
import { TrustBar } from "@/components/sections/trust-bar";
import { Benefits } from "@/components/sections/benefits";
import { BeforeAfter } from "@/components/sections/before-after";
import { Ritual } from "@/components/sections/ritual";
import { Ingredients } from "@/components/sections/ingredients";
import { TestimonialsFaq } from "@/components/sections/testimonials-faq";
import { CtaFooter } from "@/components/sections/cta-footer";

export default function Home() {
  return (
    <main className="relative">
      <ScrollProgress />
      <Navbar />
      <Hero />
      <TrustBar />
      <Benefits />
      <BeforeAfter />
      <Ritual />
      <Ingredients />
      <TestimonialsFaq />
      <CtaFooter />
    </main>
  );
}
