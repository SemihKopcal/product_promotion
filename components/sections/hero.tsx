"use client";

import { useRef } from "react";
import Image from "next/image";
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
} from "framer-motion";
import { ArrowRight, ShieldCheck, Droplet, Leaf, Star } from "lucide-react";
import { AuroraBackground } from "@/components/ui/aurora-background";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const ease = [0.22, 1, 0.36, 1] as const;

export function Hero() {
  const ref = useRef<HTMLDivElement>(null);

  // Subtle mouse parallax on the product (gentle, not flashy).
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rotX = useSpring(useTransform(my, [-0.5, 0.5], [6, -6]), {
    stiffness: 120,
    damping: 22,
  });
  const rotY = useSpring(useTransform(mx, [-0.5, 0.5], [-8, 8]), {
    stiffness: 120,
    damping: 22,
  });

  const onMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const r = ref.current?.getBoundingClientRect();
    if (!r) return;
    mx.set((e.clientX - r.left) / r.width - 0.5);
    my.set((e.clientY - r.top) / r.height - 0.5);
  };
  const onLeave = () => {
    mx.set(0);
    my.set(0);
  };

  return (
    <section
      ref={ref}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      className="relative flex min-h-screen items-center overflow-hidden pt-36"
    >
      {/* 21st.dev animated Aurora backdrop, tinted to the brand (warm peach + sky) */}
      <AuroraBackground
        variant="custom"
        colors={["hsla(24, 92%, 58%, 0.30)", "hsla(200, 82%, 60%, 0.22)", "transparent"]}
        speed={0.5}
        blobCount={4}
        className="absolute inset-0 -z-0"
      />
      <div className="dotted-grid pointer-events-none absolute inset-0 opacity-50 [mask-image:radial-gradient(80%_70%_at_50%_0%,#000,transparent)]" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-paper to-transparent" />

      <div className="relative z-10 mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-10 px-6 lg:grid-cols-2 lg:gap-6">
        {/* Left — copy */}
        <div className="flex flex-col items-start gap-6">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease }}
            className="inline-flex items-center gap-2 rounded-full border border-sky-200 dark:border-sky-500/30 bg-sky-50 dark:bg-sky-500/15 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-sky-600 dark:text-sky-300"
          >
            <ShieldCheck className="size-3.5" />
            Dermatolojik olarak test edildi
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease, delay: 0.05 }}
            className="font-display text-4xl font-extrabold leading-[1.05] tracking-tight text-ink md:text-6xl"
          >
            Cildini{" "}
            <span className="text-gradient-brand">normalize et</span>,
            <br className="hidden md:block" /> bariyerini{" "}
            <span className="text-gradient-sky">yenile</span>.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease, delay: 0.15 }}
            className="max-w-md text-base leading-relaxed text-ink-soft md:text-lg"
          >
            Omnizon, hassas ve tahriş olmuş cildi derinlemesine nemlendiren,
            yenileyici bakım kremidir. Hafif dokusu hızla emilir, yağlı bir his
            bırakmaz. Yüz ve vücut için, günlük topikal kullanıma uygun.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease, delay: 0.25 }}
            className="flex flex-wrap items-center gap-3"
          >
            <Button className="px-7 py-4">
              Hemen Satın Al
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
            </Button>
            <Button variant="secondary" className="px-6 py-4">
              İçeriği İncele
            </Button>
          </motion.div>

          {/* trust row */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.4 }}
            className="mt-3 flex flex-wrap items-center gap-x-7 gap-y-3 border-t border-ink/5 pt-6"
          >
            <div className="flex items-center gap-2">
              <div className="flex text-brand-500">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="size-4 fill-brand-500" />
                ))}
              </div>
              <span className="text-sm text-ink-soft">
                <b className="text-ink">4.9</b> / 2.400+ değerlendirme
              </span>
            </div>
            <span className="hidden h-4 w-px bg-ink/10 sm:block" />
            <div className="flex items-center gap-4 text-sm text-ink-soft">
              <span className="inline-flex items-center gap-1.5">
                <Leaf className="size-4 text-sky-500" /> Parfümsüz
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Droplet className="size-4 text-sky-500" /> 100 ml
              </span>
            </div>
          </motion.div>
        </div>

        {/* Right — product with soft halo + floating chips */}
        <div className="perspective-1000 relative flex items-center justify-center">
          <motion.div
            style={{ rotateX: rotX, rotateY: rotY, transformStyle: "preserve-3d", willChange: "transform" }}
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9, ease, delay: 0.2 }}
            className="relative w-full max-w-xl"
          >
            {/* soft gradient plate behind product */}
            <div className="absolute inset-6 rounded-[2.5rem] bg-gradient-to-br from-brand-50 via-white to-sky-50 shadow-soft-lg" />
            <div className="absolute inset-x-16 top-10 h-40 rounded-full bg-brand-200/40 blur-3xl" />

            <div className="relative animate-float-slow p-6">
              <Image
                src="/assets/urun.jpeg"
                alt="Omnizon by Omnigen — yenileyici nemlendirici krem, 100 ml tüp ve kutu"
                width={900}
                height={820}
                priority
                className="mx-auto h-auto w-full max-w-lg drop-shadow-[0_30px_40px_rgba(27,42,58,0.15)] [mix-blend-mode:multiply] dark:[mix-blend-mode:normal]"
              />
            </div>

            <FloatingChip
              className="left-0 top-14"
              icon={<Droplet className="size-4" />}
              label="72 saat"
              sub="Uzun süreli nem"
              tint="sky"
            />
            <FloatingChip
              className="right-0 top-1/2"
              icon={<Leaf className="size-4" />}
              label="Bitkisel"
              sub="Nazik formül"
              tint="brand"
              delay={0.3}
            />
            <FloatingChip
              className="bottom-10 left-8"
              icon={<ShieldCheck className="size-4" />}
              label="Klinik test"
              sub="Cilt uyumlu"
              tint="sky"
              delay={0.6}
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function FloatingChip({
  icon,
  label,
  sub,
  className,
  tint,
  delay = 0,
}: {
  icon: React.ReactNode;
  label: string;
  sub: string;
  className?: string;
  tint: "brand" | "sky";
  delay?: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.85, y: 8 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.7 + delay, ease }}
      style={{ transform: "translateZ(50px)" }}
      className={cn(
        "glass-strong absolute flex items-center gap-3 rounded-2xl px-4 py-3 shadow-soft",
        className
      )}
    >
      <span
        className={cn(
          "grid size-9 place-items-center rounded-xl",
          tint === "brand"
            ? "bg-brand-50 text-brand-600 dark:bg-brand-500/15 dark:text-brand-300"
            : "bg-sky-50 text-sky-600 dark:bg-sky-500/15 dark:text-sky-300"
        )}
      >
        {icon}
      </span>
      <span className="leading-tight">
        <span className="block text-sm font-bold text-ink">{label}</span>
        <span className="block text-[11px] text-ink-muted">{sub}</span>
      </span>
    </motion.div>
  );
}
