"use client";

import { motion } from "framer-motion";
import { Gauge, Repeat, Snowflake, HeartPulse } from "lucide-react";
import { SectionHeading } from "@/components/ui/section-heading";

const steps = [
  {
    icon: Gauge,
    title: "Dereceyi ayarla",
    desc: "Endikasyona uygun sıcaklığı 10–30 °C arasında dijital ekrandan seçin.",
  },
  {
    icon: Snowflake,
    title: "Manşonu yerleştir",
    desc: "Anatomik manşonu tedavi bölgesine sarın; su kapalı devrede dolaşır, cilt kuru kalır.",
  },
  {
    icon: Repeat,
    title: "Sürekli sirkülasyon",
    desc: "Sıcaklık kontrollü su, manşon içinde kesintisiz dolaşarak sabit soğukluk sağlar.",
  },
  {
    icon: HeartPulse,
    title: "Ödem & ağrı azalır",
    desc: "Kontrollü vazokonstriksiyon şişliği ve ağrıyı düşürür, iyileşmeyi hızlandırır.",
  },
];

export function HowItWorks() {
  return (
    <section id="how" className="relative overflow-hidden py-24 md:py-28">
      <div className="absolute inset-0 bg-cloud/40" />
      <div className="dotted-grid absolute inset-0 opacity-40 [mask-image:radial-gradient(70%_60%_at_50%_50%,#000,transparent)]" />

      <div className="relative mx-auto max-w-7xl px-6">
        <SectionHeading
          tint="sky"
          eyebrow="Nasıl Çalışır"
          title={
            <>
              Hiloterapi: <span className="text-gradient-sky">akıllı</span> soğuk
              terapi
            </>
          }
          description="Buzun aksine, sıcaklığı derece hassasiyetinde kontrol eder; doku donması ya da ıslaklık riski olmadan saatlerce güvenle uygulanır."
          className="mb-16"
        />

        <div className="relative grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          <div className="absolute left-0 right-0 top-9 hidden h-px bg-gradient-to-r from-transparent via-sky-200 to-transparent lg:block" />
          {steps.map((s, i) => {
            const Icon = s.icon;
            return (
              <motion.div
                key={s.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.5, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }}
                className="relative rounded-3xl border border-ink/[0.07] bg-card p-6 shadow-soft"
              >
                <div className="flex items-center justify-between">
                  <span className="relative z-10 grid size-14 place-items-center rounded-2xl bg-gradient-to-br from-sky-400 to-sky-600 text-white shadow-cool">
                    <Icon className="size-6" />
                  </span>
                  <span className="font-display text-3xl font-extrabold text-steel-200">
                    0{i + 1}
                  </span>
                </div>
                <h3 className="mt-5 font-display text-lg font-bold text-ink">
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
