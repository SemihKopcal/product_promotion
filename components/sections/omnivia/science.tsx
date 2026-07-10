"use client";

import { useRef } from "react";
import {
  motion,
  useScroll,
  useTransform,
  type MotionValue,
} from "framer-motion";
import { WordReveal } from "@/components/ui/word-reveal";

const actives = [
  { code: "01", name: "NAD+ Öncülü", dose: "500 mg", desc: "Hücresel enerji üretiminin (mitokondri) ana yakıtını yeniler." },
  { code: "02", name: "Resveratrol", dose: "150 mg", desc: "Sirtuin yolaklarını aktive eden güçlü bir polifenol." },
  { code: "03", name: "Koenzim Q10", dose: "100 mg", desc: "Hücre içi enerji taşımasını ve antioksidan savunmayı destekler." },
  { code: "04", name: "Ashwagandha", dose: "300 mg", desc: "Stres yanıtını dengeleyen adaptojen; kortizolü düzenler." },
  { code: "05", name: "Spermidin", dose: "5 mg", desc: "Otofajiyi — hücrenin kendini yenileme sürecini — tetikler." },
  { code: "06", name: "D3 + K2", dose: "2000 IU", desc: "Bağışıklık ve kalsiyum metabolizması için sinerjik ikili." },
];

export function OmniviaScience() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end end"],
  });

  const scale = useTransform(scrollYProgress, [0, 0.85], [0.55, 1.25]);
  const rotate = useTransform(scrollYProgress, [0, 1], [-8, 8]);
  const capOpacity = useTransform(scrollYProgress, [0, 0.06, 0.9, 1], [0, 1, 1, 0.85]);
  const glow = useTransform(scrollYProgress, [0, 0.5, 1], [0.25, 0.6, 0.4]);
  const introOpacity = useTransform(scrollYProgress, [0, 0.08], [1, 0]);

  return (
    <section id="science" ref={ref} className="relative h-[340vh]">
      <div className="sticky top-0 flex h-screen items-center justify-center overflow-hidden bg-ov-bg">
        <div className="ov-grain absolute inset-0 opacity-60 [mask-image:radial-gradient(60%_60%_at_50%_50%,#000,transparent)]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgb(var(--ov-lime)/0.10),transparent_60%)]" />

        {/* intro title */}
        <motion.div style={{ opacity: introOpacity }} className="absolute top-20 z-20 px-6 text-center">
          <span className="font-ov-mono text-xs uppercase tracking-[0.24em] text-ov-jade">
            Tek doz, altı aktif
          </span>
          <h2 className="mt-3 font-ov-display text-[clamp(2rem,6vw,4rem)] font-semibold leading-[0.9] text-ov-ink">
            <WordReveal text="Bir kapsülün içinde." />
          </h2>
          <p className="mt-3 font-ov-mono text-[11px] uppercase tracking-[0.2em] text-ov-muted">
            Kaydır ↓
          </p>
        </motion.div>

        {/* central capsule */}
        <motion.div style={{ scale, rotate, opacity: capOpacity }} className="relative z-10">
          <motion.div
            style={{ opacity: glow }}
            className="absolute inset-0 rounded-full bg-ov-lime/40 blur-3xl"
          />
          <div className="relative grid h-56 w-56 place-items-center rounded-full border border-ov-ink/10 bg-ov-surface/70 backdrop-blur-xl md:h-72 md:w-72">
            <div className="grid h-40 w-40 place-items-center rounded-full bg-gradient-to-br from-ov-lime to-lime-300 text-center md:h-52 md:w-52">
              <span className="font-ov-display text-4xl font-semibold text-[#0a110c] md:text-5xl">
                Omnivia
              </span>
            </div>
          </div>
        </motion.div>

        {/* progress rail */}
        <div className="absolute left-6 top-1/2 z-20 hidden -translate-y-1/2 flex-col gap-3 md:flex">
          {actives.map((a, i) => (
            <RailDot key={a.code} index={i} total={actives.length} code={a.code} progress={scrollYProgress} />
          ))}
        </div>

        {/* callouts */}
        {actives.map((a, i) => (
          <Callout key={a.code} active={a} index={i} total={actives.length} progress={scrollYProgress} />
        ))}
      </div>
    </section>
  );
}

function RailDot({
  index,
  total,
  code,
  progress,
}: {
  index: number;
  total: number;
  code: string;
  progress: MotionValue<number>;
}) {
  const start = index / total;
  const end = (index + 1) / total;
  const opacity = useTransform(progress, [start - 0.02, start, end, end + 0.02], [0.3, 1, 1, 0.3]);
  const width = useTransform(progress, [start, end], ["0.75rem", "2.5rem"]);
  return (
    <motion.div style={{ opacity }} className="flex items-center gap-2">
      <motion.span style={{ width }} className="h-1 rounded-full bg-ov-lime" />
      <span className="font-ov-mono text-[10px] text-ov-muted">{code}</span>
    </motion.div>
  );
}

function Callout({
  active,
  index,
  total,
  progress,
}: {
  active: (typeof actives)[number];
  index: number;
  total: number;
  progress: MotionValue<number>;
}) {
  const start = index / total;
  const mid = start + 1 / total / 2;
  const end = (index + 1) / total;
  const opacity = useTransform(progress, [start, mid - 0.04, end - 0.03, end], [0, 1, 1, 0]);
  const y = useTransform(progress, [start, mid], [30, 0]);
  const side = index % 2 === 0;

  return (
    <motion.div
      style={{ opacity, y }}
      className={`absolute z-20 w-[min(80vw,22rem)] ${
        side ? "right-6 md:right-[10%]" : "left-6 md:left-[16%]"
      } ${index < 2 ? "top-[24%]" : index < 4 ? "top-[46%]" : "top-[66%]"}`}
    >
      <div className="rounded-3xl border border-ov-ink/10 bg-ov-surface/85 p-6 backdrop-blur-xl ov-glow-lime">
        <div className="flex items-center justify-between">
          <span className="font-ov-mono text-xs uppercase tracking-[0.2em] text-ov-jade">
            {active.code}
          </span>
          <span className="rounded-full bg-ov-lime/20 px-2.5 py-0.5 font-ov-mono text-[11px] text-ov-limetext">
            {active.dose}
          </span>
        </div>
        <h3 className="mt-3 font-ov-display text-2xl font-semibold text-ov-ink">
          {active.name}
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-ov-muted">{active.desc}</p>
      </div>
    </motion.div>
  );
}
