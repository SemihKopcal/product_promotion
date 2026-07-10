"use client";

import { motion } from "framer-motion";
import { TrendingUp, Droplet } from "lucide-react";
import { CompareSlider } from "@/components/ui/compare-slider";
import { SectionHeading } from "@/components/ui/section-heading";
import { NumberTicker } from "@/components/ui/number-ticker";

/** Dry / dull skin — desaturated, rough (illustrative). */
function BeforeSkin() {
  return (
    <div className="relative h-full w-full bg-[#cfc6bd]">
      <div
        className="absolute inset-0"
        style={{
          backgroundImage:
            "radial-gradient(120% 100% at 30% 20%, #ded4c8 0%, #b8ac9f 55%, #9c9084 100%)",
        }}
      />
      {/* dry cracks / flakes */}
      <div
        className="absolute inset-0 opacity-40 mix-blend-multiply"
        style={{
          backgroundImage:
            "repeating-linear-gradient(52deg, rgba(120,105,90,0.5) 0 1px, transparent 1px 9px), repeating-linear-gradient(-38deg, rgba(120,105,90,0.35) 0 1px, transparent 1px 12px)",
        }}
      />
      <div className="absolute inset-0 bg-[radial-gradient(80%_60%_at_50%_50%,transparent,rgba(90,80,70,0.35))]" />
    </div>
  );
}

/** Hydrated / radiant skin — smooth, dewy, warm glow (illustrative). */
function AfterSkin() {
  return (
    <div className="relative h-full w-full bg-[#ffe6d3]">
      <div
        className="absolute inset-0"
        style={{
          backgroundImage:
            "radial-gradient(120% 100% at 32% 18%, #fff3e9 0%, #ffd9bd 45%, #ffc4a0 100%)",
        }}
      />
      {/* dewy highlights */}
      <div className="absolute left-[22%] top-[26%] h-24 w-24 rounded-full bg-card/50 blur-2xl" />
      <div className="absolute right-[26%] bottom-[24%] h-16 w-16 rounded-full bg-card/40 blur-xl" />
      <div className="absolute left-1/2 top-1/3 h-3 w-3 rounded-full bg-card/80 blur-[2px]" />
      <div className="absolute inset-0 bg-[radial-gradient(70%_60%_at_50%_40%,rgba(255,255,255,0.25),transparent)]" />
    </div>
  );
}

export function BeforeAfter() {
  return (
    <section className="relative mx-auto max-w-7xl px-6 py-24 md:py-28">
      <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-[1.1fr_0.9fr]">
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          <CompareSlider before={<BeforeSkin />} after={<AfterSkin />} />
          <p className="mt-3 text-center text-xs text-ink-muted">
            Çubuğu sürükleyin · Temsili görseldir
          </p>
        </motion.div>

        <div>
          <SectionHeading
            align="left"
            eyebrow="Görünür Fark"
            title={
              <>
                4 haftada{" "}
                <span className="text-gradient-brand">gözle görülür</span> nem
              </>
            }
            description="Klinik gözlemlerde katılımcılar, düzenli kullanımda cilt yüzeyinde belirgin bir yumuşama ve parlaklık bildirdi."
            className="mb-8"
          />

          <div className="grid grid-cols-2 gap-4">
            <StatCard
              icon={<Droplet className="size-5" />}
              value={92}
              suffix="%"
              label="Nem artışı"
              tint="sky"
            />
            <StatCard
              icon={<TrendingUp className="size-5" />}
              value={87}
              suffix="%"
              label="Pürüzsüzlük hissi"
              tint="brand"
            />
          </div>

          <ul className="mt-6 space-y-3">
            {[
              "İlk uygulamadan itibaren anında yumuşaklık",
              "2. haftada azalan kuruluk ve pullanma",
              "4. haftada dengelenmiş, sağlıklı görünüm",
            ].map((t) => (
              <li key={t} className="flex items-start gap-3 text-ink-soft">
                <span className="mt-1 grid size-5 shrink-0 place-items-center rounded-full bg-brand-100 dark:bg-brand-500/20 text-brand-600 dark:text-brand-300">
                  <span className="size-1.5 rounded-full bg-brand-600" />
                </span>
                {t}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

function StatCard({
  icon,
  value,
  suffix,
  label,
  tint,
}: {
  icon: React.ReactNode;
  value: number;
  suffix: string;
  label: string;
  tint: "brand" | "sky";
}) {
  return (
    <div className="rounded-2xl border border-ink/[0.07] bg-card p-5 shadow-ring">
      <span
        className={
          "inline-grid size-10 place-items-center rounded-xl " +
          (tint === "brand"
            ? "bg-brand-50 text-brand-600 dark:bg-brand-500/15 dark:text-brand-300"
            : "bg-sky-50 text-sky-600 dark:bg-sky-500/15 dark:text-sky-300")
        }
      >
        {icon}
      </span>
      <div className="mt-3 font-display text-3xl font-extrabold text-ink">
        <NumberTicker value={value} suffix={suffix} />
      </div>
      <p className="mt-1 text-sm text-ink-muted">{label}</p>
    </div>
  );
}
