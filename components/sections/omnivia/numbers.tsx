"use client";

import { motion, useReducedMotion } from "framer-motion";
import { NumberTicker } from "@/components/ui/number-ticker";
import { WordReveal } from "@/components/ui/word-reveal";

const stats = [
  { value: 3.2, decimals: 1, suffix: "×", label: "Biyoyararlanım artışı" },
  { value: 8, suffix: " sa", label: "Sürdürülen enerji" },
  { value: 12420, label: "Ritüele başlayan kişi" },
  { value: 6, label: "Klinik doz bileşeni" },
];

export function OmniviaNumbers() {
  const reduce = useReducedMotion();
  return (
    <section id="numbers" className="relative mx-auto max-w-7xl px-6 py-24 md:py-28">
      <div className="mb-14 text-center">
        <span className="font-ov-mono text-xs uppercase tracking-[0.24em] text-ov-jade">
          Kanıt
        </span>
        <h2 className="mt-3 font-ov-display text-[clamp(2rem,6vw,4rem)] font-semibold leading-[0.9] text-ov-ink">
          <WordReveal text="Sayılarla" />{" "}
          <span className="italic">
            <WordReveal text="Omnivia" delay={0.12} />
          </span>
        </h2>
      </div>

      <div className="relative">
        {/* connective animated beam */}
        <svg
          className="absolute inset-x-0 top-1/2 -z-0 hidden h-24 w-full -translate-y-1/2 lg:block"
          viewBox="0 0 1000 100"
          preserveAspectRatio="none"
          aria-hidden
        >
          <defs>
            <linearGradient id="ov-beam" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="rgb(var(--ov-lime))" stopOpacity="0.1" />
              <stop offset="50%" stopColor="rgb(var(--ov-lime))" stopOpacity="0.6" />
              <stop offset="100%" stopColor="rgb(var(--ov-plasma))" stopOpacity="0.4" />
            </linearGradient>
          </defs>
          <motion.path
            d="M40 50 H960"
            fill="none"
            stroke="url(#ov-beam)"
            strokeWidth="2"
            initial={{ pathLength: 0, opacity: 0 }}
            whileInView={{ pathLength: 1, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.6, ease: [0.22, 1, 0.36, 1] }}
          />
          {!reduce && (
            <motion.path
              d="M40 50 H960"
              fill="none"
              stroke="rgb(var(--ov-lime))"
              strokeWidth="3"
              strokeLinecap="round"
              strokeDasharray="6 240"
              animate={{ strokeDashoffset: [0, -246] }}
              transition={{ duration: 2.2, repeat: Infinity, ease: "linear" }}
            />
          )}
        </svg>

        <div className="relative grid grid-cols-2 gap-4 lg:grid-cols-4">
          {stats.map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="rounded-3xl border border-ov-ink/10 bg-ov-surface/80 p-7 text-center backdrop-blur-sm"
            >
              <div className="font-ov-mono text-4xl font-bold tabular-nums text-ov-ink md:text-5xl">
                <NumberTicker
                  value={s.value}
                  decimals={s.decimals ?? 0}
                  suffix={s.suffix ?? ""}
                />
              </div>
              <p className="mt-3 text-sm leading-snug text-ov-muted">{s.label}</p>
            </motion.div>
          ))}
        </div>
      </div>

      <p className="mt-6 text-center font-ov-mono text-[11px] uppercase tracking-[0.15em] text-ov-muted">
        *Tanıtım amaçlı örnek verilerdir.
      </p>
    </section>
  );
}
