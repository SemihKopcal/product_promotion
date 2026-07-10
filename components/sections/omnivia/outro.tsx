"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, Leaf } from "lucide-react";
import { OmniviaAurora } from "@/components/ui/omnivia-aurora";
import { ScrollVelocityRow } from "@/components/ui/scroll-velocity";
import { Magnetic } from "@/components/ui/magnetic";

const products = [
  { label: "Omnizon", href: "/omnizon", note: "Cilt kremi" },
  { label: "Hilotherm", href: "/hilotherm", note: "Soğutma cihazı" },
];

export function OmniviaOutro() {
  return (
    <footer className="relative overflow-hidden bg-ov-inkblock pt-24 text-[#F1EDE0]">
      <div className="absolute inset-0 opacity-70">
        <OmniviaAurora className="absolute inset-[-15%]" speed={0.3} blobCount={4} />
      </div>

      {/* CTA */}
      <div className="relative z-10 mx-auto max-w-4xl px-6 text-center">
        <motion.h2
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="font-ov-display text-[clamp(2rem,6vw,4rem)] font-semibold leading-[0.95]"
        >
          Ritüelini bugün başlat.
        </motion.h2>
        <p className="mx-auto mt-4 max-w-md text-[#F1EDE0]/70">
          İlk siparişine özel %15 indirim ve ücretsiz ritüel rehberi.
        </p>

        <form
          onSubmit={(e) => e.preventDefault()}
          className="mx-auto mt-8 flex max-w-md flex-col gap-3 sm:flex-row"
        >
          <label htmlFor="ov-newsletter-email" className="sr-only">
            E-posta adresin
          </label>
          <input
            id="ov-newsletter-email"
            name="email"
            type="email"
            aria-label="E-posta adresin"
            placeholder="E-posta adresin"
            className="w-full rounded-full border border-white/15 bg-white/5 px-5 py-3.5 text-sm text-[#F1EDE0] outline-none backdrop-blur placeholder:text-[#F1EDE0]/70 focus:border-ov-lime"
          />
          <Magnetic strength={0.4}>
            <button className="group inline-flex w-full items-center justify-center gap-2 whitespace-nowrap rounded-full bg-ov-lime px-7 py-3.5 text-sm font-bold text-[#0a110c] transition-transform hover:scale-[1.03] sm:w-auto">
              Başla
              <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </button>
          </Magnetic>
        </form>
      </div>

      {/* giant kinetic wordmark */}
      <div className="relative z-10 mt-20 select-none">
        <ScrollVelocityRow baseVelocity={4}>
          <span className="font-ov-grotesk text-[18vw] uppercase leading-none tracking-tight text-[#F1EDE0]/10">
            Omnivia
          </span>
        </ScrollVelocityRow>
      </div>

      {/* footer bar */}
      <div className="relative z-10 border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col gap-8 px-6 py-10 md:flex-row md:items-center md:justify-between">
          <div className="flex items-center gap-2">
            <span className="grid size-9 place-items-center rounded-xl bg-ov-lime/15 text-ov-lime ring-1 ring-ov-lime/25">
              <Leaf className="size-5" />
            </span>
            <span className="font-ov-display text-xl font-semibold italic">
              Omnivia
            </span>
            <span className="ml-2 font-ov-mono text-[11px] uppercase tracking-wider text-[#F1EDE0]/70">
              by Omnigen
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-x-8 gap-y-3">
            <span className="font-ov-mono text-[11px] uppercase tracking-[0.18em] text-[#F1EDE0]/65">
              Diğer ürünler
            </span>
            {products.map((p) => (
              <Magnetic key={p.href} strength={0.4}>
                <a
                  href={p.href}
                  className="group inline-flex items-center gap-2 text-sm text-[#F1EDE0]/80 transition-colors hover:text-ov-lime"
                >
                  {p.label}
                  <span className="font-ov-mono text-[10px] uppercase tracking-wider text-[#F1EDE0]/65">
                    {p.note}
                  </span>
                  <ArrowUpRight className="size-3.5" />
                </a>
              </Magnetic>
            ))}
            <Magnetic strength={0.4}>
              <a href="/" className="text-sm text-[#F1EDE0]/80 transition-colors hover:text-ov-lime">
                ← Tüm ürünler
              </a>
            </Magnetic>
          </div>
        </div>
        <div className="mx-auto max-w-7xl px-6 pb-10 font-ov-mono text-[11px] uppercase tracking-wider text-[#F1EDE0]/65">
          © 2026 Omnigen · Omnivia bir gıda takviyesidir, ilaç değildir.
        </div>
      </div>
    </footer>
  );
}
