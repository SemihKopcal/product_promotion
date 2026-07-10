"use client";

import { motion } from "framer-motion";
import { ArrowRight, ShieldCheck, Thermometer, Activity } from "lucide-react";
import { AnimatedBeamBackground } from "@/components/ui/animated-beam-bg";
import { TextGenerateEffect } from "@/components/ui/text-generate-effect";
import { ShimmerButton } from "@/components/ui/shimmer-button";
import { DeviceImage } from "@/components/ui/device-image";
import { NumberTicker } from "@/components/ui/number-ticker";

const ease = [0.22, 1, 0.36, 1] as const;

export function DeviceHero() {
  return (
    <section className="relative flex min-h-screen items-center overflow-hidden pt-36 text-white">
      <AnimatedBeamBackground />

      <div className="relative z-10 mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-10 px-6 lg:grid-cols-[1.05fr_0.95fr]">
        {/* Left — content */}
        <div className="flex flex-col items-start gap-6">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease }}
            className="inline-flex items-center gap-2 rounded-full border border-cyan-400/30 bg-cyan-400/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-cyan-300 backdrop-blur"
          >
            <ShieldCheck className="size-3.5" />
            CE Sertifikalı Medikal Cihaz
          </motion.div>

          <div className="space-y-1">
            <TextGenerateEffect
              as="h1"
              words="Kontrollü soğuma,"
              className="block font-display text-4xl font-extrabold leading-[1.05] tracking-tight text-white md:text-6xl"
            />
            <TextGenerateEffect
              as="h1"
              words="kanıtlanmış iyileşme."
              delay={0.4}
              className="block bg-gradient-to-r from-cyan-200 via-cyan-300 to-sky-400 bg-clip-text font-display text-4xl font-extrabold leading-[1.05] tracking-tight text-transparent text-glow-ice md:text-6xl"
            />
          </div>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease, delay: 0.9 }}
            className="max-w-xl text-base leading-relaxed text-slate-300 md:text-lg"
          >
            Hilotherm hiloterapi sistemi; ameliyat sonrası ödem, ağrı ve iyileşme
            sürecini yönetmek için cilde tam oturan manşonlarla{" "}
            <b className="text-white">10–30&nbsp;°C</b> arasında sabit, sürekli ve
            dereceye duyarlı soğutma sağlar. Buz yok, ıslaklık yok.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease, delay: 1.05 }}
            className="flex flex-wrap items-center gap-3"
          >
            <ShimmerButton>
              Teklif / Demo Talep Et
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
            </ShimmerButton>
            <a
              href="#how"
              className="inline-flex items-center gap-2 rounded-full border border-white/15 px-6 py-3.5 text-sm font-semibold text-slate-200 transition-colors hover:border-cyan-400/40 hover:text-white"
            >
              Nasıl Çalışır
              <ArrowRight className="size-4" />
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, delay: 1.25 }}
            className="mt-3 grid w-full max-w-lg grid-cols-3 gap-4 border-t border-white/10 pt-6"
          >
            <Stat value={30} suffix="°C" label="10–30 arası ayar" />
            <Stat text="24/7" label="Sürekli sirkülasyon" />
            <Stat value={12} suffix="+" label="Anatomik manşon" />
          </motion.div>
        </div>

        {/* Right — device console */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, ease, delay: 0.3 }}
          className="relative"
        >
          <div className="relative overflow-hidden rounded-[2rem] border border-cyan-400/20 bg-white/[0.04] shadow-[0_0_60px_-20px_rgba(34,211,238,0.5)] backdrop-blur-xl">
            {/* console header */}
            <div className="flex items-center justify-between border-b border-white/10 bg-white/[0.03] px-5 py-3">
              <div className="flex items-center gap-2">
                <span className="size-2.5 animate-pulse rounded-full bg-signal-500 shadow-[0_0_12px] shadow-signal-400" />
                <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                  Hilotherm · Aktif
                </span>
              </div>
              <div className="flex items-center gap-1.5 text-xs font-medium text-cyan-300">
                <Thermometer className="size-3.5" />
                <NumberTicker value={15} suffix=" °C" />
              </div>
            </div>

            {/* device visual */}
            <div className="relative grid place-items-center p-8">
              <div className="absolute inset-x-10 top-6 h-40 rounded-full bg-cyan-400/20 blur-3xl" />
              <div className="relative rounded-2xl bg-white p-4 shadow-[0_10px_40px_-10px_rgba(0,0,0,0.6)]">
                <DeviceImage className="h-[19rem] w-full" priority imgClassName="max-h-[19rem]" />
              </div>
            </div>

            {/* console footer */}
            <div className="grid grid-cols-3 divide-x divide-white/10 border-t border-white/10">
              <Readout icon={<Activity className="size-4" />} label="Akış" value="Sabit" />
              <Readout icon={<Thermometer className="size-4" />} label="Sapma" value="±0.5°C" />
              <Readout icon={<ShieldCheck className="size-4" />} label="Mod" value="Terapi" />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function Stat({
  value,
  suffix,
  text,
  label,
}: {
  value?: number;
  suffix?: string;
  text?: string;
  label: string;
}) {
  return (
    <div>
      <div className="font-display text-2xl font-extrabold text-white md:text-3xl">
        {text ? text : <NumberTicker value={value ?? 0} suffix={suffix} />}
      </div>
      <div className="mt-0.5 text-xs text-slate-400">{label}</div>
    </div>
  );
}

function Readout({
  icon,
  label,
  value,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
}) {
  return (
    <div className="flex flex-col items-center gap-1 px-2 py-4">
      <span className="text-cyan-400">{icon}</span>
      <span className="text-[11px] uppercase tracking-wide text-slate-400">
        {label}
      </span>
      <span className="text-sm font-bold text-white">{value}</span>
    </div>
  );
}
