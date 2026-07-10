"use client";

import { useRef } from "react";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { ArrowUpRight, Sparkles } from "lucide-react";
import { OmniviaAurora } from "@/components/ui/omnivia-aurora";
import { WordReveal } from "@/components/ui/word-reveal";
import { Magnetic } from "@/components/ui/magnetic";

const ease = [0.22, 1, 0.36, 1] as const;

export function OmniviaHero() {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  // Each stacked line drifts at its own parallax speed.
  const y1 = useTransform(scrollYProgress, [0, 1], [0, -60]);
  const y2 = useTransform(scrollYProgress, [0, 1], [0, -140]);
  const y3 = useTransform(scrollYProgress, [0, 1], [0, -240]);
  const meshFade = useTransform(scrollYProgress, [0, 1], [1, 0]);

  // Bottle: idle bob + tilt toward cursor + aurora repels from cursor.
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rotX = useSpring(useTransform(my, [-0.5, 0.5], [10, -10]), {
    stiffness: 120,
    damping: 20,
  });
  const rotY = useSpring(useTransform(mx, [-0.5, 0.5], [-14, 14]), {
    stiffness: 120,
    damping: 20,
  });
  const meshX = useSpring(useTransform(mx, [-0.5, 0.5], [26, -26]), {
    stiffness: 60,
    damping: 20,
  });
  const meshY = useSpring(useTransform(my, [-0.5, 0.5], [22, -22]), {
    stiffness: 60,
    damping: 20,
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
      <motion.div style={{ x: meshX, y: meshY, opacity: meshFade }} className="absolute inset-0">
        <OmniviaAurora className="absolute inset-[-10%]" />
      </motion.div>
      <div className="ov-grain pointer-events-none absolute inset-0 opacity-70 [mask-image:radial-gradient(80%_70%_at_50%_0%,#000,transparent)]" />

      <div className="relative z-10 mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-10 px-6 lg:grid-cols-[1.15fr_0.85fr]">
        {/* Left — kinetic type */}
        <div>
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease }}
            className="mb-7 inline-flex items-center gap-2 rounded-full border border-ov-ink/15 bg-ov-surface/60 px-4 py-1.5 font-ov-mono text-[11px] uppercase tracking-[0.22em] text-ov-muted backdrop-blur"
          >
            <Sparkles className="size-3.5 text-ov-jade" />
            Günlük Hücresel Vitalite
          </motion.div>

          <h1 className="font-ov-display font-semibold leading-[0.82] tracking-[-0.03em] text-ov-ink">
            <motion.span style={{ y: y1 }} className="block text-[clamp(3rem,13vw,10rem)]">
              <WordReveal text="Yaşını" />
            </motion.span>
            <motion.span
              style={{ y: y2 }}
              className="block text-[clamp(3rem,13vw,10rem)] italic"
            >
              <span className="ov-highlight">
                <WordReveal text="yeniden" delay={0.12} />
              </span>
            </motion.span>
            <motion.span style={{ y: y3 }} className="block text-[clamp(3rem,13vw,10rem)]">
              <WordReveal text="yaz." delay={0.24} />
            </motion.span>
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease, delay: 0.6 }}
            className="mt-8 max-w-md text-lg leading-relaxed text-ov-muted"
          >
            NAD+ öncülleri, adaptojenler ve polifenoller. Günde tek doz longevity
            ritüeli — hücrelerine her sabah taze bir başlangıç.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease, delay: 0.75 }}
            className="mt-9 flex flex-wrap items-center gap-4"
          >
            <Magnetic strength={0.5}>
              <a
                href="#plans"
                className="group inline-flex items-center gap-2 rounded-full bg-ov-lime px-8 py-4 text-sm font-bold text-[#0a110c] shadow-[0_0_50px_-12px_rgb(var(--ov-lime))] transition-transform hover:scale-[1.03]"
              >
                Ritüele Başla
                <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </Magnetic>
            <Magnetic strength={0.4}>
              <a
                href="#science"
                className="font-ov-mono text-xs uppercase tracking-[0.18em] text-ov-ink underline decoration-ov-lime decoration-2 underline-offset-8"
              >
                Bilimi keşfet
              </a>
            </Magnetic>
          </motion.div>
        </div>

        {/* Right — floating 3D bottle */}
        <div className="relative flex items-center justify-center [perspective:1200px]">
          <motion.div
            style={{ rotateX: rotX, rotateY: rotY, transformStyle: "preserve-3d", willChange: "transform" }}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9, ease, delay: 0.3 }}
            className="relative"
          >
            <motion.div
              animate={reduce ? { y: 0 } : { y: [0, -16, 0] }}
              transition={
                reduce
                  ? { duration: 0 }
                  : { duration: 6, repeat: Infinity, ease: "easeInOut" }
              }
              className="relative aspect-[3/4] w-[min(78vw,26rem)] overflow-hidden rounded-[2rem] ring-1 ring-ov-ink/10"
            >
              <div className="absolute inset-0 -z-10 bg-ov-plasma/25 blur-3xl" />
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="https://images.unsplash.com/photo-1584017911766-d451b3d0e843?w=1000&q=80&auto=format&fit=crop"
                alt="Omnivia amber cam takviye şişesi"
                className="h-full w-full object-cover"
                style={{ transform: "translateZ(40px)" }}
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
              <div
                style={{ transform: "translateZ(70px)" }}
                className="absolute bottom-5 left-5 rounded-xl bg-black/40 px-3 py-2 font-ov-mono text-[10px] uppercase tracking-[0.2em] text-ov-lime backdrop-blur"
              >
                NAD+ 500mg · 60 kapsül
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>

      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-ov-bg to-transparent" />
    </section>
  );
}
