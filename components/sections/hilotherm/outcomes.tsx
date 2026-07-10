"use client";

import { motion } from "framer-motion";
import { NumberTicker } from "@/components/ui/number-ticker";
import { SectionHeading } from "@/components/ui/section-heading";

const stats = [
  { value: 60, prefix: "−", suffix: "%", label: "Ödem ve şişlikte azalma*" },
  { value: 45, prefix: "−", suffix: "%", label: "Ağrı kesici ihtiyacı*" },
  { value: 2, suffix: "×", label: "Daha hızlı iyileşme*" },
  { value: 8, suffix: " sa", label: "Kesintisiz güvenli terapi" },
];

export function Outcomes() {
  return (
    <section className="relative overflow-hidden py-24 md:py-28">
      <div className="absolute inset-0 bg-gradient-to-b from-white via-sky-50/40 to-white" />

      <div className="relative mx-auto max-w-7xl px-6">
        <SectionHeading
          tint="sky"
          eyebrow="Klinik Sonuçlar"
          title={
            <>
              Ölçülebilir <span className="text-gradient-sky">iyileşme</span>
            </>
          }
          description="Kontrollü soğutma terapisi, hasta konforunu artırırken iyileşme sürecini kısaltır."
          className="mb-14"
        />

        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          {stats.map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="rounded-3xl border border-ink/[0.07] bg-card p-7 text-center shadow-soft"
            >
              <div className="font-display text-4xl font-extrabold text-ink md:text-5xl">
                {s.prefix}
                <NumberTicker value={s.value} suffix={s.suffix} />
              </div>
              <p className="mt-2 text-sm leading-snug text-ink-soft">{s.label}</p>
            </motion.div>
          ))}
        </div>

        <p className="mt-6 text-center text-xs text-ink-muted">
          *Değerler endikasyona ve uygulamaya göre değişir; tanıtım amaçlı örnek
          verilerdir.
        </p>
      </div>
    </section>
  );
}
