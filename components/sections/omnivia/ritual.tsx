"use client";

import { motion } from "framer-motion";
import { TiltCard } from "@/components/ui/tilt-card";
import { WordReveal } from "@/components/ui/word-reveal";

const notes = [
  { k: "01", t: "Sabah rituelin", d: "Kahvaltıyla birlikte tek kapsül. Mide dostu kaplama." },
  { k: "02", t: "Zamanlı salınım", d: "Aktifler gün boyu kademeli olarak açığa çıkar." },
  { k: "03", t: "Temiz formül", d: "Dolgu maddesi yok, GDO'suz, üçüncü taraf test edildi." },
];

export function OmniviaRitual() {
  return (
    <section id="ritual" className="relative mx-auto max-w-7xl px-6 py-24 md:py-32">
      <div className="grid grid-cols-1 items-center gap-14 lg:grid-cols-2">
        {/* 3D tilt product */}
        <TiltCard className="mx-auto w-full max-w-md" max={14}>
          <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] bg-ov-surface ring-1 ring-ov-ink/10">
            <div className="absolute inset-0 -z-10 bg-ov-lime/20 blur-3xl" />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="https://images.unsplash.com/photo-1600857544200-b2f666a9a2ec?w=1000&q=80&auto=format&fit=crop"
              alt="Omnivia şişesi, botanik kompozisyon"
              className="h-full w-full object-cover"
              style={{ transform: "translateZ(30px)" }}
            />
            <div
              style={{ transform: "translateZ(60px)" }}
              className="absolute left-5 top-5 rounded-full bg-ov-bg/85 px-3 py-1 font-ov-mono text-[10px] uppercase tracking-[0.2em] text-ov-ink backdrop-blur"
            >
              Omnivia · No.01
            </div>
            <div
              style={{ transform: "translateZ(60px)" }}
              className="absolute bottom-5 right-5 rounded-full bg-ov-lime px-3 py-1 font-ov-mono text-[10px] uppercase tracking-[0.2em] text-[#0a110c]"
            >
              60 kapsül
            </div>
          </div>
        </TiltCard>

        {/* editorial copy */}
        <div>
          <span className="font-ov-mono text-xs uppercase tracking-[0.24em] text-ov-jade">
            Şişe & Ritüel
          </span>
          <h2 className="mt-4 font-ov-display text-[clamp(2.25rem,6vw,4.5rem)] font-semibold leading-[0.92] tracking-[-0.02em] text-ov-ink">
            <WordReveal text="Sanat gibi bir" />{" "}
            <span className="italic">
              <WordReveal text="nesne." delay={0.16} />
            </span>
          </h2>
          <p className="mt-6 max-w-md text-ov-muted">
            Amber cam, ışığı süzerek aktifleri korur. Her detay, günlük bir ritüeli
            arzu edilir kılmak için tasarlandı.
          </p>

          <div className="mt-10 space-y-6">
            {notes.map((n, i) => (
              <motion.div
                key={n.k}
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="flex items-start gap-5 border-t border-ov-ink/10 pt-5"
              >
                <span className="font-ov-mono text-sm text-ov-jade">{n.k}</span>
                <div>
                  <h3 className="font-ov-display text-xl font-semibold text-ov-ink">
                    {n.t}
                  </h3>
                  <p className="mt-1 text-sm text-ov-muted">{n.d}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
