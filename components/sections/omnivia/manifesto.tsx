"use client";

import { motion } from "framer-motion";
import { WordReveal } from "@/components/ui/word-reveal";

export function OmniviaManifesto() {
  return (
    <section className="relative px-4 py-16 md:py-24">
      <motion.div
        initial={{ clipPath: "inset(0 0 100% 0)" }}
        whileInView={{ clipPath: "inset(0 0 0% 0)" }}
        viewport={{ once: true, margin: "-20%" }}
        transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
        className="relative mx-auto max-w-7xl overflow-hidden rounded-[2.5rem] bg-ov-inkblock px-6 py-20 md:px-16 md:py-28"
      >
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_10%,rgb(var(--ov-plasma)/0.18),transparent_45%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_85%_90%,rgb(var(--ov-lime)/0.14),transparent_45%)]" />

        <div className="relative">
          <span className="font-ov-mono text-xs uppercase tracking-[0.3em] text-ov-lime">
            Manifesto
          </span>
          <p className="mt-8 max-w-4xl font-ov-display text-[clamp(1.9rem,5.5vw,4.5rem)] font-semibold leading-[1.02] tracking-[-0.02em] text-[#F1EDE0]">
            <WordReveal text="Yaşlanmak kaçınılmaz değil —" />{" "}
            <span className="italic text-ov-lime">
              <WordReveal text="yönetilebilir bir değişken." delay={0.2} />
            </span>
          </p>
          <p className="mt-8 max-w-xl font-ov-body text-lg leading-relaxed text-[#F1EDE0]/70">
            Her sabah tek bir kapsül. Hücrelerine verdiğin küçük, bilimsel bir
            karar. Omnivia, longevity&apos;yi bir laboratuvardan çıkarıp günlük
            hayatının içine koyar.
          </p>
        </div>
      </motion.div>
    </section>
  );
}
