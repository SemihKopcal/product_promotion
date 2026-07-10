"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { Droplet, Leaf, Shield, Sparkles } from "lucide-react";
import { SectionHeading } from "@/components/ui/section-heading";

const ingredients = [
  {
    icon: Droplet,
    name: "Hyaluronik Asit",
    role: "Nem tutucu",
    desc: "Kendi ağırlığının kat kat fazlası suyu bağlar, cildi dolgun tutar.",
  },
  {
    icon: Sparkles,
    name: "Panthenol (B5)",
    role: "Onarıcı",
    desc: "Tahrişi yatıştırır, cilt yenilenmesini destekler.",
  },
  {
    icon: Shield,
    name: "Seramidler",
    role: "Bariyer",
    desc: "Cildin doğal koruyucu tabakasını güçlendirir.",
  },
  {
    icon: Leaf,
    name: "Bitkisel Gliserin",
    role: "Yumuşatıcı",
    desc: "Nemi yüzeyde kilitler, pürüzsüz his verir.",
  },
];

export function Ingredients() {
  return (
    <section id="ingredients" className="relative mx-auto max-w-7xl px-6 py-24 md:py-28">
      <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2">
        {/* Left — product visual */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="relative order-2 lg:order-1"
        >
          <div className="relative overflow-hidden rounded-[2.5rem] border border-ink/[0.07] bg-gradient-to-br from-sky-50 via-white to-brand-50 p-8 shadow-soft-lg">
            <div className="absolute -right-10 -top-10 h-48 w-48 rounded-full bg-brand-200/40 blur-3xl" />
            <div className="absolute -bottom-10 -left-10 h-48 w-48 rounded-full bg-sky-200/40 blur-3xl" />
            <Image
              src="/assets/urun.jpeg"
              alt="Omnizon içeriği — dermatolojik nemlendirici krem"
              width={720}
              height={680}
              className="relative mx-auto h-auto w-full max-w-md object-contain [mix-blend-mode:multiply] dark:[mix-blend-mode:normal]"
            />
          </div>
          {/* floating pct */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="glass-strong absolute -bottom-5 left-6 rounded-2xl px-5 py-4 shadow-soft"
          >
            <div className="font-display text-2xl font-extrabold text-gradient-sky">
              %0
            </div>
            <div className="text-xs text-ink-muted">Paraben · Sülfat · Alkol</div>
          </motion.div>
        </motion.div>

        {/* Right — ingredient list */}
        <div className="order-1 lg:order-2">
          <SectionHeading
            align="left"
            eyebrow="İçindekiler"
            title={
              <>
                Saf, etkili,{" "}
                <span className="text-gradient-brand">şeffaf içerik</span>
              </>
            }
            description="Gereksiz katkı maddesi yok. Sadece cildin ihtiyaç duyduğu, bilimsel olarak seçilmiş aktifler."
            className="mb-8"
          />

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            {ingredients.map((ing, i) => {
              const Icon = ing.icon;
              return (
                <motion.div
                  key={ing.name}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-40px" }}
                  transition={{ duration: 0.45, delay: i * 0.08 }}
                  className="group rounded-2xl border border-ink/[0.07] bg-card p-5 shadow-ring transition-shadow duration-300 hover:shadow-soft"
                >
                  <div className="flex items-center gap-2.5">
                    <span className="grid size-9 place-items-center rounded-lg bg-brand-50 text-brand-600 dark:bg-brand-500/15 dark:text-brand-300 transition-colors group-hover:bg-brand-100">
                      <Icon className="size-[18px]" />
                    </span>
                    <span className="rounded-full bg-sky-50 dark:bg-sky-500/15 px-2.5 py-0.5 text-[11px] font-semibold text-sky-600 dark:text-sky-300">
                      {ing.role}
                    </span>
                  </div>
                  <h4 className="mt-3 font-display text-base font-bold text-ink">
                    {ing.name}
                  </h4>
                  <p className="mt-1 text-sm leading-relaxed text-ink-soft">
                    {ing.desc}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
