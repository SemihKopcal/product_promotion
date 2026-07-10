"use client";

import { motion } from "framer-motion";
import { Smile, Bone, Sparkles, Scissors, Hand, Stethoscope } from "lucide-react";
import { SpotlightCard } from "@/components/ui/spotlight-card";
import { SectionHeading } from "@/components/ui/section-heading";

const cases = [
  {
    icon: Smile,
    title: "Çene & Yüz Cerrahisi",
    desc: "İmplant, ortognatik ve yüz operasyonları sonrası ödemi belirgin azaltır.",
  },
  {
    icon: Bone,
    title: "Ortopedi & Travma",
    desc: "Diz, omuz ve ayak bileği ameliyatlarında ağrı ve şişlik yönetimi.",
  },
  {
    icon: Sparkles,
    title: "Estetik Cerrahi",
    desc: "Rinoplasti ve yüz germe sonrası morarma ve iyileşme süresini kısaltır.",
  },
  {
    icon: Scissors,
    title: "Dermatoloji",
    desc: "Lazer ve girişimsel işlemler sonrası ciltte konfor ve soğutma.",
  },
  {
    icon: Hand,
    title: "El Cerrahisi",
    desc: "Hassas bölgelerde tam oturan manşonlarla hedefli terapi.",
  },
  {
    icon: Stethoscope,
    title: "Fizik Tedavi",
    desc: "Rehabilitasyon sürecinde tekrarlı, güvenli soğuk uygulama.",
  },
];

export function UseCases() {
  return (
    <section id="use-cases" className="relative mx-auto max-w-7xl px-6 py-24 md:py-28">
      <SectionHeading
        tint="sky"
        eyebrow="Kullanım Alanları"
        title={
          <>
            Tek cihaz, <span className="text-gradient-sky">birçok branş</span>
          </>
        }
        description="Hiloterapi, kontrollü soğutmadan fayda gören her klinik disiplinde kullanılır."
        className="mb-14"
      />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {cases.map((c, i) => {
          const Icon = c.icon;
          return (
            <motion.div
              key={c.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.45, delay: (i % 3) * 0.08 }}
            >
              <SpotlightCard tint="sky" className="h-full">
                <div className="flex h-full flex-col">
                  <span className="grid size-12 place-items-center rounded-2xl bg-sky-50 text-sky-600 dark:bg-sky-500/15 dark:text-sky-300">
                    <Icon className="size-6" />
                  </span>
                  <h3 className="mt-4 font-display text-lg font-bold text-ink">
                    {c.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-ink-soft">
                    {c.desc}
                  </p>
                </div>
              </SpotlightCard>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
