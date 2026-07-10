"use client";

import { motion } from "framer-motion";
import { Hand, CircleDot, Sparkles } from "lucide-react";
import { SectionHeading } from "@/components/ui/section-heading";

const steps = [
  {
    icon: Hand,
    step: "01",
    title: "Temizle",
    desc: "Cildinizi nazikçe yıkayın ve hafif nemli bırakın. En iyi emilim için ideal zemin.",
  },
  {
    icon: CircleDot,
    step: "02",
    title: "Uygula",
    desc: "Bezelye tanesi kadar Omnizon'u kuruyan bölgelere dairesel hareketlerle yedirin.",
  },
  {
    icon: Sparkles,
    step: "03",
    title: "Yenilen",
    desc: "Sabah ve akşam tekrarlayın. Günler içinde daha yumuşak, dengeli bir cilt hissedin.",
  },
];

export function Ritual() {
  return (
    <section id="ritual" className="relative overflow-hidden py-24 md:py-28">
      <div className="absolute inset-0 bg-cloud/50" />
      <div className="dotted-grid absolute inset-0 opacity-50 [mask-image:radial-gradient(70%_60%_at_50%_50%,#000,transparent)]" />

      <div className="relative mx-auto max-w-7xl px-6">
        <SectionHeading
          tint="sky"
          eyebrow="Günlük Ritüel"
          title={
            <>
              Üç adımda <span className="text-gradient-sky">sağlıklı cilt</span>
            </>
          }
          description="Karmaşık rutinlere gerek yok. Omnizon'u günlük bakımınıza saniyeler içinde ekleyin."
          className="mb-16"
        />

        <div className="relative grid grid-cols-1 gap-6 md:grid-cols-3">
          {/* connecting line */}
          <div className="absolute left-0 right-0 top-9 hidden h-px bg-gradient-to-r from-transparent via-sky-200 to-transparent md:block" />

          {steps.map((s, i) => {
            const Icon = s.icon;
            return (
              <motion.div
                key={s.step}
                initial={{ opacity: 0, y: 26 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.55, delay: i * 0.12, ease: [0.22, 1, 0.36, 1] }}
                className="relative flex flex-col items-center rounded-3xl border border-ink/[0.07] bg-white p-8 text-center shadow-soft"
              >
                <span className="relative z-10 grid size-16 place-items-center rounded-2xl bg-gradient-to-br from-sky-400 to-sky-600 text-white shadow-cool">
                  <Icon className="size-7" />
                </span>
                <span className="mt-5 font-display text-xs font-bold uppercase tracking-[0.3em] text-sky-500">
                  Adım {s.step}
                </span>
                <h3 className="mt-2 font-display text-xl font-bold text-ink">
                  {s.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-soft">
                  {s.desc}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
