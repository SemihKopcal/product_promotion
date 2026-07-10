"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import {
  Droplets,
  Sparkles,
  ShieldCheck,
  Timer,
  Feather,
  Sun,
} from "lucide-react";
import { SpotlightCard } from "@/components/ui/spotlight-card";
import { NumberTicker } from "@/components/ui/number-ticker";
import { SectionHeading } from "@/components/ui/section-heading";

export function Benefits() {
  return (
    <section id="benefits" className="relative mx-auto max-w-7xl px-6 py-24 md:py-28">
      <SectionHeading
        eyebrow="Neden Omnizon"
        title={
          <>
            Cildin için <span className="text-gradient-brand">gerçek bakım</span>
          </>
        }
        description="Her damla, cilt bariyerini güçlendirmek ve nem dengesini geri kazandırmak için formüle edildi."
        className="mb-14"
      />

      <div className="grid auto-rows-[minmax(11rem,auto)] grid-cols-1 gap-4 md:grid-cols-6">
        {/* Hydration — large with number */}
        <SpotlightCard tint="sky" className="md:col-span-3 md:row-span-2">
          <div className="flex h-full flex-col justify-between">
            <div className="flex items-center gap-3">
              <IconBadge tint="sky">
                <Droplets className="size-5" />
              </IconBadge>
              <span className="text-sm font-semibold text-ink-soft">
                Derinlemesine Nemlendirme
              </span>
            </div>

            <div className="my-6">
              <div className="font-display text-6xl font-extrabold text-ink md:text-7xl">
                <NumberTicker value={72} suffix=" saat" />
              </div>
              <p className="mt-2 text-sm text-ink-soft">
                Tek uygulamada kesintisiz nem kilidi
              </p>
              {/* hydration meter */}
              <div className="mt-5 h-2.5 w-full overflow-hidden rounded-full bg-sky-100 dark:bg-sky-500/20">
                <motion.div
                  initial={{ width: 0 }}
                  whileInView={{ width: "92%" }}
                  viewport={{ once: true }}
                  transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
                  className="h-full rounded-full bg-gradient-to-r from-sky-300 to-sky-500"
                />
              </div>
              <div className="mt-2 flex justify-between text-xs text-ink-muted">
                <span>Nem seviyesi</span>
                <span className="font-semibold text-sky-600 dark:text-sky-300">+92%</span>
              </div>
            </div>

            <p className="text-sm leading-relaxed text-ink-muted">
              Hyaluronik asit ve gliserin kompleksi suyu cildin derin
              katmanlarında tutar, gün boyu yumuşaklık sağlar.
            </p>
          </div>
        </SpotlightCard>

        {/* Regeneration */}
        <SpotlightCard className="md:col-span-3">
          <div className="flex h-full items-center gap-5">
            <div className="flex-1">
              <IconBadge>
                <Sparkles className="size-5" />
              </IconBadge>
              <h3 className="mt-4 font-display text-xl font-bold text-ink">
                Yenileyici Etki
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-ink-soft">
                Panthenol ve seramidler, tahriş olmuş cildin doğal onarımını
                destekler.
              </p>
            </div>
            <div className="hidden h-24 w-px bg-gradient-to-b from-transparent via-brand-200 to-transparent sm:block" />
            <div className="hidden shrink-0 text-center sm:block">
              <div className="font-display text-4xl font-extrabold text-gradient-brand">
                <NumberTicker value={2} suffix="×" />
              </div>
              <p className="mt-1 text-xs text-ink-muted">daha hızlı onarım</p>
            </div>
          </div>
        </SpotlightCard>

        {/* Barrier / normalising */}
        <SpotlightCard className="md:col-span-3">
          <div className="flex h-full flex-col justify-between">
            <IconBadge>
              <ShieldCheck className="size-5" />
            </IconBadge>
            <div>
              <h3 className="font-display text-lg font-bold text-ink">
                Bariyer Normalizasyonu
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-ink-soft">
                Cildin pH dengesini koruyarak sağlıklı koruyucu tabakayı yeniden
                düzenler.
              </p>
            </div>
          </div>
        </SpotlightCard>

        {/* small stat cards */}
        <MiniCard
          className="md:col-span-2"
          icon={<Timer className="size-5" />}
          title="Hızlı Emilim"
          desc="30 saniyede kuru dokunuş"
        />
        <MiniCard
          className="md:col-span-2"
          icon={<Feather className="size-5" />}
          title="Yağsız Doku"
          desc="Hafif, non-komedojenik"
          tint="sky"
        />
        <MiniCard
          className="md:col-span-2"
          icon={<Sun className="size-5" />}
          title="Her Cilt Tipine"
          desc="Hassas ciltler dahil"
        />
      </div>

      {/* wide texture strip with product */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ duration: 0.6 }}
        className="mt-4 grid grid-cols-1 items-center gap-6 overflow-hidden rounded-3xl border border-ink/[0.07] bg-gradient-to-r from-brand-50 via-card to-sky-50 dark:from-brand-500/10 dark:via-card dark:to-sky-500/10 p-8 md:grid-cols-[1fr_auto] md:p-10"
      >
        <div>
          <h3 className="font-display text-2xl font-extrabold text-ink md:text-3xl">
            Bir tüp, baştan aşağı bakım.
          </h3>
          <p className="mt-2 max-w-lg text-ink-soft">
            Yüz, el, dirsek, diz — kuruyan her bölgede kullanabileceğiniz çok
            amaçlı 100 ml&apos;lik formül.
          </p>
        </div>
        <Image
          src="/assets/urun.jpeg"
          alt="Omnizon krem tüpü"
          width={280}
          height={280}
          className="mx-auto h-44 w-auto object-contain [mix-blend-mode:multiply] dark:[mix-blend-mode:normal] md:h-52"
        />
      </motion.div>
    </section>
  );
}

function IconBadge({
  children,
  tint = "brand",
}: {
  children: React.ReactNode;
  tint?: "brand" | "sky";
}) {
  return (
    <span
      className={
        "inline-grid size-11 place-items-center rounded-xl " +
        (tint === "brand"
          ? "bg-brand-50 text-brand-600 dark:bg-brand-500/15 dark:text-brand-300"
          : "bg-sky-50 text-sky-600 dark:bg-sky-500/15 dark:text-sky-300")
      }
    >
      {children}
    </span>
  );
}

function MiniCard({
  icon,
  title,
  desc,
  className,
  tint = "brand",
}: {
  icon: React.ReactNode;
  title: string;
  desc: string;
  className?: string;
  tint?: "brand" | "sky";
}) {
  return (
    <SpotlightCard tint={tint} className={className}>
      <div className="flex h-full flex-col justify-between">
        <IconBadge tint={tint}>{icon}</IconBadge>
        <div>
          <h3 className="font-display text-base font-bold text-ink">{title}</h3>
          <p className="mt-1 text-xs leading-relaxed text-ink-muted">{desc}</p>
        </div>
      </div>
    </SpotlightCard>
  );
}
