"use client";

import { motion } from "framer-motion";
import {
  Thermometer,
  Volume2,
  MonitorSmartphone,
  Droplets,
  Timer,
  Move,
} from "lucide-react";
import { SpotlightCard } from "@/components/ui/spotlight-card";
import { NumberTicker } from "@/components/ui/number-ticker";
import { SectionHeading } from "@/components/ui/section-heading";
import { DeviceImage } from "@/components/ui/device-image";

export function TechSpecs() {
  return (
    <section id="specs" className="relative mx-auto max-w-7xl px-6 py-24 md:py-28">
      <SectionHeading
        tint="sky"
        eyebrow="Teknik Özellikler"
        title={
          <>
            Klinik hassasiyet, <span className="text-gradient-sky">güvenilir</span>{" "}
            mühendislik
          </>
        }
        description="Her ayrıntı, uzun süreli ve güvenli terapi için tasarlandı."
        className="mb-14"
      />

      <div className="grid auto-rows-[minmax(11rem,auto)] grid-cols-1 gap-4 md:grid-cols-6">
        {/* temperature — large with dial */}
        <SpotlightCard tint="sky" className="md:col-span-3 md:row-span-2">
          <div className="flex h-full flex-col justify-between">
            <div className="flex items-center gap-3">
              <IconBadge>
                <Thermometer className="size-5" />
              </IconBadge>
              <span className="text-sm font-semibold text-ink-soft">
                Dereceye Duyarlı Soğutma
              </span>
            </div>

            <div className="my-6 flex flex-col items-center">
              <TempDial />
              <div className="mt-4 text-center">
                <div className="font-display text-5xl font-extrabold text-ink md:text-6xl">
                  <NumberTicker value={10} />
                  <span className="text-ink-muted">–</span>
                  <NumberTicker value={30} suffix=" °C" />
                </div>
                <p className="mt-1 text-sm text-ink-soft">
                  1° adımlarla ayarlanabilir · ±0.5°C sapma
                </p>
              </div>
            </div>

            <p className="text-sm leading-relaxed text-ink-muted">
              Buz banyosunun kontrolsüz soğuğunun aksine, doku için güvenli
              aralıkta sabit terapi sıcaklığı korunur.
            </p>
          </div>
        </SpotlightCard>

        {/* continuous circulation */}
        <SpotlightCard className="md:col-span-3">
          <div className="flex h-full items-center gap-5">
            <div className="flex-1">
              <IconBadge>
                <Droplets className="size-5" />
              </IconBadge>
              <h3 className="mt-4 font-display text-xl font-bold text-ink">
                Sürekli Su Sirkülasyonu
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-ink-soft">
                Kapalı devre pompa, manşon boyunca sabit sıcaklıkta akış sağlar.
              </p>
            </div>
            <div className="hidden h-24 w-px bg-gradient-to-b from-transparent via-sky-200 to-transparent sm:block" />
            <div className="hidden shrink-0 text-center sm:block">
              <div className="font-display text-4xl font-extrabold text-gradient-sky">
                24/7
              </div>
              <p className="mt-1 text-xs text-ink-muted">kesintisiz çalışma</p>
            </div>
          </div>
        </SpotlightCard>

        <MiniSpec
          className="md:col-span-3"
          icon={<Volume2 className="size-5" />}
          title="Sessiz Çalışma"
          value={38}
          suffix=" dB"
          desc="Hasta odasında rahatsız etmez"
        />

        <MiniSpec
          className="md:col-span-3"
          icon={<MonitorSmartphone className="size-5" />}
          title="Dijital Kontrol Paneli"
          text="Dokunmatik"
          desc="Zamanlayıcı, sıcaklık ve akış tek ekranda"
        />

        {/* wide: cuffs + device */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.6 }}
          className="md:col-span-6 grid grid-cols-1 items-center gap-6 overflow-hidden rounded-3xl border border-ink/[0.07] bg-gradient-to-r from-sky-50 via-card to-steel-50 p-8 dark:from-sky-500/10 dark:via-card dark:to-steel-500/10 md:grid-cols-[auto_1fr] md:p-10"
        >
          <div className="order-2 flex items-center justify-center rounded-2xl bg-white/90 p-3 shadow-ring md:order-1">
            <DeviceImage className="h-40 w-auto md:h-48" imgClassName="max-h-48" />
          </div>
          <div className="order-1 md:order-2">
            <div className="flex items-center gap-2 text-sky-600 dark:text-sky-300">
              <Move className="size-5" />
              <Timer className="size-5" />
            </div>
            <h3 className="mt-3 font-display text-2xl font-extrabold text-ink md:text-3xl">
              Mobil araba + 12&apos;den fazla anatomik manşon
            </h3>
            <p className="mt-2 max-w-xl text-ink-soft">
              Diz, omuz, çene-yüz, el, ayak bileği ve daha fazlası için tasarlanmış
              yeniden kullanılabilir manşonlar. Kilitli tekerlekli araba ile
              kliniğin her odasına taşınabilir.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function IconBadge({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-grid size-11 place-items-center rounded-xl bg-sky-50 text-sky-600 dark:bg-sky-500/15 dark:text-sky-300">
      {children}
    </span>
  );
}

function MiniSpec({
  icon,
  title,
  value,
  suffix,
  text,
  desc,
  className,
}: {
  icon: React.ReactNode;
  title: string;
  value?: number;
  suffix?: string;
  text?: string;
  desc: string;
  className?: string;
}) {
  return (
    <SpotlightCard tint="sky" className={className}>
      <div className="flex h-full items-center gap-5">
        <IconBadge>{icon}</IconBadge>
        <div className="flex-1">
          <h3 className="font-display text-base font-bold text-ink">{title}</h3>
          <p className="mt-0.5 text-xs text-ink-muted">{desc}</p>
        </div>
        <div className="font-display text-2xl font-extrabold text-ink">
          {text ? text : <NumberTicker value={value ?? 0} suffix={suffix} />}
        </div>
      </div>
    </SpotlightCard>
  );
}

function TempDial() {
  return (
    <svg viewBox="0 0 200 200" className="size-40 -rotate-90">
      <circle cx="100" cy="100" r="80" fill="none" stroke="rgb(148 163 184 / 0.25)" strokeWidth="12" />
      <motion.circle
        cx="100"
        cy="100"
        r="80"
        fill="none"
        stroke="url(#tempGrad)"
        strokeWidth="12"
        strokeLinecap="round"
        strokeDasharray={2 * Math.PI * 80}
        initial={{ strokeDashoffset: 2 * Math.PI * 80 }}
        whileInView={{ strokeDashoffset: 2 * Math.PI * 80 * 0.4 }}
        viewport={{ once: true }}
        transition={{ duration: 1.5, ease: [0.22, 1, 0.36, 1] }}
      />
      <defs>
        <linearGradient id="tempGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#6EC0EA" />
          <stop offset="70%" stopColor="#1B87C9" />
          <stop offset="100%" stopColor="#F5C518" />
        </linearGradient>
      </defs>
    </svg>
  );
}
