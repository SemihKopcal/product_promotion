"use client";

import { motion } from "framer-motion";
import {
  ShieldCheck,
  FlaskConical,
  Leaf,
  HeartHandshake,
  Recycle,
  BadgeCheck,
} from "lucide-react";
import { Marquee } from "@/components/ui/marquee";

const badges = [
  { icon: ShieldCheck, label: "Dermatolojik Test" },
  { icon: FlaskConical, label: "Klinik Onaylı" },
  { icon: Leaf, label: "Parabensiz" },
  { icon: HeartHandshake, label: "Hayvan Deneysiz" },
  { icon: BadgeCheck, label: "Hipoalerjenik" },
  { icon: Recycle, label: "Geri Dönüştürülebilir" },
];

export function TrustBar() {
  return (
    <section className="relative border-y border-ink/5 bg-cloud/60 py-8">
      <motion.p
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="mb-6 text-center text-xs font-semibold uppercase tracking-[0.24em] text-ink-muted"
      >
        Güvenle kullanın — bağımsız kurumlarca onaylandı
      </motion.p>

      <div className="mask-fade-edges">
        <Marquee duration="40s" gap="1rem" className="py-1">
          {badges.map(({ icon: Icon, label }) => (
            <span
              key={label}
              className="inline-flex items-center gap-2.5 whitespace-nowrap rounded-full border border-ink/[0.07] bg-white px-5 py-2.5 text-sm font-semibold text-ink-soft shadow-ring"
            >
              <Icon className="size-4 text-sky-500" />
              {label}
            </span>
          ))}
        </Marquee>
      </div>
    </section>
  );
}
