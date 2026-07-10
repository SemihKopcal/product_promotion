import { AnnouncementBar } from "@/components/ui/announcement-bar";
import { ScrollProgress } from "@/components/ui/scroll-progress";
import { OmniviaNavbar } from "@/components/sections/omnivia/navbar";
import { OmniviaHero } from "@/components/sections/omnivia/hero";
import { OmniviaTicker } from "@/components/sections/omnivia/ticker";
import { OmniviaRitual } from "@/components/sections/omnivia/ritual";
import { OmniviaScience } from "@/components/sections/omnivia/science";
import { OmniviaNumbers } from "@/components/sections/omnivia/numbers";
import { OmniviaManifesto } from "@/components/sections/omnivia/manifesto";
import { OmniviaVoices } from "@/components/sections/omnivia/voices";
import { OmniviaPlans } from "@/components/sections/omnivia/plans";
import { OmniviaOutro } from "@/components/sections/omnivia/outro";

export default function OmniviaPage() {
  return (
    <main className="relative">
      <AnnouncementBar />
      <ScrollProgress className="from-ov-lime via-ov-lime to-ov-plasma" />
      <OmniviaNavbar />
      <OmniviaHero />
      <OmniviaTicker />
      <OmniviaRitual />
      <OmniviaScience />
      <OmniviaNumbers />
      <OmniviaManifesto />
      <OmniviaVoices />
      <OmniviaPlans />
      <OmniviaOutro />
    </main>
  );
}
