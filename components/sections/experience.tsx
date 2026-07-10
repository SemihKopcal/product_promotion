"use client";

import { ScrollImageTunnel } from "@/components/ui/scroll-image-tunnel";
import { SectionHeading } from "@/components/ui/section-heading";

const IMAGES = [
  {
    src: "https://images.unsplash.com/photo-1556228578-8c89e6adf883?w=1200&q=80&auto=format&fit=crop",
    alt: "Dinginlik veren spa ortamı ve doğal dokular",
  },
  {
    src: "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?w=1200&q=80&auto=format&fit=crop",
    alt: "Nemlendirici krem dokusunun yakın çekimi",
  },
  {
    src: "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=1200&q=80&auto=format&fit=crop",
    alt: "Sade ve doğal cilt bakım ürünleri düzeni",
  },
  {
    src: "https://images.unsplash.com/photo-1512290923902-8a9f81dc236c?w=1200&q=80&auto=format&fit=crop",
    alt: "Cilt bakımı ve rahatlama anı",
  },
  {
    src: "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=1200&q=80&auto=format&fit=crop",
    alt: "Günlük cilt bakım ritüeli",
  },
];

export function Experience() {
  return (
    <section id="experience" className="relative">
      <div className="mx-auto max-w-7xl px-6 pt-24 md:pt-28">
        <SectionHeading
          eyebrow="Deneyim"
          title={
            <>
              Cildinle <span className="text-gradient-brand">yeniden tanış</span>
            </>
          }
          description="Her uygulamada, sakinleşen ve dengelenen bir cilde doğru yolculuk."
        />
      </div>

      {/* 21st.dev ScrollImageTunnel — tracks window scroll, flows in the page */}
      <ScrollImageTunnel
        images={IMAGES}
        hint="Keşfetmek için aşağı kaydırın"
        stepHeight="110vh"
      />
    </section>
  );
}
