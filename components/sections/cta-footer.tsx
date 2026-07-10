"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { ArrowRight, Truck, RotateCcw, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Mark } from "@/components/ui/logo";

const perks = [
  { icon: Truck, label: "Ücretsiz kargo", sub: "250₺ üzeri siparişlerde" },
  { icon: RotateCcw, label: "30 gün iade", sub: "Koşulsuz memnuniyet" },
  { icon: ShieldCheck, label: "Orijinal ürün", sub: "Omnigen garantisi" },
];

export function CtaFooter() {
  return (
    <footer className="relative overflow-hidden">
      {/* Final CTA */}
      <div id="buy" className="mx-auto max-w-6xl px-6 pb-20 pt-4">
        <motion.div
          initial={{ opacity: 0, y: 36 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="relative overflow-hidden rounded-[2.5rem] border border-ink/[0.07] bg-gradient-to-br from-brand-50 via-card to-sky-50 dark:from-brand-500/10 dark:via-card dark:to-sky-500/10 shadow-soft-lg"
        >
          <div className="dotted-grid absolute inset-0 opacity-50 [mask-image:radial-gradient(70%_70%_at_50%_30%,#000,transparent)]" />
          <div className="relative grid grid-cols-1 items-center gap-8 p-8 md:grid-cols-[1.3fr_1fr] md:p-14">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full border border-brand-200 dark:border-brand-500/30 bg-card px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-brand-600 dark:text-brand-300">
                Bugün başla
              </span>
              <h2 className="mt-5 font-display text-3xl font-extrabold leading-[1.08] text-ink md:text-5xl">
                Cildin{" "}
                <span className="text-gradient-brand">hak ettiği</span> bakımla
                tanışsın
              </h2>
              <p className="mt-4 max-w-md text-ink-soft md:text-lg">
                100 ml Omnizon ile günlük ritüelini bugün başlat. 30 gün
                koşulsuz iade güvencesiyle risksiz dene.
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-4">
                <Button className="px-8 py-4">
                  Sepete Ekle — 349₺
                  <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
                </Button>
                <div className="text-sm text-ink-muted">
                  <span className="font-semibold text-ink">100 ml</span> · tek
                  tüp · ~2 aylık kullanım
                </div>
              </div>

              <div className="mt-8 flex flex-wrap gap-6">
                {perks.map((p) => {
                  const Icon = p.icon;
                  return (
                    <div key={p.label} className="flex items-center gap-2.5">
                      <span className="grid size-9 place-items-center rounded-xl bg-card text-sky-600 dark:text-sky-300 shadow-ring">
                        <Icon className="size-4" />
                      </span>
                      <div className="leading-tight">
                        <div className="text-sm font-semibold text-ink">
                          {p.label}
                        </div>
                        <div className="text-xs text-ink-muted">{p.sub}</div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="relative">
              <div className="absolute inset-6 rounded-3xl bg-card/60 shadow-soft" />
              <Image
                src="/assets/urun.jpeg"
                alt="Omnizon 100 ml"
                width={520}
                height={480}
                className="relative mx-auto h-auto w-full max-w-xs animate-float object-contain [mix-blend-mode:multiply] dark:[mix-blend-mode:normal]"
              />
            </div>
          </div>
        </motion.div>
      </div>

      {/* footer bar */}
      <div className="border-t border-ink/5 bg-cloud/50">
        <div className="mx-auto max-w-7xl px-6 py-12">
          <div className="flex flex-col justify-between gap-10 md:flex-row">
            <div className="max-w-xs">
              <div className="flex items-center gap-2">
                <Mark className="h-8 w-8" />
                <span className="font-display text-xl font-extrabold tracking-tight">
                  <span className="text-gradient-brand">omni</span>
                  <span className="text-gradient-sky">zon</span>
                </span>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-ink-soft">
                Omnigen tarafından geliştirilen, cildi normalize eden ve
                yenileyen nemlendirici bakım kremi.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-10 sm:grid-cols-3">
              <FooterCol
                title="Ürün"
                items={["Faydalar", "İçerik", "Kullanım", "SSS"]}
              />
              <FooterCol
                title="Şirket"
                items={["Omnigen", "Hakkımızda", "İletişim", "Blog"]}
              />
              <FooterCol
                title="Yasal"
                items={["Gizlilik", "Kullanım Şartları", "KVKK", "İade"]}
              />
            </div>
          </div>

          <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-ink/5 pt-6 text-xs text-ink-muted md:flex-row">
            <p>© 2026 Omnigen. Tüm hakları saklıdır.</p>
            <p>Bu ürün bir kozmetik bakım ürünüdür. Topikal kullanım içindir.</p>
          </div>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({ title, items }: { title: string; items: string[] }) {
  return (
    <div>
      <h4 className="font-display text-sm font-bold text-ink">{title}</h4>
      <ul className="mt-3 space-y-2">
        {items.map((it) => (
          <li key={it}>
            <a
              href="#"
              className="text-sm text-ink-soft transition-colors hover:text-brand-600"
            >
              {it}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
