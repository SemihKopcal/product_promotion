"use client";

import { motion } from "framer-motion";
import { Marquee } from "@/components/ui/marquee";

const fields = [
  "Çene & Yüz Cerrahisi",
  "Ortopedi & Travma",
  "Dermatoloji",
  "Estetik Cerrahi",
  "El Cerrahisi",
  "Diş Hekimliği",
  "Fizik Tedavi",
  "Yanık Bakımı",
];

export function ClinicalBar() {
  return (
    <section className="relative border-y border-ink/5 bg-cloud/60 py-8">
      <motion.p
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="mb-6 text-center text-xs font-semibold uppercase tracking-[0.24em] text-ink-muted"
      >
        Kliniklerde, hastanelerde ve muayenehanelerde tercih ediliyor
      </motion.p>

      <div className="mask-fade-edges">
        <Marquee duration="42s" gap="0.75rem" className="py-1">
          {fields.map((f) => (
            <span
              key={f}
              className="inline-flex items-center gap-2.5 whitespace-nowrap rounded-full border border-ink/[0.07] bg-card px-5 py-2.5 text-sm font-semibold text-ink-soft shadow-ring"
            >
              <span className="size-1.5 rounded-full bg-sky-500" />
              {f}
            </span>
          ))}
        </Marquee>
      </div>
    </section>
  );
}
