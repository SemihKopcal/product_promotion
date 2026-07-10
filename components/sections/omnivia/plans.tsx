"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Check } from "lucide-react";
import { Magnetic } from "@/components/ui/magnetic";
import { WordReveal } from "@/components/ui/word-reveal";
import { cn } from "@/lib/utils";

type Billing = "monthly" | "once";

interface Plan {
  name: string;
  blurb: string;
  price: Record<Billing, number>;
  unit: Record<Billing, string>;
  perks: string[];
  featured?: boolean;
}

const plans: Plan[] = [
  {
    name: "Başlangıç",
    blurb: "Ritüele ilk adım",
    price: { monthly: 690, once: 790 },
    unit: { monthly: "/ay", once: "tek sefer" },
    perks: ["30 günlük tedarik", "Ücretsiz kargo", "Dijital ritüel rehberi"],
  },
  {
    name: "Aylık Ritüel",
    blurb: "En popüler seçim",
    price: { monthly: 590, once: 690 },
    unit: { monthly: "/ay", once: "tek sefer" },
    perks: [
      "Her ay otomatik teslim",
      "%15 abone indirimi",
      "Öncelikli destek",
      "İstediğin an iptal",
    ],
    featured: true,
  },
  {
    name: "Yıllık",
    blurb: "En iyi değer",
    price: { monthly: 490, once: 5490 },
    unit: { monthly: "/ay", once: "yıllık" },
    perks: ["12 aylık tedarik", "%30 tasarruf", "Yıllık kan testi kiti", "VIP topluluk"],
  },
];

export function OmniviaPlans() {
  const [billing, setBilling] = useState<Billing>("monthly");

  return (
    <section id="plans" className="relative mx-auto max-w-7xl px-6 py-24 md:py-32">
      <div className="mb-10 text-center">
        <span className="font-ov-mono text-xs uppercase tracking-[0.24em] text-ov-jade">
          Ritüelini seç
        </span>
        <h2 className="mt-3 font-ov-display text-[clamp(2rem,6vw,4rem)] font-semibold leading-[0.9] text-ov-ink">
          <WordReveal text="Planını" />{" "}
          <span className="italic">
            <WordReveal text="belirle." delay={0.12} />
          </span>
        </h2>

        {/* billing toggle */}
        <div className="mt-8 inline-flex rounded-full border border-ov-ink/15 bg-ov-surface/70 p-1 backdrop-blur">
          {(["monthly", "once"] as Billing[]).map((b) => (
            <button
              key={b}
              onClick={() => setBilling(b)}
              aria-pressed={billing === b}
              className={cn(
                "relative rounded-full px-5 py-2 font-ov-mono text-xs uppercase tracking-[0.14em] transition-colors",
                billing === b ? "text-[#0a110c]" : "text-ov-muted hover:text-ov-ink"
              )}
            >
              {billing === b && (
                <motion.span
                  layoutId="billing-pill"
                  transition={{ type: "spring", stiffness: 400, damping: 32 }}
                  className="absolute inset-0 -z-10 rounded-full bg-ov-lime"
                />
              )}
              {b === "monthly" ? "Abonelik" : "Tek Seferlik"}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
        {plans.map((p, i) => (
          <motion.div
            key={p.name}
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.55, delay: i * 0.1 }}
            className={cn("relative rounded-[2rem]", p.featured && "md:-translate-y-4")}
          >
            {/* conic border beam on featured */}
            {p.featured && (
              <div className="pointer-events-none absolute inset-0 overflow-hidden rounded-[2rem]">
                <div className="absolute left-1/2 top-1/2 h-[220%] w-[220%] -translate-x-1/2 -translate-y-1/2 animate-spin [animation-duration:6s] [background:conic-gradient(from_0deg,transparent_0%,rgb(var(--ov-lime))_12%,rgb(var(--ov-plasma))_25%,transparent_38%)]" />
              </div>
            )}

            <div
              className={cn(
                "relative flex h-full flex-col rounded-[calc(2rem-2px)] border p-8",
                p.featured
                  ? "m-[2px] border-transparent bg-ov-surface"
                  : "border-ov-ink/10 bg-ov-surface/70"
              )}
            >
              {p.featured && (
                <span className="absolute -top-3 left-8 rounded-full bg-ov-lime px-3 py-1 font-ov-mono text-[10px] uppercase tracking-[0.16em] text-[#0a110c]">
                  Popüler
                </span>
              )}
              <h3 className="font-ov-display text-2xl font-semibold text-ov-ink">
                {p.name}
              </h3>
              <p className="mt-1 text-sm text-ov-muted">{p.blurb}</p>

              <div className="mt-6 flex items-end gap-1">
                <span className="font-ov-mono text-5xl font-bold tabular-nums text-ov-ink">
                  ₺{p.price[billing]}
                </span>
                <span className="mb-1.5 font-ov-mono text-xs uppercase tracking-wider text-ov-muted">
                  {p.unit[billing]}
                </span>
              </div>

              <ul className="mt-7 flex-1 space-y-3">
                {p.perks.map((perk) => (
                  <li key={perk} className="flex items-center gap-3 text-sm text-ov-ink">
                    <span className="grid size-5 shrink-0 place-items-center rounded-full bg-ov-jade/15 text-ov-jade">
                      <Check className="size-3.5" />
                    </span>
                    {perk}
                  </li>
                ))}
              </ul>

              <Magnetic strength={0.35} className="mt-8 block">
                <button
                  className={cn(
                    "w-full rounded-full px-6 py-3.5 text-sm font-bold transition-transform hover:scale-[1.02]",
                    p.featured
                      ? "bg-ov-lime text-[#0a110c] shadow-[0_0_45px_-12px_rgb(var(--ov-lime))]"
                      : "border border-ov-ink/15 text-ov-ink hover:border-ov-jade"
                  )}
                >
                  Abone Ol
                </button>
              </Magnetic>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
